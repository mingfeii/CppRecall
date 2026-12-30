import { useEffect, useRef, useState } from 'react';
import { parseMarkdown } from '../model';

function Inline({ text }: { text: string }) {
  return <>{text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, i) =>
    part.startsWith('`') && part.endsWith('`') ? <code key={i}>{part.slice(1, -1)}</code> :
    part.startsWith('**') && part.endsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> :
    part.startsWith('*') && part.endsWith('*') ? <em key={i}>{part.slice(1, -1)}</em> :
    <span key={i}>{part}</span>)}</>;
}

const keywords = new Set('alignas auto bool break case char class const constexpr continue decltype default delete do double else enum explicit false float for friend if inline int long namespace new noexcept nullptr operator private protected public return short signed sizeof static struct switch template this throw true try typedef typename union unsigned using virtual void volatile while override final concept requires co_await'.split(' '));
function Highlight({ code, language }: { code: string; language: string }) {
  if (language !== 'cpp' && language !== 'c++' && language !== 'c') return <>{code}</>;
  const pattern = /(\/\*[\s\S]*?\*\/|\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|#[^\n]*|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b)/g;
  return <>{code.split(pattern).map((token, i) => {
    const type = token.startsWith('//') || token.startsWith('/*') ? 'comment' :
      /^["']/.test(token) ? 'string' : token.startsWith('#') ? 'directive' :
      keywords.has(token) ? 'keyword' : /^\d/.test(token) ? 'number' :
      token === 'std' ? 'namespace' : '';
    return type ? <span className={`syntax-${type}`} key={i}>{token}</span> : <span key={i}>{token}</span>;
  })}</>;
}

async function copyText(text: string) {
  try { await navigator.clipboard.writeText(text); return; } catch { /* WebView fallback */ }
  const element = document.createElement('textarea');
  element.value = text; element.style.position = 'fixed'; element.style.opacity = '0';
  document.body.appendChild(element); element.select();
  try { if (!document.execCommand('copy')) throw new Error('copy blocked'); }
  finally { element.remove(); }
}

export function Code({ code, language, onSave }: { code: string; language: string; onSave?: (code: string, language: string) => void }) {
  const [status, setStatus] = useState('复制代码');
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    try { await copyText(code); setStatus('已复制'); }
    catch { setStatus('复制失败，请手动选择'); }
    clearTimeout(timer.current); timer.current = setTimeout(() => setStatus('复制代码'), 2000);
  }
  return <div className="code-box">
    <div className="code-header"><span>{language === 'cpp' ? 'C++' : language === 'text' ? '输出 / 文本' : language}</span><div className="code-actions">{onSave && language !== 'text' && <button onClick={() => onSave(code, language)}>☆ 保存片段</button>}<button onClick={copy}>{language === 'text' && status === '复制代码' ? '复制文本' : status}</button></div></div>
    <pre><code><Highlight code={code} language={language}/></code></pre>
  </div>;
}

export default function Markdown({ source, onSaveCode }: { source: string; onSaveCode?: (code: string, language: string) => void }) {
  return <div className="markdown">{parseMarkdown(source).map((block, i) => {
    switch (block.kind) {
      case 'heading': return block.level <= 2 ? <h2 key={i}><Inline text={block.text}/></h2> : <h3 key={i}><Inline text={block.text}/></h3>;
      case 'paragraph': return <p key={i}><Inline text={block.text}/></p>;
      case 'quote': return <blockquote key={i}><Inline text={block.text}/></blockquote>;
      case 'code': return <Code key={i} code={block.text} language={block.language} onSave={onSaveCode}/>;
      case 'list': {
        const Tag = block.ordered ? 'ol' : 'ul';
        return <Tag key={i}>{block.items.map((item, j) => <li key={j}><Inline text={item}/></li>)}</Tag>;
      }
      case 'table': return <div className="table-scroll" key={i}><table><thead><tr>{block.headers.map((h, j) => <th key={j}><Inline text={h}/></th>)}</tr></thead><tbody>
        {block.rows.map((row, j) => <tr key={j}>{row.map((c, k) => <td key={k}><Inline text={c}/></td>)}</tr>)}
      </tbody></table></div>;
    }
  })}</div>;
}
