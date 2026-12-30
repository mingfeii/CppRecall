import { useEffect, useState } from 'react';
import type { ArrayScene, Demo, DemoInput, GraphScene, Marker } from '../demos/model';

const fieldLabels: Record<keyof DemoInput, string> = {
  values: '初始数组（逗号或空格分隔）', target: '目标值', vertices: '顶点数量',
  edges: '无向图的边（如 0-1, 1-2）', start: '起点', capacity: 'FIFO 容量',
  operations: '操作序列（逗号或换行分隔）',
};
const tonePriority = { done: 1, muted: 2, active: 3, compare: 4, pivot: 5 };
function markersAt(markers: Marker[], index: number) { return markers.filter(m => m.index === index); }
function strongest(markers: Marker[]) {
  return [...markers].sort((a, b) => tonePriority[b.tone] - tonePriority[a.tone])[0]?.tone;
}

function ArrayView({ scene }: { scene: ArrayScene }) {
  const max = Math.max(1, ...scene.values.map(x => Math.abs(x ?? 0)));
  const hasNegative = scene.values.some(x => (x ?? 0) < 0);
  const isRing = scene.head !== undefined && scene.tail !== undefined;
  const empty = scene.values.length === 0;
  return <div className="demo-visual array-visual">
    {isRing && <RingView scene={scene}/>}
    {empty ? <div className="demo-empty">容器为空</div> : <div className="array-scroll">
      <div className={`array-track ${scene.linked ? 'linked-track' : ''}`} style={{ gridTemplateColumns: `repeat(${scene.values.length}, minmax(${scene.bars ? 34 : 47}px, 1fr))` }}>
        {scene.values.map((value, i) => {
          const markers = markersAt(scene.markers, i);
          const tone = strongest(markers) ?? (scene.sorted?.includes(i) ? 'done' :
            scene.range && (i < scene.range[0] || i > scene.range[1]) ? 'muted' : 'normal');
          return <div className={`array-element tone-${tone}`} key={i}>
            {scene.bars && <div className={`bar-area ${hasNegative ? 'signed' : ''}`}>
              <div className="bar-baseline"/>
              <div className="value-bar" style={{
                height: `${Math.max(3, Math.abs(value ?? 0) / max * (hasNegative ? 47 : 96))}%`,
                ...(hasNegative ? (value ?? 0) < 0 ? { top: '50%' } : { bottom: '50%' } : { bottom: 0 }),
              }}/>
            </div>}
            <div className={`array-cell ${value === null ? 'empty-cell' : ''}`}>{value ?? '–'}</div>
            <span className="array-index">{i}</span>
            <div className="array-markers">{markers.map((marker, j) => <span key={j} className={`marker tone-${marker.tone}`}>{marker.label}</span>)}</div>
          </div>;
        })}
      </div>
      {scene.linked && <div className="linked-end">尾节点 next = nullptr（下标为逻辑位置）</div>}
    </div>}
    <div className="demo-legend">
      <span><i className="tone-active"/>当前/指针</span><span><i className="tone-compare"/>比较/移动</span>
      <span><i className="tone-done"/>有序/完成</span><span><i className="tone-pivot"/>基准/尾指针</span>
    </div>
  </div>;
}

function RingView({ scene }: { scene: ArrayScene }) {
  const n = scene.values.length;
  return <div className="ring-wrap">
    <div className="ring-visual" role="img" aria-label={`环形 FIFO，head ${scene.head}，tail ${scene.tail}，槽位：${scene.values.map(v => v ?? '空').join(', ')}`}>
      <div className="ring-guide"/><div className="ring-center"><strong>{scene.values.filter(v => v !== null).length}/{n}</strong><span>有效槽位</span><span>↻ 下标递增</span></div>
      {scene.values.map((value, i) => {
        const angle = Math.PI * 2 * i / n - Math.PI / 2;
        const markers = markersAt(scene.markers, i);
        return <div key={i} className={`ring-slot tone-${strongest(markers) ?? 'normal'} ${value === null ? 'vacant' : ''}`}
          style={{ left: `${50 + 39 * Math.cos(angle)}%`, top: `${50 + 39 * Math.sin(angle)}%` }}>
          <span className="ring-index">{i}</span><strong>{value ?? '–'}</strong>
          <span className="ring-pointer">{markers.filter(m => m.label === 'head' || m.label === 'tail').map(m => m.label).join('/')}</span>
        </div>;
      })}
    </div>
  </div>;
}

function GraphView({ scene }: { scene: GraphScene }) {
  const positions = scene.positions ?? Array.from({ length: scene.count }, (_, i) => {
    const angle = Math.PI * 2 * i / scene.count - Math.PI / 2;
    return scene.count === 1 ? [50, 50] : [50 + 37 * Math.cos(angle), 50 + 37 * Math.sin(angle)];
  });
  const activeEdge = (u: number, v: number) => scene.edge && (scene.edge[0] === u && scene.edge[1] === v || scene.edge[0] === v && scene.edge[1] === u);
  return <div className="demo-visual graph-visual">
    <div className="graph-layout">
      <div className="graph-stage" role="img" aria-label={`图包含 ${scene.count} 个顶点，边：${scene.edges.map(e => e.join('-')).join('，')}。当前顶点 ${scene.current ?? '无'}。`}>
        {scene.edges.map(([u, v]) => {
          const [x, y] = positions[u]; const [x2, y2] = positions[v];
          return <div key={`${u}-${v}`} className={`graph-edge ${activeEdge(u, v) ? 'edge-active' : ''}`}
            style={{ left: `${x}%`, top: `${y}%`, width: `${Math.hypot(x2 - x, y2 - y)}%`, transform: `rotate(${Math.atan2(y2 - y, x2 - x)}rad)` }}/>;
        })}
        {positions.map(([x, y], i) => {
          const tone = scene.current === i ? 'compare' : scene.frontier.includes(i) ? 'active' : scene.visited.includes(i) ? 'done' : 'normal';
          return <div key={i} className={`graph-node tone-${tone}`} style={{ left: `${x}%`, top: `${y}%` }}>
            <strong>{scene.labels?.[i] ?? i}</strong>{scene.distances && <small>{scene.distances[i] < 0 ? '∞' : `d=${scene.distances[i]}`}</small>}
          </div>;
        })}
      </div>
      <div className="graph-state">
        <strong>{scene.traversal === 'BFS' ? '待访问队列（左端出队）' : '递归调用栈（右端为栈顶）'}</strong>
        <div className="node-sequence">{scene.frontier.length ? scene.frontier.map((n, i) => <span className="sequence-node tone-active" key={i}>{scene.labels?.[n] ?? n}</span>) : <span className="muted-text">空</span>}</div>
        <strong>访问顺序</strong>
        <div className="node-sequence">{scene.order.length ? scene.order.map((n, i) => <span className="sequence-node tone-done" key={i}>{scene.labels?.[n] ?? n}</span>) : <span className="muted-text">尚未访问</span>}</div>
        {scene.distances && <><strong>最短距离</strong><div className="distance-list">{scene.distances.map((d, i) => <span key={i}>{i}: <b>{d === -1 ? '∞' : d}</b></span>)}</div></>}
      </div>
    </div>
    <div className="demo-legend"><span><i className="tone-compare"/>当前顶点/边</span><span><i className="tone-active"/>待处理/栈中</span><span><i className="tone-done"/>已访问</span></div>
  </div>;
}

function DemoPlayer({ demo }: { demo: Demo }) {
  const [draft, setDraft] = useState<DemoInput>({ ...demo.defaults });
  const [applied, setApplied] = useState<DemoInput>({ ...demo.defaults });
  const [frames, setFrames] = useState(() => demo.run(demo.defaults));
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(650);
  const [error, setError] = useState('');
  const dirty = demo.fields.some(field => draft[field] !== applied[field]);
  const frame = frames[index];
  useEffect(() => {
    if (!playing) return;
    if (index >= frames.length - 1) { setPlaying(false); return; }
    const timer = window.setTimeout(() => setIndex(i => Math.min(i + 1, frames.length - 1)), speed);
    return () => window.clearTimeout(timer);
  }, [playing, speed, index, frames.length]);
  function apply(input: DemoInput) {
    setPlaying(false);
    try {
      const next = demo.run(input);
      setFrames(next); setIndex(0); setApplied({ ...input }); setError('');
    } catch (reason) { setError(reason instanceof Error ? reason.message : '输入无效'); }
  }
  function seek(next: number) { setPlaying(false); setIndex(Math.max(0, Math.min(frames.length - 1, next))); }
  function play() {
    if (playing) { setPlaying(false); return; }
    if (index === frames.length - 1) setIndex(0);
    setPlaying(true);
  }
  function randomize() {
    const values = Array.from({ length: 8 }, () => Math.floor(Math.random() * 19) - 4);
    if (demo.id === 'binary') values.sort((a, b) => a - b);
    const next = { ...draft, values: values.join(', ') };
    setDraft(next); apply(next);
  }
  const sortable = ['bubble', 'insertion', 'quick', 'binary'].includes(demo.id);
  return <div className="demo-player">
    <div className="demo-intro"><h2>{demo.name}</h2><p>{demo.description}</p><span className="complexity">{demo.complexity}</span></div>
    <form className="demo-inputs" onSubmit={event => { event.preventDefault(); apply(draft); }}>
      <div className="demo-field-grid">
        {demo.fields.map(field => <label key={field} className={`demo-field ${['values', 'edges', 'operations'].includes(field) ? 'wide' : ''}`}>
          <span>{demo.id === 'dp' && field === 'target' ? '目标台阶数（0–12）' : demo.id === 'hash-table' && field === 'capacity' ? '哈希表容量' : demo.id === 'binary-tree' && field === 'values' ? '节点值（按层序，1–7 个）' : fieldLabels[field]}</span>
          {field === 'operations' ? <textarea rows={2} value={draft[field]} maxLength={800} onChange={event => { setDraft(old => ({ ...old, [field]: event.target.value })); setPlaying(false); }}/>
            : <input value={draft[field]} maxLength={field === 'edges' ? 300 : 150} onChange={event => { setDraft(old => ({ ...old, [field]: event.target.value })); setPlaying(false); }}/>}
        </label>)}
      </div>
      {demo.fields.includes('operations') && <p className="demo-hint">{demo.id === 'hash-table' ? 'insert 10 表示插入键，find 10 表示查找键。' : demo.id === 'array' || demo.id === 'linked-list' ? 'push 10、pop、insert 1 9、erase 2、set 0 7。' : 'push 10 表示写入 10，pop 表示读取/弹出。'}</p>}
      <div className="demo-input-actions">
        <button className="demo-primary" type="submit">生成演示</button>
        {sortable && <button type="button" className="demo-secondary" onClick={randomize}>随机数组</button>}
        <button type="button" className="demo-secondary" onClick={() => { const next = { ...demo.defaults }; setDraft(next); apply(next); }}>恢复示例</button>
        {dirty && <span className="demo-hint">输入已修改，请重新生成</span>}
      </div>
      {error && <div className="demo-error" role="alert">{error} 当前仍显示上次有效演示。</div>}
    </form>
    <div className="demo-workbench"><div className="demo-stage">
      <div className="demo-stage-heading"><strong>执行状态</strong><span>步骤 {index + 1} / {frames.length}</span></div>
      {frame.scene.kind === 'array' ? <ArrayView scene={frame.scene}/> : <GraphView scene={frame.scene}/>}
      <div className="demo-message" aria-live="polite">{frame.message}</div>
      <div className="demo-facts">{frame.facts.map(([name, value]) => <div key={name}><span>{name}</span><strong>{value}</strong></div>)}</div>
      <div className="demo-timeline">
        <input type="range" aria-label="执行进度" min={0} max={frames.length - 1} value={index} disabled={frames.length < 2} onChange={event => seek(Number(event.target.value))}/>
        <div className="demo-controls">
          <button title="回到开始" aria-label="回到开始" onClick={() => seek(0)} disabled={index === 0 && !playing}>|◀</button>
          <button onClick={() => seek(index - 1)} disabled={index === 0}>‹ 上一步</button>
          <button className="demo-primary" onClick={play} disabled={frames.length < 2}>{playing ? 'Ⅱ 暂停' : index === frames.length - 1 ? '↻ 重播' : '▶ 播放'}</button>
          <button onClick={() => seek(index + 1)} disabled={index === frames.length - 1}>下一步 ›</button>
          <button title="跳到末尾" aria-label="跳到末尾" onClick={() => seek(frames.length - 1)} disabled={index === frames.length - 1}>▶|</button>
          <label className="demo-speed">速度 <select aria-label="播放速度" value={speed} onChange={event => setSpeed(Number(event.target.value))}>
            <option value={1200}>0.5×</option><option value={650}>1×</option><option value={325}>2×</option>
          </select></label>
        </div>
      </div>
    </div>
    <div className="trace-code">
      <div className="trace-code-header"><strong>C++ 核心步骤</strong><span>随执行步骤同步高亮</span></div>
      <div className="trace-code-body">{demo.code.map((line, i) => <div key={i} className={`trace-line ${i === frame.line ? 'line-active' : ''}`}><span>{i + 1}</span><code>{line}</code></div>)}</div>
    </div></div>
  </div>;
}

export default function AlgorithmDemo({ demos }: { demos: Demo[] }) {
  const [selected, setSelected] = useState(demos[0].id);
  const demo = demos.find(d => d.id === selected) ?? demos[0];
  return <div className="algorithm-demo">
    {demos.length > 1 && <div className="demo-picker" aria-label="选择演示算法">{demos.map(d => <button key={d.id} onClick={() => setSelected(d.id)} aria-pressed={d.id === demo.id} className={d.id === demo.id ? 'selected' : ''}>{d.name}</button>)}</div>}
    <DemoPlayer key={demo.id} demo={demo}/>
  </div>;
}
