/** Listede gösterilecek özet: HTML etiketleri düşer, boşluklar teke iner. */
export const plainText = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
