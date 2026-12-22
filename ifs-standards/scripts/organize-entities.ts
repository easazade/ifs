import { lstatSync, readFileSync, renameSync } from 'node:fs';
import { basename, dirname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isAbstractEntity } from './entity-metadata';
import { entitySchemaPaths } from './entity-schema';

type Relations = Record<string, { type: string; property?: string }[]>;

export function organizeEntities(root: string, relations: Relations): number {
  const folders = new Map<string, string>();
  const polymorphicFields = new Map<string, Set<string>>();
  const owners = new Map<string, Set<string>>();
  for (const [name, path] of entitySchemaPaths(root)) {
    const schema = JSON.parse(readFileSync(path, 'utf8'));
    const title = schema.title || name;
    if (basename(dirname(path)) !== name || folders.has(title))
      throw new Error(`Invalid entity folder or duplicate title: ${path}`);
    folders.set(title, dirname(path));
    // A mixed list of possible targets doesn't imply ownership of each target type.
    const fields = schema.properties ?? {};
    polymorphicFields.set(
      title,
      new Set(Object.keys(fields).filter((key) => fields[key]['x-ifs-inverse-key'] || fields[key].items?.oneOf))
    );
    if (!isAbstractEntity(schema)) owners.set(title, new Set());
  }
  for (const [source, edges] of Object.entries(relations)) {
    if (!owners.has(source)) throw new Error(`Unknown relation source: ${source}`);
    for (const { type, property } of edges) {
      if (property && polymorphicFields.get(source)?.has(property)) continue;
      const users = owners.get(type);
      if (!users) throw new Error(`Unknown relation target: ${type}`);
      if (source !== type) users.add(source);
    }
  }
  for (const title of owners.keys()) {
    if (!Object.hasOwn(relations, title)) throw new Error(`Missing relations for ${title}`);
  }

  // Plan parents before children, detecting cycles before moving anything.
  const targets = new Map<string, string>();
  const visiting = new Set<string>();
  function plan(title: string): string {
    const existing = targets.get(title);
    if (existing) return existing;
    if (visiting.has(title)) throw new Error(`Circular entity ownership: ${title}`);
    visiting.add(title);
    const users = [...(owners.get(title) ?? [])];
    const parent = users.length === 1 ? plan(users[0]!) : root;
    const target = join(parent, basename(folders.get(title)!));
    targets.set(title, target);
    visiting.delete(title);
    return target;
  }
  for (const title of folders.keys()) plan(title);

  const moves: [string, string][] = [];
  try {
    for (const [title, target] of targets) {
      const source = folders.get(title)!;
      if (source === target) continue;
      if (lstatSync(target, { throwIfNoEntry: false })) throw new Error(`Refusing to overwrite ${target}`);
      renameSync(source, target);
      moves.push([source, target]);
      // A whole directory move also carries its existing children and supporting files.
      for (const [child, path] of folders) {
        if (path.startsWith(source + sep)) folders.set(child, target + path.slice(source.length));
      }
    }
  } catch (error) {
    for (const [source, target] of moves.reverse()) renameSync(target, source);
    throw error;
  }
  return moves.length;
}

const script = fileURLToPath(import.meta.url);
if (process.argv[1] && resolve(process.argv[1]) === script) {
  const relations = JSON.parse(readFileSync(join(dirname(script), 'entity-relations.json'), 'utf8'));
  const count = organizeEntities(join(dirname(script), '../src/entities'), relations);
  console.log(`Moved ${count} entity folders.`);
}
