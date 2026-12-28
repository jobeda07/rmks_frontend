"use client";

import { useState } from "react";
import { FileText, Search } from "lucide-react";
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

interface NoticesPageClientShellProps {
  enSettings: SiteSettings;
  enNavigation: NavItem[];
  bnSettings: SiteSettings;
  bnNavigation: NavItem[];
}

const PAGE_SIZE = 5;

export function NoticesPageClientShell({
  enSettings,
  enNavigation,
  bnSettings,
  bnNavigation,
}: NoticesPageClientShellProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";
  const settings = isBn ? bnSettings : enSettings;
  const navigation = isBn ? bnNavigation : enNavigation;
  const content = isBn ? newsPageContentBn : newsPageContentEn;

  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredNotices = content.noticesSection.items.filter((notice) => {
    const q = searchQuery.trim().toLowerCase();
    return (
      !q ||
      notice.title.toLowerCase().includes(q) ||
      notice.summary.toLowerCase().includes(q) ||
      notice.refNo.toLowerCase().includes(q)
    );
  });

  const totalPages = Math.max(1, Math.ceil(filteredNotices.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedNotices = filteredNotices.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  return (
    <>
      <Header settings={settings} navigation={navigation} />
      <main className="flex-1">
        {/* Notice Board with Search, Tag Filter & Pagination */}
        <section className="bg-light-background py-14 lg:py-16">
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="flex flex-col gap-2 max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-wider text-primary-brand">
                  {content.noticesSection.eyebrow}
                </span>
                <h1 className="font-headline text-3xl sm:text-4xl font-bold">
                  <SplitTitle text={content.noticesSection.title} />
                </h1>
                <p className="text-sm sm:text-base text-body-text leading-relaxed">
                  {content.noticesSection.subtitle}
                </p>
              </div>

              <div className="relative w-full lg:w-72">
                <Search
                  className="w-4 h-4 text-body-text absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder={content.noticesSection.searchPlaceholder}
                  aria-label={content.noticesSection.searchPlaceholder}
                  className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-outline-variant bg-white text-heading-text placeholder:text-body-text focus:outline-none focus:border-primary-brand"
                />
              </div>
            </div>

            {paginatedNotices.length > 0 ? (
              <div className="bg-white rounded-2xl border border-outline-variant divide-y divide-outline-variant">
                {paginatedNotices.map((notice) => (
                  <div key={notice.id} className="p-6 sm:p-7 flex flex-col gap-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2">
                        <FileText
                          className="w-4 h-4 text-primary-brand"
                          aria-hidden="true"
                        />
                        <span className="font-mono text-xs font-medium text-primary-brand">
                          {notice.refNo}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-light-gold text-on-light-gold text-xs font-semibold">
                          {notice.tag}
                        </span>
                        <span className="text-xs text-body-text tabular-nums">
                          {notice.date}
                        </span>
                      </div>
                    </div>
                    <h2 className="font-headline text-lg sm:text-xl font-bold text-heading-text">
                      {notice.title}
                    </h2>
                    <p className="text-sm text-body-text leading-relaxed">
                      {notice.summary}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-xl bg-white border border-outline-variant p-10 text-center text-sm text-body-text">
                {content.noticesSection.emptyText}
              </div>
            )}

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
