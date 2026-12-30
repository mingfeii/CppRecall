import { test } from 'node:test';
import assert from 'node:assert/strict';
import { demos, demosFor, hasDemo } from '../src/demos/index.ts';
import { parseGraph, parseValues, parseOperations, type ArrayScene, type GraphScene, type DemoId } from '../src/demos/model.ts';
import { readdirSync, readFileSync } from 'node:fs';
import { parseEntry } from '../src/model.ts';

function demo(id: DemoId) { return demos.find(d => d.id === id)!; }
function finalArray(id: DemoId, values: string, operations?: string) {
  const d = demo(id);
  return d.run({ ...d.defaults, values, operations: operations ?? d.defaults.operations }).at(-1)!.scene as ArrayScene;
}
function finalGraph(id: 'bfs' | 'dfs', vertices: string, edges: string, start: string) {
  const d = demo(id);
  return d.run({ ...d.defaults, vertices, edges, start }).at(-1)!.scene as GraphScene;
}
test('every registered demo produces valid default frames and code line references', () => {
  assert.equal(demos.length, 14);
  for (const d of demos) {
    const frames = d.run(d.defaults);
    assert.ok(frames.length > 1, d.id);
    for (const f of frames) {
      assert.ok(f.line >= -1 && f.line < d.code.length, `${d.id} line ${f.line}`);
      assert.ok(f.message);
      if (f.scene.kind === 'array') {
        for (const m of f.scene.markers) assert.ok(m.index >= 0 && m.index < f.scene.values.length, d.id);
      } else {
        for (const v of [...f.scene.frontier, ...f.scene.visited, ...f.scene.order])
          assert.ok(v >= 0 && v < f.scene.count, d.id);
      }
    }
  }
});
test('all three sorts agree with numeric sorting on duplicates, negatives and edge cases', () => {
  const arrays = [[], [3], [2, 2, 2], [8, -1, 4, -1, 0], [1, 2, 3], [9, 5, 1], Array.from({ length: 16 }, (_, i) => (i * 7) % 11 - 5)];
  for (const id of ['bubble', 'insertion', 'quick'] as const) {
    for (const data of arrays) {
      const d = demo(id);
      const frames = d.run({ ...d.defaults, values: data.join(',') });
      assert.deepEqual((frames[0].scene as ArrayScene).values, data);
      assert.deepEqual((frames.at(-1)!.scene as ArrayScene).values, [...data].sort((a, b) => a - b), id);
      assert.equal((frames.at(-1)!.scene as ArrayScene).sorted?.length, data.length);
      // Every frame preserves the sorting input multiset.
      for (const f of frames) assert.deepEqual([...(f.scene as ArrayScene).values].sort((a, b) => Number(a) - Number(b)), [...data].sort((a, b) => a - b));
    }
  }
});
test('bubble sort detects already sorted input', () => {
  const d = demo('bubble');
  const frames = d.run({ ...d.defaults, values: '1,2,3,4' });
  assert.equal(frames.at(-1)!.facts.find(f => f[0] === '比较次数')?.[1], '3');
});
test('binary lower_bound handles duplicates, misses, ends and empty arrays', () => {
  const d = demo('binary');
  for (const [values, target, expected] of [['1,3,3,5', '3', 1], ['1,3,3,5', '4', 3], ['1,3,3,5', '8', 4], ['1,3,3,5', '-1', 0], ['', '5', 0]] as const) {
    const f = d.run({ ...d.defaults, values, target }).at(-1)!;
    assert.equal(f.facts.find(item => item[0] === 'lo')?.[1], String(expected));
    assert.equal(f.facts.find(item => item[0] === 'hi（不含）')?.[1], String(expected));
  }
  assert.throws(() => d.run({ ...d.defaults, values: '2,1' }));
});
test('BFS and DFS visit reachable nodes exactly once; BFS gives shortest distances', () => {
  const edges = '0-1,0-2,1-3,2-3,3-4';
  const bfs = finalGraph('bfs', '6', edges, '0');
  const dfs = finalGraph('dfs', '6', edges, '0');
  assert.deepEqual(bfs.order, [0,1,2,3,4]);
  assert.deepEqual(bfs.distances, [0,1,1,2,3,-1]);
  assert.deepEqual(dfs.order, [0,1,3,2,4]);
  assert.deepEqual(dfs.frontier, []);
  assert.deepEqual(finalGraph('bfs', '1', '', '0').order, [0]);
  assert.equal(parseGraph({ ...demo('bfs').defaults, edges: '0-1,1-0' }).edges.length, 1);
});
test('stack and queue use opposite pop orders and reject empty pop', () => {
  for (const [id, last] of [['stack', '2'], ['queue', '1']] as const) {
    const d = demo(id);
    const frames = d.run({ ...d.defaults, values: '', operations: 'push 1,push 2,pop' });
    assert.equal(frames.at(-1)!.facts.find(f => f[0] === '最近弹出')?.[1], last);
    assert.deepEqual((frames.at(-1)!.scene as ArrayScene).values, id === 'stack' ? [1] : [2]);
    const empty = d.run({ ...d.defaults, values: '', operations: 'pop' }).at(-1)!;
    assert.equal(empty.facts.find(f => f[0] === '拒绝操作')?.[1], '1');
  }
});
test('array insert/erase preserves sequence and displays movement snapshots', () => {
  const scene = finalArray('array', '1,2,3', 'insert 1 8,erase 2,set 0 -2,push 9,pop');
  assert.deepEqual(scene.values, [-2, 8, 3]);
  const d = demo('array');
  assert.ok(d.run({ ...d.defaults, values: '1,2,3', operations: 'insert 0 9' }).some(f => (f.scene as ArrayScene).values.includes(null)));
});
test('ring FIFO handles full, empty, wraparound and FIFO ordering', () => {
  const d = demo('ring');
  const frames = d.run({ ...d.defaults, capacity: '3', operations: 'pop,push 1,push 2,push 3,push 9,pop,push 4,pop,pop,pop,pop' });
  const popped = frames.filter(f => f.message.startsWith('读取')).map(f => f.facts.find(pair => pair[0] === '最近弹出')?.[1]);
  assert.deepEqual(popped, ['1','2','3','4']);
  const f = frames.at(-1)!;
  assert.deepEqual((f.scene as ArrayScene).values, [null,null,null]);
  assert.equal((f.scene as ArrayScene).head, 1);
  assert.equal((f.scene as ArrayScene).tail, 1);
  assert.equal(f.facts.find(pair => pair[0] === '拒绝操作')?.[1], '3');
  for (const step of frames) {
    const scene = step.scene as ArrayScene;
    assert.ok(scene.head! >= 0 && scene.head! < 3);
    assert.ok(scene.tail! >= 0 && scene.tail! < 3);
    assert.ok(scene.values.filter(v => v !== null).length <= 3);
  }
  const single = d.run({ ...d.defaults, capacity: '1', operations: 'push 8,push 9,pop,pop' }).at(-1)!;
  assert.deepEqual((single.scene as ArrayScene).values, [null]);
  assert.equal(single.facts.find(pair => pair[0] === '拒绝操作')?.[1], '2');
});
test('input validation and entry mapping are bounded and consistent', () => {
  assert.throws(() => parseValues('1,2,x'));
  assert.throws(() => parseValues('100'));
  assert.throws(() => parseValues(Array(17).fill(1).join(',')));
  assert.throws(() => parseOperations('push 1,delete', false));
  assert.throws(() => parseGraph({ ...demo('bfs').defaults, vertices: '2', edges: '0-2' }));
  const dir = new URL('../knowledge/', import.meta.url);
  const entries = readdirSync(dir).filter(f => f.endsWith('.md')).map(f => parseEntry(readFileSync(new URL(f, dir), 'utf8')));
  const linked = new Set(entries.flatMap(e => demosFor(e.id).map(d => d.id)));
  assert.equal(linked.size, demos.length);
  assert.ok(hasDemo('vector'));
  assert.equal(hasDemo('const'), false);
});
test('advanced demos preserve list semantics, tree preorder, collision probing and DP recurrence', () => {
  const list = demo('linked-list');
  const l = list.run({ ...list.defaults, values: '1,2,3', operations: 'insert 1 5,erase 2,set 0 9,push 4,pop' }).at(-1)!;
  assert.deepEqual((l.scene as ArrayScene).values, [9,5,3]);
  const tree = demo('binary-tree');
  const t = tree.run(tree.defaults).at(-1)!.scene as GraphScene;
  assert.deepEqual(t.order.map(i => t.labels?.[i]), ['8','4','2','6','12','10','14']);
  const hash = demo('hash-table');
  const frames = hash.run({ ...hash.defaults, capacity: '3', operations: 'insert 0,insert 3,insert -3,find 3,insert 6,find 12' });
  assert.deepEqual((frames.at(-1)!.scene as ArrayScene).values, [0,3,-3]);
  assert.ok(frames.some(f => f.message.includes('拒绝插入')));
  const dp = demo('dp');
  assert.equal((dp.run(dp.defaults).at(-1)!.scene as ArrayScene).values[8], 34);
  assert.equal((dp.run({ ...dp.defaults, target: '0' }).at(-1)!.scene as ArrayScene).values[0], 1);
});
