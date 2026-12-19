"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Briefcase,
  Eye,
  Flag,
  X,
  ZoomIn,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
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
  const [selectedAward, setSelectedAward] = useState<AboutUsAwardItem | null>(
    null
  );
  const isBn = language === "BN";
  const settings = isBn ? bnSettings : enSettings;
  const navigation = isBn ? bnNavigation : enNavigation;
  const content = isBn ? aboutUsContentBn : aboutUsContentEn;

  return (
    <>
      <Header settings={settings} navigation={navigation} />
      <main className="flex-1 w-full">
        {/* 1. Editorial Split Hero with "Since 2007" Heritage Box */}
        <section
          id="overview"
          className="bg-white border-b border-outline-variant"
        >
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8 py-14 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7 flex flex-col gap-5">
                <div className="flex items-center gap-3">
                  <span
                    className="w-10 h-0.5 bg-accent-gold"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-bold uppercase tracking-wider text-primary-brand">
                    {content.hero.eyebrow}
                  </span>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-heading-text text-balance leading-[1.12]">
                  {content.hero.titlePrefix}{" "}
                  <span className="text-primary-brand">
                    {content.hero.titleHighlight}
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-body-text leading-relaxed text-pretty max-w-2xl">
                  {content.hero.description}
                </p>

                {/* Quick Anchor Navigation */}
                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  {content.hero.anchors.map((anchor) => (
                    <a
                      key={anchor.href}
                      href={anchor.href}
                      className="px-4 py-2 rounded-lg bg-light-background border border-outline-variant text-xs font-semibold text-heading-text hover:border-primary-brand hover:text-primary-brand transition-colors"
                    >
                      {anchor.label}
                    </a>
                  ))}
                </div>
              </div>

              {/* Right Column: Photo + Prominent "Since 2007" Heritage Box */}
              <div className="lg:col-span-5 flex flex-col gap-4">
                <div className="relative rounded-2xl overflow-hidden border border-outline-variant h-64 bg-light-background">
                  <Image
                    src={content.hero.image.src}
                    alt={content.hero.image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover"
                    priority
                  />
                </div>

                <div className="rounded-xl bg-deep-brand text-white p-6 border border-primary-brand/40 flex items-center justify-between gap-5">
                  <div className="flex flex-col gap-1 shrink-0">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-light-gold">
                      {content.hero.heritage.establishedLabel}
                    </span>
                    <span className="font-display text-4xl font-bold text-accent-gold tabular-nums leading-none">
                      {content.hero.heritage.year}
                    </span>
                  </div>
                  <div className="border-l border-primary-brand/50 pl-5 flex flex-col gap-1">
                    <span className="font-headline text-base font-bold text-white">
                      {content.hero.heritage.title}
                    </span>
                    <p className="text-xs leading-relaxed text-light-gold">
                      {content.hero.heritage.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Company Overview & Institutional Profile */}
        <section className="bg-light-background py-16 lg:py-20 border-b border-outline-variant">
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-4 flex flex-col gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-primary-brand">
                  {content.profile.eyebrow}
                </span>
                <h2 className="font-headline text-3xl font-bold text-heading-text">
                  {content.profile.title}
                </h2>
              </div>

              <div className="lg:col-span-8 flex flex-col gap-5">
                <p className="text-lg font-medium text-heading-text leading-relaxed text-pretty">
                  {content.profile.lead}
                </p>
                <p className="text-base text-body-text leading-relaxed text-pretty">
                  {content.profile.body}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 pt-6 border-t border-outline-variant mt-2">
                  {content.profile.stats.map((stat) => (
                    <div key={stat.label} className="flex flex-col gap-1">
                      <span className="font-display text-2xl sm:text-3xl font-bold text-primary-brand tabular-nums">
                        {stat.value}
                      </span>
                      <span className="text-xs sm:text-sm text-body-text">
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Vision, Mission & Core Objectives */}
        <section
          id="vision-mission"
          className="bg-white py-16 lg:py-20 border-b border-outline-variant"
        >
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-14">
            {/* Vision & Mission Split */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="rounded-2xl bg-deep-brand text-white p-8 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-light-gold">
                    {content.visionMission.vision.eyebrow}
                  </span>
                  <Eye
                    className="w-6 h-6 text-accent-gold"
                    aria-hidden="true"
                  />
                </div>
                <h2 className="font-headline text-2xl font-bold text-white">
                  {content.visionMission.vision.title}
                </h2>
                <p className="text-sm sm:text-base text-light-gold leading-relaxed text-pretty">
                  {content.visionMission.vision.description}
                </p>
              </div>

              <div className="rounded-2xl bg-light-background border border-outline-variant p-8 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary-brand">
                    {content.visionMission.mission.eyebrow}
                  </span>
                  <Flag
                    className="w-6 h-6 text-primary-brand"
                    aria-hidden="true"
                  />
                </div>
                <h2 className="font-headline text-2xl font-bold text-heading-text">
                  {content.visionMission.mission.title}
                </h2>
                <p className="text-sm sm:text-base text-body-text leading-relaxed text-pretty">
                  {content.visionMission.mission.description}
                </p>
              </div>
            </div>

            {/* Core Objectives (01-05 Hairline List) */}
            <div
              id="objectives"
              className="pt-10 border-t border-outline-variant grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
            >
              <div className="lg:col-span-4 flex flex-col gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-primary-brand">
                  {content.visionMission.objectivesEyebrow}
                </span>
                <h2 className="font-headline text-3xl font-bold text-heading-text">
                  {content.visionMission.objectivesTitle}
                </h2>
                <p className="text-sm sm:text-base text-body-text leading-relaxed">
                  {content.visionMission.objectivesSubtitle}
                </p>
              </div>

              <div className="lg:col-span-8 divide-y divide-outline-variant border-t lg:border-t-0 border-outline-variant">
                {content.visionMission.objectives.map((objective) => (
                  <div
                    key={objective.number}
                    className="py-5 flex items-start gap-5"
                  >
                    <span className="font-display text-xl font-bold text-primary-brand tabular-nums shrink-0 pt-0.5">
                      {objective.number}
                    </span>
                    <div className="flex flex-col gap-1">
                      <h3 className="font-headline text-lg font-semibold text-heading-text">
                        {objective.title}
                      </h3>
                      <p className="text-sm text-body-text leading-relaxed">
                        {objective.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. History & Journey Since 2007
        <section
          id="history"
          className="bg-light-background py-16 lg:py-20 border-b border-outline-variant"
        >
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-10">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-primary-brand">
                {content.history.eyebrow}
              </span>
              <h2 className="font-headline text-3xl font-bold text-heading-text">
                {content.history.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {content.history.milestones.map((milestone) => (
                <article
                  key={milestone.year}
                  className="bg-white border border-outline-variant rounded-xl p-6 flex flex-col gap-2.5"
                >
                  <span className="font-display text-2xl font-bold text-primary-brand tabular-nums">
                    {milestone.year}
                  </span>
                  <h3 className="font-headline text-lg font-bold text-heading-text">
                    {milestone.title}
                  </h3>
                  <p className="text-sm text-body-text leading-relaxed">
                    {milestone.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
        */}

        {/* 5. Organization Structure (Clean Hierarchical Organogram) */}
        <section
          id="structure"
          className="bg-white py-16 lg:py-20 border-b border-outline-variant"
        >
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-10">
            <div className="max-w-2xl flex flex-col gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-primary-brand">
                {content.structure.eyebrow}
              </span>
              <h2 className="font-headline text-3xl font-bold text-heading-text">
                {content.structure.title}
              </h2>
              <p className="text-sm sm:text-base text-body-text leading-relaxed">
                {content.structure.subtitle}
              </p>
            </div>

            {/* Organogram Diagram */}
            <div className="rounded-2xl bg-light-background border border-outline-variant p-6 sm:p-10 flex flex-col items-center gap-4">
              {/* Tier 1: Board Members */}
              <div
                id="board-members"
                className="w-full max-w-lg rounded-xl bg-deep-brand text-white p-5 text-center border border-primary-brand/40 scroll-mt-24"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-light-gold">
                  {content.structure.tier1.label}
                </span>
                <h3 className="font-headline text-lg font-bold text-white mt-1">
                  {content.structure.tier1.title}
                </h3>
                <p className="text-xs text-light-gold/90 mt-1.5 leading-relaxed">
                  {content.structure.tier1.description}
                </p>
              </div>

              <div className="w-0.5 h-6 bg-outline-variant" aria-hidden="true" />

              {/* Tier 2: CEO Profile & Executive Leadership */}
              <div
                id="ceo-profile"
                className="w-full max-w-lg rounded-xl bg-primary-brand text-white p-5 text-center scroll-mt-24"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-white/90">
                  {content.structure.tier2.label}
                </span>
                <h3 className="font-headline text-lg font-bold text-white mt-1">
                  {content.structure.tier2.title}
                </h3>
                <p className="text-xs text-white/90 mt-1.5 leading-relaxed">
                  {content.structure.tier2.description}
                </p>
              </div>

              <div className="w-0.5 h-6 bg-outline-variant" aria-hidden="true" />

              {/* Tier 3: 4 Core Directorates / Departments */}
              <div
                id="departments"
                className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 scroll-mt-24"
              >
                {content.structure.directorates.map((dir) => (
                  <div
                    key={dir.code}
                    className="bg-white border border-outline-variant rounded-xl p-5 flex flex-col gap-2"
                  >
                    <span className="text-xs font-bold text-primary-brand">
                      {dir.code}
                    </span>
                    <h4 className="font-headline text-base font-bold text-heading-text">
                      {dir.title}
                    </h4>
                    <p className="text-sm text-body-text leading-relaxed">
                      {dir.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Tier 4: Field Delivery */}
              <div className="w-full rounded-xl bg-white border border-outline-variant p-5 text-center mt-2">
                <span className="text-xs font-bold uppercase tracking-wider text-primary-brand">
                  {content.structure.tier4.label}
                </span>
                <p className="text-sm text-body-text mt-1.5">
                  {content.structure.tier4.units}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Awards & Certificates */}
        <section
          id="awards"
          className="bg-light-background py-16 lg:py-20 border-b border-outline-variant scroll-mt-24"
        >
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-10">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-primary-brand">
                {content.awards.eyebrow}
              </span>
              <h2 className="font-headline text-3xl font-bold text-heading-text">
                {content.awards.title}
              </h2>
              <p className="text-sm sm:text-base text-body-text leading-relaxed">
                {content.awards.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {content.awards.items.map((item) => {
                const isCertificate = item.kind === "Certificate";
                return (
                  <article
                    key={item.id}
                    className="group bg-white border border-outline-variant rounded-2xl overflow-hidden flex flex-col hover:border-primary-brand transition-colors duration-200 shadow-xs"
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
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-heading-text/40 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity"
                        aria-hidden="true"
                      />
                      <span
                        className={`absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide shadow-xs ${
                          isCertificate
                            ? "bg-white text-deep-brand"
                            : "bg-accent-gold text-on-accent-gold"
                        }`}
                      >
                        {isCertificate ? (
                          <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <Award className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>
                          {isBn
                            ? isCertificate
                              ? "সনদপত্র"
                              : "পুরস্কার"
                            : item.kind}
                        </span>
                      </span>
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-deep-brand/90 text-white text-[11px] font-bold tabular-nums">
                        {item.year}
                      </span>
                      <span className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/95 text-heading-text flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                        <ZoomIn className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </button>

                    <div className="p-6 flex flex-col gap-2 flex-1">
                      <span className="text-xs font-semibold text-primary-brand">
                        {item.issuer}
                      </span>
                      <h3 className="font-headline text-lg font-bold text-heading-text leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-sm text-body-text leading-relaxed mt-1">
                        {item.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. Partnership & Career CTA Band */}
        <section
          id="career"
          className="bg-white py-16 lg:py-20 scroll-mt-24"
        >
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-6">
            <div className="rounded-2xl bg-white border border-outline-variant p-8 lg:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex flex-col gap-2 max-w-2xl">
                <h2 className="font-headline text-2xl sm:text-3xl font-bold text-heading-text text-balance">
                  {content.cta.title}
                </h2>
                <p className="text-sm sm:text-base text-body-text leading-relaxed">
                  {content.cta.description}
                </p>
              </div>
              <Link
                href={content.cta.primaryHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-primary-brand text-white text-sm font-semibold whitespace-nowrap transition-colors hover:bg-deep-brand shrink-0"
              >
                <span>{content.cta.primaryLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="rounded-2xl bg-deep-brand text-white p-8 lg:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex flex-col gap-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent-gold">
                  <Briefcase className="w-4 h-4" aria-hidden="true" />
                  <span>{content.cta.careerEyebrow}</span>
                </div>
                <h3 className="font-headline text-2xl font-bold text-white">
                  {content.cta.careerTitle}
                </h3>
                <p className="text-sm sm:text-base text-light-gold leading-relaxed">
                  {content.cta.careerDescription}
                </p>
              </div>
              <Link
                href={content.cta.careerActionHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-accent-gold text-on-accent-gold text-sm font-bold whitespace-nowrap transition-colors hover:bg-light-gold shrink-0"
              >
                <span>{content.cta.careerActionLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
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
