import { defaults, integer, parseOperations, parseValues, type Demo, type DemoInput, type Frame, type Marker } from './model.ts';

function linear(input: DemoInput, kind: 'array' | 'stack' | 'queue'): Frame[] {
  const data = parseValues(input.values, true);
  const operations = parseOperations(input.operations, kind === 'array');
  const capacity = 16;
  const frames: Frame[] = [];
  let rejected = 0, last = '—';
  const emit = (line: number, message: string, markers: Marker[] = []) => {
    if (kind === 'stack' && data.length) markers.push({ index: data.length - 1, label: 'top', tone: 'active' });
    if (kind === 'queue' && data.length) {
      markers.push({ index: 0, label: 'front', tone: 'active' });
      markers.push({ index: data.length - 1, label: 'back', tone: 'pivot' });
    }
    frames.push({ line, message, scene: { kind: 'array', values: [...data], markers },
      facts: [['size', String(data.length)], ['最近弹出', last], ['拒绝操作', String(rejected)]] });
  };
  emit(-1, `初始${kind === 'array' ? '动态数组' : kind === 'stack' ? '栈（左底右顶）' : '队列（左首右尾）'}。`);
  for (const op of operations) {
    if (op.kind === 'push') {
      if (data.length >= capacity) {
        rejected++; emit(-1, '为保持演示可读，元素上限 16，拒绝追加。'); continue;
      }
      data.push(op.value);
      emit(0, `push ${op.value}：在末尾追加元素。`, [{ index: data.length - 1, label: '写入', tone: 'done' }]);
    } else if (op.kind === 'pop') {
      if (!data.length) { rejected++; emit(1, '容器为空，拒绝 pop，避免未定义行为。'); continue; }
      const value = kind === 'queue' ? data.shift()! : data.pop()!;
      last = String(value);
      emit(2, `pop：从${kind === 'queue' ? '队首' : kind === 'stack' ? '栈顶' : '末尾'}取出 ${value}。`);
    } else if (op.kind === 'insert') {
      if (op.index > data.length || data.length >= capacity) {
        rejected++; emit(-1, `insert ${op.index}：下标无效或达到演示上限。`); continue;
      }
      const end = data.length;
      // Explicit snapshots make the element movements visible, including the new empty slot.
      const work: (number | null)[] = [...data, null];
      const shifts = end - op.index;
      for (let j = end; j > op.index; j--) {
        work[j] = work[j - 1]; work[j - 1] = null;
        frames.push({ line: 3, message: `为插入腾出空间：a[${j - 1}] → a[${j}]。`,
          scene: { kind: 'array', values: [...work], markers: [{ index: j, label: '右移', tone: 'compare' }] },
          facts: [['size（目标）', String(end + 1)], ['剩余移动', String(j - 1 - op.index)]] });
      }
      data.splice(op.index, 0, op.value);
      emit(3, `插入 ${op.value} 到下标 ${op.index}，共右移 ${shifts} 个元素。`, [{ index: op.index, label: '插入', tone: 'done' }]);
    } else if (op.kind === 'erase') {
      if (op.index >= data.length) { rejected++; emit(-1, 'erase 下标越界，拒绝删除。'); continue; }
      const removed = data[op.index];
      const work: (number | null)[] = [...data];
      work[op.index] = null;
      for (let j = op.index; j < data.length - 1; j++) {
        work[j] = work[j + 1]; work[j + 1] = null;
        frames.push({ line: 4, message: `删除后压紧数组：a[${j + 1}] → a[${j}]。`,
          scene: { kind: 'array', values: [...work], markers: [{ index: j, label: '左移', tone: 'compare' }] },
          facts: [['size（目标）', String(data.length - 1)]] });
      }
      data.splice(op.index, 1); emit(4, `删除下标 ${op.index} 原值 ${removed}，size 减 1。`);
    } else {
      if (op.index >= data.length) { rejected++; emit(-1, 'set 下标越界，拒绝写入。'); continue; }
      data[op.index] = op.value; emit(5, `将 a[${op.index}] 更新为 ${op.value}。`, [{ index: op.index, label: '修改', tone: 'done' }]);
    }
  }
  emit(-1, '操作序列完成。');
  return frames;
}

export const structureDemos: Demo[] = [
  { id: 'array', name: '动态数组 · vector', description: '观察追加、插入、删除、覆盖，以及中间元素的搬移。',
    complexity: '随机访问 O(1)，中间插入/删除 O(n)，尾部追加均摊 O(1)',
    fields: ['values', 'operations'], defaults: { ...defaults, values: '2, 4, 6, 8', operations: 'insert 1 9, erase 3, set 0 7, push 10, pop' },
    code: ['a.push_back(value);', 'if (a.empty()) return;', 'a.pop_back();',
      'a.insert(a.begin() + index, value);', 'a.erase(a.begin() + index);', 'a.at(index) = value;'],
    run: input => linear(input, 'array') },
  { id: 'stack', name: '栈 · Stack', description: '后进先出（LIFO），从同一端入栈和出栈。',
    complexity: '底层为 deque 时 push/pop/top O(1)',
    fields: ['values', 'operations'], defaults: { ...defaults, values: '', operations: 'push 10, push 20, push 30, pop, push 40, pop, pop, pop, pop' },
    code: ['s.push(value);', 'if (s.empty()) return;', 'value = s.top(); s.pop();'],
    run: input => linear(input, 'stack') },
  { id: 'queue', name: '队列 · Queue', description: '先进先出（FIFO），从队尾进入、从队首取出。',
    complexity: '底层为 deque 时 push/pop/front O(1)',
    fields: ['values', 'operations'], defaults: { ...defaults, values: '', operations: 'push 10, push 20, push 30, pop, push 40, pop, pop, pop, pop' },
    code: ['q.push(value);', 'if (q.empty()) return;', 'value = q.front(); q.pop();'],
    run: input => linear(input, 'queue') },
  { id: 'ring', name: '固定容量环形 FIFO', description: '观察 head、tail、count 与取模回绕，支持满写和空读检测。',
    complexity: '读写 O(1)，空间 O(N)', fields: ['capacity', 'operations'], defaults,
    code: ['// push(value)', 'if (count == N) return false;', 'data[tail] = value;',
      'tail = (tail + 1) % N; ++count;', '// pop(value)', 'if (count == 0) return false;',
      'value = data[head];', 'head = (head + 1) % N; --count;'],
    run(input) {
      const n = integer(input.capacity, 'FIFO 容量', 1, 12);
      const ops = parseOperations(input.operations, false);
      const data: (number | null)[] = Array(n).fill(null);
      let head = 0, tail = 0, count = 0, rejected = 0, last = '—';
      const frames: Frame[] = [];
      const emit = (line: number, message: string, index?: number, label = '') => {
        const markers: Marker[] = [{ index: head, label: 'head', tone: 'active' }, { index: tail, label: 'tail', tone: 'pivot' }];
        if (index !== undefined) markers.push({ index, label, tone: 'done' });
        frames.push({ line, message, scene: { kind: 'array', values: [...data], markers, head, tail },
          facts: [['count / N', `${count} / ${n}`], ['状态', count === 0 ? 'EMPTY' : count === n ? 'FULL' : '可读可写'],
            ['最近弹出', last], ['拒绝操作', String(rejected)]] });
      };
      emit(-1, 'FIFO 为空，head = tail = 0；用 count 区分满与空。');
      for (const op of ops) {
        if (op.kind === 'push') {
          if (count === n) { rejected++; emit(1, `FULL：拒绝写入 ${op.value}，指针保持不变。`); continue; }
          const pos = tail;
          data[tail] = op.value; tail = (tail + 1) % n; count++;
          emit(3, `写入 data[${pos}] = ${op.value}，tail → ${tail}，count + 1${tail === 0 ? '（写指针回绕）' : ''}。`, pos, '写入');
        } else if (op.kind === 'pop') {
          if (count === 0) { rejected++; emit(5, 'EMPTY：拒绝读取，指针保持不变。'); continue; }
          const pos = head;
          last = String(data[head]); data[head] = null; head = (head + 1) % n; count--;
          emit(7, `读取 data[${pos}] = ${last}，head → ${head}，count - 1${head === 0 ? '（读指针回绕）' : ''}。`, pos, '读出');
        }
      }
      emit(-1, '操作序列完成。空槽代表逻辑上无有效数据，实际硬件不必清除存储内容。');
      return frames;
    } },
];
