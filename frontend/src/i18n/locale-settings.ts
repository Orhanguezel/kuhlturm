// Kuhlturm locale settings — delegates to @ensotek/core shared utility
import { getRuntimeLocaleSettings } from '@ensotek/core/i18n';
import { API_BASE_URL } from '@/lib/utils';
import { AVAILABLE_LOCALES, FALLBACK_LOCALE } from './locales';

export { API_BASE_URL };

export { getRuntimeLocaleSettings };

export function getLocaleSettings() {
  return getRuntimeLocaleSettings(API_BASE_URL, AVAILABLE_LOCALES, FALLBACK_LOCALE, { next: { revalidate: 300 } });
}
