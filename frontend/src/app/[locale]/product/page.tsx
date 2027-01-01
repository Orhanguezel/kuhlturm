import { getListPageSeo, withRouteMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import Link from 'next/link';
import Image from 'next/image';
import { PageBanner } from '@/components/ui/PageBanner';
import type { Product, Category } from '@ensotek/core/types';
import { apiFetchWithLocale } from '@/lib/api';
import { categoryFilter } from '@/lib/category-filter';
import { plainText } from '@/lib/plain-text';
import { resolveMediaUrl } from '@/lib/media';

interface Props {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string }>;
}

async function buildMetadata(): Promise<Metadata> {
  const t = await getTranslations('products');
  return { title: t('title') };
}

export default async function ProductsPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const { category: categorySlug } = await searchParams;
  setRequestLocale(locale);

  const t = await getTranslations('products');
  const tCommon = await getTranslations('common');
  const seo = await getListPageSeo(locale, 'product');

  const [productsResult, categoriesResult] = await Promise.allSettled([
    apiFetchWithLocale<Product[]>('/products', locale, {
      params: {
        is_active: true,
        item_type: 'product',
        limit: 100,
      }
    }),
    apiFetchWithLocale<Category[]>('/categories', locale, {
      params: {
        module_key: 'product',
        is_active: true,
      }
    }),
  ]);

  const allProducts: Product[] =
    productsResult.status === 'fulfilled' && productsResult.value
      ? productsResult.value
      : [];

  const allCategories: Category[] =
    categoriesResult.status === 'fulfilled' && categoriesResult.value ? categoriesResult.value : [];
  const { categories, items: products } = categoryFilter(allProducts, allCategories, categorySlug);

  return (
    <main>
      <PageBanner
        locale={locale}
        breadcrumbs={[{ label: t('title') }]}
        title={seo.heading ?? t('title')}
        subtitle={seo.intro ?? (tCommon('productsSubtitle') || 'Hochwertige Kühltürme und Komponenten für Industrie und Gewerbe')}
      />

      <section className="py-(--section-py) bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category filter */}
          {categories.length > 1 && (
            <div className="flex flex-wrap gap-2 mb-10">
              <Link
                href={`/${locale}/product`}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  !categorySlug
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {locale === "en" ? "All" : "Alle"}
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/${locale}/product?category=${cat.slug}`}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    categorySlug === cat.slug
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          )}

          {/* Product grid */}
          {products.length === 0 ? (
            <div className="text-center py-24 text-slate-400">
              <p className="text-lg">{t('noResults')}</p>
              {categorySlug && (
                <Link
                  href={`/${locale}/product`}
                  className="mt-4 inline-block text-sm text-blue-600 hover:underline"
                >
                  {locale === "en" ? "View all products" : "Alle Produkte anzeigen"}
                </Link>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <Link
                  key={product.id}
                  href={`/${locale}/product/${product.slug}`}
                  className="group block border border-slate-200 rounded-xl overflow-hidden hover:border-blue-200 hover:shadow-lg transition-all duration-200 bg-white"
                >
                  <div className="relative aspect-4/3 overflow-hidden bg-slate-100">
                    {product.image_url ? (
                      <Image
                        src={resolveMediaUrl(product.image_url)}
                        alt={product.alt ?? product.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-slate-100">
                        <span className="text-slate-300 text-5xl font-display font-bold">K</span>
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h2 className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                      {product.title}
                    </h2>
                    {product.description && (
                      <p className="mt-1 text-sm text-slate-500 line-clamp-2">
                        {plainText(product.description)}
                      </p>
                    )}
                    {product.product_code && (
                      <p className="mt-2 text-xs text-slate-400 font-mono">{product.product_code}</p>
                    )}
                    <span className="mt-3 inline-flex items-center text-xs font-semibold text-blue-600 group-hover:gap-1 transition-all">
                      {tCommon('readMore')} →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
          {seo.body && !categorySlug && (
            <div
              className="prose prose-slate max-w-none mt-16 pt-12 border-t border-slate-200"
              dangerouslySetInnerHTML={{ __html: seo.body }}
            />
          )}
        </div>
      </section>
    </main>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug: encodedSlug } = await params;
  const slug = decodeURIComponent(encodedSlug);
  return withRouteMetadata(await buildMetadata(), locale, `/product`);
}
