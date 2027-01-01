import { expect, test } from 'bun:test';
import { defaultLocalePath } from '../src/i18n/default-locale-path';
import { categoryFilter } from '../src/lib/category-filter';
import { parseListPageSeo } from '../src/lib/list-page-seo';
import { localizedSlug } from '../src/lib/localized-slug';

test('an address without a language always goes to the same German address', () => {
  expect(defaultLocalePath('/')).toBe('/de');
  expect(defaultLocalePath('/service')).toBe('/de/service');
  expect(defaultLocalePath('/projects/a-b')).toBe('/de/projects/a-b');
  expect(defaultLocalePath('/de')).toBeNull();
  expect(defaultLocalePath('/en/service')).toBeNull();
  expect(defaultLocalePath('/design')).toBe('/de/design');
});

test("another language's slug resolves to this language's slug", () => {
  const records = {
    de: [{ id: '1', slug: 'wasserverteilung' }, { id: '2', slug: 'gleich' }, { id: '3', slug: 'nur-deutsch' }],
    en: [{ id: '1', slug: 'water-distribution' }, { id: '2', slug: 'gleich' }],
  };
  expect(localizedSlug(records, 'de', 'water-distribution')).toBe('wasserverteilung');
  expect(localizedSlug(records, 'en', 'wasserverteilung')).toBe('water-distribution');
  expect(localizedSlug(records, 'de', 'wasserverteilung')).toBeNull();
  expect(localizedSlug(records, 'en', 'gleich')).toBeNull();
  expect(localizedSlug(records, 'en', 'nur-deutsch')).toBeNull();
  expect(localizedSlug(records, 'en', 'unbekannt')).toBeNull();
});

test('a slug that belongs to another record of this language is never redirected away', () => {
  const records = { de: [{ id: '1', slug: 'a' }, { id: '2', slug: 'b' }], en: [{ id: '1', slug: 'b' }, { id: '2', slug: 'c' }] };
  expect(localizedSlug(records, 'de', 'b')).toBeNull();
});

test('empty managed fields leave the page its own text', () => {
  expect(parseListPageSeo({ product: { title: ' Kühltürme ', description: '', og_image: '' } }, 'product')).toEqual({ title: 'Kühltürme' });
  expect(parseListPageSeo(null, 'product')).toEqual({});
  expect(parseListPageSeo({ product: 'x' }, 'product')).toEqual({});
});

test('only categories with items are offered, an unknown category shows nothing', () => {
  const items = [{ id: 'p1', category_id: 'c1' }, { id: 'p2', category_id: 'c2' }];
  const categories = [{ id: 'c1', slug: 'offen' }, { id: 'c2', slug: 'geschlossen' }, { id: 'c3', slug: 'news' }];
  expect(categoryFilter(items, categories).categories.map(c => c.slug)).toEqual(['offen', 'geschlossen']);
  expect(categoryFilter(items, categories, 'offen').items.map(i => i.id)).toEqual(['p1']);
  expect(categoryFilter(items, categories, 'news').items).toEqual([]);
});
