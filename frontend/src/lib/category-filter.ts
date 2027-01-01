type Categorized = { category_id?: string | null };
type CategoryRecord = { id: string; slug: string };

/** Filter buttons and visible items of a catalogue page: a category without items gets no button. */
export function categoryFilter<Item extends Categorized, Cat extends CategoryRecord>(
  items: readonly Item[],
  categories: readonly Cat[],
  selectedSlug?: string,
): { categories: Cat[]; items: Item[] } {
  const used = new Set(items.map(item => item.category_id));
  const shown = categories.filter(category => used.has(category.id));
  if (!selectedSlug) return { categories: shown, items: [...items] };
  const selected = shown.find(category => category.slug === selectedSlug);
  return { categories: shown, items: selected ? items.filter(item => item.category_id === selected.id) : [] };
}
