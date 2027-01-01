import type { Metadata, MetadataRoute } from 'next';
import { permanentRedirect } from 'next/navigation';
import { cache } from 'react';
import { withoutBrandSuffix } from '@ensotek/core/seo-title';
import { AVAILABLE_LOCALES, FALLBACK_LOCALE } from '@/i18n/locales';
import { fetchSetting } from '@/i18n/server';
import { parseListPageSeo, type ListPageSeo } from './list-page-seo';
import { localizedSlug } from './localized-slug';
import { API_BASE_URL } from './utils';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://kuhlturm.com').replace(/\/$/, '');
/** Yönetimdeki `seo` kaydının site adı; Google ve paylaşım kartları bunu gösterir. */
export async function getSiteName(locale: string): Promise<string> {
  const value = (await fetchSetting('seo', locale))?.value;
  const name = value && typeof value === 'object' && !Array.isArray(value) ? value.site_name : null;
  return typeof name === 'string' && name.trim() ? name.trim() : 'Kühlturm';
}
export type SeoRecord = { id: string; slug: string; locale?: string; updated_at?: string; created_at?: string; is_active?: boolean | number; is_published?: boolean | number; module_key?: string };
const sources: Record<string, { endpoint: string; params?: Record<string, string> }> = {
  product: { endpoint: '/products', params: { item_type: 'product', is_active: '1' } },
  sparepart: { endpoint: '/products', params: { item_type: 'sparepart', is_active: '1' } },
  service: { endpoint: '/services', params: { is_active: '1' } },
  projects: { endpoint: '/projects', params: { is_published: '1' } },
  references: { endpoint: '/references', params: { is_published: '1' } },
  library: { endpoint: '/library', params: { is_active: '1', is_published: '1' } },
  ...Object.fromEntries(['about', 'solutions', 'news', 'blog', 'team', 'legal'].map(section => [section, {
    endpoint: '/custom-pages', params: { ...(section === 'about' ? {} : { module_key: section }), is_published: '1' },
  }])),
};
export const getSeoRecords = cache(async (section: string, locale: string): Promise<SeoRecord[]> => {
  const source = sources[section];
  if (!source) return [];
  const records: SeoRecord[] = [];
  const seen = new Set<string>();
  for (let offset = 0; offset < 10000; offset += 200) {
    const query = new URLSearchParams({ ...source.params, locale, language: locale, limit: '200', offset: String(offset) });
    const response = await fetch(`${API_BASE_URL}${source.endpoint}?${query}`, {
      headers: { 'x-locale': locale, 'accept-language': locale }, next: { revalidate: 3600 },
    });
    if (!response.ok) throw new Error(`SEO inventory: ${section}/${locale} returned ${response.status}`);
    const data = await response.json();
    const rows: SeoRecord[] = Array.isArray(data) ? data : data.data;
    if (!Array.isArray(rows)) throw new Error(`Invalid SEO inventory: ${section}/${locale}`);
    const previousCount = seen.size;
    for (const row of rows) {
      if (!row.id || !row.slug || seen.has(row.id)) continue;
      seen.add(row.id);
      if (row.locale && row.locale !== locale) continue;
      if (section === 'about' && !['about', 'mission', 'vision', 'quality'].includes(row.module_key || '')) continue;
      if (row.is_active === 0 || row.is_active === false || row.is_published === 0 || row.is_published === false) continue;
      records.push(row);
    }
    if (rows.length < 200) return records;
    // Prevent a backend ignoring offset from silently creating an incomplete sitemap.
    if (offset > 0 && seen.size === previousCount) {
      throw new Error(`SEO inventory pagination did not advance: ${section}/${locale}`);
    }
  }
  throw new Error(`SEO inventory exceeded pagination limit: ${section}/${locale}`);
});
export function pageUrl(locale: string, path: string) { return `${SITE_URL}/${locale}${path}`; }
/** Language links of one page, with the default language also offered to every other visitor. */
export function languageLinks(paths: Array<[locale: string, path: string]>): Record<string, string> {
  const links = Object.fromEntries(paths.map(([locale, path]) => [locale, pageUrl(locale, path)]));
  const fallback = links[FALLBACK_LOCALE];
  return fallback ? { ...links, 'x-default': fallback } : links;
}
export async function getListPageSeo(locale: string, page: string): Promise<ListPageSeo> {
  return parseListPageSeo((await fetchSetting('seo_pages', locale))?.value, page);
}
/** Another language's slug would open a second copy of the page, or a 404; send it to this language's address. */
export async function redirectToLocalizedSlug(section: string, locale: string, slug: string): Promise<void> {
  const own = await getSeoRecords(section, locale);
  if (own.some(record => record.slug === slug)) return;
  const records = await Promise.all(AVAILABLE_LOCALES.map(async other => [other, await getSeoRecords(section, other)] as const));
  const target = localizedSlug(Object.fromEntries(records), locale, slug);
  if (target) permanentRedirect(`/${locale}/${section}/${encodeURIComponent(target)}`);
}
export async function routeAlternates(locale: string, path: string): Promise<Metadata['alternates']> {
  const [section, slug] = path.replace(/^\//, '').split('/');
  const paths: Array<[string, string]> = [];
  if (section && slug && sources[section]) {
    const current = (await getSeoRecords(section, locale)).find(row => row.slug === slug);
    if (current) await Promise.all(AVAILABLE_LOCALES.map(async other => {
      const match = (await getSeoRecords(section, other)).find(row => row.id === current.id);
      if (match) paths.push([other, `/${section}/${match.slug}`]);
    }));
  } else {
    for (const other of AVAILABLE_LOCALES) paths.push([other, path]);
  }
  const languages = languageLinks(paths);
  return { canonical: pageUrl(locale, path), ...(Object.keys(languages).length ? { languages } : {}) };
}
export async function withRouteMetadata(metadata: Metadata, locale: string, path: string): Promise<Metadata> {
  const [, page, slug] = path.split('/');
  const [alternates, siteName, list] = await Promise.all([
    routeAlternates(locale, path), getSiteName(locale), page && !slug ? getListPageSeo(locale, page) : ({} as ListPageSeo),
  ]);
  // İçerik kayıtları ensotek.de ile ortaktır; sonlarındaki marka eki burada bu sitenin adıyla yinelenir.
  const ownTitle = list.title ?? metadata.title;
  const title = typeof ownTitle === 'string' ? { title: withoutBrandSuffix(ownTitle, [siteName, 'Ensotek']) } : {};
  const description = list.description ? { description: list.description } : {};
  return { ...metadata, ...title, ...description, alternates, openGraph: { siteName, ...metadata.openGraph, url: pageUrl(locale, path), locale: locale === 'de' ? 'de_DE' : 'en_GB' } };
}
export async function detailSitemap(section: string): Promise<MetadataRoute.Sitemap> {
  const translations = await Promise.all(AVAILABLE_LOCALES.map(async locale => ({ locale, records: await getSeoRecords(section, locale) })));
  return translations.flatMap(({ locale, records }) => records.map(row => {
    const rawDate = row.updated_at || row.created_at;
    const date = rawDate ? new Date(rawDate) : undefined;
    const languages = languageLinks(translations.flatMap((other): Array<[string, string]> => {
      const translated = other.records.find(item => item.id === row.id);
      return translated ? [[other.locale, `/${section}/${translated.slug}`]] : [];
    }));
    return { url: pageUrl(locale, `/${section}/${row.slug}`), ...(date && !Number.isNaN(date.getTime()) ? { lastModified: date } : {}), alternates: { languages }, changeFrequency: 'monthly' as const, priority: 0.7 };
  }));
}
export const DETAIL_SECTIONS = Object.keys(sources);
