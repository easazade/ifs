import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { entitySchemaPaths } from '../scripts/entity-schema';
import type { AnySchema } from 'ajv';
import { createAjv } from './utils/createAjv';

const ENTITIES_DIR = 'src/entities';

describe('entity schemas', () => {
  for (const [entityName, schemaPath] of entitySchemaPaths(ENTITIES_DIR)) {
    const schema = JSON.parse(readFileSync(schemaPath, 'utf8')) as AnySchema;

    it(`${entityName} allows additional properties`, () => {
      expect(schema).toHaveProperty('additionalProperties', true);
    });

    it(`${entityName} schema compiles`, () => {
      const validate = createAjv().getSchema((schema as { $id: string }).$id);

      expect(validate).toBeInstanceOf(Function);
      expect(typeof validate).toBe('function');
    });
  }
});
