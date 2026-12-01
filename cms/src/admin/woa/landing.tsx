import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

/*
 * Opening "Content Manager" shows Pages. Strapi itself opens the alphabetically first type (that was "Audit log"
 * once the number codes were dropped from the names), so a click on the Content Manager icon, or loading its bare
 * address, is noted here and the list it lands on is swapped for Pages.
 */
const KEY = 'woa-cm-landing';
const PAGES = '/content-manager/collection-types/api::page.page?page=1&plugins[i18n][locale]=en';
const isCmHome = (path: string) => /\/admin\/content-manager\/?$/.test(path);

export function watchContentManagerLanding() {
  try {
    if (isCmHome(window.location.pathname)) sessionStorage.setItem(KEY, String(Date.now()));
    document.addEventListener('click', (e) => {
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (a && isCmHome(new URL(a.href, window.location.href).pathname)) sessionStorage.setItem(KEY, String(Date.now()));
    }, true);
  } catch { /* no sessionStorage: Strapi's own landing stays */ }
}

// Mounted in the list view (injection zone listView.actions); renders nothing
export function LandingRedirect() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  useEffect(() => {
    let at = 0;
    try { at = Number(sessionStorage.getItem(KEY) || 0); sessionStorage.removeItem(KEY); } catch { return; }
    if (at && Date.now() - at < 5000 && !pathname.includes('api::page.page')) navigate(PAGES, { replace: true });
  }, []);
  return null;
}
