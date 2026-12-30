import { defaults, integer, parseValues, parseGraph, type Demo, type DemoInput, type Frame, type Marker } from './model.ts';

function sorting(input: DemoInput, kind: 'bubble' | 'insertion' | 'quick'): Frame[] {
  const a = parseValues(input.values, true), frames: Frame[] = [];
  const fixed = new Set<number>();
  let comparisons = 0, swaps = 0;
  const emit = (line: number, message: string, markers: Marker[] = [], range?: [number, number]) => {
    frames.push({ line, message, scene: { kind: 'array', values: [...a], markers, sorted: [...fixed], bars: true, range },
      facts: [['比较次数', String(comparisons)], ['交换次数', String(swaps)]] });
  };
  const pair = (i: number, j: number): Marker[] => [{ index: i, label: 'i', tone: 'compare' }, { index: j, label: 'j', tone: 'compare' }];
  const swap = (i: number, j: number) => { if (i !== j) { [a[i], a[j]] = [a[j], a[i]]; swaps++; } };
  emit(-1, '初始数组。点击下一步或自动播放开始排序。');
  if (a.length === 0) { emit(-1, '空数组已排序，无需比较或交换。'); return frames; }
  if (kind === 'bubble') {
    for (let end = a.length - 1; end > 0; end--) {
      let changed = false;
      emit(1, `新一轮扫描：[0, ${end}]。`, [], [0, end]);
      for (let j = 0; j < end; j++) {
        comparisons++;
        emit(3, `比较 a[${j}] = ${a[j]} 与 a[${j + 1}] = ${a[j + 1]}。`, pair(j, j + 1), [0, end]);
        if (a[j] > a[j + 1]) {
          swap(j, j + 1); changed = true;
          emit(4, '左侧更大，交换相邻元素。', pair(j, j + 1), [0, end]);
        }
      }
      fixed.add(end);
      if (!changed) {
        for (let k = 0; k <= end; k++) fixed.add(k);
        emit(7, '本轮没有交换，整个剩余区间已排序，提前结束。');
        break;
      }
      emit(6, `位置 ${end} 已确定，本轮最大值归位。`);
    }
  } else if (kind === 'insertion') {
    fixed.add(0);
    for (let i = 1; i < a.length; i++) {
      emit(1, `将 a[${i}] = ${a[i]} 插入已排序前缀。`, [{ index: i, label: '待插入', tone: 'active' }], [0, i]);
      let j = i;
      while (j > 0) {
        comparisons++;
        emit(3, `比较 ${a[j - 1]} 与 ${a[j]}。`, pair(j - 1, j), [0, i]);
        if (a[j - 1] <= a[j]) break;
        swap(j - 1, j);
        emit(4, '向左交换一步，继续寻找插入位置。', pair(j - 1, j), [0, i]);
        j--;
      }
      fixed.add(i);
      emit(6, `前缀 [0, ${i}] 已有序。`, [{ index: j, label: '归位', tone: 'done' }], [0, i]);
    }
  } else {
    function quick(lo: number, hi: number) {
      if (lo > hi) return;
      if (lo === hi) { fixed.add(lo); emit(1, `区间只剩一个元素，位置 ${lo} 已确定。`); return; }
      const pivot = a[hi];
      let i = lo;
      const markers = (j?: number): Marker[] => [
        { index: hi, label: 'pivot', tone: 'pivot' },
        { index: i, label: 'i', tone: 'active' },
        ...(j === undefined ? [] : [{ index: j, label: 'j', tone: 'compare' as const }]),
      ];
      emit(2, `分区 [${lo}, ${hi}]，选择尾元素 ${pivot} 为基准。`, markers(), [lo, hi]);
      for (let j = lo; j < hi; j++) {
        comparisons++;
        emit(5, `比较 a[${j}] = ${a[j]} 与基准 ${pivot}。`, markers(j), [lo, hi]);
        if (a[j] <= pivot) {
          swap(i, j);
          emit(6, `将不大于基准的元素放到左区间。`, markers(j), [lo, hi]);
          i++;
          emit(7, `i 推进到 ${i}，指向左区间的下一待填充位置。`, markers(j), [lo, hi]);
        }
      }
      swap(i, hi); fixed.add(i);
      emit(9, `基准归位到下标 ${i}，左右两侧继续递归。`, [{ index: i, label: 'pivot', tone: 'done' }], [lo, hi]);
      emit(10, `处理左区间 [${lo}, ${i - 1}]。`, [], [lo, hi]);
      quick(lo, i - 1);
      emit(11, `处理右区间 [${i + 1}, ${hi}]。`, [], [lo, hi]);
      quick(i + 1, hi);
    }
    quick(0, a.length - 1);
  }
  for (let i = 0; i < a.length; i++) fixed.add(i);
  emit(-1, '排序完成。绿色元素表示最终有序状态。');
  return frames;
}

export const sortDemos: Demo[] = [
  { id: 'bubble', name: '冒泡排序', description: '相邻比较与交换，每一轮把最大元素移到末尾。',
    complexity: '平均 O(n²)，最好 O(n)，空间 O(1)', fields: ['values'], defaults,
    code: ['for (int end = n - 1; end > 0; --end) {', '    bool changed = false;',
      '    for (int j = 0; j < end; ++j) {', '        if (a[j] > a[j+1]) {',
      '            swap(a[j], a[j+1]); changed = true;', '        } }',
      '    // a[end] 已归位', '    if (!changed) break;', '}'],
    run: input => sorting(input, 'bubble') },
  { id: 'insertion', name: '插入排序', description: '维护有序前缀，通过相邻交换把新元素插入正确位置。',
    complexity: '平均 O(n²)，最好 O(n)，空间 O(1)', fields: ['values'], defaults,
    code: ['for (int i = 1; i < n; ++i) {', '    int j = i;', '    while (j > 0) {',
      '        if (a[j-1] <= a[j]) break;', '        swap(a[j-1], a[j]);', '        --j; }',
      '    // 前缀 [0, i] 已有序', '}'],
    run: input => sorting(input, 'insertion') },
  { id: 'quick', name: '快速排序', description: '尾元素作为基准，Lomuto 分区后对两侧递归。',
    complexity: '平均 O(n log n)，最坏 O(n²)，递归栈最坏 O(n)', fields: ['values'], defaults,
    code: ['void quick(int lo, int hi) {', '    if (lo >= hi) return;', '    int pivot = a[hi];',
      '    int i = lo;', '    for (int j = lo; j < hi; ++j) {', '        if (a[j] <= pivot) {',
      '            swap(a[i], a[j]);', '            ++i;', '        } }',
      '    swap(a[i], a[hi]);', '    quick(lo, i - 1);', '    quick(i + 1, hi);', '}'],
    run: input => sorting(input, 'quick') },
];

export const binaryDemo: Demo = {
  id: 'binary', name: '二分查找 · lower_bound', description: '在半开区间 [lo, hi) 查找第一个不小于目标的元素。',
  complexity: 'O(log n) 比较，空间 O(1)', fields: ['values', 'target'],
  defaults: { ...defaults, values: '1, 3, 4, 4, 7, 9, 12', target: '4' },
  code: ['int lo = 0, hi = n;', 'while (lo < hi) {', '    int mid = lo + (hi - lo) / 2;',
    '    if (a[mid] < target)', '        lo = mid + 1;', '    else', '        hi = mid;', '}',
    'return lo;  // first element >= target'],
  run(input) {
    const a = parseValues(input.values, true);
    if (a.some((x, i) => i > 0 && x < a[i - 1])) throw new Error('二分查找需要非递减数组，请先排序。');
    const target = integer(input.target, '目标', -99, 99);
    let lo = 0, hi = a.length, comparisons = 0;
    const frames: Frame[] = [];
    const emit = (line: number, message: string, mid?: number, found = false) => {
      const markers: Marker[] = [];
      if (!found && lo < a.length) markers.push({ index: lo, label: 'lo', tone: 'active' });
      if (!found && hi < a.length) markers.push({ index: hi, label: 'hi (不含)', tone: 'muted' });
      if (mid !== undefined) markers.push({ index: mid, label: found ? '结果' : 'mid', tone: found ? 'done' : 'compare' });
      frames.push({ line, message, scene: { kind: 'array', values: [...a], markers, range: [lo, hi - 1] },
        facts: [['目标', String(target)], ['lo', String(lo)], ['hi（不含）', String(hi)], ['比较次数', String(comparisons)]] });
    };
    emit(0, '初始查找区间包含整个数组。');
    while (lo < hi) {
      const mid = lo + Math.floor((hi - lo) / 2);
      comparisons++;
      emit(3, `mid = ${mid}，a[mid] = ${a[mid]}，与目标 ${target} 比较。`, mid);
      if (a[mid] < target) {
        lo = mid + 1; emit(4, '中间值小于目标，排除左半区（含 mid）。');
      } else {
        hi = mid; emit(6, '中间值不小于目标，缩小右边界。');
      }
    }
    const equal = lo < a.length && a[lo] === target;
    emit(8, equal ? `找到目标首次出现的位置：下标 ${lo}。` :
      `未找到等于目标的元素；lower_bound 返回插入位置 ${lo}${lo === a.length ? '（end）' : ''}。`, lo < a.length ? lo : undefined, equal);
    return frames;
  },
};

function traversal(input: DemoInput, type: 'BFS' | 'DFS'): Frame[] {
  const { count, start, edges, adjacency } = parseGraph(input);
  const frames: Frame[] = [], visited: number[] = [], order: number[] = [], frontier: number[] = [];
  const seen = new Set<number>(), distances = Array<number>(count).fill(-1);
  const emit = (line: number, message: string, current?: number, edge?: [number, number]) => {
    frames.push({ line, message, scene: { kind: 'graph', count, edges, visited: [...visited], order: [...order],
      frontier: [...frontier], current, edge, distances: type === 'BFS' ? [...distances] : undefined, traversal: type },
      facts: [['已发现', String(visited.length)], ['访问顺序', order.join(' → ') || '—']] });
  };
  emit(-1, `从顶点 ${start} 开始，邻居按编号升序处理。`);
  const mark = (u: number) => { seen.add(u); visited.push(u); };
  if (type === 'BFS') {
    mark(start); distances[start] = 0; frontier.push(start); emit(1, `标记起点 ${start}，距离为 0，并入队。`, start);
    while (frontier.length) {
      const u = frontier.shift()!; order.push(u);
      emit(3, `队首 ${u} 出队并访问。`, u);
      for (const v of adjacency[u]) {
        emit(5, `检查边 ${u} → ${v}。`, u, [u, v]);
        if (seen.has(v)) { emit(5, `顶点 ${v} 已发现，跳过。`, u, [u, v]); continue; }
        mark(v); distances[v] = distances[u] + 1; frontier.push(v);
        emit(6, `发现 ${v}，距离 = ${distances[v]}，将其入队。`, u, [u, v]);
      }
    }
  } else {
    function dfs(u: number) {
      mark(u); order.push(u); frontier.push(u);
      emit(1, `进入 dfs(${u})，标记并访问顶点。`, u);
      for (const v of adjacency[u]) {
        emit(3, `检查邻居 ${v}。`, u, [u, v]);
        if (!seen.has(v)) { emit(4, `递归调用 dfs(${v})。`, u, [u, v]); dfs(v); }
        else emit(3, `顶点 ${v} 已访问，跳过。`, u, [u, v]);
      }
      frontier.pop();
      emit(6, `dfs(${u}) 返回，调用栈弹出。`, u);
    }
    dfs(start);
  }
  emit(-1, `遍历完成：访问了 ${order.length}/${count} 个顶点。${order.length < count ? '其余顶点与起点不连通。' : ''}`);
  return frames;
}

export const graphDemos: Demo[] = [
  { id: 'bfs', name: '广度优先搜索 BFS', description: '逐层扩展队列，记录无权图最短距离。',
    complexity: 'O(V + E) 时间，O(V) 辅助空间', fields: ['vertices', 'edges', 'start'], defaults,
    code: ['// dist 初始化为 -1', 'dist[start] = 0; q.push(start);', 'while (!q.empty()) {',
      '    int u = q.front(); q.pop(); visit(u);', '    for (int v : g[u]) {',
      '        if (dist[v] != -1) continue;', '        dist[v] = dist[u] + 1; q.push(v);',
      '    }', '}'], run: input => traversal(input, 'BFS') },
  { id: 'dfs', name: '深度优先搜索 DFS', description: '递归深入邻居，回溯时退出调用栈。',
    complexity: 'O(V + E) 时间，O(V) 辅助空间', fields: ['vertices', 'edges', 'start'], defaults,
    code: ['void dfs(int u) {', '    seen[u] = true; visit(u);', '    for (int v : g[u]) {',
      '        if (seen[v]) continue;', '        dfs(v);', '    }', '} // return'],
    run: input => traversal(input, 'DFS') },
];
