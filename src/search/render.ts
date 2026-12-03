// Pieces of the search results shared by the window and the results page: the type icon, where a result lives (the path on the
// site and the section with the words), where a document is listed, and the ready answers (contacts, grant dates).
import { BASE, type Hit } from './engine';
import { esc } from './text.js';

export const icon = (name: string, cls = 'icon') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
export const ICON: Record<string, string> = { page: 'website', news: 'news', practice: 'practice', noa: 'directory', document: 'doc' };
/** The words of a snippet as text, keeping only Pagefind's <mark> (the snippet is already escaped by Pagefind). */
export const snippet = (h: string) => String(h || '').replace(/<(?!\/?mark>)[^>]*>/g, '');
/** Link attributes: a file or another site opens in a new tab. */
export const target = (u: string) => (/^https?:/.test(u) || /\.(pdf|docx?|xlsx?|pptx?|zip)(#|$)/i.test(u) ? ' target="_blank" rel="noopener"' : '');
/** Where a result is on the site, as text: «NOAs › NOA Directory», a news item's date, the section with the words. */
export const whereText = (h: Hit) => [...(h.crumbs || []).map((c) => c[0]), h.date, h.sec?.t].filter(Boolean).join(' › ');
/** The same as links (results page). */
export const pathNav = (h: Hit, label: string) => {
  const parts = (h.crumbs || []).map(([t, p]) => `<a href="${esc(BASE + p)}">${esc(t)}</a>`);
  if (h.date) parts.push(`<span>${esc(h.date)}</span>`);
  return parts.length ? `<nav class="sr-path" aria-label="${esc(label)}">${parts.join('<span class="sr-sep" aria-hidden="true">›</span>')}</nav>` : '';
};
/** «Listed on <page>» for a document. */
export const listedOn = (from: string | undefined, path: string | undefined, label: string, link = true) => from ? `<span class="sr-listed">${esc(label)}: ${path && link ? `<a href="${esc(BASE + path)}">${esc(from)}</a>` : esc(from)}</span>` : '';

/** A ready answer: a small card with the site's own lines (contacts, dates) and a link to the page they come from. */
export const answerCard = (a: any) => `<section class="s-answer" aria-label="${esc(a.title)}"><a class="s-answer-h" href="${esc(BASE + a.href)}"><strong>${esc(a.title)}</strong>${icon('arrow')}</a><ul>${a.items.map((i: any) => `<li>${icon(i.icon || 'about')}<span>${i.u ? `<a href="${esc(/^(mailto:|https?:)/.test(i.u) ? i.u : BASE + i.u)}"${target(i.u)}>${esc(i.t)}</a>` : `<span class="s-answer-t">${esc(i.t)}</span>`}${i.sub ? `<small>${esc(i.sub)}</small>` : ''}</span></li>`).join('')}</ul></section>`;
