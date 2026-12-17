"use client";

import { useState } from "react";
import { Calendar, MapPin } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Pagination } from "@/components/ui/Pagination";
import { useLanguage } from "@/context/LanguageContext";
import {
  newsPageContentBn,
  newsPageContentEn,
} from "@/data/news-page-data";
import type { NavItem, SiteSettings } from "@/types/rmks";

interface EventsPageClientShellProps {
  enSettings: SiteSettings;
  enNavigation: NavItem[];
  bnSettings: SiteSettings;
  bnNavigation: NavItem[];
}

const PAGE_SIZE = 4;

export function EventsPageClientShell({
  enSettings,
  enNavigation,
  bnSettings,
  bnNavigation,
}: EventsPageClientShellProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";
  const settings = isBn ? bnSettings : enSettings;
  const navigation = isBn ? bnNavigation : enNavigation;
  const content = isBn ? newsPageContentBn : newsPageContentEn;

  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [currentPage, setCurrentPage] = useState(1);

  const categories = Array.from(
    new Set(content.eventsSection.items.map((item) => item.category))
  );

  const filteredEvents = content.eventsSection.items.filter(
    (item) => selectedCategory === "ALL" || item.category === selectedCategory
  );

  const totalPages = Math.max(1, Math.ceil(filteredEvents.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedEvents = filteredEvents.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  return (
    <>
      <Header settings={settings} navigation={navigation} />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-white border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14 lg:py-16 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-0.5 bg-accent-gold" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-wider text-primary-brand">
                {content.eventsSection.eyebrow}
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-heading-text text-balance max-w-3xl leading-[1.12]">
              {content.eventsSection.title}
            </h1>
            <p className="text-base sm:text-lg text-body-text leading-relaxed text-pretty max-w-2xl">
              {content.eventsSection.subtitle}
            </p>
          </div>
        </section>

        {/* Events List with Category Filter & Pagination */}
        <section className="bg-light-background py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-8">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleCategoryChange("ALL")}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  selectedCategory === "ALL"
                    ? "bg-primary-brand text-white"
                    : "bg-white border border-outline-variant text-heading-text hover:border-primary-brand"
                }`}
              >
                {content.eventsSection.allCategoriesLabel}
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                    selectedCategory === cat
                      ? "bg-primary-brand text-white"
                      : "bg-white border border-outline-variant text-heading-text hover:border-primary-brand"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {paginatedEvents.map((event) => (
                <article
                  key={event.id}
                  className="rounded-2xl bg-white border border-outline-variant p-6 sm:p-7 flex flex-col gap-4 hover:border-primary-brand transition-colors"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-deep-brand text-white">
                      <Calendar
                        className="w-4 h-4 text-accent-gold"
                        aria-hidden="true"
                      />
                      <span className="text-xs font-bold tabular-nums">
                        {event.day} {event.monthYear}
                      </span>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-light-gold text-on-light-gold text-xs font-semibold">
                      {event.category}
                    </span>
                  </div>

                  <h2 className="font-headline text-xl font-bold text-heading-text leading-snug">
                    {event.title}
                  </h2>

                  <p className="text-sm text-body-text leading-relaxed">
                    {event.description}
                  </p>

                  <div className="mt-auto pt-3 border-t border-outline-variant flex items-center gap-2 text-xs text-body-text">
                    <MapPin
                      className="w-3.5 h-3.5 text-primary-brand shrink-0"
                      aria-hidden="true"
                    />
                    <span>{event.location}</span>
                  </div>
                </article>
              ))}
            </div>

            <Pagination
              currentPage={safePage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              previousLabel={isBn ? "পূর্ববর্তী" : "Previous"}
              nextLabel={isBn ? "পরবর্তী" : "Next"}
            />
          </div>
        </section>
      </main>
      <Footer settings={settings} />
    </>
  );
}
