// Pages visited in this tab (sessionStorage), shown in the empty search window. Private mode or blocked storage: nothing kept.
const KEY = 'woa.recent';
export type Visit = { t: string; u: string };
export const readRecent = (): Visit[] => { try { const v = JSON.parse(sessionStorage.getItem(KEY) || '[]'); return Array.isArray(v) ? v.filter((x) => x && typeof x.t === 'string' && typeof x.u === 'string' && x.u.startsWith('/')) : []; } catch { return []; } };
/** Remembers the current page: its heading (or title), its address; the search page and the 404 page are not kept. */
export const recordVisit = () => {
  try {
    if (/\/search\/?$/.test(location.pathname) || document.querySelector('[data-notfound]') || document.querySelector('meta[http-equiv="refresh"]')) return;
    const t = (document.querySelector('main h1')?.textContent || document.title.replace(/\s\|.*$/, '')).replace(/\s+/g, ' ').trim();
    if (!t) return;
    const u = location.pathname;
    const list = [{ t: t.slice(0, 120), u }, ...readRecent().filter((x) => x.u !== u)].slice(0, 6);
    sessionStorage.setItem(KEY, JSON.stringify(list));
  } catch { /* private mode */ }
};
