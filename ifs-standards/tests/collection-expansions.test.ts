import { describe, expect, it } from 'vitest';
import { isAbstractEntity } from '../scripts/entity-metadata';
import { inverseKey, readEntitySchemas, resolveEntitySchema } from '../scripts/entity-schema';
import { expansionItems } from '../scripts/generate-collection-expansions';

const schemas = readEntitySchemas('src/entities');
const concrete = [...schemas.values()].filter((schema) => !isAbstractEntity(schema));

describe('entity collection contracts', () => {
  it.each([
    ['When', 'occurrences', 'Occurrence', 'whenId', true],
    ['When', 'recurrences', 'Recurrence', 'whenId', true],
    ['Recurrence', 'occurrences', 'Occurrence', 'recurrenceId', false],
    ['Decision', 'votes', 'Vote', 'decisionId', true],
    ['Scope', 'childScopes', 'Scope', 'parentScopeId', false],
    ['Change', 'changeItems', 'ChangeItem', 'changeId', true],
    ['Change', 'comments', 'Comment', 'changeId', false],
    ['Change', 'reviewComments', 'ReviewComment', 'changeId', true],
    ['Metric', 'measurements', 'Measurement', 'subjectId', true],
    ['Metric', 'assessments', 'Assessment', 'subjectId', true],
  ] as const)('%s.%s derives from %s.%s', (type, name, target, key, required) => {
    const parent = concrete.find((schema) => schema.title === type)!;
    const child = concrete.find((schema) => schema.title === target)!;
    expect(inverseKey(parent, name, schemas)).toBe(key);
    expect(parent.properties![name]).toMatchObject({ readOnly: true, items: { $ref: child.$id } });
    expect(parent.properties).not.toHaveProperty(`${name.slice(0, -1)}Ids`);
    expect(resolveEntitySchema(child, schemas).required!.includes(key)).toBe(required);
    const missing = new Map(schemas);
    missing.delete(child.$id!);
    expect(() => inverseKey(parent, name, missing)).toThrow('Invalid inverse');
  });

  it('restricts metric operations to concrete descendants with inherited target IDs', () => {
    const metric = concrete.find((schema) => schema.title === 'Metric')!;
    const operation = [...schemas.values()].find((schema) => schema.title === 'Operation')!;
    expect(inverseKey(metric, 'operations', schemas)).toBe('targetId');
    const refs = ['Function', 'Task'].map((type) => {
      const child = concrete.find((schema) => schema.title === type)!;
      const effective = resolveEntitySchema(child, schemas);
      expect(effective.required).toContain('targetId');
      expect(effective.properties?.purpose).toEqual(expect.objectContaining({ type: 'string' }));
      return { $ref: child.$id };
    });
    expect(metric.properties?.operations).toMatchObject({
      readOnly: true,
      items: { $ref: operation.$id, oneOf: refs },
    });
  });

  it('rejects missing, non-ID and conflicting inverse keys', () => {
    const metric = concrete.find((schema) => schema.title === 'Metric')!;
    for (const patch of [
      { 'x-ifs-inverse-key': 'metricId' },
      { 'x-ifs-inverse-key': 'status' },
      { 'x-ifs-expands': 'subjectIds' },
      { readOnly: false },
    ]) {
      const changed = structuredClone(metric);
      Object.assign(changed.properties!.measurements!, patch);
      expect(() => inverseKey(changed, 'measurements', schemas)).toThrow('Invalid inverse');
    }
  });

  for (const schema of concrete) {
    const { properties = {}, required = [] } = resolveEntitySchema(schema, schemas);
    for (const [name, ids] of Object.entries(properties)) {
      if (typeof ids !== 'object' || !name.endsWith('Ids')) continue;
      it(`${schema.title}.${name} has exactly one matching optional expansion`, () => {
        expect(ids).toMatchObject({ type: 'array', uniqueItems: true, items: { type: 'string', 'x-ifs-id': true } });
        expect(ids.readOnly).not.toBe(true);
        const pairs = Object.entries(properties).filter(
          ([, field]) => typeof field === 'object' && 'x-ifs-expands' in field && field['x-ifs-expands'] === name
        );
        expect(pairs).toHaveLength(1);
        const [expandedName, expanded] = pairs[0]!;
        expect(required).not.toContain(expandedName);
        expect(expanded).toMatchObject({ type: 'array', readOnly: true });
        const pattern = new RegExp((ids.items as { pattern: string }).pattern);
        if (pattern.test('UnregisteredType/id')) {
          expect(expanded).toHaveProperty('items', {
            $ref: 'https://ifs-standards.org/v0.1/schemas/entities/entity.schema.json',
          });
          return;
        }
        const refs = concrete
          .filter((target) => pattern.test(`${target.title!.replace(/[^A-Za-z0-9]/g, '')}/id`))
          .map((target) => ({ $ref: target.$id }));
        expect(refs.length).toBeGreaterThan(0);
        if (refs.length === 1) expect(expanded).toHaveProperty('items', refs[0]);
        else {
          expect(expanded).toHaveProperty('items.oneOf', expect.arrayContaining(refs));
          expect(expanded).toHaveProperty('items.oneOf.length', refs.length);
        }
      });
    }
  }

  it('keeps open collections generic and explicit unions restricted as types are added', () => {
    const targets = new Map([
      ['Member', 'member'],
      ['Group', 'group'],
    ]);
    const wildcard = '^[A-Z][A-Za-z0-9]*/[^/\\s]+$';
    const union = '^(Member|Group)/[^/\\s]+$';
    const before = expansionItems(union, targets);
    targets.set('Organization', 'organization');
    expect(expansionItems(wildcard, targets)).toEqual({
      $ref: 'https://ifs-standards.org/v0.1/schemas/entities/entity.schema.json',
    });
    expect(expansionItems(union, targets)).toEqual(before);
    targets.delete('Member');
    expect(() => expansionItems(union, targets)).toThrow('Unknown collection target: Member');
  });
});
