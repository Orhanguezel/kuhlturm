import assert from 'node:assert/strict';
import { test } from 'node:test';
import { defaultLocalePath } from '../src/i18n/default-locale-path';
import { categoryFilter } from '../src/lib/category-filter';
import { parseListPageSeo } from '../src/lib/list-page-seo';
import { localizedSlug } from '../src/lib/localized-slug';
import { siteVerification } from '../src/lib/site-verification';

test('an address without a language always goes to the same German address', () => {
  assert.equal(defaultLocalePath('/'), '/de');
  assert.equal(defaultLocalePath('/service'), '/de/service');
  assert.equal(defaultLocalePath('/projects/a-b'), '/de/projects/a-b');
  assert.equal(defaultLocalePath('/de'), null);
  assert.equal(defaultLocalePath('/en/service'), null);
  assert.equal(defaultLocalePath('/design'), '/de/design');
});

test("another language's slug resolves to this language's slug", () => {
  const records = {
    de: [{ id: '1', slug: 'wasserverteilung' }, { id: '2', slug: 'gleich' }, { id: '3', slug: 'nur-deutsch' }],
    en: [{ id: '1', slug: 'water-distribution' }, { id: '2', slug: 'gleich' }],
  };
  assert.equal(localizedSlug(records, 'de', 'water-distribution'), 'wasserverteilung');
  assert.equal(localizedSlug(records, 'en', 'wasserverteilung'), 'water-distribution');
  assert.equal(localizedSlug(records, 'de', 'wasserverteilung'), null);
  assert.equal(localizedSlug(records, 'en', 'gleich'), null);
  assert.equal(localizedSlug(records, 'en', 'nur-deutsch'), null);
  assert.equal(localizedSlug(records, 'en', 'unbekannt'), null);
});

test('a slug that belongs to another record of this language is never redirected away', () => {
  const records = { de: [{ id: '1', slug: 'a' }, { id: '2', slug: 'b' }], en: [{ id: '1', slug: 'b' }, { id: '2', slug: 'c' }] };
  assert.equal(localizedSlug(records, 'de', 'b'), null);
});

test('empty managed fields leave the page its own text', () => {
  assert.deepEqual(parseListPageSeo({ product: { title: ' Kühltürme ', description: '', og_image: '' } }, 'product'), { title: 'Kühltürme' });
  assert.deepEqual(parseListPageSeo(null, 'product'), {});
  assert.deepEqual(parseListPageSeo({ product: 'x' }, 'product'), {});
});

test('only categories with items are offered, an unknown category shows nothing', () => {
  const items = [{ id: 'p1', category_id: 'c1' }, { id: 'p2', category_id: 'c2' }];
  const categories = [{ id: 'c1', slug: 'offen' }, { id: 'c2', slug: 'geschlossen' }, { id: 'c3', slug: 'news' }];
  assert.deepEqual(categoryFilter(items, categories).categories.map(c => c.slug), ['offen', 'geschlossen']);
  assert.deepEqual(categoryFilter(items, categories, 'offen').items.map(i => i.id), ['p1']);
  assert.deepEqual(categoryFilter(items, categories, 'news').items, []);
});

test('composed and decomposed umlauts are the same slug', () => {
  const records = { de: [{ id: '1', slug: 'kühlturm'.normalize('NFC') }], en: [{ id: '1', slug: 'cooling-tower' }] };
  assert.equal(localizedSlug(records, 'de', 'kühlturm'.normalize('NFD')), null);
  assert.equal(localizedSlug(records, 'en', 'kühlturm'.normalize('NFD')), 'cooling-tower');
});

test('ownership codes come from the setting and malformed values are dropped', () => {
  assert.equal(siteVerification(undefined), undefined);
  assert.equal(siteVerification({ bing: '"><script>', yandex: 12 }), undefined);
  assert.deepEqual(siteVerification({ yandex: 'abcdef0123456789' }), { yandex: 'abcdef0123456789' });
});
