import { AVAILABLE_LOCALES, FALLBACK_LOCALE } from './locales';

/**
 * Target for an address without a language prefix, or null when the address already has one.
 * It never depends on cookies or Accept-Language: a redirect whose target changes per visitor is
 * temporary, and Google then keeps the unprefixed address as the canonical one.
 */
export function defaultLocalePath(pathname: string): string | null {
  const first = pathname.split('/')[1] ?? '';
  if (AVAILABLE_LOCALES.includes(first)) return null;
  return `/${FALLBACK_LOCALE}${pathname === '/' ? '' : pathname}`;
}
