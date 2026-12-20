import { describe, expect, it } from 'vitest';
import { isAbstractEntity } from '../scripts/entity-metadata';
import { readEntitySchemas, resolveEntitySchema } from '../scripts/entity-schema';
import { expansionItems } from '../scripts/generate-collection-expansions';

const schemas = readEntitySchemas('src/entities');
const concrete = [...schemas.values()].filter((schema) => !isAbstractEntity(schema));

describe('entity collection contracts', () => {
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
