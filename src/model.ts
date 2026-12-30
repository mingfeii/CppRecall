export const categories = ['语言基础', '面向对象', '现代 C++', '字符串与 I/O', 'STL 容器', 'STL 算法', '数据结构', '并发编程', '数值计算', '工程实践'] as const;
export type Category = typeof categories[number];
export type Standard = 'C++98' | 'C++11' | 'C++14' | 'C++17' | 'C++20' | 'C++23';
export type Entry = {
  id: string; title: string; category: Category; standard: Standard;
  summary: string; tags: string[]; related: string[]; body: string;
};
export type Block =
  | { kind: 'heading'; level: number; text: string }
  | { kind: 'paragraph'; text: string }
  | { kind: 'list'; ordered: boolean; items: string[] }
  | { kind: 'quote'; text: string }
  | { kind: 'code'; language: string; text: string }
  | { kind: 'table'; headers: string[]; rows: string[][] };

const standards = ['C++98', 'C++11', 'C++14', 'C++17', 'C++20', 'C++23'];

// A deliberately small front-matter format: one key/value per line, comma-separated arrays.
export function parseEntry(source: string, filename = 'entry'): Entry {
  const match = source.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`${filename}: missing front matter`);
  const meta: Record<string, string> = {};
  for (const line of match[1].split('\n')) {
    const i = line.indexOf(':');
    if (i < 1) throw new Error(`${filename}: invalid metadata: ${line}`);
    const key = line.slice(0, i).trim();
    if (Object.hasOwn(meta, key)) throw new Error(`${filename}: duplicate metadata: ${key}`);
    meta[key] = line.slice(i + 1).trim();
  }
  for (const key of ['id', 'title', 'category', 'standard', 'summary', 'tags']) {
    if (!meta[key]) throw new Error(`${filename}: missing ${key}`);
  }
  if (!/^[a-z0-9][a-z0-9-]*$/.test(meta.id)) throw new Error(`${filename}: invalid id`);
  if (!categories.includes(meta.category as Category)) throw new Error(`${filename}: invalid category`);
  if (!standards.includes(meta.standard)) throw new Error(`${filename}: invalid standard`);
  const split = (value = '') => value.split(',').map(v => v.trim()).filter(Boolean);
  return { id: meta.id, title: meta.title, category: meta.category as Category,
    standard: meta.standard as Standard, summary: meta.summary, tags: split(meta.tags),
    related: split(meta.related), body: match[2].trim() };
}

export function validateLibrary(entries: Entry[]): void {
  const ids = new Set<string>();
  for (const entry of entries) {
    if (ids.has(entry.id)) throw new Error(`Duplicate entry: ${entry.id}`);
    ids.add(entry.id);
    if (!entry.body || !parseMarkdown(entry.body).some(b => b.kind === 'code')) {
      throw new Error(`${entry.id}: expected a code example`);
    }
  }
  for (const entry of entries) for (const id of entry.related) {
    if (!ids.has(id) || id === entry.id) throw new Error(`${entry.id}: invalid related entry ${id}`);
  }
}

export function searchEntries(entries: Entry[], query: string): Entry[] {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [...entries];
  const scores = entries.map((entry, index) => {
    const fields = [entry.title, entry.tags.join(' '), entry.id, entry.summary,
      entry.category, entry.standard, entry.body].map(s => s.toLowerCase());
    const weights = [12, 10, 8, 5, 3, 2, 1];
    let score = 0;
    for (const word of words) {
      let best = 0;
      fields.forEach((field, i) => { if (field.includes(word)) best = Math.max(best, weights[i]); });
      if (!best) return { entry, score: 0, index };
      score += best;
    }
    const exact = query.trim().toLowerCase();
    if (fields[0].includes(exact)) score += 20;
    if (fields[0] === exact || fields[2] === exact) score += 40;
    return { entry, score, index };
  });
  return scores.filter(s => s.score > 0).sort((a, b) => b.score - a.score || a.index - b.index).map(s => s.entry);
}

export function parseMarkdown(source: string): Block[] {
  const lines = source.replace(/\r\n/g, '\n').split('\n');
  const blocks: Block[] = [];
  const fence = /^\s*```([^\s]*)\s*$/;
  const heading = /^(#{1,6})\s+(.+)$/;
  const list = /^(\s*)([-*]|\d+\.)\s+(.+)$/;
  const cells = (line: string) => line.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
  const isTable = (i: number) => lines[i]?.includes('|') && /^\s*\|?\s*:?-{3,}/.test(lines[i + 1] ?? '');
  for (let i = 0; i < lines.length;) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    const f = line.match(fence);
    const h = line.match(heading);
    const l = line.match(list);
    if (f) {
      const code: string[] = [];
      i++;
      while (i < lines.length && !/^\s*```\s*$/.test(lines[i])) code.push(lines[i++]);
      if (i === lines.length) throw new Error('Unclosed Markdown code fence');
      i++;
      blocks.push({ kind: 'code', language: f[1] || 'text', text: code.join('\n') });
    } else if (h) {
      blocks.push({ kind: 'heading', level: h[1].length, text: h[2] }); i++;
    } else if (isTable(i)) {
      const headers = cells(line); const rows: string[][] = []; i += 2;
      while (i < lines.length && lines[i].trim() && lines[i].includes('|')) rows.push(cells(lines[i++]));
      blocks.push({ kind: 'table', headers, rows });
    } else if (l) {
      const ordered = /\d/.test(l[2]); const items: string[] = [];
      while (i < lines.length) {
        const m = lines[i].match(list);
        if (!m || /\d/.test(m[2]) !== ordered) break;
        items.push(m[3]); i++;
      }
      blocks.push({ kind: 'list', ordered, items });
    } else if (line.startsWith('>')) {
      const quote: string[] = [];
      while (i < lines.length && lines[i].startsWith('>')) quote.push(lines[i++].replace(/^>\s?/, ''));
      blocks.push({ kind: 'quote', text: quote.join(' ') });
    } else {
      const paragraph = [line]; i++;
      while (i < lines.length && lines[i].trim() && !fence.test(lines[i]) && !heading.test(lines[i])
        && !list.test(lines[i]) && !lines[i].startsWith('>') && !isTable(i)) paragraph.push(lines[i++]);
      blocks.push({ kind: 'paragraph', text: paragraph.join(' ') });
    }
  }
  return blocks;
}
