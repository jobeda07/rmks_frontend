"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Laptop, MessageSquare, PlaneTakeoff } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/context/LanguageContext";
import {
  clcContentBn,
  clcContentEn,
  type ClcSkillCard,
} from "@/data/creative-learning-center-data";
import type { NavItem, SiteSettings } from "@/types/rmks";

interface CreativeLearningCenterClientShellProps {
  enSettings: SiteSettings;
  enNavigation: NavItem[];
  bnSettings: SiteSettings;
  bnNavigation: NavItem[];
}

function SkillIcon({ id }: { id: ClcSkillCard["id"] }) {
  if (id === "digital") {
    return <Laptop className="w-5 h-5" aria-hidden="true" />;
  }
  if (id === "communication") {
    return <MessageSquare className="w-5 h-5" aria-hidden="true" />;
  }
  return <PlaneTakeoff className="w-5 h-5" aria-hidden="true" />;
}

export function CreativeLearningCenterClientShell({
  enSettings,
  enNavigation,
  bnSettings,
  bnNavigation,
}: CreativeLearningCenterClientShellProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";
  const settings = isBn ? bnSettings : enSettings;
  const navigation = isBn ? bnNavigation : enNavigation;
  const content = isBn ? clcContentBn : clcContentEn;

  return (
    <>
      <Header settings={settings} navigation={navigation} />
      <main className="flex-1 w-full">
        {/* 1. Deep-Blue Editorial Hero with Prominent RMKS × JICA Partnership */}
        <section id="clc-overview" className="bg-deep-brand text-white">
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8 py-14 lg:py-20 flex flex-col gap-10">
            {/* Top Joint Partnership Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-primary-brand/40">
              <div className="flex flex-wrap items-center gap-3.5">
                <div className="bg-white rounded-lg px-3.5 py-2 flex items-center justify-center">
                  <Image
                    src={settings.logoUrl}
                    alt={settings.organizationName}
                    width={140}
                    height={36}
                    className="h-8 w-auto object-contain"
                    priority
                  />
                </div>
                <span
                  className="font-headline text-lg font-bold text-accent-gold"
                  aria-hidden="true"
                >
                  ×
                </span>
                <div className="bg-white rounded-lg px-3.5 py-1.5 flex items-center justify-center">
                  <Image
                    src="/images/partners/jica-logo.png"
                    alt="JICA — Japan International Cooperation Agency"
                    width={120}
                    height={36}
                    className="h-8 w-auto object-contain"
                    priority
                  />
                </div>
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-light-gold">
                {content.hero.partnershipLabel}
              </span>
            </div>

            {/* Hero Content Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 flex flex-col gap-5">
                <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white text-balance leading-[1.12]">
                  {content.hero.titlePrefix}{" "}
                  <span className="text-accent-gold">
                    {content.hero.titleHighlight}
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-light-gold leading-relaxed text-pretty max-w-prose">
                  {content.hero.description}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href={content.hero.primaryCtaHref}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-accent-gold text-on-accent-gold text-sm font-bold hover:bg-light-gold transition-colors"
                  >
                    <span>{content.hero.primaryCtaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={content.hero.secondaryCtaHref}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-primary-brand/60 text-white text-sm font-semibold hover:bg-primary-brand transition-colors"
                  >
                    <span>{content.hero.secondaryCtaLabel}</span>
                  </a>
                </div>
              </div>

              {/* Dual-Photo Editorial Frame */}
              <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-end">
                <div className="col-span-8 relative aspect-[4/3] rounded-2xl overflow-hidden border border-primary-brand/40 bg-deep-brand">
                  <Image
                    src={content.hero.primaryImage.src}
                    alt={content.hero.primaryImage.alt}
                    fill
                    sizes="(max-width: 1024px) 66vw, 400px"
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="col-span-4 relative aspect-[3/4] rounded-2xl overflow-hidden border border-primary-brand/40 bg-deep-brand">
                  <Image
                    src={content.hero.secondaryImage.src}
                    alt={content.hero.secondaryImage.alt}
                    fill
                    sizes="(max-width: 1024px) 33vw, 200px"
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Japan Language Center — Clean Editorial Course Rows */}
        <section
          id="japanese-programs"
          className="bg-white py-16 lg:py-20 border-b border-outline-variant scroll-mt-24"
        >
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Left Summary */}
              <div className="lg:col-span-4 flex flex-col gap-3">
                <span className="text-xs font-bold uppercase tracking-wider text-primary-brand">
                  {content.programs.eyebrow}
                </span>
                <h2 className="font-headline text-3xl font-bold text-heading-text text-balance">
                  {content.programs.title}
                </h2>
                <p className="text-sm sm:text-base text-body-text leading-relaxed text-pretty">
                  {content.programs.description}
                </p>
              </div>

              {/* Right Clean Horizontal Course Rows */}
              <div className="lg:col-span-8 divide-y divide-outline-variant border-t border-b border-outline-variant">
                {content.programs.rows.map((row) => (
                  <div
                    key={row.title}
                    className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex flex-col gap-1 max-w-xl">
                      <span className="font-mono text-xs font-medium text-primary-brand">
                        {row.track}
                      </span>
                      <h3 className="font-headline text-xl font-bold text-heading-text">
                        {row.title}
                      </h3>
                      <p className="text-sm text-body-text leading-relaxed">
                        {row.description}
                      </p>
                    </div>
                    <span className="px-3.5 py-1.5 rounded-full bg-light-gold text-on-light-gold text-xs font-semibold shrink-0 w-fit tabular-nums">
                      {row.duration}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Creative Learning & Career Readiness */}
        <section className="bg-light-background py-16 lg:py-20 border-b border-outline-variant">
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl flex flex-col gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-primary-brand">
                  {content.skills.eyebrow}
                </span>
                <h2 className="font-headline text-3xl font-bold text-heading-text text-balance">
                  {content.skills.title}
                </h2>
              </div>
              <p className="text-sm text-body-text max-w-md leading-relaxed">
                {content.skills.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {content.skills.cards.map((card) => (
                <div
                  key={card.id}
                  className="rounded-2xl bg-white border border-outline-variant p-7 flex flex-col gap-3 h-full"
                >
                  <span className="w-11 h-11 rounded-xl bg-primary-container text-on-primary-container flex items-center justify-center">
                    <SkillIcon id={card.id} />
                  </span>
                  <h3 className="font-headline text-lg font-bold text-heading-text pt-1">
                    {card.title}
                  </h3>
                  <p className="text-sm text-body-text leading-relaxed">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Clean Institutional Admission Callout */}
        <section className="bg-white py-16 lg:py-20">
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8">
            <div className="rounded-2xl bg-deep-brand text-white p-8 lg:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-2xl flex flex-col gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-accent-gold">
                  {content.cta.eyebrow}
                </span>
                <h2 className="font-headline text-2xl sm:text-3xl font-bold text-white text-balance">
                  {content.cta.title}
                </h2>
                <p className="text-sm sm:text-base text-light-gold leading-relaxed">
                  {content.cta.description}
                </p>
              </div>
              <Link
                href={content.cta.buttonHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-accent-gold text-on-accent-gold text-sm font-bold hover:bg-light-gold transition-colors shrink-0"
              >
                <span>{content.cta.buttonLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer settings={settings} />
    </>
  );
}
