"use client";

import React from "react";
import Link from "next/link";
import { RiWhatsappLine } from "react-icons/ri";

import { trackEvent } from "@/components/analytics/trackEvent";
import { useDict } from "@/lib/i18n/locale-context";

export default function HeroSection() {
  const dict = useDict();
  const content = dict.hero;

  return (
    <div className='relative flex flex-col justify-end gap-6 tab:gap-7 desk:gap-8 w-full min-h-[24rem] tab:min-h-[26rem] desk:min-h-[28rem] pt-20 pb-6'>
      <div className='absolute top-0 left-0 right-0 flex items-start desk:items-center justify-between gap-6 py-3 font-mono text-xs tracking-widest uppercase'>
        <div>{content.since}</div>
        <div className='ml-auto text-right text-gray-500'>
          <span className='block desk:inline'>Tech &</span>
          <span className='block desk:inline desk:ml-1'>Marketing</span>
          <span className='block desk:inline desk:ml-1'>Studio</span>
        </div>
      </div>

      <h1 className='max-w-[650px] m-0 text-accent text-2xl tab:text-3xl desk:text-4xl leading-tight tracking-tight font-medium whitespace-pre-line'>
        {content.title}
      </h1>

      <p className='max-w-[560px] m-0 text-lg leading-[1.3] tracking-[-0.02em] font-body text-gray-500'>
        {content.description}
      </p>

      <Link
        href={content.ctaHref}
        onClick={() =>
          trackEvent("click_whatsapp", {
            location: "hero_section",
            label: content.cta,
          })
        }
        className='inline-flex items-center gap-3 w-fit pb-[0.3rem] border-b border-accent text-accent no-underline text-lg leading-[1.3] tracking-[-0.02em] font-sans transition-opacity duration-250 hover:opacity-60'
      >
        <span>{content.cta}</span>
        <RiWhatsappLine className='size-5' aria-hidden='true' />
      </Link>
    </div>
  );
}
