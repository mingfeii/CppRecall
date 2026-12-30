import { defaults, integer, parseValues, parseOperations, type Demo, type Frame, type Marker } from './model.ts';

const linkedList: Demo = {
  id: 'linked-list', name: '单向链表 · 插入与删除', description: '遍历 next 指针，观察链接更新；不是连续内存搬移。',
  complexity: '查找位置 O(n)，已知前驱时插入/删除 O(1)', fields: ['values', 'operations'],
  defaults: { ...defaults, values: '2, 4, 6, 8', operations: 'insert 1 9, erase 3, push 10, pop, set 0 7' },
  code: ['// 找到 index 对应位置或其前驱', 'Node* prev = head;', 'while (...) prev = prev->next;',
    'node->next = prev->next; prev->next = node;', 'prev->next = victim->next; delete victim;',
    'node->value = value;', '// index == 0: 更新 head'],
  run(input) {
    type Node = { value: number; next: Node | null };
    let head: Node | null = null, size = 0, rejected = 0;
    const values = parseValues(input.values, true);
    for (let i = values.length - 1; i >= 0; i--) { head = { value: values[i], next: head }; size++; }
    const frames: Frame[] = [];
    function emit(line: number, message: string, marked: Marker[] = []) {
      const snapshot: number[] = [];
      for (let node = head; node; node = node.next) snapshot.push(node.value);
      frames.push({ line, message, scene: { kind: 'array', values: snapshot, linked: true,
        markers: [...(size ? [{ index: 0, label: 'head', tone: 'active' as const }] : []), ...marked] },
        facts: [['节点数量', String(size)], ['拒绝操作', String(rejected)]] });
    }
    const operations = parseOperations(input.operations, true);
    emit(-1, '从 head 出发，沿 next 连接各个节点。最后一个 next 为 nullptr。');
    function locate(index: number): Node {
      let node = head!;
      for (let i = 0; i < index; i++) { emit(2, `沿 next 从位置 ${i} 前进。`, [{ index: i, label: '遍历', tone: 'compare' }]); node = node.next!; }
      return node;
    }
    for (const op of operations) {
      const index = op.kind === 'push' ? size : op.kind === 'pop' ? size - 1 : op.index;
      const insert = op.kind === 'push' || op.kind === 'insert';
      if (index < 0 || index > size || (!insert && index === size) || (insert && size >= 16)) {
        rejected++; emit(-1, '位置无效或达到演示容量上限，拒绝操作。'); continue;
      }
      if (op.kind === 'set') {
        const node = locate(index); node.value = op.value;
        emit(5, `改写位置 ${index} 的节点值。`, [{ index, label: '修改', tone: 'done' }]);
      } else if (op.kind === 'push' || op.kind === 'insert') {
        if (index === 0) { head = { value: op.value, next: head }; size++; emit(6, '将新节点指向原 head，再更新 head。', [{ index: 0, label: '插入', tone: 'done' }]); }
        else { const prev = locate(index - 1); prev.next = { value: op.value, next: prev.next }; size++;
          emit(3, `更新前驱与新节点的 next，在位置 ${index} 插入，不搬移其他节点。`, [{ index, label: '插入', tone: 'done' }]); }
      } else {
        if (index === 0) { head = head!.next; size--; emit(6, 'head 指向原首节点的 next，释放原节点。'); }
        else { const prev = locate(index - 1); prev.next = prev.next!.next; size--; emit(4, `前驱绕过位置 ${index} 的节点，删除该节点。`); }
      }
    }
    emit(-1, '链表操作完成。'); return frames;
  },
};

const tree: Demo = {
  id: 'binary-tree', name: '二叉树先序遍历', description: '按层序输入构建最多 7 个节点的完全二叉树，先访问根，再递归左、右子树。',
  complexity: 'O(n) 时间，递归栈 O(h)', fields: ['values'],
  defaults: { ...defaults, values: '8, 4, 12, 2, 6, 10, 14' },
  code: ['void preorder(Node* node) {', '    if (!node) return;', '    visit(node->value);',
    '    preorder(node->left);', '    preorder(node->right);', '}'],
  run(input) {
    const values = parseValues(input.values, true);
    if (!values.length || values.length > 7) throw new Error('二叉树演示需要 1～7 个节点值。');
    const count = values.length;
    const edges: [number, number][] = Array.from({ length: count - 1 }, (_, i) => [Math.floor(i / 2), i + 1]);
    const positions: [number, number][] = [[50, 14], [25, 48], [75, 48], [12, 82], [37, 82], [63, 82], [88, 82]];
    const stack: number[] = [], order: number[] = [], frames: Frame[] = [];
    function emit(line: number, message: string, current?: number, edge?: [number, number]) {
      frames.push({ line, message, scene: { kind: 'graph', count, edges, visited: [...order], frontier: [...stack],
        order: [...order], current, edge, traversal: 'TREE', positions: positions.slice(0, count), labels: values.map(String) },
        facts: [['访问节点数', String(order.length)], ['先序遍历', order.map(i => values[i]).join(' → ') || '—']] });
    }
    const visit = (i: number) => {
      if (i >= count) return;
      stack.push(i); order.push(i); emit(2, `访问节点 ${values[i]}。`, i);
      const l = 2 * i + 1, r = l + 1;
      if (l < count) { emit(3, '递归左子树。', i, [i, l]); visit(l); }
      if (r < count) { emit(4, '递归右子树。', i, [i, r]); visit(r); }
      stack.pop(); emit(5, `节点 ${values[i]} 返回，弹出递归栈。`, i);
    };
    emit(-1, '从根节点开始，按根 → 左 → 右的顺序访问。'); visit(0); emit(-1, '先序遍历完成。'); return frames;
  },
};

const hash: Demo = {
  id: 'hash-table', name: '哈希表 · 线性探测', description: '开放寻址：哈希冲突时沿后续槽位探测，支持插入和查找。',
  complexity: '低负载时平均 O(1)，最坏 O(N)', fields: ['capacity', 'operations'],
  defaults: { ...defaults, capacity: '7', operations: 'insert 10, insert 17, insert 24, find 17, find 31, insert -4, find -4' },
  code: ['int start = ((key % N) + N) % N;', 'for (int step = 0; step < N; ++step) {',
    '    int i = (start + step) % N;', '    if (used[i] && table[i] == key) return i;',
    '    if (!used[i]) {', '        if (inserting) { table[i] = key; used[i] = true; }',
    '        return inserting ? i : -1;', '    }', '} // full or not found'],
  run(input) {
    const n = integer(input.capacity, '哈希表容量', 1, 12);
    const tokens = input.operations.trim().split(/[,，;；\n]+/);
    if (!input.operations.trim() || tokens.length > 30) throw new Error('请输入 1～30 条 insert N 或 find N 操作。');
    const operations = tokens.map(token => {
      const match = token.trim().match(/^(insert|find)\s+(-?\d+)$/i);
      if (!match) throw new Error('操作格式：insert 10, find 10');
      return { insert: match[1].toLowerCase() === 'insert', value: integer(match[2], '键', -99, 99) };
    });
    const table: (number | null)[] = Array(n).fill(null), frames: Frame[] = [];
    let count = 0, probes = 0, result = '—';
    function emit(line: number, message: string, index?: number, tone: Marker['tone'] = 'compare') {
      frames.push({ line, message, scene: { kind: 'array', values: [...table], markers: index === undefined ? [] : [{ index, label: '探测', tone }] },
        facts: [['负载', `${count}/${n}`], ['本次探测', String(probes)], ['结果', result]] });
    }
    emit(-1, '空哈希表。使用取模哈希，并处理负数键。');
    for (const op of operations) {
      probes = 0; result = '—';
      const start = ((op.value % n) + n) % n;
      emit(0, `${op.insert ? '插入' : '查找'} ${op.value}，初始槽位 ${start}。`, start, 'active');
      let done = false;
      for (let step = 0; step < n; step++) {
        const i = (start + step) % n; probes++;
        emit(2, `探测槽位 ${i}。`, i);
        if (table[i] === op.value) { result = `下标 ${i}`; emit(3, '找到相同键，不重复插入。', i, 'done'); done = true; break; }
        if (table[i] === null) {
          if (op.insert) { table[i] = op.value; count++; result = `下标 ${i}`; emit(5, '空槽可写，插入键。', i, 'done'); }
          else { result = '未找到'; emit(6, '遇到空槽，查找结束。', i); }
          done = true; break;
        }
        emit(7, '发生冲突，尝试下一个槽位。', i);
      }
      if (!done) { result = op.insert ? '已满，拒绝插入' : '未找到'; emit(8, result); }
    }
    emit(-1, '操作完成。此演示不包含删除和 tombstone。'); return frames;
  },
};

const dp: Demo = {
  id: 'dp', name: '动态规划 · 爬楼梯', description: '每次迈 1 或 2 阶，观察状态转移 dp[i] = dp[i-1] + dp[i-2]。',
  complexity: 'O(n) 时间，完整状态表 O(n) 空间，可优化为 O(1)', fields: ['target'],
  defaults: { ...defaults, target: '8' },
  code: ['dp[0] = 1;', 'if (n >= 1) dp[1] = 1;', 'for (int i = 2; i <= n; ++i)', '    dp[i] = dp[i-1] + dp[i-2];', 'return dp[n];'],
  run(input) {
    const n = integer(input.target, '台阶数', 0, 12), values: (number | null)[] = Array(n + 1).fill(null);
    const frames: Frame[] = [];
    function emit(line: number, message: string, markers: Marker[] = []) {
      frames.push({ line, message, scene: { kind: 'array', values: [...values], markers },
        facts: [['目标台阶', String(n)], ['方案数量', String(values[n] ?? '—')]] });
    }
    emit(-1, '初始化状态表。空槽表示尚未求解。');
    values[0] = 1; emit(0, 'dp[0] = 1：不走任何一步也是一种方案。', [{ index: 0, label: '初值', tone: 'done' }]);
    if (n >= 1) { values[1] = 1; emit(1, 'dp[1] = 1：只能迈一步。', [{ index: 1, label: '初值', tone: 'done' }]); }
    for (let i = 2; i <= n; i++) {
      values[i] = values[i - 1]! + values[i - 2]!;
      emit(3, `dp[${i}] = ${values[i - 1]} + ${values[i - 2]} = ${values[i]}。`, [{ index: i - 1, label: 'i-1', tone: 'compare' }, { index: i - 2, label: 'i-2', tone: 'compare' }, { index: i, label: 'i', tone: 'done' }]);
    }
    emit(4, `结果：共有 ${values[n]} 种方案。`, [{ index: n, label: '结果', tone: 'done' }]); return frames;
  },
};
export const advancedDemos = [linkedList, tree, hash, dp];
