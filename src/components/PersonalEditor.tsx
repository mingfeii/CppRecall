import { useEffect, useRef, useState, type ReactNode } from 'react';
import { categories, parseMarkdown, type Entry, type Category, type Standard } from '../model';
import { standards, splitTags, validateEntry, validateSnippet, type Snippet } from '../personal/model';
import Markdown from './Markdown';

export function Modal({ title, onClose, busy = false, children, wide = false }: { title: string; onClose: () => void; busy?: boolean; children: ReactNode; wide?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => { if (dialog.open) dialog.close(); };
  }, []);
  return <dialog ref={ref} className={`personal-modal ${wide ? 'modal-wide' : ''}`} onCancel={event => { event.preventDefault(); if (!busy) onClose(); }}>
    <header className="modal-header"><h2>{title}</h2><button type="button" className="modal-close" aria-label="关闭" disabled={busy} onClick={onClose}>×</button></header>
    {children}
  </dialog>;
}
export function EntryEditor({ initial, onSave, onClose }: { initial: Entry; onSave: (entry: Entry) => Promise<void>; onClose: () => void }) {
  const [draft, setDraft] = useState(initial);
  const [tags, setTags] = useState(initial.tags.join(', '));
  const [related, setRelated] = useState(initial.related.join(', '));
  const [preview, setPreview] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const update = <K extends keyof Entry>(key: K, value: Entry[K]) => setDraft(old => ({ ...old, [key]: value }));
  async function submit() {
    setBusy(true); setError('');
    try { await onSave(validateEntry({ ...draft, tags: splitTags(tags), related: splitTags(related) })); }
    catch (e) { setError(String(e instanceof Error ? e.message : e)); setBusy(false); }
  }
  let rendered: ReactNode;
  if (preview) {
    try { parseMarkdown(draft.body); rendered = <Markdown source={draft.body}/>; }
    catch (e) { rendered = <p className="editor-error">{String(e)}</p>; }
  }
  return <Modal title="编辑个人知识条目" onClose={onClose} busy={busy} wide>
    <form className="editor-form" onSubmit={e => { e.preventDefault(); void submit(); }}>
      <div className="editor-grid">
        <label className="editor-wide">条目 ID（用于关联与去重）<input readOnly value={draft.id}/></label>
        <label className="editor-wide">标题<input required maxLength={120} value={draft.title} onChange={e => update('title', e.target.value)}/></label>
        <label>分类<select value={draft.category} onChange={e => update('category', e.target.value as Category)}>{categories.map(c => <option key={c}>{c}</option>)}</select></label>
        <label>C++ 标准<select value={draft.standard} onChange={e => update('standard', e.target.value as Standard)}>{standards.map(s => <option key={s}>{s}</option>)}</select></label>
        <label className="editor-wide">摘要<input required maxLength={300} value={draft.summary} onChange={e => update('summary', e.target.value)}/></label>
        <label className="editor-wide">关键词（逗号分隔）<input value={tags} onChange={e => setTags(e.target.value)} required/></label>
        <label className="editor-wide">关联条目 ID（可选，逗号分隔）<input value={related} placeholder="例如 vector, const" onChange={e => setRelated(e.target.value)}/></label>
      </div>
      <div className="editor-body-header"><strong>Markdown 正文</strong><button type="button" className="soft-button" onClick={() => setPreview(v => !v)}>{preview ? '返回编辑' : '渲染预览'}</button></div>
      {preview ? <div className="editor-preview">{rendered}</div> : <textarea className="markdown-editor" aria-label="Markdown 正文" value={draft.body} onChange={e => update('body', e.target.value)} maxLength={160000} rows={11}/>}
      {error && <div className="editor-error" role="alert">{error}</div>}
      <footer className="modal-actions"><button type="button" className="soft-button" disabled={busy} onClick={onClose}>取消</button><button type="submit" className="primary-button" disabled={busy}>{busy ? '保存中…' : '保存条目'}</button></footer>
    </form>
  </Modal>;
}
export function SnippetEditor({ initial, onSave, onClose }: { initial: Snippet; onSave: (snippet: Snippet) => Promise<void>; onClose: () => void }) {
  const [draft, setDraft] = useState(initial);
  const [tags, setTags] = useState(initial.tags.join(', '));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function submit() {
    setBusy(true); setError('');
    try { await onSave(validateSnippet({ ...draft, tags: splitTags(tags) })); }
    catch (e) { setError(String(e instanceof Error ? e.message : e)); setBusy(false); }
  }
  return <Modal title="编辑代码片段" onClose={onClose} busy={busy} wide>
    <form className="editor-form" onSubmit={e => { e.preventDefault(); void submit(); }}>
      <div className="editor-grid">
        <label>标题<input required maxLength={120} value={draft.title} onChange={e => setDraft(old => ({ ...old, title: e.target.value }))}/></label>
        <label>语言<input required maxLength={25} value={draft.language} onChange={e => setDraft(old => ({ ...old, language: e.target.value }))}/></label>
        <label className="editor-wide">关键词（逗号分隔，可选）<input value={tags} onChange={e => setTags(e.target.value)}/></label>
        <label className="editor-wide">代码<textarea className="markdown-editor" rows={12} required maxLength={160000} value={draft.code} onChange={e => setDraft(old => ({ ...old, code: e.target.value }))}/></label>
        <label className="editor-wide">个人备注<textarea rows={3} value={draft.notes} maxLength={20000} onChange={e => setDraft(old => ({ ...old, notes: e.target.value }))}/></label>
      </div>
      {error && <div className="editor-error" role="alert">{error}</div>}
      <footer className="modal-actions"><button className="soft-button" type="button" disabled={busy} onClick={onClose}>取消</button><button className="primary-button" type="submit" disabled={busy}>{busy ? '保存中…' : '保存片段'}</button></footer>
    </form>
  </Modal>;
}
