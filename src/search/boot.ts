// What every page loads for search: the keys and buttons that open the window, and the visit kept for "Recently visited".
// The window itself (window.ts, the engine and Pagefind) loads on the first open, or when the pointer reaches a search button.
import { recordVisit } from './recent';

export function bootSearch() {
  const dlg = document.getElementById('search') as HTMLDialogElement | null;
  recordVisit();
  if (!dlg) return;
  let mod: Promise<{ onOpen: () => void }> | null = null;
  const load = () => (mod ||= import('./window').then((m) => m.initWindow(dlg)).catch((e) => { mod = null; throw e; }));
  const open = () => {
    (document.getElementById('mobile-menu') as HTMLDialogElement | null)?.close();
    const first = !dlg.open;
    if (first) dlg.showModal();
    const qi = dlg.querySelector<HTMLInputElement>('#sd-q');
    // a new opening starts from the last query (window.ts), not from text left in the field
    if (first && qi && mod) qi.value = '';
    qi?.focus();
    load().then((w) => w.onOpen()).catch(() => {});
  };
  document.querySelectorAll<HTMLElement>('[data-open-search]').forEach((b) => {
    b.addEventListener('click', open);
    b.addEventListener('pointerenter', () => { load().catch(() => {}); }, { once: true });
  });
  // before the window has loaded, its close button and a click on the backdrop still close it
  dlg.querySelector('[data-close-search]')?.addEventListener('click', () => dlg.close());
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && !e.altKey && e.key.toLowerCase() === 'k') { e.preventDefault(); if (dlg.open) dlg.close(); else open(); return; }
    const t = e.target as HTMLElement;
    if (e.key === '/' && !dlg.open && !e.metaKey && !e.ctrlKey && !t.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"]')) { e.preventDefault(); open(); }
  });
}
