"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { NewsArticle } from "@/types/rmks";

interface NewsSectionProps {
  articles: NewsArticle[];
}

export function NewsSection({ articles }: NewsSectionProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";

  if (articles.length === 0) return null;

  const [leadArticle, ...secondaryArticles] = articles;

  return (
    <section
      id="news"
      className="bg-light-background py-16 sm:py-20 border-b border-outline-variant"
    >
      <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary-brand">
              {isBn ? "আপডেট ও ঘোষণা" : "Updates & Announcements"}
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl font-bold text-heading-text">
              {isBn ? "সংবাদ ও ইভেন্ট" : "News & Events"}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Featured Lead Story Card */}
          <article className="lg:col-span-6 group bg-white border border-outline-variant rounded-2xl overflow-hidden flex flex-col h-full transition-shadow duration-200 hover:shadow-md">
            <div className="relative h-60 sm:h-72 lg:h-80 w-full overflow-hidden bg-surface-subtle">
              <Image
                src={leadArticle.image.src}
                alt={leadArticle.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              />
            </div>

            <div className="p-6 sm:p-7 flex flex-col gap-3.5 flex-1">
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    leadArticle.categoryTone === "gold"
                      ? "bg-light-gold text-on-light-gold"
                      : "bg-primary-container text-on-primary-container"
                  }`}
                >
                  {leadArticle.category}
                </span>
                <span className="text-xs sm:text-sm font-medium text-body-text">
                  {leadArticle.publishedAt}
                </span>
              </div>

              <h3 className="font-headline text-xl sm:text-2xl font-bold text-heading-text leading-snug">
                {leadArticle.title}
              </h3>

              <p className="text-sm sm:text-base text-body-text leading-relaxed">
                {leadArticle.excerpt}
              </p>

              <div className="pt-2 mt-auto">
                <a
                  href={leadArticle.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-brand hover:text-deep-brand transition-colors"
                >
                  <span>{isBn ? "আরও পড়ুন" : "Read More"}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>

          {/* Right: Stacked Horizontal Cards */}
          {secondaryArticles.length > 0 && (
            <div className="lg:col-span-6 flex flex-col gap-6">
              {secondaryArticles.map((article) => (
                <article
                  key={article.id}
                  className="group bg-white border border-outline-variant rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-stretch gap-5 flex-1 transition-shadow duration-200 hover:shadow-md"
                >
                  <div className="relative w-full sm:w-44 md:w-48 h-48 sm:h-auto sm:min-h-[170px] rounded-xl overflow-hidden bg-surface-subtle shrink-0">
                    <Image
                      src={article.image.src}
                      alt={article.image.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 192px"
                      className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex flex-col justify-between gap-2.5 flex-1 py-0.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                          article.categoryTone === "gold"
                            ? "bg-light-gold text-on-light-gold"
                            : "bg-primary-container text-on-primary-container"
                        }`}
                      >
                        {article.category}
                      </span>
                      <span className="text-xs sm:text-sm font-medium text-body-text">
                        {article.publishedAt}
                      </span>
                    </div>

                    <h3 className="font-headline text-lg font-bold text-heading-text leading-snug">
                      {article.title}
                    </h3>

                    <p className="text-sm text-body-text leading-relaxed">
                      {article.excerpt}
                    </p>

                    <div className="pt-1 mt-auto">
                      <a
                        href={article.href}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-brand hover:text-deep-brand transition-colors"
                      >
                        <span>{isBn ? "আরও পড়ুন" : "Read More"}</span>
                        <ArrowRight
                          className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
