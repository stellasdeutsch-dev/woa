// What the search window and the results page show besides results: the quick links (the menu's own labels and icons) and the
// service texts (site.json, 09 · Interface texts in the CMS).
import { navFor, url, EMAIL } from './site';
import { L, t, navLabel, type Lang } from './i18n';

export const quickLinks = (lang: Lang) => {
  const NAV = navFor(lang);
  const child = (href: string) => NAV.flatMap(n => n.children ?? []).find(c => c.href === L(href, lang));
  const top = (href: string) => NAV.find(n => n.href === L(href, lang));
  return [
    { n: top('/woa/'), i: 'rings' }, { n: top('/olympians/'), i: 'user' }, { n: top('/noas/'), i: 'globe' }, { n: top('/news/'), i: 'news' },
    { n: child('/olympians/oly/'), i: 'oly' }, { n: child('/noas/noa-directory/'), i: 'directory' }, { n: child('/noas/grants/'), i: 'grant' }, { n: child('/woa/contact-us/'), i: 'contact' },
  ].filter(x => x.n).map(x => ({ t: x.n!.label, u: url(x.n!.href), i: x.i }));
};

export const searchTexts = (lang: Lang) => {
  const tr = t(lang) as Record<string, string>;
  return {
    quick: tr.searchQuick, recent: tr.searchRecent, related: tr.searchRelated, pages: tr.pages, news: navLabel('/news/', 'News', lang), documents: tr.searchDocuments,
    searching: tr.searchSearching, showingFor: tr.searchShowingFor, didYouMean: tr.searchDidYouMean, otherLangs: tr.searchOtherLangs, nothing: tr.searchNothing,
    hint: tr.searchHint, write: tr.searchWrite, email: EMAIL, allFor: tr.searchAllFor, found: tr.searchFound, found1: tr.searchFound1, listedOn: tr.searchListedOn,
    pageN: tr.searchPageN, inDocs: tr.searchInDocs, resultsFor: tr.searchResultsFor, resultsFor1: tr.searchResultsFor1, more: tr.searchMore, path: tr.searchPath,
    section: tr.section, docsAll: tr.searchDocsAll,
  };
};
