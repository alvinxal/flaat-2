import { PortableText } from "@portabletext/react";
import type { PortableTextBlock, PortableTextComponents } from "@portabletext/react";
import type { ReactNode } from "react";
import type { SanityImageSource } from "@sanity/image-url";

import PreviewImage from "@/components/projects/PreviewImage";
import { urlFor } from "@/sanity/lib/image";

const components: PortableTextComponents = {
  types: {
    image: ({ value }: { value: SanityImageSource & { alt?: string; asset?: unknown } }) => {
      if (!value.asset) return null;

      const imageUrl = urlFor(value).width(1600).quality(85).auto("format").url();

      return (
        <div className='relative my-8 w-full overflow-hidden bg-panel'>
          <PreviewImage
            src={imageUrl}
            alt={value.alt || ""}
            width={1600}
            height={1050}
            sizes='(min-width: 1024px) 680px, 100vw'
            className='block w-full h-auto object-contain'
          />
        </div>
      );
    },
    codeBlock: ({ value }: { value: { language?: string; code?: string } }) => (
      <pre className='my-6 overflow-x-auto bg-gray-100 p-4 text-sm'>
        <code className={`language-${value.language || "text"}`}>{value.code || ""}</code>
      </pre>
    ),
  },
  block: {
    h1: ({ children }) => (
      <h2 className='mt-12 mb-4 text-xl leading-tight font-semibold font-sans'>{children}</h2>
    ),
    h2: ({ children }) => (
      <h2 className='mt-12 mb-4 text-xl leading-tight font-semibold font-sans'>{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className='mt-8 mb-3 text-lg leading-normal font-medium font-sans'>{children}</h3>
    ),
    h4: ({ children }) => (
      <h4 className='mt-6 mb-2 text-lg leading-normal font-medium font-sans'>{children}</h4>
    ),
    normal: ({ children }) => (
      <p className='mt-0 mb-5 text-lg leading-[1.6] tracking-[-0.01em] font-body'>{children}</p>
    ),
    blockquote: ({ children }) => (
      <blockquote className='my-8 border-l border-accent pl-5 text-xl leading-[1.4] font-body'>
        {children}
      </blockquote>
    ),
  },
  marks: {
    link: ({ children, value }: { children: ReactNode; value?: { href?: string } }) => {
      const href = value?.href;
      if (!href) return <>{children}</>;
      const external = href.startsWith("http");

      return (
        <a
          href={href}
          className='underline underline-offset-4'
          rel={external ? "noreferrer" : undefined}
          target={external ? "_blank" : undefined}
        >
          {children}
        </a>
      );
    },
  },
  list: {
    bullet: ({ children }) => (
      <ul className='mt-2 mb-5 list-disc space-y-1 pl-6 text-lg leading-[1.6] font-body'>{children}</ul>
    ),
    number: ({ children }) => (
      <ol className='mt-2 mb-5 list-decimal space-y-1 pl-6 text-lg leading-[1.6] font-body'>{children}</ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => <li>{children}</li>,
    number: ({ children }) => <li>{children}</li>,
  },
};

export default function PostBody({ value }: { value: PortableTextBlock[] }) {
  return (
    <div className='flex flex-col [&>*:first-child]:mt-0 [&>*:last-child]:mb-0'>
      <PortableText value={value} components={components} />
    </div>
  );
}
