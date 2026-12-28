"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SplitTitle } from "@/components/ui/SplitTitle";
import { useLanguage } from "@/context/LanguageContext";
import {
  faqContentBn,
  faqContentEn,
  type FaqCategoryId,
} from "@/data/faq-data";
import type { NavItem, SiteSettings } from "@/types/rmks";

interface FaqClientShellProps {
  enSettings: SiteSettings;
  enNavigation: NavItem[];
  bnSettings: SiteSettings;
  bnNavigation: NavItem[];
}

export function FaqClientShell({
  enSettings,
  enNavigation,
  bnSettings,
  bnNavigation,
}: FaqClientShellProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";
  const settings = isBn ? bnSettings : enSettings;
  const navigation = isBn ? bnNavigation : enNavigation;
  const content = isBn ? faqContentBn : faqContentEn;

  const [activeCategory, setActiveCategory] = useState<FaqCategoryId>("all");

  const filteredItems =
    activeCategory === "all"
      ? content.items
      : content.items.filter((item) => item.category === activeCategory);

  return (
    <div className="min-h-screen flex flex-col bg-light-background text-heading-text">
      <Header settings={settings} navigation={navigation} />

      <main className="flex-1 w-full bg-light-background">
        {/* Hero Header + Category Filter Pills */}
        <section className="w-full bg-white border-b border-outline-variant/60 py-10 sm:py-14">
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1
              id="faq-hero-heading"
              className="font-headline text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight"
            >
              <SplitTitle text={content.heroTitle} />
            </h1>
            <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base text-body-text leading-relaxed">
              {content.heroSubtitle}
            </p>

            <div
              role="group"
              aria-label={isBn ? "প্রশ্ন ফিল্টার করুন" : "Filter questions by category"}
              className="mt-6 flex flex-wrap items-center justify-center gap-2.5"
            >
              {content.categories.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                      isActive
                        ? "bg-deep-brand text-white border-deep-brand shadow-sm"
                        : "bg-light-background text-heading-text border-outline-variant hover:border-deep-brand/40 hover:bg-primary-container/60"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ Accordion & CTA Banner */}
        <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="max-w-3xl mx-auto">
            <section
              aria-labelledby="faq-hero-heading"
              className="flex flex-col gap-3.5"
            >
              {filteredItems.map((item, index) => (
                <details
                  key={`${activeCategory}-${item.id}`}
                  open={index === 0}
                  className="faq-details rounded-xl bg-white border border-outline-variant/80 shadow-[0_2px_10px_rgba(0,42,119,0.04)] overflow-hidden"
                >
                  <summary className="faq-summary flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 cursor-pointer select-none text-left text-[15px] sm:text-base font-semibold text-heading-text hover:bg-light-background/70 transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary-brand">
                    <span>{item.question}</span>
                    <ChevronDown
                      className="faq-chevron w-4 h-4 shrink-0 text-primary-brand"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="px-5 sm:px-6 pb-5 pt-3.5 border-t border-outline-variant/60 text-sm sm:text-[15px] text-body-text leading-relaxed">
                    {item.answer}
                  </div>
                </details>
              ))}
            </section>

            {/* Bottom Contact CTA Card */}
            <section
              aria-label={content.ctaTitle}
              className="mt-10 rounded-2xl bg-deep-brand px-6 sm:px-8 py-6 sm:py-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-md"
            >
              <div>
                <h2 className="font-headline text-lg sm:text-xl font-bold text-white">
                  {content.ctaTitle}
                </h2>
                <p className="text-xs sm:text-sm text-white/80 mt-1">
                  {content.ctaSubtitle}
                </p>
              </div>
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent-gold px-5 py-2.5 text-sm font-semibold text-on-accent-gold hover:bg-accent-gold/90 transition-colors shrink-0"
              >
                <span>{content.ctaButton}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </section>
          </div>
        </div>
      </main>

      <Footer settings={settings} />
    </div>
  );
}
