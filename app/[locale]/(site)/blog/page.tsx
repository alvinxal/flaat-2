import type { Metadata } from "next";
import { JsonLdScript } from "next-seo";

import BlogIndex from "@/components/blog/BlogIndex";
import HomeFooter from "@/components/layout/HomeFooter";
import { siteOrigin, openGraphDefaults, twitterDefaults } from "@/lib/site";
import { sanityFetch } from "@/sanity/lib/fetch";
import { postsIndexQuery } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import id from "@/lib/i18n/dictionaries/id";
import en from "@/lib/i18n/dictionaries/en";

export const revalidate = 60;

type PostListItem = {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  publishedAt: string;
  mainImage?: unknown;
  imageAlt?: string;
  categories?: { title: string; slug?: string }[];
};

function getDict(locale: string) {
  return locale === "en" ? en : id;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDict(locale);
  const p = locale === "en" ? "/en" : "";

  return {
    title: dict.blog.title,
    description: dict.blog.description,
    alternates: {
      canonical: `${p}/blog/`,
      languages: { id: "/blog/", en: "/en/blog/" },
    },
    openGraph: {
      ...openGraphDefaults(locale),
      title: dict.blog.title,
      description: dict.blog.description,
      url: `${p}/blog/`,
    },
    twitter: {
      ...twitterDefaults,
      title: dict.blog.title,
      description: dict.blog.description,
    },
  };
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = getDict(locale);
  const p = locale === "en" ? "/en" : "";

  const posts =
    (await sanityFetch<PostListItem[]>({
      query: postsIndexQuery,
      params: { locale },
      revalidate,
    })) ?? [];

  const cards = posts.map(({ mainImage, ...post }) => ({
    ...post,
    imageUrl: mainImage
      ? urlFor(mainImage).width(1200).quality(80).auto("format").url()
      : null,
  }));

  return (
    <main className='min-h-screen px-5 pb-8 pt-[72px] desk:pt-0 desk:pl-[260px] desk:px-10'>
      <JsonLdScript
        scriptKey='blog-collection-jsonld'
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: dict.blog.collectionName,
          url: `${siteOrigin}${p}/blog/`,
          description: dict.blog.collectionDescription,
          publisher: { "@type": "Organization", name: "Flaat Studio", url: siteOrigin },
        }}
      />
      <div className='relative w-full max-w-[1300px] mx-auto flex flex-col gap-[7.5rem] pt-10 px-5 tab:p-8 desk:p-8 desk:border-r desk:border-gray-200'>
        <div className='flex flex-col gap-8'>
          <div className='relative flex flex-col justify-end gap-6 w-full pt-20 pb-2'>
            <div className='absolute top-0 left-0 right-0 flex items-start desk:items-center justify-between gap-6 py-3 font-mono text-xs tracking-widest uppercase'>
              <div className='h-[15px]'>{dict.blog.label}</div>
            </div>
            <h1 className='max-w-[650px] m-0 text-accent text-2xl tab:text-3xl desk:text-4xl leading-tight tracking-tight font-medium text-wrap-balance'>
              {dict.blog.heading}
            </h1>
          </div>
          <BlogIndex
            locale={locale}
            posts={cards}
            labels={{
              all: dict.blog.all,
              featured: dict.blog.featured,
              archive: dict.blog.archive,
              latest: dict.blog.latest,
              noPosts: dict.blog.noPosts,
              noPostsInCategory: dict.blog.noPostsInCategory,
            }}
          />
        </div>
        <HomeFooter />
      </div>
    </main>
  );
}
