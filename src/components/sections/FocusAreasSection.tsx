"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import type { FocusArea } from "@/types/rmks";

interface FocusAreasSectionProps {
  items: FocusArea[];
}

export function FocusAreasSection({ items }: FocusAreasSectionProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";

  return (
    <section
      id="focus-areas"
      className="relative overflow-hidden bg-gradient-to-b from-light-background via-primary-container/70 to-[#e3e9fa] pt-16 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28 border-b border-outline-variant"
    >
      {/* Atmospheric Backdrop Visuals behind the frosted glass cards */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {/* Full-bleed edge-to-edge service hand cutout with subtle brand-tinted opacity */}
        <div className="absolute inset-x-0 top-[22%] sm:top-[18%] lg:top-[14%] flex justify-center">
          <div className="relative w-full min-w-[640px] aspect-[1951/806] opacity-75">
            <Image
              src="/images/service_hand.png"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-center"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-light-background/40 via-primary-brand/10 to-deep-brand/20" />
          </div>
        </div>

        {/* Soft ambient brand & gold radial glows */}
        <div className="absolute -bottom-20 left-1/4 w-96 h-96 rounded-full bg-accent-gold/20 blur-3xl" />
        <div className="absolute top-1/3 right-1/6 w-80 h-80 rounded-full bg-primary-brand/15 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Header */}
        <div className="max-w-2xl mx-auto text-center mb-16 sm:mb-20 lg:mb-24 flex flex-col items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary-brand">
            {isBn ? "মূল স্তম্ভসমূহ" : "Core Pillars"}
          </span>
          <h2 className="font-headline text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-heading-text tracking-tight leading-[1.15] text-balance">
            {isBn ? "আমাদের মূল ফোকাস ক্ষেত্রসমূহ" : "Our Core Focus Areas"}
          </h2>
          <p className="text-sm sm:text-base text-heading-text/75 max-w-lg text-pretty leading-relaxed">
            {isBn
              ? "চারটি মৌলিক স্তম্ভ আমাদের প্রাতিষ্ঠানিক কার্যক্রমকে সমাজের প্রতিটি স্তরে এগিয়ে নিয়ে যায়।"
              : "Four foundational pillars guide our institutional programs across communities."}
          </p>
        </div>

        {/* 4 Frosted Glassmorphic Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 items-stretch">
          {items.map((item) => (
            <article
              key={item.id}
              className="group relative rounded-2xl bg-deep-brand/68 backdrop-blur-md border border-white/30 p-6 sm:p-7 min-h-[240px] sm:min-h-[275px] flex flex-col justify-between text-white shadow-[0_14px_38px_-10px_rgba(0,42,119,0.35)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:bg-deep-brand/85 hover:border-accent-gold/50"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-headline text-lg sm:text-xl font-semibold text-white leading-snug">
                  {item.title}
                </h3>
                <span
                  className={`w-2 h-2 rounded-full shrink-0 mt-2 transition-transform duration-300 group-hover:scale-125 ${
                    item.accentTone === "gold"
                      ? "bg-accent-gold"
                      : "bg-[#60a5fa]"
                  }`}
                  aria-hidden="true"
                />
              </div>

              <p className="mt-8 text-xs sm:text-sm leading-relaxed text-blue-50/90">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
