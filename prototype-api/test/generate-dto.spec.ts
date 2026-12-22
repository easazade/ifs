import { execFileSync, spawnSync } from 'node:child_process';
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { entitySchemaPaths } from '../../ifs-standards/scripts/entity-schema.ts';
import { afterEach, describe, expect, it } from 'vitest';

const apiRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const directories: string[] = [];
function fixtureSchema(api: string, name: string) {
  return entitySchemaPaths(join(api, '../ifs-standards/src/entities')).get(
    name,
  )!;
}
afterEach(() => {
  for (const directory of directories.splice(0))
    rmSync(directory, { recursive: true, force: true });
});
function fixture() {
  const root = mkdtempSync(join(tmpdir(), 'ifs-dto-'));
  directories.push(root);
  const api = join(root, 'prototype-api');
  mkdirSync(join(api, 'scripts'), { recursive: true });
  cpSync(
    join(apiRoot, 'scripts/generate-dto.mjs'),
    join(api, 'scripts/generate-dto.mjs'),
  );
  mkdirSync(join(api, 'src/surreal'), { recursive: true });
  cpSync(
    join(apiRoot, 'src/surreal/entity-storage.ts'),
    join(api, 'src/surreal/entity-storage.ts'),
  );
  const standardsScripts = join(root, 'ifs-standards/scripts');
  mkdirSync(standardsScripts, { recursive: true });
  for (const name of ['entity-schema.ts', 'entity-metadata.ts']) {
    cpSync(
      join(apiRoot, '../ifs-standards/scripts', name),
      join(standardsScripts, name),
    );
  }
  cpSync(
    join(apiRoot, '../ifs-standards/src/entities'),
    join(root, 'ifs-standards/src/entities'),
    { recursive: true },
  );
  return api;
}
function dependencies(api: string) {
  for (const [entity, name] of [
    ['role', 'Role'],
    ['permission', 'Permission'],
  ]) {
    const dto = join(api, 'src', entity, 'dto');
    mkdirSync(dto, { recursive: true });
    writeFileSync(
      join(dto, `${entity}-response.dto.ts`),
      `export class ${name}ResponseDto {}`,
    );
  }
}
function run(api: string, entity = 'member') {
  execFileSync(
    process.execPath,
    ['scripts/generate-dto.mjs', entity, '--skip-format'],
    { cwd: api },
  );
}
function source(api: string, entity: string, file: string) {
  return readFileSync(join(api, 'src', entity, 'dto', file), 'utf8');
}

describe('DTO generator', () => {
  it('keeps edge endpoints in create/response but omits them from update DTOs', () => {
    const api = fixture();
    run(api, 'relationship');
    expect(source(api, 'relationship', 'create-relationship.dto.ts')).toContain(
      'sourceId: string',
    );
    expect(
      source(api, 'relationship', 'relationship-response.dto.ts'),
    ).toContain('targetId: string');
    expect(source(api, 'relationship', 'update-relationship.dto.ts')).toContain(
      'OmitType(CreateRelationshipDto, ["sourceId","targetId"] as const)',
    );
  });
  it('emits nested polygon arrays', () => {
    const api = fixture();
    run(api, 'geographic-area');
    const dto = source(api, 'geographic-area', 'create-geographic-area.dto.ts');
    expect(dto).toContain('polygons: Array<Array<Array<Array<number>>>>');
    expect(dto).toContain(
      '"items":{"type":"array","minItems":4,"items":{"type":"array","minItems":2,"maxItems":3,"items":{"type":"number"}}}',
    );
  });
  it('generates separate nested write contracts with optional nullable IDs', () => {
    const api = fixture();
    run(api, 'occurrence');
    run(api, 'recurrence');
    run(api, 'when');
    const create = source(api, 'when', 'create-when.dto.ts');
    const response = source(api, 'when', 'when-response.dto.ts');
    expect(create).not.toContain('occurrenceIds');
    expect(create).not.toContain('recurrenceIds');
    expect(create).not.toContain('occurrences:');
    expect(response).toContain(
      'occurrences?: Array<OccurrenceResponseDto | { id: string }>',
    );
    const nested = source(api, 'occurrence', 'nested-occurrence.dto.ts');
    expect(nested).toContain('id?: string | null;');
    expect(nested).toContain('scheduledAt?: string;');
    expect(nested).toContain('whenId?: string;');
    expect(nested).toContain('recurrenceId?: string;');
    expect(nested).not.toContain('recurrence?:');
    expect(nested).toContain('entityType?: "Occurrence";');
    expect(nested).toContain('nullable: true');
    expect(nested).not.toContain('PartialType');
    expect(source(api, 'occurrence', 'create-occurrence.dto.ts')).toContain(
      'id: string;',
    );
  });
  it('uses concrete DTOs for abstract inverse collections without generating a base DTO', () => {
    const api = fixture();
    for (const entity of [
      'occurrence',
      'recurrence',
      'when',
      'where',
      'function',
      'task',
      'measurement',
      'assessment',
      'metric',
    ])
      run(api, entity);
    const nested = source(api, 'metric', 'nested-metric.dto.ts');
    expect(nested).not.toContain('operations?:');
    const response = source(api, 'metric', 'metric-response.dto.ts');
    expect(response).toContain('FunctionResponseDto');
    expect(response).toContain('TaskResponseDto');
    expect(response).not.toContain('OperationResponseDto');
    expect(nested).not.toContain("from './nested-metric.dto.js'");
    expect(nested).not.toContain('extends');
  });
  it('fails before writing when related response DTOs are missing', () => {
    const api = fixture();
    const result = spawnSync(
      process.execPath,
      ['scripts/generate-dto.mjs', 'member', '--skip-format'],
      { cwd: api, encoding: 'utf8' },
    );
    expect(result.status).toBe(1);
    expect(result.stderr).toContain(
      'Required related response DTOs do not exist: RoleResponseDto, PermissionResponseDto',
    );
    expect(existsSync(join(api, 'src/member'))).toBe(false);
  });
  it('generates typed relation DTOs idempotently without a database', () => {
    const api = fixture();
    dependencies(api);
    run(api);
    const create = source(api, 'member', 'create-member.dto.ts');
    const response = source(api, 'member', 'member-response.dto.ts');
    expect(create).toContain('roleIds: Array<string>');
    expect(create).toContain('permissionIds: Array<string>');
    expect(create).not.toContain('\n  roles:');
    expect(response).toContain(
      'roles?: Array<RoleResponseDto | { id: string }>',
    );
    expect(response).toContain(
      'permissions?: Array<PermissionResponseDto | { id: string }>',
    );
    run(api);
    expect(source(api, 'member', 'member-response.dto.ts')).toBe(response);
    expect(source(api, 'member', 'create-member.dto.ts')).toBe(create);
  });
  it('retains inherited fields, requiredness, and intersected ID constraints', () => {
    const api = fixture();
    dependencies(api);
    run(api);
    for (const file of ['create-member.dto.ts', 'member-response.dto.ts']) {
      const dto = source(api, 'member', file);
      expect(dto).toContain('id: string;');
      expect(dto).toContain('entityType: "Member";');
      expect(dto).toContain('entityDocumentationUrl: string;');
      expect(dto).toContain('createdAt: string;');
      expect(dto).toContain('basedOn?: string;');
      expect(dto).toContain('allOf:');
      expect(dto).toContain('^Member/');
      expect(dto).toContain('^[A-Z][A-Za-z0-9]*/');
      expect(dto).toContain('[key: string]: unknown;');
    }
  });
  it('resolves recurrence duration references and retains frequency constraints', () => {
    const api = fixture();
    run(api, 'occurrence');
    run(api, 'recurrence');
    const schema = JSON.parse(
      readFileSync(fixtureSchema(api, 'recurrence'), 'utf8'),
    );
    for (const file of [
      'create-recurrence.dto.ts',
      'recurrence-response.dto.ts',
    ]) {
      const dto = source(api, 'recurrence', file);
      expect(dto).toContain('duration?: string;');
      expect(dto).toContain('frequency: string;');
      expect(dto).toContain(
        `pattern: ${JSON.stringify(schema.$defs.duration.pattern)}`,
      );
      expect(dto).toContain(schema.properties.duration.description);
      expect(dto).toContain('anyOf:');
      expect(dto).toContain(
        '"enum":["hourly","daily","weekly","monthly","yearly"]',
      );
      expect(dto).toContain('"pattern":"^P(?=.*[1-9])"');
      expect(dto).toContain('"allOf":[{"type":"string"');
      expect(dto).not.toContain('#/$defs/');
    }
  });
  it('resolves chained local references in arrays and nested objects', () => {
    const api = fixture();
    const path = fixtureSchema(api, 'recurrence');
    const schema = JSON.parse(readFileSync(path, 'utf8'));
    schema.$defs['duration/value~'] = { $ref: '#/$defs/duration' };
    schema.properties.durations = {
      type: 'array',
      items: { $ref: '#/$defs/duration~1value~0' },
    };
    schema.properties.events = {
      type: 'array',
      items: {
        type: 'object',
        properties: { duration: { $ref: '#/$defs/duration' } },
      },
    };
    writeFileSync(path, JSON.stringify(schema));
    run(api, 'occurrence');
    run(api, 'recurrence');
    const dto = source(api, 'recurrence', 'create-recurrence.dto.ts');
    expect(dto).toContain('durations?: Array<string>;');
    expect(dto).toContain('"properties":{"duration":{"type":"string"');
    expect(dto).not.toContain('#/$defs/');
  });
  it.each([
    [
      'missing',
      { $ref: '#/$defs/missing' },
      'Unknown or unsupported local schema reference',
    ],
    [
      'circular',
      { $ref: '#/$defs/duration' },
      'Circular local schema reference',
    ],
  ])(
    'rejects %s local references before writing',
    (_name, definition, message) => {
      const api = fixture();
      const path = fixtureSchema(api, 'recurrence');
      const schema = JSON.parse(readFileSync(path, 'utf8'));
      schema.$defs.duration = definition;
      writeFileSync(path, JSON.stringify(schema));
      const result = spawnSync(
        process.execPath,
        ['scripts/generate-dto.mjs', 'recurrence', '--skip-format'],
        { cwd: api, encoding: 'utf8' },
      );
      expect(result.status).toBe(1);
      expect(result.stderr).toContain(message);
      expect(existsSync(join(api, 'src/recurrence'))).toBe(false);
    },
  );
  it('inlines shared fields for open expansions without generating an abstract DTO', () => {
    const api = fixture();
    run(api, 'measurement');
    const response = source(api, 'measurement', 'measurement-response.dto.ts');
    expect(response).toContain(
      'sources?: Array<{ id: string; entityType: string;',
    );
    expect(response).not.toContain('EntityResponseDto');
    expect(existsSync(join(api, 'src/entity'))).toBe(false);
    const create = source(api, 'measurement', 'create-measurement.dto.ts');
    expect(create).toContain('sourceIds?: Array<string>');
    expect(create).not.toContain('sources?:');
  });
  it('rejects the abstract base before writing DTOs', () => {
    const api = fixture();
    const result = spawnSync(
      process.execPath,
      ['scripts/generate-dto.mjs', 'entity', '--skip-format'],
      {
        cwd: api,
        encoding: 'utf8',
      },
    );
    expect(result.status).toBe(1);
    expect(result.stderr).toContain('abstract entity schema');
    expect(existsSync(join(api, 'src/entity'))).toBe(false);
  });
  it('converts JSON Schema examples to an OpenAPI example', () => {
    const api = fixture();
    dependencies(api);
    const path = fixtureSchema(api, 'member');
    const schema = JSON.parse(readFileSync(path, 'utf8'));
    schema.properties.name.examples = ['Alice', 'Bob'];
    writeFileSync(path, JSON.stringify(schema));
    run(api);
    expect(source(api, 'member', 'create-member.dto.ts')).toContain(
      'example: "Alice"',
    );
    expect(source(api, 'member', 'create-member.dto.ts')).not.toContain(
      'examples:',
    );
  });
  it('emits object array item schemas', () => {
    const api = fixture();
    const path = fixtureSchema(api, 'geographic-area');
    const schema = JSON.parse(readFileSync(path, 'utf8'));
    schema.properties.polygons.items = {
      type: 'object',
      properties: { name: { type: 'string' } },
      required: ['name'],
    };
    writeFileSync(path, JSON.stringify(schema));
    run(api, 'geographic-area');
    expect(
      source(api, 'geographic-area', 'create-geographic-area.dto.ts'),
    ).toContain(
      'items: {"type":"object","required":["name"],"properties":{"name":{"type":"string"}}}',
    );
  });
});
