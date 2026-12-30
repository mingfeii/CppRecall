import { useEffect, useMemo, useRef, useState } from 'react';
import { categories, searchEntries, type Category, type Entry } from './model';
import { entries as builtins } from './knowledge';
import Markdown, { Code } from './components/Markdown';
import AlgorithmDemo from './components/AlgorithmDemo';
import { demosFor, hasDemo } from './demos';
import { EntryEditor, Modal, SnippetEditor } from './components/PersonalEditor';
import { emptyPersonal, entryMarkdown, MAX_BYTES, newId, prepareImport, searchSnippets, type PersonalData, type Snippet } from './personal/model';
import { exportText, loadPersonal, storePersonal } from './personal/storage';

type Filter = '全部条目' | '收藏' | '最近阅读' | '算法演示' | '我的条目' | '代码片段' | Category;
const icons: Record<Filter, string> = { '全部条目': '▦', '收藏': '☆', '最近阅读': '◷', '算法演示': '▷', '我的条目': '▧', '代码片段': '</>', '语言基础': '{}', '面向对象': '◇', '现代 C++': '↗', 'STL 容器': '▤', 'STL 算法': 'ƒ', '数据结构': '⋈', '工程实践': '⚙', '字符串与 I/O': 'Aa', '并发编程': '⇄', '数值计算': '∑' };
type Editor = { kind: 'entry'; entry: Entry } | { kind: 'snippet'; snippet: Snippet } |
  { kind: 'import'; preview: ReturnType<typeof prepareImport>; base: PersonalData } | { kind: 'delete'; type: 'entry' | 'snippet'; id: string; title: string };
function readIds(key: string): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
    return Array.isArray(value) ? [...new Set(value.filter((id): id is string => typeof id === 'string'))] : [];
  } catch { return []; }
}
function useIds(key: string) {
  const [ids, setIds] = useState(() => readIds(key));
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(ids)); } catch { /* storage unavailable */ } }, [ids, key]);
  return [ids, setIds] as const;
}

function EntryContent({ entry, showDemo, focused, onFocus, onSaveCode }: { entry: Entry; showDemo: boolean; focused: boolean; onFocus: (value: boolean) => void; onSaveCode?: (code: string, language: string) => void }) {
  const demos = demosFor(entry.id);
  const [tab, setTab] = useState<'reference' | 'demo'>(showDemo && demos.length ? 'demo' : 'reference');
  return <>
    {!!demos.length && <div className="entry-tabs" aria-label="条目视图">
      <button className={tab === 'reference' ? 'active' : ''} onClick={() => { setTab('reference'); onFocus(false); }} aria-pressed={tab === 'reference'}>语法速查</button>
      <button className={tab === 'demo' ? 'active' : ''} onClick={() => setTab('demo')} aria-pressed={tab === 'demo'}>▷ 交互演示</button>
      {tab === 'demo' && <button className="focus-toggle" onClick={() => onFocus(!focused)} aria-pressed={focused}>{focused ? '退出专注模式' : '⛶ 专注模式'}</button>}
    </div>}
    {tab === 'demo' && demos.length ? <AlgorithmDemo demos={demos}/> : <Markdown source={entry.body} onSaveCode={onSaveCode}/>}
  </>;
}

export default function App() {
  const [filter, setFilter] = useState<Filter>('全部条目');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(builtins[0]?.id);
  const [selectedSnippet, setSelectedSnippet] = useState('');
  const [personal, setPersonal] = useState<PersonalData>(emptyPersonal);
  const [ready, setReady] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [notice, setNotice] = useState('');
  const [editor, setEditor] = useState<Editor | null>(null);
  const [busy, setBusy] = useState(false);
  const [dialogError, setDialogError] = useState('');
  const saveLock = useRef(false);
  const importRef = useRef<HTMLInputElement>(null);
  const [favorites, setFavorites] = useIds('cpprecall.favorites.v1');
  const [recent, setRecent] = useIds('cpprecall.recent.v1');
  const [mobileReader, setMobileReader] = useState(false);
  const [focused, setFocused] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const readerRef = useRef<HTMLElement>(null);
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('cpprecall.theme') === 'dark' ? 'dark' : 'light'; } catch { return 'light'; }
  });
  useEffect(() => { document.documentElement.dataset.theme = theme; try { localStorage.setItem('cpprecall.theme', theme); } catch { /* optional */ } }, [theme]);
  useEffect(() => {
    let alive = true;
    loadPersonal().then(data => { if (alive) { setPersonal(data); setReady(true); } })
      .catch(error => { if (alive) setLoadError(`个人库加载失败，暂时禁止写入以保护现有数据：${String(error)}`); });
    return () => { alive = false; };
  }, []);
  const entries = useMemo(() => [...builtins, ...personal.entries], [personal.entries]);
  const visible = useMemo(() => {
    const base = filter === '代码片段' ? [] : filter === '我的条目' ? personal.entries :
      filter === '全部条目' ? entries : filter === '算法演示' ? entries.filter(e => hasDemo(e.id)) : filter === '收藏' ? entries.filter(e => favorites.includes(e.id)) :
      filter === '最近阅读' ? recent.map(id => entries.find(e => e.id === id)).filter((e): e is Entry => !!e) : entries.filter(e => e.category === filter);
    return searchEntries(base, query);
  }, [filter, favorites, recent, query, entries, personal.entries]);
  const active = visible.find(e => e.id === selected) ?? visible[0];
  const visibleSnippets = useMemo(() => searchSnippets(personal.snippets, query), [personal.snippets, query]);
  const snippet = visibleSnippets.find(s => s.id === selectedSnippet) ?? visibleSnippets[0];
  const isSnippet = filter === '代码片段';
  const activeId = active?.id;
  const related = active?.related.map(id => entries.find(e => e.id === id)).filter((e): e is Entry => !!e) ?? [];
  useEffect(() => {
    setFocused(false);
    if (activeId && filter !== '最近阅读') setRecent(old => [activeId, ...old.filter(id => id !== activeId)].slice(0, 40));
    readerRef.current?.scrollTo({ top: 0 });
  }, [activeId, filter, setRecent]);
  useEffect(() => { if (isSnippet) readerRef.current?.scrollTo({ top: 0 }); }, [snippet?.id, isSnippet]);
  useEffect(() => {
    const handle = (event: KeyboardEvent) => {
      if (document.querySelector('dialog[open]')) return;
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault(); setFocused(false); setFilter('全部条目'); setMobileReader(false); searchRef.current?.focus();
      }
      if (event.key === 'Escape') {
        if (document.activeElement === searchRef.current) setQuery('');
        else setFocused(false);
      }
    };
    window.addEventListener('keydown', handle);
    return () => window.removeEventListener('keydown', handle);
  }, []);
  function chooseFilter(value: Filter) { setFocused(false); setFilter(value); setQuery(''); setMobileReader(false); }
  function openEntry(entry: Entry, fromRelated = false) {
    if (fromRelated) { setFocused(false); setFilter('全部条目'); setQuery(''); }
    setSelected(entry.id);
    setRecent(old => [entry.id, ...old.filter(id => id !== entry.id)].slice(0, 40));
    setMobileReader(true);
  }
  function toggleFavorite(id: string) {
    setFavorites(old => old.includes(id) ? old.filter(item => item !== id) : [...old, id]);
  }
  async function commit(next: PersonalData) {
    if (!ready || saveLock.current) throw new Error('个人库暂不可写，请稍后重试。');
    saveLock.current = true;
    try { await storePersonal(next); setPersonal(next); }
    finally { saveLock.current = false; }
  }
  function openSnippet(item: Snippet) { setSelectedSnippet(item.id); setMobileReader(true); }
  function newEntry(copy?: Entry) {
    if (!ready) return;
    setEditor({ kind: 'entry', entry: copy ? { ...copy, id: newId('user'), title: `${copy.title} · 笔记`.slice(0, 120), related: [...copy.related], tags: [...copy.tags] } :
      { id: newId('user'), title: '', category: '工程实践', standard: 'C++17', summary: '', tags: ['笔记'], related: [], body: '## 用法与原理\n\n\n## 示例\n\n```cpp\n\n```\n\n## 注意事项\n' } });
  }
  function newSnippet(source?: Entry, code = '', language = 'cpp') {
    if (!ready) return;
    setEditor({ kind: 'snippet', snippet: { id: newId('snippet'), title: source ? `${source.title} · 代码片段`.slice(0, 120) : '', language, code, notes: '', tags: source?.tags.slice(0, 5) ?? [], sourceId: source?.id } });
  }
  async function saveEntry(entry: Entry) {
    await commit({ ...personal, entries: [entry, ...personal.entries.filter(e => e.id !== entry.id)] });
    setEditor(null); chooseFilter('我的条目'); openEntry(entry); setNotice('个人条目已保存。');
  }
  async function saveSnippet(item: Snippet) {
    await commit({ ...personal, snippets: [item, ...personal.snippets.filter(s => s.id !== item.id)] });
    setEditor(null); chooseFilter('代码片段'); openSnippet(item); setNotice('代码片段已保存。');
  }
  async function importFiles(files: File[]) {
    if (!ready || !files.length) return;
    setDialogError('');
    try {
      if (files.reduce((n, file) => n + file.size, 0) > MAX_BYTES) throw new Error('本次导入文件总大小不能超过 4 MiB。');
      const contents = await Promise.all(files.map(async file => ({ name: file.name, text: await file.text() })));
      setEditor({ kind: 'import', preview: prepareImport(contents, personal), base: personal });
    } catch (error) { setNotice(`导入失败，未修改任何数据：${String(error)}`); }
  }
  async function exportFile(filename: string, content: string) {
    try { if (await exportText(filename, content)) setNotice(`已导出 ${filename}。`); }
    catch (error) { setNotice(`导出失败：${String(error)}`); }
  }
  async function confirmMutation() {
    if (!editor || (editor.kind !== 'delete' && editor.kind !== 'import')) return;
    setBusy(true); setDialogError('');
    try {
      if (editor.kind === 'delete') {
        if (editor.type === 'entry') {
          await commit({ ...personal, entries: personal.entries.filter(e => e.id !== editor.id) });
          setFavorites(old => old.filter(id => id !== editor.id)); setRecent(old => old.filter(id => id !== editor.id));
        } else await commit({ ...personal, snippets: personal.snippets.filter(s => s.id !== editor.id) });
        setNotice('已删除所选个人数据。');
      } else {
        if (personal !== editor.base) throw new Error('导入期间个人库已变化，请关闭此窗口并重新导入。');
        await commit(editor.preview.data);
        const { entryCount, snippetCount, skipped } = editor.preview;
        chooseFilter(entryCount ? '我的条目' : '代码片段');
        setNotice(`已导入 ${entryCount} 条个人知识、${snippetCount} 个代码片段，跳过 ${skipped.length} 个重复项。`);
      }
      setEditor(null);
    } catch (error) { setDialogError(String(error)); }
    finally { setBusy(false); }
  }
  function closeEditor() { setEditor(null); setDialogError(''); }
  function requestDelete(type: 'entry' | 'snippet', id: string, title: string) {
    setDialogError(''); setEditor({ kind: 'delete', type, id, title });
  }
  const groupCount = (category: Filter) => category === '全部条目' ? entries.length : category === '算法演示' ? entries.filter(e => hasDemo(e.id)).length :
    category === '我的条目' ? personal.entries.length : category === '代码片段' ? personal.snippets.length :
    category === '收藏' ? entries.filter(e => favorites.includes(e.id)).length : category === '最近阅读' ? entries.filter(e => recent.includes(e.id)).length :
    entries.filter(e => e.category === category).length;
  const personalActive = !!active && active.id.startsWith('user-');
  const snippetSource = snippet?.sourceId ? entries.find(e => e.id === snippet.sourceId) : undefined;

  function navItem(category: Filter) {
    return <button key={category} className={`nav-item ${filter === category ? 'active' : ''}`} onClick={() => chooseFilter(category)} aria-current={filter === category ? 'page' : undefined}>
      <span className="nav-icon" aria-hidden>{icons[category]}</span><span>{category}</span><span className="nav-count">{groupCount(category)}</span>
    </button>;
  }
  return <div className="app">
    <header className="topbar">
      <div className="brand"><span className="brand-mark">C<span>++</span></span><span>CppRecall</span></div>
      <div className="search-wrap">
        <span className="search-icon" aria-hidden>⌕</span>
        <input ref={searchRef} aria-label="搜索知识库" placeholder={filter === '全部条目' ? '搜索 C++ 语法、容器、算法…' : `搜索${filter}中的条目…`} value={query}
          onChange={e => { setFocused(false); setQuery(e.target.value); setMobileReader(false); }}
          onKeyDown={e => { if (e.key === 'Enter') { if (isSnippet && snippet) openSnippet(snippet); else if (active) openEntry(active); e.currentTarget.blur(); } }}/>
        {query ? <button className="clear-search" aria-label="清空搜索" onClick={() => { setQuery(''); searchRef.current?.focus(); }}>×</button> : <kbd>Ctrl K</kbd>}
      </div>
      <button className="theme-toggle" aria-label={theme === 'dark' ? '切换浅色主题' : '切换深色主题'} onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')} title="切换主题">{theme === 'dark' ? '☀' : '☾'}</button>
    </header>
    {loadError ? <div className="library-notice error-notice" role="alert">{loadError}</div> :
      notice && <div className="library-notice" role="status"><span>{notice}</span><button onClick={() => setNotice('')}>关闭</button></div>}
    <main className={`workspace ${mobileReader ? 'mobile-reader' : ''} ${focused ? 'demo-focus' : ''}`}>
      <aside className="sidebar">
        <nav aria-label="知识库导航">
          <div className="nav-section-label">知识库</div>
          {(['全部条目', '算法演示', '收藏', '最近阅读'] as Filter[]).map(navItem)}
          <div className="nav-section-label category-label">个人库</div>
          {(['我的条目', '代码片段'] as Filter[]).map(navItem)}
          <div className="library-tools">
            <button disabled={!ready} onClick={() => importRef.current?.click()}>导入</button>
            <button disabled={!ready} onClick={() => void exportFile('cpprecall-personal.json', JSON.stringify(personal, null, 2))}>备份导出</button>
          </div>
          <input ref={importRef} hidden type="file" accept=".md,.markdown,.json" multiple onChange={event => { const files = [...(event.target.files ?? [])]; event.target.value = ''; void importFiles(files); }}/>
          <div className="nav-section-label category-label">分类</div>
          {categories.map(navItem)}
        </nav>
        <div className="sidebar-footer"><span className="offline-dot"/>离线知识库<span className="version">v0.3.1</span></div>
      </aside>
      <section className="results" aria-label="条目列表">
        <div className="results-heading personal-heading"><div><h2>{filter}</h2><span>{isSnippet ? `${visibleSnippets.length} 个片段` : `${visible.length} 个条目`}</span></div><button className="primary-button" disabled={!ready} onClick={() => isSnippet ? newSnippet() : newEntry()}>+ 新建</button></div>
        <div className="results-scroll">
          {isSnippet ? visibleSnippets.map(item => <button key={item.id} className={`result ${snippet?.id === item.id ? 'selected' : ''}`} onClick={() => openSnippet(item)} aria-current={snippet?.id === item.id ? 'true' : undefined}>
            <div className="result-title">{item.title}</div><p>{item.notes || item.code}</p><div className="result-meta"><span>{item.language}</span><span>{item.tags.slice(0, 2).join(' · ')}</span></div>
          </button>) : visible.map(entry => <button className={`result ${active?.id === entry.id ? 'selected' : ''}`} key={entry.id} onClick={() => openEntry(entry)} aria-current={active?.id === entry.id ? 'true' : undefined}>
            <div className="result-title">{entry.title}{favorites.includes(entry.id) && <span className="result-star">★</span>}</div>
            <p>{entry.summary}</p><div className="result-meta"><span>{entry.category}</span><span>{entry.standard}</span>{hasDemo(entry.id) && <span className="demo-result-label">▷ 演示</span>}{entry.id.startsWith('user-') && <span className="personal-label">个人</span>}</div>
          </button>)}
          {!(isSnippet ? visibleSnippets.length : visible.length) && <div className="empty-list">{query ? '未找到匹配内容。' : ready ? '这里还没有内容，可以新建或导入。' : '个人库尚不可用。'}</div>}
        </div>
      </section>
      <article className="reader" ref={readerRef} aria-label="知识条目">
        {isSnippet ? snippet ? <div className="reader-inner" key={snippet.id}>
          <div className="breadcrumb"><button className="back-mobile" onClick={() => setMobileReader(false)}>← 返回列表</button><span>个人库 / 代码片段</span></div>
          <div className="article-title"><h1>{snippet.title}</h1><div className="article-tools"><button className="soft-button" disabled={!ready} onClick={() => setEditor({ kind: 'snippet', snippet })}>编辑</button><button className="soft-button" disabled={!ready} onClick={() => void exportFile(`${snippet.id}.${['cpp', 'c++'].includes(snippet.language) ? 'cpp' : snippet.language === 'c' ? 'c' : 'txt'}`, snippet.code)}>导出</button><button className="soft-button" disabled={!ready} onClick={() => requestDelete('snippet', snippet.id, snippet.title)}>删除</button></div></div>
          <div className="tags"><span className="standard">{snippet.language}</span>{snippet.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          <Code code={snippet.code} language={snippet.language}/>
          {snippet.notes && <p className="snippet-notes">{snippet.notes}</p>}
          {snippetSource && <section className="related"><h2>来源条目</h2><div className="related-links"><button onClick={() => openEntry(snippetSource, true)}>{snippetSource.title} →</button></div></section>}
        </div> : <div className="empty-reader"><span aria-hidden>{'</>'}</span><h2>还没有代码片段</h2><p>新建片段，或从知识条目的代码示例中保存。</p><button disabled={!ready} onClick={() => newSnippet()}>新建代码片段</button></div>
        : active ? <div className="reader-inner" key={active.id}>
          <div className="breadcrumb"><button className="back-mobile" onClick={() => setMobileReader(false)}>← 返回列表</button><span>{active.category}</span><span> / </span><span>{active.title}</span></div>
          <div className="article-title"><h1>{active.title}</h1><div className="article-tools"><button className={`favorite ${favorites.includes(active.id) ? 'saved' : ''}`} aria-pressed={favorites.includes(active.id)} onClick={() => toggleFavorite(active.id)}>{favorites.includes(active.id) ? '★ 已收藏' : '☆ 收藏'}</button>
            {personalActive ? <><button className="soft-button" disabled={!ready} onClick={() => setEditor({ kind: 'entry', entry: active })}>编辑</button><button className="soft-button" disabled={!ready} onClick={() => void exportFile(`${active.id}.md`, entryMarkdown(active))}>导出 MD</button><button className="soft-button" disabled={!ready} onClick={() => requestDelete('entry', active.id, active.title)}>删除</button></> :
              <button className="soft-button" disabled={!ready} onClick={() => newEntry(active)}>另存笔记</button>}</div></div>
          <p className="article-summary">{active.summary}</p>
          <div className="tags"><span className="standard">{active.standard} 起</span>{active.tags.slice(0, 5).map(tag => <span key={tag}>{tag}</span>)}</div>
          <EntryContent entry={active} showDemo={filter === '算法演示'} focused={focused} onFocus={setFocused} onSaveCode={ready ? (code, language) => newSnippet(active, code, language) : undefined} key={`${active.id}:${filter === '算法演示'}`}/>
          {!!related.length && <section className="related"><h2>相关条目</h2><div className="related-links">{related.map(entry => <button key={entry.id} onClick={() => openEntry(entry, true)}>{entry.title}<span>→</span></button>)}</div></section>}
        </div> : <div className="empty-reader"><span aria-hidden>{'</>'}</span><h2>暂无可显示的条目</h2><p>清空搜索、选择分类或添加收藏后继续阅读。</p><button onClick={() => chooseFilter('全部条目')}>查看全部条目</button></div>}
      </article>
    </main>
    {editor?.kind === 'entry' && <EntryEditor key={editor.entry.id} initial={editor.entry} onSave={saveEntry} onClose={closeEditor}/>}
    {editor?.kind === 'snippet' && <SnippetEditor key={editor.snippet.id} initial={editor.snippet} onSave={saveSnippet} onClose={closeEditor}/>}
    {editor?.kind === 'import' && <Modal title="确认导入个人库" onClose={closeEditor} busy={busy}>
      <div className="modal-content"><p>导入会合并到个人库，不修改内置知识；重复 ID 将跳过。</p><div className="import-summary">新增个人条目：<b>{editor.preview.entryCount}</b><br/>新增代码片段：<b>{editor.preview.snippetCount}</b><br/>跳过重复：<b>{editor.preview.skipped.length}</b></div>
        {!!editor.preview.skipped.length && <div className="import-skipped">{editor.preview.skipped.map((name, i) => <div key={i}>{name}</div>)}</div>}
        {dialogError && <div className="editor-error">{dialogError}</div>}<div className="modal-actions"><button className="soft-button" disabled={busy} onClick={closeEditor}>取消</button><button className="primary-button" disabled={busy} onClick={() => void confirmMutation()}>{busy ? '导入中…' : '确认导入'}</button></div></div>
    </Modal>}
    {editor?.kind === 'delete' && <Modal title="删除个人数据" onClose={closeEditor} busy={busy}>
      <div className="modal-content"><p>确认删除「{editor.title}」？此操作不会删除内置条目；如需保留，请先导出备份。</p>{dialogError && <div className="editor-error">{dialogError}</div>}<div className="modal-actions"><button className="soft-button" disabled={busy} onClick={closeEditor}>取消</button><button className="danger-button" disabled={busy} onClick={() => void confirmMutation()}>确认删除</button></div></div>
    </Modal>}
  </div>;
}
