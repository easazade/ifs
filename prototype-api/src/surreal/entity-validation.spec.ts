import { BadRequestException } from '@nestjs/common';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { startSurrealServer } from '../../test/support/surreal-server.js';
import { baseEntity } from '../../test/support/entity-data.js';
import { entityRelations } from './entity-tables.generated.js';
import { initializeDatabase } from './database.setup.js';
import { SurrealService } from './surreal.service.js';
import { EntityValidator, graphSchema } from './entity-validation.js';

const recurrence = (key: string) => ({
  ...baseEntity('Recurrence', key),
  whenId: 'When/patch',
  startsAt: '2026-07-01T10:00:00Z',
  frequency: 'weekly',
  interval: 1,
});
const occurrence = (key: string) => ({
  ...baseEntity('Occurrence', key),
  whenId: 'When/first',
  scheduledAt: '2026-07-01T10:00:00Z',
  duration: 'PT1H',
});
const schedule = (key: string) => ({
  ...baseEntity('When', key),
  updatedAt: '2026-07-01T00:00:00Z',
  timezone: 'UTC',
  duration: 'PT1H',
});

describe('canonical entity validation', () => {
  const validator = new EntityValidator();
  it('enforces inherited requirements and retains local $defs', () => {
    expect(() =>
      validator.validate('recurrence', recurrence('valid')),
    ).not.toThrow();
    expect(() =>
      validator.validate('recurrence', {
        ...recurrence('valid'),
        createdAt: undefined,
      }),
    ).toThrow(BadRequestException);
    expect(() =>
      validator.validate('recurrence', {
        ...recurrence('valid'),
        frequency: 'PT1H',
      }),
    ).not.toThrow();
    expect(() =>
      validator.validate('recurrence', {
        ...recurrence('valid'),
        duration: 'PT0S',
      }),
    ).not.toThrow();
  });
  it.each([
    { interval: undefined },
    { daysOfWeek: ['monday'], frequency: 'daily' },
    { interval: 1.5 },
    { duration: 'invalid' },
    { duration: 'P1.5DT1H' },
    { frequency: 'PT0S' },
    { frequency: 'sometimes' },
    { startsAt: '2026-07-01T10:00:00+02:00' },
    { daysOfWeek: [] },
    { daysOfWeek: ['monday', 'monday'] },
  ])('rejects recurrence restrictions: %j', (patch) => {
    expect(() =>
      validator.validate('recurrence', { ...recurrence('invalid'), ...patch }),
    ).toThrow(BadRequestException);
  });
  it('fails explicitly on entity-reference siblings that cannot be validated as record identities', () => {
    expect(() =>
      graphSchema({
        $ref: 'https://ifs-standards.org/v0.1/schemas/entities/occurrence.schema.json',
        required: ['duration'],
      }),
    ).toThrow('Unsupported inline entity-reference restriction');
  });
  it('allows omitted interval when a weekly weekday filter supplies the alternative', () => {
    expect(() =>
      validator.validate('recurrence', {
        ...recurrence('weekly'),
        interval: undefined,
        daysOfWeek: ['monday'],
      }),
    ).not.toThrow();
  });
});

describe('validated transactions (real database)', () => {
  let server: Awaited<ReturnType<typeof startSurrealServer>>;
  let service: SurrealService;
  beforeAll(async () => {
    server = await startSurrealServer();
    vi.stubEnv('SURREALDB_URL', server.endpoint);
    vi.stubEnv('SURREALDB_NAMESPACE', 'validated_test');
    vi.stubEnv('SURREALDB_DATABASE', 'test');
    vi.stubEnv('SURREALDB_USERNAME', 'test');
    vi.stubEnv('SURREALDB_PASSWORD', 'test');
    service = new SurrealService();
    await service.onModuleInit();
    await initializeDatabase(service.client, [
      'when',
      'occurrence',
      'recurrence',
      'member',
      'metric',
      'measurement_method',
      'measurement_input',
      'measurement_calculation',
      'scope',
    ]);
  }, 20_000);
  afterAll(async () => {
    try {
      await service?.onModuleDestroy();
    } finally {
      vi.unstubAllEnvs();
      await server?.stop();
    }
  });

  it('validates merged PATCH state, and rolls back invalid scalar and conditional updates', async () => {
    await service.createEntity('when', schedule('patch'));
    const valid = { ...recurrence('patch'), daysOfWeek: ['monday'] };
    await service.createEntity('recurrence', valid);
    await expect(
      service.updateEntity('recurrence', valid.id, { frequency: 'daily' }),
    ).rejects.toBeInstanceOf(BadRequestException);
    expect(await service.findOne('recurrence', valid.id)).toEqual(valid);
    await expect(
      service.updateEntity('recurrence', valid.id, { interval: 1.5 }),
    ).rejects.toBeInstanceOf(BadRequestException);
    expect(
      await service.updateEntity('recurrence', valid.id, { duration: 'PT2H' }),
    ).toEqual({ ...valid, duration: 'PT2H', occurrences: [] });
  });
  it('rejects legacy lists rather than storing a second source of truth', async () => {
    await expect(
      service.createEntity('when', {
        ...schedule('legacy'),
        occurrenceIds: [],
      }),
    ).rejects.toThrow('whenId');
    expect(await service.findOne('when', 'When/legacy')).toBeNull();
  });
  it('derives collections after reparenting without writing the parent', async () => {
    const child = occurrence('moved');
    expect(
      await service.createEntity('when', {
        ...schedule('first'),
        occurrences: [child],
      }),
    ).toMatchObject({ occurrences: [] });
    await service.createEntity('when', schedule('second'));
    await service.createEntity('occurrence', child);
    await expect(
      service.updateEntity('occurrence', child.id, { whenId: 'Member/bad' }),
    ).rejects.toThrow(BadRequestException);
    expect(
      await service.updateEntity('when', child.whenId, { occurrences: [] }),
    ).toMatchObject({ occurrences: [child] });
    await service.updateEntity('occurrence', child.id, {
      whenId: 'When/second',
    });
    expect(await service.findAll('when', entityRelations.when)).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ id: child.whenId, occurrences: [] }),
        expect.objectContaining({
          id: 'When/second',
          occurrences: [expect.objectContaining({ id: child.id })],
        }),
      ]),
    );
    await service.remove('occurrence', child.id);
    expect(
      await service.findOne('when', 'When/second', entityRelations.when),
    ).toMatchObject({ occurrences: [] });
  });
  it('includes only occurrences belonging to the selected recurrence', async () => {
    const parent = schedule('series');
    await service.createEntity('when', parent);
    const series = { ...recurrence('series'), whenId: parent.id };
    await service.createEntity('recurrence', series);
    const once = { ...occurrence('once'), whenId: parent.id };
    await expect(
      service.createEntity('occurrence', { ...once, recurrence: series }),
    ).rejects.toThrow('recurrenceId');
    await service.createEntity('occurrence', once);
    await expect(
      service.updateEntity('occurrence', once.id, { recurrenceId: parent.id }),
    ).rejects.toThrow(BadRequestException);
    const children = ['first-date', 'second-date'].map((key) => ({
      ...occurrence(key),
      whenId: parent.id,
      recurrenceId: series.id,
    }));
    for (const child of children)
      await service.createEntity('occurrence', child);
    const result = await service.findOne<{ occurrences: unknown[] }>(
      'recurrence',
      series.id,
      entityRelations.recurrence,
    );
    expect(result?.occurrences).toHaveLength(2);
    expect(result?.occurrences).toEqual(expect.arrayContaining(children));
  });
  it('validates actual stored ID-only references, not fabricated submitted fields', async () => {
    await service.create('measurement_calculation', {
      id: 'MeasurementCalculation/legacy-invalid',
      way: 'invalid',
    });
    await expect(
      service.createEntity('measurement_method', {
        ...baseEntity('MeasurementMethod', 'invalid-link'),
        name: 'Invalid link',
        calculation: { id: 'MeasurementCalculation/legacy-invalid' },
      }),
    ).rejects.toBeInstanceOf(BadRequestException);
    expect(
      await service.findOne(
        'measurement_method',
        'MeasurementMethod/invalid-link',
      ),
    ).toBeNull();
  });
  it('permits server-derived read-only collections without accepting read-only writes', async () => {
    const member = {
      ...baseEntity('Member', 'readonly'),
      name: 'Alice',
      permissionIds: [],
      roleIds: [],
      isOwner: false,
      updatedAt: '2026-07-01T00:00:00Z',
    };
    expect(
      await service.createEntity('member', {
        ...member,
        roles: [{ id: null }],
      }),
    ).toEqual({ ...member, roles: [], permissions: [] });
  });
  it('bounds recursive scope reads and supports roots without parent IDs', async () => {
    const scope = {
      ...baseEntity('Scope', 'root'),
      name: 'Root',
      type: 'group',
      state: 'active',
      groups: ['Group/1'],
      updatedAt: '2026-07-01T00:00:00Z',
    };
    await service.createEntity('scope', scope);
    await service.createEntity('scope', {
      ...scope,
      id: 'Scope/child',
      parentScopeId: scope.id,
    });
    expect(
      await service.updateEntity('scope', scope.id, {
        parentScopeId: 'Scope/child',
      }),
    ).toMatchObject({
      childScopes: [{ id: 'Scope/child', childScopes: [{ id: scope.id }] }],
    });
  });
});
