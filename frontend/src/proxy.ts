import createMiddleware from 'next-intl/middleware';
import { NextResponse, type NextRequest } from 'next/server';
import { defaultLocalePath } from './i18n/default-locale-path';
import { AVAILABLE_LOCALES, FALLBACK_LOCALE } from './i18n/locales';

const handleLocale = createMiddleware({
  locales: AVAILABLE_LOCALES,
  defaultLocale: FALLBACK_LOCALE,
  localePrefix: 'always',
  // Page metadata maps translated slugs by ID; middleware cannot infer them.
  alternateLinks: false,
});

export default function proxy(request: NextRequest) {
  const target = defaultLocalePath(request.nextUrl.pathname);
  if (!target) return handleLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = target;
  return NextResponse.redirect(url, 308);
}

export const config = {
  matcher: [
    // Match all pathnames except static files, api routes, and Next.js internals
    '/((?!api|_next/static|_next/image|favicon.ico|llms\\.txt|robots.txt|sitemap.xml|googleeeb20ab7ad4cdbbb\\.html|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js)).*)',
  ],
};
