"use client";

import { useState } from "react";
import { Calendar, MapPin } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Pagination } from "@/components/ui/Pagination";
import { SplitTitle } from "@/components/ui/SplitTitle";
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

  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.max(
    1,
    Math.ceil(content.eventsSection.items.length / PAGE_SIZE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const paginatedEvents = content.eventsSection.items.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  return (
    <>
      <Header settings={settings} navigation={navigation} />
      <main className="flex-1">
        {/* Events List with Category Filter & Pagination */}
        <section className="bg-light-background py-14 lg:py-16">
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-8">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-primary-brand">
                {content.eventsSection.eyebrow}
              </span>
              <h1 className="font-headline text-3xl sm:text-4xl font-bold">
                <SplitTitle text={content.eventsSection.title} />
              </h1>
              <p className="text-sm sm:text-base text-body-text leading-relaxed">
                {content.eventsSection.subtitle}
              </p>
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
