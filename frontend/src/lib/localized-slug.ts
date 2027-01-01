type SlugRecord = { id: string; slug: string };

/**
 * The slug this language uses for a record that was requested with another language's slug.
 * Null when the address is already right or the record has no page in this language.
 */
export function localizedSlug(
  recordsByLocale: Readonly<Record<string, readonly SlugRecord[]>>,
  locale: string,
  slug: string,
): string | null {
  const own = recordsByLocale[locale] ?? [];
  if (own.some(record => record.slug === slug)) return null;
  for (const [other, records] of Object.entries(recordsByLocale)) {
    if (other === locale) continue;
    const source = records.find(record => record.slug === slug);
    const target = source && own.find(record => record.id === source.id);
    if (target) return target.slug;
  }
  return null;
}
