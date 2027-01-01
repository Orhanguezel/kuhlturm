export type ListPageSeo = { title?: string; description?: string; heading?: string; intro?: string; body?: string };

/** One page's entry in the managed `seo_pages` setting; empty fields are left out so callers keep their own text. */
export function parseListPageSeo(value: unknown, page: string): ListPageSeo {
  const pages = value && typeof value === 'object' ? (value as Record<string, unknown>) : {};
  const entry = pages[page];
  if (!entry || typeof entry !== 'object') return {};
  const source = entry as Record<string, unknown>;
  const result: ListPageSeo = {};
  for (const field of ['title', 'description', 'heading', 'intro', 'body'] as const) {
    const text = source[field];
    if (typeof text === 'string' && text.trim()) result[field] = text.trim();
  }
  return result;
}
