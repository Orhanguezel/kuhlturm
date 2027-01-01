import { redirectToLocalizedSlug, withRouteMetadata } from '@/lib/seo';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Calendar, Tag } from 'lucide-react';
import { PageBanner } from '@/components/ui/PageBanner';
import { getCustomPages, getCustomPageBySlug, parseCustomPageContent, getSiteSetting } from '@ensotek/core/services';
import type { CustomPage } from '@ensotek/core/types';
import { getCustomPageBySlugWithLocale, getCustomPagesWithLocale } from '@/lib/api';
import { resolveMediaUrl } from '@/lib/media';
import { fetchSetting } from '@/i18n/server';
import { ContactInfoCard, type ContactInfo } from '@/components/sections/ContactInfoCard';
import { SocialShareCard } from '@/components/sections/SocialShareCard';
import { ReviewsSection } from '@/components/sections/ReviewsSection';

export const dynamic = 'force-dynamic';

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

async function buildMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug: encodedSlug } = await params;
  const slug = decodeURIComponent(encodedSlug);
  const post = await getCustomPageBySlugWithLocale(slug, locale);
  if (!post) return { title: 'Blog' };
  return {
    title: (post as any).meta_title ?? (post as any).title,
    description: (post as any).meta_description ?? (post as any).summary ?? undefined,
    openGraph: post.featured_image
      ? { images: [{ url: resolveMediaUrl(post.featured_image) }] }
      : undefined,
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { locale, slug: encodedSlug } = await params;
  const slug = decodeURIComponent(encodedSlug);
  setRequestLocale(locale);
  await redirectToLocalizedSlug('blog', locale, slug);

  const [t, tCommon, tReviews] = await Promise.all([
    getTranslations('blog'),
    getTranslations('common'),
    getTranslations('reviews'),
  ]);

  const post = await getCustomPageBySlugWithLocale(slug, locale);

  if (!post) notFound();

  const htmlContent = parseCustomPageContent(post.content).replace(/<h1(\s[^>]*)?>/gi, '<h2$1>').replace(/<\/h1>/gi, '</h2>');

  const date = new Date(post.created_at).toLocaleDateString(locale, {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  const tags = post.tags
    ? post.tags.split(',').map((tag: string) => tag.trim()).filter(Boolean)
    : [];

  // Related posts (same category, excluding current)
  const relatedRaw = await getCustomPagesWithLocale(locale, {
    module_key: 'blog',
    is_published: 1,
    category_id: post.category_id ?? undefined,
    sort: 'created_at',
    order: 'desc',
    limit: 4,
  });

  const related: CustomPage[] = (relatedRaw as any[] ?? [])
    .filter((p) => p.slug !== slug)
    .slice(0, 3);

  // Contact info
  const contactInfoRaw = await fetchSetting('contact_info', locale, { revalidate: 3600 });
  const contactInfo: any = contactInfoRaw?.value || {};

  return (
    <main>
      <PageBanner
        locale={locale}
        breadcrumbs={[
          { label: t('title'), href: `/${locale}/blog` },
          { label: post.title },
        ]}
      >
        <div className="flex items-center gap-4 text-sm text-slate-400 mb-4">
          {post.category_name && (
            <span className="uppercase font-semibold tracking-wide text-blue-400">
              {post.category_name}
            </span>
          )}
          <span className="flex items-center gap-1.5">
            <Calendar size={13} />
            {date}
          </span>
        </div>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight">
          {post.title}
        </h1>
        {post.summary && (
          <p className="mt-4 text-lg text-slate-300 leading-relaxed max-w-3xl">
            {post.summary}
          </p>
        )}
      </PageBanner>

      {/* Content + Sidebar */}
      <div className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

            {/* Main content */}
            <div className="lg:col-span-2">
              {post.featured_image && (
                <div className="mb-10 rounded-2xl overflow-hidden">
                  <Image
                    src={resolveMediaUrl(post.featured_image)}
                    alt={post.featured_image_alt ?? post.title}
                    width={1200}
                    height={600}
                    priority
                    sizes="(max-width: 768px) 100vw, 800px"
                    className="w-full h-auto object-cover"
                  />
                </div>
              )}

              {htmlContent ? (
                <div
                  className="prose prose-slate prose-lg max-w-none prose-headings:font-display prose-a:text-blue-600"
                  dangerouslySetInnerHTML={{ __html: htmlContent }}
                />
              ) : (
                <p className="text-slate-400">{t('noContent')}</p>
              )}

              {/* Gallery images */}
              {Array.isArray(post.images) && post.images.length > 0 && (
                <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {post.images.map((img: string, idx: number) => (
                    <div key={idx} className="rounded-xl overflow-hidden">
                      <Image
                        src={resolveMediaUrl(img)}
                        alt={`${post.title} – ${idx + 1}`}
                        width={600}
                        height={400}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* Tags */}
              {tags.length > 0 && (
                <div className="mt-10 pt-8 border-t border-slate-100">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Tag size={14} className="text-slate-400" />
                    {tags.map((tag: string) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Back link */}
              <div className="mt-10">
                <Link
                  href={`/${locale}/blog`}
                  className="inline-flex items-center gap-2 text-blue-600 hover:underline font-medium"
                >
                  <ArrowLeft size={16} />
                  {t('backToBlog')}
                </Link>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 flex flex-col gap-5">
              <ContactInfoCard
                info={contactInfo}
                labels={{
                  title: tCommon('contactCardTitle'),
                  callUs: tCommon('callUs'),
                  emailUs: tCommon('emailUs'),
                  address: tCommon('addressLabel'),
                  whatsapp: tCommon('whatsappContact'),
                }}
              />
              <SocialShareCard
                path={`/${locale}/blog/${post.slug}`}
                title={post.title}
                labels={{
                  title: tCommon('shareTitle'),
                  copyLink: tCommon('copyLink'),
                  copied: tCommon('copied'),
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Related posts */}
      {related.length > 0 && (
        <section className="py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-slate-900 mb-8">
              {t('related')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((rel) => {
                const relDate = new Date(rel.created_at).toLocaleDateString(locale, {
                  day: '2-digit', month: 'short', year: 'numeric',
                });
                return (
                  <Link
                    key={rel.id}
                    href={`/${locale}/blog/${rel.slug}`}
                    className="group block bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-blue-200 hover:shadow-lg transition-all"
                  >
                    <div className="aspect-4/3 overflow-hidden bg-slate-100 relative">
                      {rel.featured_image ? (
                        <Image
                          src={resolveMediaUrl(rel.featured_image)}
                          alt={rel.featured_image_alt ?? rel.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="text-slate-300 text-4xl font-display font-bold">B</span>
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <p className="text-xs text-slate-400 mb-1 flex items-center gap-1">
                        <Calendar size={11} /> {relDate}
                      </p>
                      <h3 className="font-display font-semibold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2 text-sm leading-snug">
                        {rel.title}
                      </h3>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Reviews */}
      <ReviewsSection
        targetType="custom_page"
        targetId={post.id}
        locale={locale}
        labels={{
          title: tReviews('title'),
          noReviews: tReviews('noReviews'),
          beFirst: tReviews('beFirst'),
          avgRating: tReviews('avgRating'),
          totalReviews: tReviews('totalReviews'),
          helpful: tReviews('helpful'),
          adminReply: tReviews('adminReply'),
          formTitle: tReviews('formTitle'),
          nameLabel: tReviews('nameLabel'),
          emailLabel: tReviews('emailLabel'),
          ratingLabel: tReviews('ratingLabel'),
          titleLabel: tReviews('titleLabel'),
          commentLabel: tReviews('commentLabel'),
          submitLabel: tReviews('submitLabel'),
          submittingLabel: tReviews('submittingLabel'),
          successTitle: tReviews('successTitle'),
          successDetail: tReviews('successDetail'),
          errorMessage: tReviews('errorMessage'),
          namePlaceholder: tReviews('namePlaceholder'),
          emailPlaceholder: tReviews('emailPlaceholder'),
          titlePlaceholder: tReviews('titlePlaceholder'),
          commentPlaceholder: tReviews('commentPlaceholder'),
        }}
      />
    </main>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug: encodedSlug } = await params;
  const slug = decodeURIComponent(encodedSlug);
  return withRouteMetadata(await buildMetadata({ params }), locale, `/blog/${slug}`);
}
