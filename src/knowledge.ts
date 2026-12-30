/// <reference types="vite/client" />
import { categories, parseEntry, validateLibrary } from './model';

const files = import.meta.glob<string>('../knowledge/**/*.md', { eager: true, query: '?raw', import: 'default' });
export const entries = Object.entries(files).map(([path, source]) => parseEntry(source, path))
  .sort((a, b) => categories.indexOf(a.category) - categories.indexOf(b.category) || a.title.localeCompare(b.title, 'zh-CN'));
validateLibrary(entries);
