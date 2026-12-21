"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export type PostCard = {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  publishedAt: string;
  imageUrl?: string | null;
  imageAlt?: string;
  categories?: { title: string; slug?: string }[];
};

type Labels = {
  all: string;
  featured: string;
  archive: string;
  latest: string;
  noPosts: string;
  noPostsInCategory: string;
};

function formatDate(value: string, locale: string) {
  return new Intl.DateTimeFormat(locale === "en" ? "en-US" : "id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}

function Thumb({ post, sizes, priority }: { post: PostCard; sizes: string; priority?: boolean }) {
  return (
    <div className='relative aspect-[1.53056] overflow-hidden bg-panel'>
      {post.imageUrl ? (
        <Image
          src={post.imageUrl}
          alt={post.imageAlt || post.title}
          fill
          sizes={sizes}
          priority={priority}
          className='object-cover transition-transform duration-250 ease-in-out group-hover:scale-[1.02]'
        />
      ) : null}
    </div>
  );
}

export default function BlogIndex({
  locale,
  posts,
  labels,
}: {
  locale: string;
  posts: PostCard[];
  labels: Labels;
}) {
  const p = locale === "en" ? "/en" : "";
  const [active, setActive] = useState("all");

  const categories = new Map<string, { title: string; count: number }>();
  for (const post of posts) {
    for (const category of post.categories ?? []) {
      if (!category.slug) continue;
      const entry = categories.get(category.slug);
      if (entry) entry.count += 1;
      else categories.set(category.slug, { title: category.title, count: 1 });
    }
  }

  const visible =
    active === "all"
      ? posts
      : posts.filter((post) => post.categories?.some((category) => category.slug === active));
  const [featured, ...rest] = visible;

  return (
    <>
      {categories.size ? (
        <div className='flex flex-wrap items-center gap-x-6 gap-y-2'>
          <FilterButton
            label={labels.all}
            count={posts.length}
            active={active === "all"}
            onClick={() => setActive("all")}
          />
          {[...categories].map(([slug, category]) => (
            <FilterButton
              key={slug}
              label={category.title}
              count={category.count}
              active={active === slug}
              onClick={() => setActive(slug)}
            />
          ))}
        </div>
      ) : null}

      {!featured ? (
        <p className='m-0 text-base leading-normal font-body text-gray-500'>
          {posts.length ? labels.noPostsInCategory : labels.noPosts}
        </p>
      ) : (
        <>
          <section className='flex flex-col gap-4'>
            <div className='flex items-center justify-between gap-4'>
              <p className='m-0 font-mono text-xs tracking-widest uppercase text-gray-800'>
                {labels.latest}
              </p>
              <h2 className='m-0 text-xl leading-tight font-semibold font-sans'>
                {labels.featured}
              </h2>
            </div>
            <Link
              href={`${p}/blog/${featured.slug}/`}
              className='group grid grid-cols-1 gap-6 no-underline desk:grid-cols-[1.4fr_1fr] desk:items-end desk:gap-8'
            >
              <Thumb post={featured} sizes='(min-width: 1024px) 50vw, 100vw' priority />
              <div className='flex flex-col gap-2'>
                <p className='m-0 font-mono text-xs tracking-widest uppercase'>
                  {[featured.categories?.[0]?.title, formatDate(featured.publishedAt, locale)]
                    .filter(Boolean)
                    .join(" • ")}
                </p>
                <h3 className='m-0 text-2xl leading-tight tracking-tight font-medium font-sans text-wrap-balance'>
                  {featured.title}
                </h3>
                {featured.excerpt ? (
                  <p className='m-0 text-lg leading-[1.3] tracking-[-0.02em] font-body text-gray-500'>
                    {featured.excerpt}
                  </p>
                ) : null}
              </div>
            </Link>
          </section>

          {rest.length ? (
            <section className='flex flex-col gap-4'>
              <div className='flex items-center justify-between gap-4'>
                <p className='m-0 font-mono text-xs tracking-widest uppercase text-gray-800'>
                  {String(rest.length).padStart(2, "0")}
                </p>
                <h2 className='m-0 text-xl leading-tight font-semibold font-sans'>
                  {labels.archive}
                </h2>
              </div>
              <div className='flex flex-col'>
                {rest.map((post) => (
                  <Link
                    key={post._id}
                    href={`${p}/blog/${post.slug}/`}
                    className='group grid grid-cols-[1fr_110px] items-center gap-6 border-t border-gray-300 py-6 no-underline transition-opacity duration-250 ease-in-out hover:opacity-70 tab:grid-cols-[1fr_200px] desk:grid-cols-[140px_1fr_200px] desk:gap-8'
                  >
                    <p className='m-0 hidden font-mono text-xs tracking-widest uppercase desk:block'>
                      {formatDate(post.publishedAt, locale)}
                    </p>
                    <div className='flex flex-col gap-1'>
                      <p className='m-0 font-mono text-xs tracking-widest uppercase text-gray-500'>
                        {post.categories?.[0]?.title}
                        <span className='desk:hidden'>
                          {post.categories?.[0] ? " • " : ""}
                          {formatDate(post.publishedAt, locale)}
                        </span>
                      </p>
                      <h3 className='m-0 text-xl leading-tight font-medium font-sans text-wrap-balance'>
                        {post.title}
                      </h3>
                    </div>
                    <Thumb post={post} sizes='200px' />
                  </Link>
                ))}
              </div>
            </section>
          ) : null}
        </>
      )}
    </>
  );
}

function FilterButton({
  label,
  count,
  active,
  onClick,
}: {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type='button'
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex items-center gap-2 cursor-pointer pb-[0.25rem] font-sans text-base leading-[1.3] tracking-[-0.02em] border-b transition-opacity duration-250 ${
        active ? "border-accent text-accent" : "border-gray-300 text-gray-500 hover:opacity-70"
      }`}
    >
      <span>{label}</span>
      <span className='font-mono text-xs uppercase text-current/70'>{count}</span>
    </button>
  );
}
