export type DemoId = 'bubble' | 'insertion' | 'quick' | 'binary' | 'bfs' | 'dfs' | 'array' | 'stack' | 'queue' | 'ring' | 'linked-list' | 'binary-tree' | 'hash-table' | 'dp';
export type Tone = 'active' | 'compare' | 'done' | 'muted' | 'pivot';
export type Marker = { index: number; label: string; tone: Tone };
export type ArrayScene = {
  kind: 'array'; values: (number | null)[]; markers: Marker[]; sorted?: number[];
  range?: [number, number]; bars?: boolean; head?: number; tail?: number; linked?: boolean;
};
export type GraphScene = {
  kind: 'graph'; count: number; edges: [number, number][]; visited: number[];
  frontier: number[]; order: number[]; current?: number; edge?: [number, number];
  distances?: number[]; traversal: 'BFS' | 'DFS' | 'TREE';
  positions?: [number, number][]; labels?: string[];
};
export type Frame = { line: number; message: string; scene: ArrayScene | GraphScene; facts: [string, string][] };
export type DemoInput = { values: string; target: string; vertices: string; edges: string; start: string; capacity: string; operations: string };
export type Demo = {
  id: DemoId; name: string; description: string; complexity: string;
  fields: (keyof DemoInput)[]; defaults: DemoInput; code: string[];
  run: (input: DemoInput) => Frame[];
};
export const defaults: DemoInput = {
  values: '7, 2, 9, 4, 1, 5', target: '4', vertices: '7',
  edges: '0-1, 0-2, 1-3, 1-4, 2-5, 4-6, 5-6', start: '0',
  capacity: '4', operations: 'push 10, push 20, push 30, pop, push 40, push 50, push 60, pop, pop',
};
export function integer(text: string, label: string, min: number, max: number): number {
  const value = text.trim();
  if (!/^-?\d+$/.test(value) || !Number.isSafeInteger(Number(value)) || Number(value) < min || Number(value) > max)
    throw new Error(`${label}需要是 ${min}～${max} 的整数。`);
  return Number(value);
}
export function parseValues(text: string, allowEmpty = false): number[] {
  if (!text.trim() && allowEmpty) return [];
  const values = text.trim().split(/[\s,，]+/);
  if (values.length > 16) throw new Error('最多输入 16 个元素。');
  return values.map(value => integer(value, '数组元素', -99, 99));
}
export function parseGraph(input: DemoInput) {
  const count = integer(input.vertices, '顶点数', 1, 9);
  const start = integer(input.start, '起点', 0, count - 1);
  const edges: [number, number][] = [];
  const seen = new Set<string>();
  if (input.edges.trim()) {
    for (const token of input.edges.trim().split(/[,，;；\n]+/)) {
      const match = token.trim().match(/^(\d+)\s*-\s*(\d+)$/);
      if (!match) throw new Error('边格式应为 0-1, 1-2；使用无向边。');
      const u = integer(match[1], '顶点', 0, count - 1);
      const v = integer(match[2], '顶点', 0, count - 1);
      if (u === v) throw new Error('演示不接受自环。');
      const edge: [number, number] = u < v ? [u, v] : [v, u];
      const key = edge.join('-');
      if (!seen.has(key)) { seen.add(key); edges.push(edge); }
    }
  }
  const adjacency: number[][] = Array.from({ length: count }, () => []);
  for (const [u, v] of edges) { adjacency[u].push(v); adjacency[v].push(u); }
  for (const list of adjacency) list.sort((a, b) => a - b);
  return { count, start, edges, adjacency };
}
export type Operation = { kind: 'push'; value: number } | { kind: 'pop' } |
  { kind: 'insert' | 'set'; index: number; value: number } | { kind: 'erase'; index: number };
export function parseOperations(text: string, array: boolean): Operation[] {
  if (!text.trim()) throw new Error('请至少输入一条操作。');
  const lines = text.trim().split(/[,，;；\n]+/);
  if (lines.length > 30) throw new Error('最多 30 条操作。');
  return lines.map(line => {
    const [kind, ...args] = line.trim().toLowerCase().split(/\s+/);
    const val = (v: string) => integer(v, '写入值', -99, 99);
    const idx = (v: string) => integer(v, '下标', 0, 16);
    if (kind === 'push' && args.length === 1) return { kind, value: val(args[0]) };
    if (kind === 'pop' && !args.length) return { kind };
    if (array && (kind === 'insert' || kind === 'set') && args.length === 2)
      return { kind, index: idx(args[0]), value: val(args[1]) };
    if (array && kind === 'erase' && args.length === 1) return { kind, index: idx(args[0]) };
    throw new Error(`无法识别操作「${line.trim()}」。${array ? '可用 push、pop、insert、erase、set。' : '可用 push N、pop。'}`);
  });
}
