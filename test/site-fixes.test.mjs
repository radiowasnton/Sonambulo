import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const dir = new URL('../extension/data/site-fixes/', import.meta.url);
const names = JSON.parse(readFileSync(new URL('index.json', dir), 'utf8'));
const files = readdirSync(dir).filter((file) => file.endsWith('.css')).map((file) => file.slice(0, -4));

test('site fixes: the index lists every fix file, sorted, and nothing else', () => {
  assert.deepEqual(names, [...names].sort());
  assert.deepEqual([...names].sort(), files.sort());
});
