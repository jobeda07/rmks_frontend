"use client";

import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/context/LanguageContext";
import {
  ceoProfileContentBn,
  ceoProfileContentEn,
} from "@/data/ceo-profile-data";
import type { NavItem, SiteSettings } from "@/types/rmks";

interface CeoProfileClientShellProps {
  enSettings: SiteSettings;
  enNavigation: NavItem[];
  bnSettings: SiteSettings;
  bnNavigation: NavItem[];
}

export function CeoProfileClientShell({
  enSettings,
  enNavigation,
  bnSettings,
  bnNavigation,
}: CeoProfileClientShellProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";
  const settings = isBn ? bnSettings : enSettings;
  const navigation = isBn ? bnNavigation : enNavigation;
  const content = isBn ? ceoProfileContentBn : ceoProfileContentEn;

  return (
    <>
      <Header settings={settings} navigation={navigation} />
      <main className="flex-1">
        {/* 1. Executive Portrait & Profile Overview */}
        <section className="bg-white border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Portrait */}
              <div className="lg:col-span-4">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-outline-variant bg-light-background">
                  <Image
                    src={content.hero.portrait.src}
                    alt={content.hero.portrait.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 380px"
                    className="object-cover"
                    priority
                  />
                </div>
              </div>

              {/* Executive Bio */}
              <div className="lg:col-span-8 flex flex-col gap-5">
                <span className="text-xs font-bold uppercase tracking-wider text-primary-brand">
                  {content.hero.eyebrow}
                </span>

                <div className="flex flex-col gap-1.5">
                  <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-heading-text text-balance leading-[1.12]">
                    {content.hero.name}
                  </h1>
                  <p className="font-headline text-lg sm:text-xl font-semibold text-primary-brand">
                    {content.hero.role}
                  </p>
                </div>

                <p className="text-base sm:text-lg text-body-text leading-relaxed text-pretty max-w-prose">
                  {content.hero.bioLead}
                </p>

                <p className="text-sm sm:text-base text-body-text leading-relaxed text-pretty max-w-prose">
                  {content.hero.bioBody}
                </p>

                {/* Simple Metadata Row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-5 border-t border-outline-variant">
                  {content.hero.metadata.map((item) => (
                    <div key={item.label} className="flex flex-col gap-0.5">
                      <span className="text-xs font-semibold uppercase tracking-wider text-body-text">
                        {item.label}
                      </span>
                      <span className="font-headline text-base font-bold text-heading-text tabular-nums">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Message from the CEO */}
        <section className="bg-light-background border-b border-outline-variant py-16 lg:py-20">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 flex flex-col gap-6">
            <div className="w-12 h-0.5 bg-accent-gold" aria-hidden="true" />
            <h2 className="font-headline text-3xl font-bold text-heading-text text-balance">
              {content.message.title}
            </h2>

            <div className="flex flex-col gap-5 text-base sm:text-lg text-body-text leading-relaxed text-pretty">
              {content.message.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-2 flex flex-col gap-0.5">
              <span className="font-headline text-base font-bold text-heading-text">
                {content.message.signatureName}
              </span>
              <span className="text-sm text-body-text">
                {content.message.signatureRole}
              </span>
            </div>
          </div>
        </section>

        {/* 3. Key Leadership Priorities */}
        <section className="bg-white py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-10">
            <div className="max-w-2xl flex flex-col gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-primary-brand">
                {content.priorities.eyebrow}
              </span>
              <h2 className="font-headline text-3xl font-bold text-heading-text text-balance">
                {content.priorities.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 border-t border-outline-variant divide-y md:divide-y-0 md:divide-x divide-outline-variant">
              {content.priorities.items.map((priority, idx) => (
                <div
                  key={priority.title}
                  className={`pt-6 md:pt-8 flex flex-col gap-2 ${
                    idx === 0
                      ? "md:pr-8"
                      : idx === 1
                        ? "md:px-8"
                        : "md:pl-8"
                  }`}
                >
                  <h3 className="font-headline text-lg font-bold text-heading-text">
                    {priority.title}
                  </h3>
                  <p className="text-sm text-body-text leading-relaxed">
                    {priority.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer settings={settings} />
    </>
  );
}
