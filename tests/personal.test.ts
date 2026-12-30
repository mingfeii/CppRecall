import { test } from 'node:test';
import assert from 'node:assert/strict';
import { emptyPersonal, entryMarkdown, importMarkdown, prepareImport, validateEntry, validatePersonal, validateSnippet, searchSnippets } from '../src/personal/model.ts';
const note = { id: 'user-test', title: 'DMA 笔记', category: '工程实践', standard: 'C++17', summary: '传输缓冲', tags: ['DMA','buffer'], related: ['vector'], body: '## 示例\n\n```cpp\nint main() {}\n```' };
const snippet = { id: 'snippet-test', title: 'RAW buffer', language: 'cpp', code: 'std::vector<int> a;', tags: ['buffer'], notes: '图像行缓存', sourceId: 'user-test' };
test('personal notes and snippets validate and survive JSON/Markdown round trips', () => {
  const e = validateEntry(note);
  const s = validateSnippet(snippet);
  const backup = validatePersonal({ version: 1, entries: [e], snippets: [s] });
  assert.deepEqual(validatePersonal(JSON.parse(JSON.stringify(backup))), backup);
  assert.deepEqual(importMarkdown(entryMarkdown(e), 'note.md'), e);
  assert.deepEqual(searchSnippets([s], 'RAW 缓存'), [s]);
});
test('imports are non-destructive, namespaced, deduplicated and transactional', () => {
  const existing = validatePersonal({ version: 1, entries: [note], snippets: [snippet] });
  const copy = entryMarkdown(validateEntry(note)).replace('id: user-test', 'id: vector');
  const result = prepareImport([{ name: 'vector.md', text: copy }, { name: 'backup.json', text: JSON.stringify(existing) }], existing);
  assert.equal(result.entryCount, 1); assert.equal(result.skipped.length, 2);
  assert.equal(result.data.entries[1].id, 'user-vector');
  assert.equal(existing.entries.length, 1);
  assert.throws(() => prepareImport([{ name: 'x.md', text: '# valid\ncontent' }, { name: 'bad.json', text: 'invalid' }], existing));
  assert.equal(existing.entries.length, 1);
});
test('plain Chinese Markdown import receives stable IDs and allows text-only notes', () => {
  const file = { name: '工作笔记.markdown', text: '# FPGA 笔记\n本文不含示例代码。' };
  const first = prepareImport([file], emptyPersonal());
  const second = prepareImport([file], first.data);
  assert.equal(first.entryCount, 1); assert.equal(second.entryCount, 0); assert.equal(second.skipped.length, 1);
});
test('invalid data is rejected without replacing a valid backup', () => {
  assert.throws(() => validateEntry({ ...note, id: 'vector' }));
  assert.throws(() => validateEntry({ ...note, title: 'line\nline' }));
  assert.throws(() => validateEntry({ ...note, body: '```cpp\nint x;' }));
  assert.throws(() => validatePersonal({ version: 2, entries: [], snippets: [] }));
  assert.throws(() => validatePersonal({ version: 1, entries: [note, note], snippets: [] }));
  assert.throws(() => validateSnippet({ ...snippet, code: '' }));
});
