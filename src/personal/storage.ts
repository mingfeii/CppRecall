import { invoke, isTauri } from '@tauri-apps/api/core';
import { emptyPersonal, validatePersonal, type PersonalData } from './model';

const key = 'cpprecall.personal.v1';
let previous: string | null | undefined;
export async function loadPersonal(): Promise<PersonalData> {
  const raw = isTauri() ? await invoke<string | null>('load_personal_library') : localStorage.getItem(key);
  const data = raw === null ? emptyPersonal() : validatePersonal(JSON.parse(raw));
  previous = raw;
  return data;
}
export async function storePersonal(data: PersonalData): Promise<void> {
  const text = JSON.stringify(validatePersonal(data), null, 2);
  if (previous === undefined) throw new Error('个人库尚未成功加载。');
  if (isTauri()) await invoke('save_personal_library', { content: text, expected: previous });
  else {
    if (localStorage.getItem(key) !== previous) throw new Error('个人库已被其他窗口修改，请重新启动。');
    localStorage.setItem(key, text);
  }
  previous = text;
}
export async function exportText(filename: string, content: string): Promise<boolean> {
  if (isTauri()) return invoke<boolean>('export_personal_file', { filename, content });
  const url = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' }));
  const a = document.createElement('a'); a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return true;
}
