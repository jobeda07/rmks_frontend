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

  return (
    <section
      id="news"
      className="bg-light-background py-20 border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary-brand">
              {isBn ? "আপডেট ও ঘোষণা" : "Updates & Announcements"}
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl font-bold text-heading-text">
              {isBn ? "সংবাদ ও ইভেন্ট" : "News & Events"}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {articles.map((article) => (
            <article
              key={article.id}
              className="bg-white border border-outline-variant rounded-xl overflow-hidden flex flex-col justify-between h-full"
            >
              <div className="relative h-48 w-full overflow-hidden bg-surface-subtle">
                <Image
                  src={article.image.src}
                  alt={article.image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>

              <div className="p-6 flex flex-col gap-3 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                      article.categoryTone === "gold"
                        ? "bg-light-gold text-on-light-gold"
                        : "bg-primary-container text-on-primary-container"
                    }`}
                  >
                    {article.category}
                  </span>
                  <span className="text-sm text-body-text">
                    {article.publishedAt}
                  </span>
                </div>

                <h3 className="font-headline text-lg font-semibold text-heading-text">
                  {article.title}
                </h3>

                <p className="text-sm text-body-text leading-relaxed">
                  {article.excerpt}
                </p>

                <div className="pt-2 mt-auto">
                  <a
                    href={article.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-brand hover:text-deep-brand transition-colors"
                  >
                    <span>{isBn ? "আরও পড়ুন" : "Read More"}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
