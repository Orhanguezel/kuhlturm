import type { Metadata } from 'next';

/** Ownership codes of search engines, kept in the managed `seo` setting as `site_verification: { bing, yandex }`. */
export function siteVerification(value: unknown): Metadata['verification'] | undefined {
  const codes = value && typeof value === 'object' ? (value as Record<string, unknown>) : {};
  const code = (name: string) => {
    const raw = codes[name];
    return typeof raw === 'string' && /^[A-Za-z0-9_-]{8,128}$/.test(raw.trim()) ? raw.trim() : undefined;
  };
  const bing = code('bing');
  const yandex = code('yandex');
  if (!bing && !yandex) return undefined;
  return { ...(yandex ? { yandex } : {}), ...(bing ? { other: { 'msvalidate.01': bing } } : {}) };
}
