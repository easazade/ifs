import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, expect, it } from 'vitest';
import { organizeEntities } from '../scripts/organize-entities';

let root: string;
beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'ifs-organize-'));
  for (const name of ['a', 'b', 'c', 'd']) {
    mkdirSync(join(root, name));
    writeFileSync(join(root, name, `${name}.schema.json`), JSON.stringify({ title: name.toUpperCase() }));
  }
});
afterEach(() => rmSync(root, { recursive: true, force: true }));

const relations = { A: [{ type: 'B' }, { type: 'B' }], B: [{ type: 'C' }], C: [], D: [{ type: 'D' }] };

it('nests by distinct owner and promotes a shared subtree without losing supporting files', () => {
  writeFileSync(join(root, 'c/notes.md'), 'notes');
  expect(organizeEntities(root, relations)).toBe(2);
  expect(readFileSync(join(root, 'a/b/c/notes.md'), 'utf8')).toBe('notes');
  expect(organizeEntities(root, relations)).toBe(0);
  expect(organizeEntities(root, { ...relations, D: [{ type: 'B' }] })).toBe(1);
  expect(readFileSync(join(root, 'b/c/notes.md'), 'utf8')).toBe('notes');
  expect(organizeEntities(root, { ...relations, A: [], D: [{ type: 'B' }] })).toBe(1);
  expect(existsSync(join(root, 'd/b/c/c.schema.json'))).toBe(true);
});

it('rejects cycles and incomplete metadata before moving folders', () => {
  expect(() => organizeEntities(root, { ...relations, C: [{ type: 'A' }] })).toThrow(/Circular/);
  expect(() => organizeEntities(root, { A: [] })).toThrow(/Missing relations/);
  expect(existsSync(join(root, 'b/b.schema.json'))).toBe(true);
});

it('rolls back earlier moves instead of replacing an occupied folder', () => {
  mkdirSync(join(root, 'b/c'));
  expect(() => organizeEntities(root, relations)).toThrow(/overwrite/);
  expect(existsSync(join(root, 'b/b.schema.json'))).toBe(true);
  expect(existsSync(join(root, 'c/c.schema.json'))).toBe(true);
});
