import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { parseEntry, parseMarkdown, searchEntries, validateLibrary, categories } from '../src/model.ts';

const directory = new URL('../knowledge/', import.meta.url);
const entries = readdirSync(directory).filter(f => f.endsWith('.md'))
  .map(f => parseEntry(readFileSync(new URL(f, directory), 'utf8'), f));

test('knowledge corpus is valid and covers all categories', () => {
  assert.ok(entries.length >= 156);
  validateLibrary(entries);
  for (const category of categories) assert.ok(entries.some(e => e.category === category), category);
  for (const entry of entries) {
    const blocks = parseMarkdown(entry.body);
    assert.ok(blocks.some(b => b.kind === 'code' && b.language === 'cpp' && /\bint\s+main\s*\(/.test(b.text)), `${entry.id}: standalone example`);
    assert.ok(blocks.some(b => b.kind === 'code' && b.language === 'text'), `${entry.id}: expected output`);
  }
});
test('search ranks title and tags above incidental body matches', () => {
  assert.equal(searchEntries(entries, 'vector')[0]?.id, 'vector');
  assert.equal(searchEntries(entries, 'std::vector')[0]?.id, 'vector');
  assert.equal(searchEntries(entries, '广度优先')[0]?.id, 'bfs');
  assert.equal(searchEntries(entries, 'FIFO 环形')[0]?.id, 'ring-buffer');
  assert.equal(searchEntries(entries, 'UNIQUE_PTR')[0]?.id, 'smart-pointers');
  assert.equal(searchEntries(entries, 'raw10-unpack')[0]?.id, 'raw10-unpack');
  assert.equal(searchEntries(entries, 'std::atomic')[0]?.id, 'atomic');
  assert.equal(searchEntries(entries, 'Fenwick Tree')[0]?.id, 'fenwick-tree');
  assert.equal(searchEntries(entries, 'totally-unknown-term').length, 0);
  assert.equal(searchEntries(entries, '  ').length, entries.length);
});
test('front matter rejects malformed and duplicate entries', () => {
  assert.throws(() => parseEntry('invalid'));
  assert.throws(() => validateLibrary([entries[0], entries[0]]));
  assert.throws(() => validateLibrary([{ ...entries[0], related: ['not-an-entry'] }]));
});
test('Markdown keeps code literal and supports lists, tables, and quotes', () => {
  const blocks = parseMarkdown('## Header\n\nText\n\n- first\n- second\n\n```cpp\nstd::vector<int> x;\n```\n\n> Note\n\n| A | B |\n| --- | --- |\n| 1 | 2 |');
  assert.deepEqual(blocks.map(b => b.kind), ['heading', 'paragraph', 'list', 'code', 'quote', 'table']);
  assert.deepEqual(blocks[3], { kind: 'code', language: 'cpp', text: 'std::vector<int> x;' });
  assert.throws(() => parseMarkdown('```cpp\nint main() {}'));
});
