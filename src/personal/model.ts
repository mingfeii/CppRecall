import { categories, parseEntry, parseMarkdown, type Entry, type Category, type Standard } from '../model.ts';

export type Snippet = { id: string; title: string; language: string; code: string; tags: string[]; notes: string; sourceId?: string };
export type PersonalData = { version: 1; entries: Entry[]; snippets: Snippet[] };
export const emptyPersonal = (): PersonalData => ({ version: 1, entries: [], snippets: [] });
export const standards: Standard[] = ['C++98', 'C++11', 'C++14', 'C++17', 'C++20', 'C++23'];
export const MAX_BYTES = 4 * 1024 * 1024;
export const newId = (kind: 'user' | 'snippet') => `${kind}-${typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : Array.from(crypto.getRandomValues(new Uint8Array(16)), n => n.toString(16).padStart(2, '0')).join('')}`;
const oneLine = (value: string) => value.trim().replace(/[\r\n]+/g, ' ');
export const splitTags = (value: string) => [...new Set(value.split(/[,，]+/).map(oneLine).filter(Boolean))];
function object(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('预期一个对象。');
  return value as Record<string, unknown>;
}
function str(value: unknown, name: string, max: number, required = true): string {
  if (typeof value !== 'string' || value.length > max || (required && !value.trim())) throw new Error(`${name}为空或超过长度限制（${max}）。`);
  return value;
}
function line(value: unknown, name: string, max: number): string {
  const result = str(value, name, max).trim();
  if (/[\r\n]/.test(result)) throw new Error(`${name}必须为单行。`);
  return result;
}
function stringList(value: unknown, name: string): string[] {
  if (!Array.isArray(value) || value.length > 40) throw new Error(`${name}格式不正确或数量超过 40。`);
  return [...new Set(value.map(v => {
    const item = line(v, name, 100);
    if (item.includes(',')) throw new Error(`${name}中不能包含英文逗号。`);
    return item;
  }))];
}
function id(value: unknown, prefix: string): string {
  const result = line(value, 'ID', 120);
  if (!result.startsWith(prefix) || !/^[a-z0-9][a-z0-9-]*$/.test(result)) throw new Error(`无效 ID：${result}`);
  return result;
}
export function validateEntry(value: unknown): Entry {
  const v = object(value);
  const entryId = id(v.id, 'user-');
  const category = line(v.category, '分类', 60) as Category;
  const standard = line(v.standard, '标准', 20) as Standard;
  if (!categories.includes(category) || !standards.includes(standard)) throw new Error('无效的分类或 C++ 标准。');
  const body = str(v.body, 'Markdown 正文', 160000).trim();
  parseMarkdown(body); // Reject unclosed code fences before preview, storage or import.
  const tags = stringList(v.tags, '标签');
  if (!tags.length) throw new Error('至少填写一个标签。');
  const related = stringList(v.related, '关联条目').filter(link => link !== entryId);
  if (related.some(link => !/^[a-z0-9][a-z0-9-]*$/.test(link))) throw new Error('关联条目 ID 格式无效。');
  return { id: entryId, title: line(v.title, '标题', 120), category, standard,
    summary: line(v.summary, '摘要', 300), tags, related, body };
}
export function validateSnippet(value: unknown): Snippet {
  const v = object(value);
  const language = line(v.language, '语言', 25);
  if (!/^[\w+#.-]+$/.test(language)) throw new Error('语言标识无效。');
  const sourceId = v.sourceId === undefined ? undefined : line(v.sourceId, '来源 ID', 120);
  return { id: id(v.id, 'snippet-'), title: line(v.title, '片段标题', 120), language,
    code: str(v.code, '代码', 160000), tags: stringList(v.tags, '标签'), notes: str(v.notes, '备注', 20000, false), sourceId };
}
export function validatePersonal(value: unknown): PersonalData {
  const v = object(value);
  if (v.version !== 1 || !Array.isArray(v.entries) || !Array.isArray(v.snippets)) throw new Error('不是受支持的 CppRecall v1 知识库备份。');
  if (v.entries.length > 1000 || v.snippets.length > 1000) throw new Error('个人条目或片段数量超过 1000。');
  const entries = v.entries.map(validateEntry);
  const snippets = v.snippets.map(validateSnippet);
  if (new Set(entries.map(e => e.id)).size !== entries.length || new Set(snippets.map(s => s.id)).size !== snippets.length)
    throw new Error('备份内存在重复 ID。');
  const result: PersonalData = { version: 1, entries, snippets };
  if (new TextEncoder().encode(JSON.stringify(result)).length > MAX_BYTES) throw new Error('个人知识库超过 4 MiB，请导出并精简内容。');
  return result;
}
export function entryMarkdown(entry: Entry): string {
  return ['---', `id: ${entry.id}`, `title: ${entry.title}`, `category: ${entry.category}`, `standard: ${entry.standard}`,
    `summary: ${entry.summary}`, `tags: ${entry.tags.join(', ')}`, `related: ${entry.related.join(', ')}`, '---', '', entry.body, ''].join('\n');
}
function slug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80);
}
function stableHash(value: string): string {
  let result = 2166136261;
  for (let i = 0; i < value.length; i++) result = Math.imul(result ^ value.charCodeAt(i), 16777619);
  return (result >>> 0).toString(16);
}
export function importMarkdown(source: string, filename: string): Entry {
  const text = source.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').trim();
  if (text.startsWith('---\n')) {
    const entry = parseEntry(text, filename);
    const originalId = entry.id;
    return validateEntry({ ...entry, id: originalId.startsWith('user-') ? originalId : `user-${originalId}` });
  }
  if (!text) throw new Error(`${filename} 内容为空。`);
  const name = filename.replace(/\.(md|markdown)$/i, '');
  const title = text.match(/^#\s+(.+)$/m)?.[1] ?? name;
  // Plain Markdown has no metadata, so choose editable defaults.
  return validateEntry({ id: `user-${slug(name) || 'note'}-${stableHash(name)}`,
    title: title.trim().slice(0, 120), category: '工程实践', standard: 'C++11',
    summary: '从 Markdown 导入的个人笔记', tags: ['笔记'], related: [], body: text });
}
export type ImportFile = { name: string; text: string };
export function prepareImport(files: ImportFile[], existing: PersonalData) {
  const entries = [...existing.entries], snippets = [...existing.snippets];
  const existingEntries = new Set(entries.map(e => e.id));
  const existingSnippets = new Set(snippets.map(s => s.id));
  const skipped: string[] = [];
  let entryCount = 0, snippetCount = 0;
  for (const file of files) {
    if (new TextEncoder().encode(file.text).length > MAX_BYTES) throw new Error(`${file.name} 超过 4 MiB。`);
    const incoming = /\.json$/i.test(file.name) ? validatePersonal(JSON.parse(file.text.replace(/^\uFEFF/, ''))) :
      /\.(md|markdown)$/i.test(file.name) ? { ...emptyPersonal(), entries: [importMarkdown(file.text, file.name)] } : null;
    if (!incoming) throw new Error(`不支持的文件：${file.name}`);
    for (const entry of incoming.entries) {
      if (existingEntries.has(entry.id)) { skipped.push(entry.title); continue; }
      existingEntries.add(entry.id); entries.push(entry); entryCount++;
    }
    for (const snippet of incoming.snippets) {
      if (existingSnippets.has(snippet.id)) { skipped.push(snippet.title); continue; }
      existingSnippets.add(snippet.id); snippets.push(snippet); snippetCount++;
    }
  }
  return { data: validatePersonal({ version: 1, entries, snippets }), entryCount, snippetCount, skipped };
}
export function searchSnippets(snippets: Snippet[], query: string): Snippet[] {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return snippets.filter(s => words.every(word => [s.title, s.language, s.code, s.notes, ...s.tags].join(' ').toLowerCase().includes(word)));
}
