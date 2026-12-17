"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Pagination } from "@/components/ui/Pagination";
import { useLanguage } from "@/context/LanguageContext";
import {
  newsPageContentBn,
  newsPageContentEn,
} from "@/data/news-page-data";
import type { NavItem, SiteSettings } from "@/types/rmks";

interface NewsPageClientShellProps {
  enSettings: SiteSettings;
  enNavigation: NavItem[];
  bnSettings: SiteSettings;
  bnNavigation: NavItem[];
}

const PAGE_SIZE = 6;

export function NewsPageClientShell({
  enSettings,
  enNavigation,
  bnSettings,
  bnNavigation,
}: NewsPageClientShellProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";
  const settings = isBn ? bnSettings : enSettings;
  const navigation = isBn ? bnNavigation : enNavigation;
  const content = isBn ? newsPageContentBn : newsPageContentEn;

  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const categories = Array.from(
    new Set(content.newsSection.articles.map((a) => a.category))
  );

  const filteredArticles = content.newsSection.articles.filter((article) => {
    const matchesCategory =
      selectedCategory === "ALL" || article.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.excerpt.toLowerCase().includes(q) ||
      article.category.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedArticles = filteredArticles.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  return (
    <>
      <Header settings={settings} navigation={navigation} />
      <main className="flex-1">
        {/* Editorial Page Hero */}
        <section className="bg-white border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14 lg:py-16 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-0.5 bg-accent-gold" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-wider text-primary-brand">
                {content.hero.eyebrow}
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-heading-text text-balance max-w-3xl leading-[1.12]">
              {content.hero.title}
            </h1>
            <p className="text-base sm:text-lg text-body-text leading-relaxed text-pretty max-w-2xl">
              {content.hero.description}
            </p>
          </div>
        </section>

        {/* News List with Search, Category Filter & Pagination */}
        <section className="bg-light-background py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
              <div className="flex flex-col gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-primary-brand">
                  {content.newsSection.eyebrow}
                </span>
                <h2 className="font-headline text-3xl font-bold text-heading-text">
                  {content.newsSection.title}
                </h2>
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
                  placeholder={content.newsSection.searchPlaceholder}
                  aria-label={content.newsSection.searchPlaceholder}
                  className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-outline-variant bg-white text-heading-text placeholder:text-body-text focus:outline-none focus:border-primary-brand"
                />
              </div>
            </div>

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
                {content.newsSection.allCategoriesLabel}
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

            {paginatedArticles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginatedArticles.map((article) => (
                  <article
                    key={article.id}
                    className="group bg-white border border-outline-variant rounded-2xl overflow-hidden flex flex-col hover:border-primary-brand hover:shadow-md transition-all duration-200"
                  >
                    <div className="relative h-52 w-full overflow-hidden bg-surface-subtle">
                      <Image
                        src={article.image.src}
                        alt={article.image.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-6 flex flex-col gap-3 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            article.categoryTone === "gold"
                              ? "bg-light-gold text-on-light-gold"
                              : "bg-primary-container text-on-primary-container"
                          }`}
                        >
                          {article.category}
                        </span>
                        <span className="text-xs font-medium text-body-text">
                          {article.publishedAt}
                        </span>
                      </div>
                      <h3 className="font-headline text-lg font-bold text-heading-text leading-snug">
                        {article.title}
                      </h3>
                      <p className="text-sm text-body-text leading-relaxed">
                        {article.excerpt}
                      </p>
                      <div className="pt-2 mt-auto">
                        <Link
                          href={article.href}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-brand hover:text-deep-brand transition-colors"
                        >
                          <span>{isBn ? "আরও জানুন" : "Read More"}</span>
                          <ArrowRight
                            className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-xl bg-white border border-outline-variant p-10 text-center text-sm text-body-text">
                {content.newsSection.emptyText}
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
