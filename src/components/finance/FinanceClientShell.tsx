"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  FileCheck2,
  Info,
  Lock,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/context/LanguageContext";
import { financeContentBn, financeContentEn } from "@/data/finance-data";
import type { NavItem, SiteSettings } from "@/types/rmks";

interface FinanceClientShellProps {
  enSettings: SiteSettings;
  enNavigation: NavItem[];
  bnSettings: SiteSettings;
  bnNavigation: NavItem[];
}

export function FinanceClientShell({
  enSettings,
  enNavigation,
  bnSettings,
  bnNavigation,
}: FinanceClientShellProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";
  const settings = isBn ? bnSettings : enSettings;
  const navigation = isBn ? bnNavigation : enNavigation;
  const content = isBn ? financeContentBn : financeContentEn;

  const [activeLoanCategoryId, setActiveLoanCategoryId] = useState<string>(
    content.loansSection.categories[0].id
  );
  const [activeDocGroupId, setActiveDocGroupId] = useState<string>(
    content.documentsSection.groups[0].id
  );

  const activeCategory =
    content.loansSection.categories.find(
      (cat) => cat.id === activeLoanCategoryId
    ) ?? content.loansSection.categories[0];

  const activeDocGroup =
    content.documentsSection.groups.find(
      (grp) => grp.id === activeDocGroupId
    ) ?? content.documentsSection.groups[0];

  const trustIcons = [BadgeCheck, ShieldCheck, Lock, FileCheck2];

  return (
    <>
      <Header settings={settings} navigation={navigation} />

      <main className="flex-1 w-full bg-white">
        {/* 1. Minimal Editorial Hero */}
        <section className="bg-light-background border-b border-outline-variant">
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
            <div className="max-w-3xl flex flex-col gap-4">
              <span className="inline-flex items-center gap-2 self-start rounded-full bg-primary-container px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-deep-brand">
                <Building2 className="w-3.5 h-3.5 text-primary-brand" />
                {content.hero.eyebrow}
              </span>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-heading-text leading-[1.15]">
                {content.hero.title}
              </h1>

              <p className="text-sm sm:text-base text-body-text leading-relaxed max-w-2xl">
                {content.hero.description}
              </p>

              {/* Clean Highlights */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1">
                {content.hero.highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-heading-text"
                  >
                    <CheckCircle2 className="w-4 h-4 text-primary-brand shrink-0" />
                    {item}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-3">
                <Link
                  href={content.hero.primaryCtaHref}
                  className="inline-flex items-center gap-2 rounded-lg bg-primary-brand px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-deep-brand transition-colors"
                >
                  {content.hero.primaryCtaLabel}
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href={`tel:${content.hero.phoneNumber}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-outline-variant bg-white px-4 py-2.5 text-sm font-semibold text-heading-text hover:border-primary-brand hover:text-primary-brand transition-colors"
                >
                  <Phone className="w-4 h-4 text-primary-brand" />
                  <span>
                    {content.hero.phoneLabel}: {content.hero.phoneNumber}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Simple 4-Step Process */}
        <section className="bg-white py-14 lg:py-20 border-b border-outline-variant">
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-10">
            <div className="max-w-2xl flex flex-col gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-primary-brand">
                {content.stepsSection.eyebrow}
              </span>
              <h2 className="font-headline text-2xl sm:text-3xl font-bold text-heading-text">
                {content.stepsSection.title}
              </h2>
              <p className="text-sm text-body-text leading-relaxed">
                {content.stepsSection.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {content.stepsSection.steps.map((step) => (
                <div
                  key={step.number}
                  className="rounded-xl border border-outline-variant bg-light-background/50 p-6 flex flex-col gap-3"
                >
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-primary-container text-xs font-bold text-primary-brand tabular-nums">
                    {step.number}
                  </span>
                  <h3 className="font-headline text-base font-bold text-heading-text">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-body-text leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Loan & Banking Categories (Interactive Tabs — Zero Clutter) */}
        <section
          id="loan-categories"
          className="bg-light-background py-14 lg:py-20 border-b border-outline-variant"
        >
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-8">
            <div className="max-w-2xl flex flex-col gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-primary-brand">
                {content.loansSection.eyebrow}
              </span>
              <h2 className="font-headline text-2xl sm:text-3xl font-bold text-heading-text">
                {content.loansSection.title}
              </h2>
              <p className="text-sm text-body-text leading-relaxed">
                {content.loansSection.subtitle}
              </p>
            </div>

            {/* Category Tabs */}
            <div
              role="tablist"
              aria-label={content.loansSection.title}
              className="flex flex-wrap gap-2"
            >
              {content.loansSection.categories.map((category) => {
                const isActive = category.id === activeCategory.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveLoanCategoryId(category.id)}
                    className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? "bg-deep-brand text-white shadow-xs"
                        : "bg-white text-heading-text border border-outline-variant hover:border-primary-brand hover:text-primary-brand"
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>

            {/* Active Category Panel */}
            <div
              role="tabpanel"
              className="rounded-2xl border border-outline-variant bg-white p-6 sm:p-8 flex flex-col gap-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-outline-variant">
                <div>
                  <h3 className="font-headline text-lg sm:text-xl font-bold text-heading-text">
                    {activeCategory.label}
                  </h3>
                  <p className="text-xs sm:text-sm text-body-text mt-1">
                    {activeCategory.summary}
                  </p>
                </div>
                <span className="self-start sm:self-center shrink-0 rounded-full bg-primary-container px-3 py-1 text-xs font-bold text-deep-brand tabular-nums">
                  {activeCategory.items.length}{" "}
                  {isBn ? "টি সেবা" : "Services"}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {activeCategory.items.map((loan) => (
                  <div
                    key={loan.name}
                    className="rounded-xl border border-outline-variant/80 bg-light-background/40 p-4 flex flex-col gap-1.5 hover:border-primary-brand/60 transition-colors"
                  >
                    <h4 className="font-headline text-sm sm:text-base font-bold text-heading-text">
                      {loan.name}
                    </h4>
                    <p className="text-xs sm:text-sm text-body-text leading-relaxed">
                      {loan.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Bank Policy Disclaimer */}
              <div className="flex items-start gap-2.5 rounded-xl bg-light-background px-4 py-3 text-xs text-body-text border border-outline-variant/70">
                <Info className="w-4 h-4 text-primary-brand shrink-0 mt-0.5" />
                <span>{content.loansSection.disclaimer}</span>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Required Documents Checklist */}
        <section
          id="document-checklist"
          className="bg-white py-14 lg:py-20 border-b border-outline-variant"
        >
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-8">
            <div className="max-w-2xl flex flex-col gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-primary-brand">
                {content.documentsSection.eyebrow}
              </span>
              <h2 className="font-headline text-2xl sm:text-3xl font-bold text-heading-text">
                {content.documentsSection.title}
              </h2>
              <p className="text-sm text-body-text leading-relaxed">
                {content.documentsSection.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Loan Type Selector */}
              <div
                role="tablist"
                aria-label={content.documentsSection.title}
                className="lg:col-span-4 flex flex-row lg:flex-col flex-wrap gap-2"
              >
                {content.documentsSection.groups.map((group) => {
                  const isActive = group.id === activeDocGroup.id;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveDocGroupId(group.id)}
                      className={`text-left rounded-xl px-4 py-3 text-xs sm:text-sm font-semibold transition-colors cursor-pointer border ${
                        isActive
                          ? "bg-primary-container border-primary-brand text-deep-brand"
                          : "bg-white border-outline-variant text-heading-text hover:border-primary-brand/60"
                      }`}
                    >
                      {group.label}
                    </button>
                  );
                })}
              </div>

              {/* Right Checklist Card */}
              <div
                role="tabpanel"
                className="lg:col-span-8 rounded-2xl border border-outline-variant bg-light-background/50 p-6 sm:p-8 flex flex-col gap-5"
              >
                <div className="flex items-center justify-between border-b border-outline-variant pb-4">
                  <h3 className="font-headline text-lg sm:text-xl font-bold text-heading-text">
                    {activeDocGroup.label}
                  </h3>
                  <span className="text-xs font-semibold text-primary-brand tabular-nums">
                    {activeDocGroup.documents.length}{" "}
                    {isBn ? "টি কাগজপত্র" : "Items"}
                  </span>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeDocGroup.documents.map((doc) => (
                    <li
                      key={doc}
                      className="flex items-start gap-2.5 rounded-lg bg-white border border-outline-variant/70 px-3.5 py-3 text-xs sm:text-sm text-heading-text"
                    >
                      <CheckCircle2 className="w-4 h-4 text-primary-brand shrink-0 mt-0.5" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>

                <p className="text-xs text-body-text leading-relaxed pt-1">
                  {activeDocGroup.note}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Transparency & Ethical Standards */}
        <section className="bg-light-background py-14 lg:py-20 border-b border-outline-variant">
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-8">
            <div className="max-w-2xl flex flex-col gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-primary-brand">
                {content.trustSection.eyebrow}
              </span>
              <h2 className="font-headline text-2xl sm:text-3xl font-bold text-heading-text">
                {content.trustSection.title}
              </h2>
              <p className="text-sm text-body-text leading-relaxed">
                {content.trustSection.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {content.trustSection.items.map((item, idx) => {
                const IconComponent = trustIcons[idx % trustIcons.length];
                return (
                  <div
                    key={item.title}
                    className="rounded-xl border border-outline-variant bg-white p-6 flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary-container flex items-center justify-center shrink-0">
                      <IconComponent className="w-5 h-5 text-deep-brand" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <h3 className="font-headline text-base font-bold text-heading-text">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-body-text leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. Banking Support Desk CTA */}
        <section className="bg-white py-14 lg:py-20">
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8">
            <div className="rounded-2xl bg-deep-brand text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl flex flex-col gap-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-accent-gold">
                  {content.ctaSection.eyebrow}
                </span>
                <h2 className="font-headline text-xl sm:text-2xl lg:text-3xl font-bold leading-snug text-white">
                  {content.ctaSection.quote}
                </h2>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                  {content.ctaSection.description}
                </p>
                <p className="text-[11px] text-white/60 pt-1">
                  {content.ctaSection.reference}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                <Link
                  href={content.ctaSection.ctaHref}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent-gold px-5 py-3 text-sm font-bold text-on-accent-gold hover:bg-light-gold transition-colors"
                >
                  {content.ctaSection.ctaLabel}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={`tel:${content.ctaSection.phoneNumber}`}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
                >
                  <Phone className="w-4 h-4 text-accent-gold" />
                  <span>
                    {content.ctaSection.phoneLabel}:{" "}
                    {content.ctaSection.phoneNumber}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer settings={settings} />
    </>
  );
}
