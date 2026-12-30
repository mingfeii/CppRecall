import { sortDemos, binaryDemo, graphDemos } from './algorithms.ts';
import { structureDemos } from './structures.ts';
import { advancedDemos } from './advanced.ts';
import type { Demo, DemoId } from './model.ts';

export const demos: Demo[] = [...sortDemos, binaryDemo, ...graphDemos, ...structureDemos, ...advancedDemos];
const lookup = new Map(demos.map(demo => [demo.id, demo]));
const mapping: Record<string, DemoId[]> = {
  sort: ['bubble', 'insertion', 'quick'],
  'bubble-sort': ['bubble'],
  'insertion-sort': ['insertion'],
  'quick-sort': ['quick'],
  'binary-search': ['binary'],
  bfs: ['bfs'],
  dfs: ['dfs'],
  vector: ['array'],
  'queue-stack': ['queue', 'stack'],
  'ring-buffer': ['ring'],
  'linked-list': ['linked-list'],
  'binary-tree': ['binary-tree'],
  'hash-table': ['hash-table'],
  'dynamic-programming': ['dp'],
};
export function demosFor(entryId: string): Demo[] { return (mapping[entryId] ?? []).map(id => lookup.get(id)!); }
export function hasDemo(entryId: string): boolean { return Boolean(mapping[entryId]?.length); }
