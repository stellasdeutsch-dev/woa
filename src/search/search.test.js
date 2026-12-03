// Unit tests of the search's pure functions: npm test (node:test, no extra packages).
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { fold, stem, htmlText, wordsOf, esc } from './text.js';
import { swapAzerty, lev, dist } from './normalize.js';
import { closestIn, correctWith, dictFrom, realWords, variantsFrom, vocabFrom, sameButAccents } from './correct.js';
import { replacedOnly, synonymFor, wordSyn, SYN, ASK } from './lexicon.js';
import { coreWords, crumbsOf, dedupeDocs, exactLast, fits, holds, namesFirst, promoteNames, rankHits, RANK, sectionOf } from './rank.js';
import { suggestFrom, sugWords, sugRow } from './suggest.js';

const hit = (o) => ({ title: '', url: '/woa/x/', excerpt: '', kind: 'page', score: 1, ...o });

describe('text', () => {
  it('folds accents, ligatures and apostrophes', () => {
    assert.equal(fold('Santé'), 'sante');
    assert.equal(fold('Subvención INSCRIPCIÓN'), 'subvencion inscripcion');
    assert.equal(fold('Garçon Über Œuvre'), 'garcon uber oeuvre');
    assert.equal(fold('L’Étude'), "l'etude");
  });
  it('folding twice changes nothing (idempotent)', () => {
    for (const s of ['Santé', 'Contáctenos', 'Œuvre', 'ÑANDÚ', 'olympian.org']) assert.equal(fold(fold(s)), fold(s));
  });
  it('stems plural and common endings the same way in the three languages', () => {
    assert.equal(stem('grants'), stem('grant'));
    assert.equal(stem('olympiques'), stem('olympique'));
    assert.equal(stem('olympiennes'), stem('olympien'));
    assert.equal(stem('olympiens'), stem('olympien'));
    assert.equal(stem('subvenciones'), stem('subvención'));
    assert.equal(stem('universities'), stem('university'));
    assert.equal(stem('addresses'), stem('address'));
    assert.equal(stem('olympians'), 'olympian');
  });
  it('keeps short words and is conservative', () => {
    assert.equal(stem('oly'), 'oly');
    assert.equal(stem('news'), 'news');
    assert.notEqual(stem('olympia'), stem('olympian'));
  });
  it('stemming twice changes nothing more than once for plural forms', () => {
    for (const w of ['grants', 'olympians', 'subvenciones', 'associations']) assert.equal(stem(stem(w)), stem(w));
  });
  it('reads the text of HTML and escapes it back', () => {
    assert.equal(htmlText('<b>Grants&nbsp;&amp; funding</b> <i>it&#39;s</i>'), 'Grants & funding it’s');
    assert.equal(esc('<a href="x">&</a>'), '&lt;a href=&quot;x&quot;&gt;&amp;&lt;/a&gt;');
    assert.deepEqual(wordsOf('Olympian.org Email, L’Étude!'), ['olympian.org', 'email', "l'etude"]);
  });
});

describe('other spellings', () => {
  it('swaps the AZERTY keys back', () => {
    assert.equal(swapAzerty('qssociqtion'), 'association');
    assert.equal(swapAzerty(';ission'), 'mission');
    assert.equal(swapAzerty('oly'), '');
    assert.equal(swapAzerty('santé'), '');
  });
  it('swapping twice gives the letters back (round trip)', () => {
    for (const w of ['association', 'awards', 'quiz']) assert.equal(swapAzerty(swapAzerty(w)), w);
  });
  it('counts edits, a swap of neighbours as one', () => {
    assert.equal(lev('olimpian', 'olympian'), 1);
    assert.equal(lev('', 'abc'), 3);
    assert.equal(lev('grnats', 'grants'), 2);
    assert.equal(dist('grnats', 'grants'), 1);
    assert.equal(dist('helath', 'health'), 1);
    assert.equal(dist('grants', 'grants'), 0);
  });
});

describe('corrections', () => {
  const names = [{ l: 'Grants', p: '/noas/grants/' }, { l: 'NOA Directory', p: '/noas/noa-directory/' }, { l: 'Olympian.org Email', p: '/olympians/olympian-org-email/' }, { l: 'Association', p: '/x/' }];
  const d = dictFrom(names);
  it('takes the words of page names', () => {
    assert.ok(d.includes('grants') && d.includes('directory') && d.includes('olympian'));
  });
  it('accepts only real words as other spellings', () => {
    assert.ok(realWords('grants', d));
    assert.ok(!realWords('qwzx', d));
    assert.deepEqual(variantsFrom('qssociqtion', 'fr', d), ['association']);
    assert.deepEqual(variantsFrom('qssociqtion', 'en', d), []);
  });
  it('finds the closest page-name word', () => {
    assert.equal(closestIn('grnats', d), 'grants');
    assert.equal(closestIn('directroy', d), 'directory');
    assert.equal(closestIn('zzzzzz', d), '');
  });
  const v = vocabFrom(['olympians', 'olympian', 'grants', 'inscripción', 'health', 'subvenciones', 'monaco']);
  it('corrects a mistyped word to the most frequent close word', () => {
    assert.equal(correctWith('olimpian', v, 'en'), 'olympian');
    assert.equal(correctWith('grnats', v, 'en'), 'grants');
    assert.equal(correctWith('helath study', v, 'en'), 'health study');
    // another form of a word the site uses is not a typo: Pagefind finds it by its stem
    assert.equal(correctWith('subvencion', v, 'es'), '');
    assert.equal(correctWith('olympien', vocabFrom(['olympiens']), 'fr'), '');
  });
  it('puts the accents back as a sure replacement', () => {
    assert.equal(correctWith('inscripcion', v, 'es', true), 'inscripción');
    assert.ok(sameButAccents('inscripcion', 'Inscripción'));
  });
  it('leaves known words, short words and numbers alone', () => {
    assert.equal(correctWith('grants', v, 'en'), '');
    assert.equal(correctWith('oly 2024', v, 'en'), '');
  });
});

describe('lexicon', () => {
  it('maps what people type to the site’s page names', () => {
    assert.equal(synonymFor('post-nominal', 'en'), 'oly');
    assert.equal(synonymFor('Funding', 'en'), 'grants');
    assert.equal(synonymFor('subvención', 'es'), 'grants');
    assert.equal(synonymFor('santé mentale', 'fr'), 'santé');
    assert.equal(synonymFor('find my NOA', 'en'), 'noa directory');
    assert.equal(synonymFor('WOF', 'en'), '');
  });
  it('reads questions', () => {
    assert.equal(synonymFor('How do I get OLY?', 'en'), 'oly');
    assert.equal(synonymFor('comment obtenir le titre OLY', 'fr'), 'oly');
    assert.equal(synonymFor('¿Cómo obtengo el título OLY?'.replace('¿', ''), 'es'), 'oly');
  });
  it('replaces single words inside a longer query', () => {
    assert.equal(wordSyn('olympian funding', 'en'), 'olympian grants');
    assert.equal(replacedOnly('olympian funding', 'en'), 'grants');
    assert.equal(wordSyn('grants', 'en'), '');
  });
  it('is not fooled by object keys', () => {
    assert.equal(synonymFor('constructor', 'en'), '');
    assert.equal(synonymFor('__proto__', 'en'), '');
  });
  it('has the same three languages everywhere', () => {
    assert.deepEqual(Object.keys(SYN).sort(), ['en', 'es', 'fr']);
    assert.deepEqual(Object.keys(ASK).sort(), ['en', 'es', 'fr']);
  });
});

describe('query sent to Pagefind', () => {
  it('quotes a short last word only', () => {
    assert.equal(exactLast('oly'), '"oly"');
    assert.equal(exactLast('register for oly'), 'register for "oly"');
    assert.equal(exactLast('grants'), 'grants');
    assert.equal(exactLast('"oly"'), '"oly"');
    assert.equal(RANK.wholeUpTo, 3);
  });
  it('leaves out connector words, but never all of the query', () => {
    assert.equal(coreWords('olympiens du Japon'), 'olympiens Japon');
    assert.equal(coreWords('how do I get OLY?'), 'get OLY?');
    assert.equal(coreWords('the'), 'the');
    assert.equal(coreWords('de la'), 'de la');
    assert.equal(coreWords('grants'), 'grants');
  });
  it('reads breadcrumbs', () => {
    assert.deepEqual(crumbsOf('NOAs|/noas/;NOA Guide|/noas/noa-guide/'), [['NOAs', '/noas/'], ['NOA Guide', '/noas/noa-guide/']]);
    assert.deepEqual(crumbsOf(''), []);
  });
});

describe('ranking', () => {
  it('puts a page before news at the same raw score', () => {
    const hits = [hit({ kind: 'news', url: '/n' }), hit({ kind: 'page', url: '/p' })];
    assert.deepEqual(rankHits(hits, 'xyz').map((h) => h.kind), ['page', 'news']);
  });
  it('lifts a result named exactly as the query, accents folded', () => {
    const hits = [hit({ title: 'Other', url: '/a', score: 2 }), hit({ title: 'Santé', url: '/b', score: 1 })];
    assert.equal(rankHits(hits, 'sante')[0].url, '/b');
  });
  it('lowers a result whose marked words are not forms of the typed word', () => {
    const a = hit({ title: 'Games', url: '/a', excerpt: 'Olympians of <mark>Australia</mark>', score: 2 });
    const b = hit({ title: 'Members', url: '/b', excerpt: 'Olympians of <mark>Austria</mark>', score: 1 });
    assert.equal(rankHits([a, b], 'austria')[0].url, '/b');
  });
  it('lets a strong page go ahead of a news item', () => {
    const hits = [hit({ kind: 'news', url: '/n', score: 10, title: 'Grants news' }), hit({ kind: 'page', url: '/p', score: 4 })];
    assert.equal(rankHits(hits, 'grants')[0].url, '/p');
  });
  it('lifts a directory entry when its country is typed, and only then', () => {
    const noa = hit({ kind: 'noa', title: 'Monaco', url: '/woa/noas/noa-directory/#noa-mc', score: 1 });
    const news = hit({ kind: 'news', title: 'Monaco olympians celebrate', url: '/n', score: 3 });
    assert.equal(rankHits([news, noa], 'monaco olympians')[0].kind, 'noa');
    const other = hit({ kind: 'noa', title: 'Kenya', url: '/woa/noas/noa-directory/#noa-ke', score: 2 });
    assert.equal(rankHits([other, hit({ kind: 'page', url: '/p', score: 1 })], 'olympians')[0].kind, 'page');
  });
  it('keeps one result per document file', () => {
    const hits = [hit({ kind: 'document', url: '/woa/a.pdf' }), hit({ kind: 'document', url: '/woa/a.pdf' }), hit({ kind: 'page' })];
    assert.equal(dedupeDocs(hits).length, 2);
  });
  const names = [{ l: 'Grants', p: '/noas/grants/' }, { l: 'Development Grants', p: '/grants/development-grants/' }, { l: 'NOA Directory', p: '/noas/noa-directory/' }, { l: 'NOA Guide', p: '/noas/noa-guide/' }, { l: 'L’Étude sur la Santé des Olympiens de la WOA', p: '/fr/olympians/health/' }];
  it('finds page names first: exact, near, beginning with, holding the word', () => {
    assert.equal(namesFirst('grants', names)[0].p, '/noas/grants/');
    assert.equal(namesFirst('grant', names)[0].p, '/noas/grants/');
    assert.deepEqual(namesFirst('noa', names).map((n) => n.p), ['/noas/noa-directory/', '/noas/noa-guide/']);
    assert.equal(namesFirst('santé', names)[0].p, '/fr/olympians/health/');
    assert.deepEqual(namesFirst('x', names), []);
  });
  it('puts named pages in front, adding a page that was not found', () => {
    const hits = [hit({ url: '/woa/other/' })];
    promoteNames(hits, 'noa directory', names, [], (p) => `/woa${p}`, (n, url) => hit({ title: n.l, url, score: 0 }));
    assert.equal(hits[0].url, '/woa/noas/noa-directory/');
    assert.equal(hits.length, 2);
  });
  it('does not promote pages when only news is asked for', () => {
    const hits = [hit({ url: '/woa/n/', kind: 'news' })];
    promoteNames(hits, 'grants', names, ['news'], (p) => `/woa${p}`, (n, url) => hit({ url }));
    assert.equal(hits.length, 1);
  });
  it('does not take Pagefind’s fallback for a word it does not know as a match', () => {
    assert.ok(!holds(hit({ title: 'Athletes Forum', excerpt: 'a <mark>Q</mark> and A session' }), 'qzxvbnmpl'));
    assert.ok(holds(hit({ title: 'Grants', excerpt: 'the <mark>grants</mark>' }), 'grant'));
    assert.ok(holds(hit({ kind: 'document', title: 'Anything' }), 'qzxvbnmpl'));
  });
  it('checks whether the results hold what was typed', () => {
    assert.ok(fits([hit({ title: 'Olympian.org Email' })], 'olympian email'));
    assert.ok(fits([hit({ title: 'Grants', excerpt: 'the <mark>grant</mark>' })], 'grants'));
    assert.ok(!fits([hit({ title: 'Olimpia' })], 'olimpian'));
    assert.ok(fits([hit({ title: 'Santé' })], 'sante'));
  });
  it('picks the section of a page with most of the words', () => {
    const d = { content: 'Grants Programme Important Dates April 2026 applications open', meta: { title: 'Grants' }, sub_results: [
      { url: '/woa/noas/grants/#programme', title: 'Grants Programme', locations: [0, 1], weighted_locations: [{ weight: 1 }] },
      { url: '/woa/noas/grants/#dates', title: 'Important Dates', locations: [2, 3, 4, 5, 6, 7], weighted_locations: [{ weight: 1 }, { weight: 1 }] },
    ] };
    assert.equal(sectionOf(d, 'important dates')?.u, '/woa/noas/grants/#dates');
  });
});

describe('suggestions', () => {
  const data = { p: [['NOA Directory', 5], ['NOA Guide', 5], ['Grants', 5], ['Development Grants', 3], ['Olympian.org Email', 5], ['Subventions de développement', 3]], c: { noa: ['directory', 'guide'], olympian: ['email'] } };
  it('suggests phrases matching the typed words', () => {
    assert.deepEqual(suggestFrom(data, 'noa').slice(0, 2), ['NOA Directory', 'NOA Guide']);
    assert.ok(suggestFrom(data, 'gra').includes('Grants'));
    assert.ok(suggestFrom(data, 'developpement').includes('Subventions de développement'));
  });
  it('continues with the words that follow on the site', () => {
    assert.ok(suggestFrom(data, 'olympian ').some((s) => /email/i.test(s)));
  });
  it('suggests nothing for one letter or the exact phrase', () => {
    assert.deepEqual(suggestFrom(data, 'n'), []);
    assert.ok(!suggestFrom(data, 'grants').includes('Grants'));
  });
  it('marks what the suggestion adds, escaped', () => {
    const html = sugRow('NOA Directory', sugWords('noa d'));
    assert.match(html, /D<b>irectory<\/b>/);
    assert.ok(!sugRow('<x>', ['x']).includes('<x>'));
  });
});
