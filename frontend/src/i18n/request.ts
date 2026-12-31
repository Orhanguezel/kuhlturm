import { getRequestConfig } from 'next-intl/server';
import { withSiteTexts } from '@ensotek/core/i18n';
import { API_BASE_URL, getLocaleSettings } from './locale-settings';
import { getLocaleMessages, hasLocale } from './locales';

export default getRequestConfig(async ({ requestLocale }) => {
  const requestedLocale = (await requestLocale)?.toLowerCase() ?? '';
  const { activeLocales, defaultLocale } = await getLocaleSettings();

  const locale =
    requestedLocale &&
    hasLocale(requestedLocale) &&
    activeLocales.includes(requestedLocale)
      ? requestedLocale
      : defaultLocale;

  return {
    locale,
    messages: await withSiteTexts(getLocaleMessages(locale), API_BASE_URL, locale),
  };
});
