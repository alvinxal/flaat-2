import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BreadcrumbJsonLd, JsonLdScript } from "next-seo";
import type { PortableTextBlock } from "@portabletext/react";

import PostBody from "@/components/blog/PostBody";
import HomeFooter from "@/components/layout/HomeFooter";
import { ogImagePath, siteOrigin, openGraphDefaults, twitterDefaults } from "@/lib/site";
import { sanityFetch } from "@/sanity/lib/fetch";
import { postBySlugQuery, postSlugsQuery, relatedPostsBySlugQuery } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import id from "@/lib/i18n/dictionaries/id";
import en from "@/lib/i18n/dictionaries/en";

export const revalidate = 60;

type PostDetail = {
  _id: string;
  title: string;
  slug: string;
  translations?: { id: string | null; en: string | null };
  excerpt?: string;
  publishedAt: string;
  _updatedAt: string;
  mainImage?: unknown;
  imageAlt?: string;
  author?: string;
  categories?: { title: string; slug?: string }[];
  body: PortableTextBlock[];
};

type RelatedPost = {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  publishedAt: string;
  mainImage?: unknown;
  imageAlt?: string;
  categories?: string[];
};

function getDict(locale: string) {
  return locale === "en" ? en : id;
}

function imageUrl(image: unknown, width: number, quality: number) {
  return image ? urlFor(image).width(width).quality(quality).auto("format").url() : null;
}

function formatDate(value: string, locale: string) {
  return new Intl.DateTimeFormat(locale === "en" ? "en-US" : "id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}

export async function generateStaticParams() {
  const slugs =
    (await sanityFetch<{ id: string; en: string | null }[]>({
      query: postSlugsQuery,
      revalidate,
    })) ?? [];

  return slugs.flatMap(({ id: slugId, en: slugEn }) => [
    { locale: "id", slug: slugId },
    ...(slugEn ? [{ locale: "en", slug: slugEn }] : []),
  ]);
}

function getPost(slug: string, locale: string) {
  return sanityFetch<PostDetail | null>({
    query: postBySlugQuery,
    params: { slug, locale },
    revalidate,
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const dict = getDict(locale);
  const post = await getPost(slug, locale);
  const p = locale === "en" ? "/en" : "";

  if (!post) {
    return {
      title: dict.blog.notFoundTitle,
      description: dict.blog.notFoundDescription,
      robots: { index: false, follow: false },
    };
  }

  const description = post.excerpt || dict.blog.description;
  const image = imageUrl(post.mainImage, 1200, 80) || ogImagePath;

  return {
    title: post.title,
    description,
    alternates: {
      canonical: `${p}/blog/${post.slug}/`,
      ...(post.translations?.id && post.translations.en
        ? {
            languages: {
              id: `/blog/${post.translations.id}/`,
              en: `/en/blog/${post.translations.en}/`,
            },
          }
        : {}),
    },
    openGraph: {
      ...openGraphDefaults(locale),
      type: "article",
      title: post.title,
      description,
      url: `${p}/blog/${post.slug}/`,
      publishedTime: post.publishedAt,
      modifiedTime: post._updatedAt,
      images: [{ url: image, alt: post.imageAlt || post.title }],
    },
    twitter: {
      ...twitterDefaults,
      title: post.title,
      description,
      images: [image],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const dict = getDict(locale);
  const p = locale === "en" ? "/en" : "";

  const [post, related] = await Promise.all([
    getPost(slug, locale),
    sanityFetch<RelatedPost[]>({
      query: relatedPostsBySlugQuery,
      params: { slug, locale },
      revalidate,
    }).then((rows) => rows ?? []),
  ]);

  if (!post) notFound();

  const pageUrl = `${siteOrigin}${p}/blog/${post.slug}/`;
  const heroUrl = imageUrl(post.mainImage, 2000, 85);
  const meta = [post.categories?.[0]?.title, formatDate(post.publishedAt, locale)]
    .filter(Boolean)
    .join(" • ");

  return (
    <main className='min-h-screen px-5 pb-8 pt-[72px] desk:pt-0 desk:pl-[260px] desk:px-10'>
      <BreadcrumbJsonLd
        scriptId='blog-post-breadcrumb-jsonld'
        items={[
          { name: dict.nav.home, item: `${siteOrigin}${p}/` },
          { name: dict.nav.blog, item: `${siteOrigin}${p}/blog/` },
          { name: post.title, item: pageUrl },
        ]}
      />
      <JsonLdScript
        scriptKey='blog-post-jsonld'
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          url: pageUrl,
          mainEntityOfPage: pageUrl,
          image: heroUrl || `${siteOrigin}${ogImagePath}`,
          datePublished: post.publishedAt,
          dateModified: post._updatedAt,
          inLanguage: locale === "en" ? "en" : "id",
          author: {
            "@type": post.author ? "Person" : "Organization",
            name: post.author || "Flaat Studio",
          },
          publisher: { "@type": "Organization", name: "Flaat Studio", url: siteOrigin },
        }}
      />
      <div className='relative w-full max-w-[1300px] mx-auto flex flex-col gap-[7.5rem] pt-24 px-5 tab:p-8 desk:pt-10 desk:p-8 desk:border-r desk:border-gray-200'>
        <article className='flex flex-col gap-10'>
          <Link
            href={`${p}/blog/`}
            className='w-fit font-mono text-xs tracking-widest uppercase no-underline transition-opacity duration-250 hover:opacity-70'
          >
            ← {dict.blog.back}
          </Link>

          <header className='flex max-w-[680px] flex-col gap-3'>
            <p className='m-0 font-mono text-xs tracking-widest uppercase'>{meta}</p>
            <h1 className='m-0 text-accent text-2xl tab:text-3xl desk:text-4xl leading-tight tracking-tight font-medium text-wrap-balance'>
              {post.title}
            </h1>
            {post.excerpt ? (
              <p className='m-0 text-lg leading-[1.3] tracking-[-0.02em] font-body text-gray-500'>
                {post.excerpt}
              </p>
            ) : null}
            <p className='m-0 font-mono text-xs tracking-widest uppercase text-gray-500'>
              {dict.blog.by} {post.author || "Flaat Studio"}
            </p>
          </header>

          {heroUrl ? (
            <div className='relative aspect-[1.53056] w-full max-w-[900px] overflow-hidden bg-panel'>
              <Image
                src={heroUrl}
                alt={post.imageAlt || post.title}
                fill
                sizes='(min-width: 1024px) 900px, 100vw'
                className='object-cover'
                priority
              />
            </div>
          ) : null}

          <div className='max-w-[680px]'>
            <PostBody value={post.body} />
          </div>
        </article>

        {related.length ? (
          <section className='flex flex-col gap-6'>
            <div aria-hidden='true' className='w-full border-t border-gray-300' />
            <div className='flex items-center justify-between gap-4'>
              <p className='m-0 font-mono text-xs tracking-widest uppercase text-gray-800'>NEXT</p>
              <h2 className='m-0 text-xl leading-tight font-semibold font-sans'>
                {dict.blog.related}
              </h2>
            </div>
            <div className='grid grid-cols-1 gap-x-3 gap-y-6 tab:grid-cols-2'>
              {related.map((item) => {
                const src = imageUrl(item.mainImage, 1200, 80);

                return (
                  <Link
                    key={item._id}
                    href={`${p}/blog/${item.slug}/`}
                    className='group flex flex-col gap-1 no-underline'
                  >
                    <div className='relative aspect-[1.53056] overflow-hidden bg-panel'>
                      {src ? (
                        <Image
                          src={src}
                          alt={item.imageAlt || item.title}
                          fill
                          sizes='(min-width: 1200px) 44vw, (min-width: 810px) 48vw, 100vw'
                          className='object-cover transition-transform duration-250 ease-in-out group-hover:scale-[1.02]'
                        />
                      ) : null}
                    </div>
                    <div className='flex flex-col gap-0'>
                      <p className='m-0 py-0.5 text-sm leading-normal font-body text-gray-500'>
                        {[item.categories?.[0], formatDate(item.publishedAt, locale)]
                          .filter(Boolean)
                          .join(" • ")}
                      </p>
                      <h3 className='m-0 py-0.5 text-lg leading-normal font-medium font-sans'>
                        {item.title}
                      </h3>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        ) : null}

        <HomeFooter />
      </div>
    </main>
  );
}
