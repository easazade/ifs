import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { format, resolveConfig } from 'prettier';
import { isAbstractEntity } from './entity-metadata';
import { concreteDescendants, entitySchemaPaths, inverseKey, type EntitySchema } from './entity-schema';

const anyType = '^[A-Z][A-Za-z0-9]*/[^/\\s]+$';

export function expansionItems(pattern: string, targets: Map<string, string>) {
  // Validate common fields without making the abstract base a relation endpoint.
  if (pattern === anyType) return { $ref: 'https://ifs-standards.org/v0.1/schemas/entities/entity.schema.json' };
  const suffix = '/[^/\\s]+$';
  const prefix = pattern.slice(0, -suffix.length);
  if (
    !pattern.endsWith(suffix) ||
    !/^\^(?:[A-Z][A-Za-z0-9]*|\([A-Z][A-Za-z0-9]*(?:\|[A-Z][A-Za-z0-9]*)+\))$/.test(prefix)
  ) {
    throw new Error(`Unsupported collection ID pattern: ${pattern}`);
  }
  const types = prefix.slice(1).replace(/[()]/g, '').split('|');
  if (new Set(types).size !== types.length) throw new Error(`Duplicate collection target: ${pattern}`);
  const refs = types.map((type) => {
    const $ref = targets.get(type);
    if (!$ref) throw new Error(`Unknown collection target: ${type}`);
    return { $ref };
  });
  return refs.length === 1 ? refs[0]! : { oneOf: refs };
}

export async function generateCollectionExpansions(root: string) {
  const targets = new Map<string, string>();
  const files = [...entitySchemaPaths(root).values()].map((path) => {
    const original = readFileSync(path, 'utf8');
    const schema = JSON.parse(original);
    if (!isAbstractEntity(schema)) {
      const type = schema.properties.entityType.const.replace(/[^A-Za-z0-9]/g, '');
      if (!schema.$id || targets.has(type)) throw new Error(`Invalid or duplicate collection target: ${path}`);
      targets.set(type, schema.$id);
    }
    return { path, original, schema };
  });
  const schemas = new Map(files.map(({ schema }) => [schema.$id, schema]));
  const outputs = [];
  for (const { path, original, schema } of files) {
    const fields = schema.properties ?? {};
    let generated = false;
    const pending = new Set(Object.keys(fields).filter((name) => fields[name].items?.['x-ifs-id']));
    for (const name of Object.keys(fields)) {
      const field = fields[name];
      const idName = field['x-ifs-expands'];
      if (inverseKey(schema, name, schemas)) {
        const child = schemas.get(field.items.$ref);
        if (isAbstractEntity(child)) {
          // Keep the abstract reference as the source, but allow only concrete descendants.
          field.items.oneOf = concreteDescendants(child, schemas).map(({ $id }) => ({ $ref: $id }));
          generated = true;
        }
        continue;
      }
      if (!idName) {
        if (field.items?.$ref || field.items?.oneOf?.some((item: EntitySchema) => item.$ref)) {
          throw new Error(`Missing x-ifs-expands for ${name} in ${path}`);
        }
        continue;
      }
      const ids = fields[idName];
      if (
        !pending.delete(idName) ||
        ids.type !== 'array' ||
        !ids.uniqueItems ||
        ids.readOnly ||
        ids.items.type !== 'string' ||
        typeof ids.items.pattern !== 'string' ||
        field.type !== 'array' ||
        !field.readOnly ||
        schema.required?.includes(name)
      ) {
        throw new Error(`Invalid collection pair ${idName}/${name} in ${path}`);
      }
      field.items = expansionItems(ids.items.pattern, targets);
      generated = true;
    }
    if (pending.size) throw new Error(`Missing expansions for ${[...pending].join(', ')} in ${path}`);
    if (generated) {
      const output = await format(JSON.stringify(schema), { ...(await resolveConfig(path)), filepath: path });
      if (original !== output) outputs.push({ path, output });
    }
  }
  for (const { path, output } of outputs) writeFileSync(path, output);
}

const script = fileURLToPath(import.meta.url);
if (process.argv[1] && resolve(process.argv[1]) === script) {
  await generateCollectionExpansions(join(dirname(script), '../src/entities'));
}
