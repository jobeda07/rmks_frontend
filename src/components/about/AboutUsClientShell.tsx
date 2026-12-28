"use client";

import { useState } from "react";
import Image from "next/image";
import { Award, X, ZoomIn } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SplitTitle } from "@/components/ui/SplitTitle";
import { useLanguage } from "@/context/LanguageContext";
import {
  aboutUsContentBn,
  aboutUsContentEn,
  type AboutUsAwardItem,
} from "@/data/about-us-data";
import type { NavItem, SiteSettings } from "@/types/rmks";

interface AboutUsClientShellProps {
  enSettings: SiteSettings;
  enNavigation: NavItem[];
  bnSettings: SiteSettings;
  bnNavigation: NavItem[];
}

export function AboutUsClientShell({
  enSettings,
  enNavigation,
  bnSettings,
  bnNavigation,
}: AboutUsClientShellProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";
  const settings = isBn ? bnSettings : enSettings;
  const navigation = isBn ? bnNavigation : enNavigation;
  const content = isBn ? aboutUsContentBn : aboutUsContentEn;
  const [selectedAward, setSelectedAward] = useState<AboutUsAwardItem | null>(
    null,
  );

  return (
    <>
      <Header settings={settings} navigation={navigation} />
      <main
        id="main-content"
        className="min-h-screen bg-light-background py-10 sm:py-14 lg:py-16"
      >
        <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8 sm:gap-10">
          {/* Card 1: About RMKS */}
          <section className="rounded-3xl bg-white border border-outline-variant/80 p-6 sm:p-10 lg:p-12 shadow-xs">
            <div className="pb-6 border-b border-outline-variant/80">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-primary-brand/10 text-primary-brand text-[11px] font-bold uppercase tracking-wider">
                {content.overview.badge}
              </span>
              <h1 className="mt-3 font-headline text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-balance">
                <SplitTitle text={content.overview.title} />
              </h1>
            </div>

            <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Narrative Column */}
              <div className="lg:col-span-7 border-l-2 border-primary-brand pl-5 sm:pl-6 space-y-4">
                {content.overview.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-sm sm:text-base text-body-text leading-relaxed text-pretty"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Right Photo + 2 Stats Column */}
              <div className="lg:col-span-5 flex flex-col gap-4">
                <div className="relative rounded-2xl overflow-hidden border border-outline-variant aspect-[4/4.2] w-full bg-light-background">
                  <Image
                    src={content.overview.image.src}
                    alt={content.overview.image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 440px"
                    className="object-cover"
                    priority
                  />
                  <span className="absolute bottom-4 left-4 inline-flex items-center px-3.5 py-1.5 rounded-full bg-deep-brand/95 text-white text-xs font-bold tracking-wide shadow-sm">
                    {content.overview.sinceLabel}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {content.overview.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl bg-light-background border border-outline-variant/80 px-4 py-3.5 flex flex-col gap-0.5"
                    >
                      <span className="font-display text-xl sm:text-2xl font-bold text-deep-brand tabular-nums">
                        {stat.value}
                      </span>
                      <span className="text-xs font-medium text-muted-text">
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Card 2: Awards & Certificates */}
          <section
            id="awards"
            className="rounded-3xl bg-white border border-outline-variant/80 p-6 sm:p-10 lg:p-12 shadow-xs scroll-mt-24"
          >
            <div className="pb-6 border-b border-outline-variant/80 flex flex-col md:flex-row md:items-end justify-between gap-3">
              <div>
                <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-primary-brand/10 text-primary-brand text-[11px] font-bold uppercase tracking-wider">
                  {isBn ? "স্বীকৃতি" : "Recognition"}
                </span>
                <h2 className="mt-3 font-headline text-2xl sm:text-3xl font-bold text-heading-text tracking-tight">
                  {content.awards.title}
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-muted-text max-w-md md:text-right leading-relaxed">
                {content.awards.subtitle}
              </p>
            </div>

            <div className="pt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {content.awards.items.map((item) => (
                <article
                  key={item.id}
                  className="group rounded-2xl border border-outline-variant/90 bg-white overflow-hidden flex flex-col hover:border-primary-brand transition-colors duration-200 shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedAward(item)}
                    aria-label={`${item.title} — preview image`}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-light-background text-left focus-visible:outline-2 focus-visible:outline-primary-brand"
                  >
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/95 text-heading-text flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </button>

                  <div className="p-5 flex flex-col gap-1.5 flex-1 border-t border-outline-variant/70">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-primary-brand tabular-nums">
                        {item.year}
                      </span>
                      <Award
                        className="w-4 h-4 text-accent-gold shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-headline text-base font-bold text-heading-text leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-body-text leading-relaxed mt-0.5">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer settings={settings} />

      {selectedAward && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedAward.title}
          onClick={() => setSelectedAward(null)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setSelectedAward(null);
          }}
          className="fixed inset-0 z-50 bg-heading-text/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl border border-outline-variant max-w-2xl w-full overflow-hidden shadow-2xl"
          >
            <div className="relative aspect-[4/3] w-full bg-light-background">
              <Image
                src={selectedAward.image.src}
                alt={selectedAward.image.alt}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedAward(null)}
                aria-label="Close preview"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 text-heading-text hover:bg-primary-brand hover:text-white flex items-center justify-center shadow-md transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-6 flex flex-col gap-2">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-bold uppercase tracking-wider text-primary-brand">
                  {selectedAward.issuer}
                </span>
                <span className="text-xs font-bold text-muted-text tabular-nums">
                  {selectedAward.year}
                </span>
              </div>
              <h3 className="font-headline text-xl font-bold text-heading-text">
                {selectedAward.title}
              </h3>
              <p className="text-sm text-body-text leading-relaxed">
                {selectedAward.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
