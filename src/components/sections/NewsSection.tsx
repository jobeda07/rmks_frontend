"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, ExternalLink, FileText } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { NewsArticle } from "@/types/rmks";

interface NewsSectionProps {
  articles?: NewsArticle[];
}

interface NoticeItem {
  id: string;
  date: string;
  type: string;
  title: string;
  href: string;
  action: "download" | "external";
}

const NOTICE_ITEMS_EN: NoticeItem[] = [
  {
    id: "notice-1",
    date: "DEC 15, 2026",
    type: "CIRCULAR",
    title: "SME & Women Entrepreneur Loan Rate Schedule",
    href: "/notices",
    action: "download",
  },
  {
    id: "notice-2",
    date: "NOV 28, 2026",
    type: "REPORT",
    title: "Audited Annual Financial Statement (2025–26)",
    href: "/notices",
    action: "download",
  },
  {
    id: "notice-3",
    date: "NOV 10, 2026",
    type: "GOVERNANCE",
    title: "Citizen Charter & Member Grievance Redressal",
    href: "/notices",
    action: "external",
  },
  {
    id: "notice-4",
    date: "OCT 22, 2026",
    type: "NOTICE",
    title: "JICA Japanese Language Batch-14 Admission Notice",
    href: "/jica-japanese",
    action: "external",
  },
];

const NOTICE_ITEMS_BN: NoticeItem[] = [
  {
    id: "notice-1",
    date: "১৫ ডিসেম্বর, ২০২৬",
    type: "সার্কুলার",
    title: "এসএমই ও নারী উদ্যোক্তা ঋণ সুদের হার সূচি",
    href: "/notices",
    action: "download",
  },
  {
    id: "notice-2",
    date: "২৮ নভেম্বর, ২০২৬",
    type: "প্রতিবেদন",
    title: "নিরীক্ষিত বার্ষিক আর্থিক প্রতিবেদন (২০২৫–২৬)",
    href: "/notices",
    action: "download",
  },
  {
    id: "notice-3",
    date: "১০ নভেম্বর, ২০২৬",
    type: "সুশাসন",
    title: "নাগরিক সনদ ও সদস্য অভিযোগ প্রতিকার ব্যবস্থা",
    href: "/notices",
    action: "external",
  },
  {
    id: "notice-4",
    date: "২২ অক্টোবর, ২০২৬",
    type: "নোটিশ",
    title: "জাইকা জাপানি ভাষা ব্যাচ-১৪ ভর্তি বিজ্ঞপ্তি",
    href: "/jica-japanese",
    action: "external",
  },
];

const FALLBACK_NEWS_EN: NewsArticle[] = [
  {
    id: 1,
    slug: "youth-technical-digital-skills-workshop",
    category: "SME & SKILLS",
    categoryTone: "gold",
    publishedAt: "DECEMBER 2026",
    title: "Youth Technical & Digital Skills Workshop",
    excerpt:
      "New training cohorts open for young adults seeking vocational certification, JICA language prep, and SME startup credit.",
    image: {
      src: "/images/news/youth-digital-skills.jpg",
      alt: "Vocational training seminar",
    },
    href: "/news",
  },
  {
    id: 2,
    slug: "community-medical-outreach-screening",
    category: "HEALTHCARE",
    categoryTone: "primary",
    publishedAt: "NOVEMBER 2026",
    title: "Community Medical Outreach & Screening",
    excerpt:
      "RMKS Medical College & Hospital specialists conducted free primary health checkups and maternal consultations for 1,200+ families.",
    image: {
      src: "/images/news/community-medical-camp.jpg",
      alt: "Community health screening camp",
    },
    href: "/news",
  },
];

const FALLBACK_NEWS_BN: NewsArticle[] = [
  {
    id: 1,
    slug: "youth-technical-digital-skills-workshop",
    category: "এসএমই ও দক্ষতা",
    categoryTone: "gold",
    publishedAt: "ডিসেম্বর ২০২৬",
    title: "যুব কারিগরি ও ডিজিটাল দক্ষতা উন্নয়ন কর্মশালা",
    excerpt:
      "ব্যবহারিক কারিগরি সনদ, জাইকা জাপানি ভাষা প্রস্তুতি এবং এসএমই উদ্যোক্তা ঋণের জন্য তরুণদের নতুন প্রশিক্ষণ ব্যাচে ভর্তি চলছে।",
    image: {
      src: "/images/news/youth-digital-skills.jpg",
      alt: "কারিগরি প্রশিক্ষণ কর্মশালা",
    },
    href: "/news",
  },
  {
    id: 2,
    slug: "community-medical-outreach-screening",
    category: "স্বাস্থ্যসেবা",
    categoryTone: "primary",
    publishedAt: "নভেম্বর ২০২৬",
    title: "কমিউনিটি মেডিকেল আউটরিচ ও স্বাস্থ্য পরীক্ষা",
    excerpt:
      "RMKS মেডিকেল কলেজ ও হাসপাতালের বিশেষজ্ঞ চিকিৎসকবৃন্দ ১,২০০+ পরিবারের জন্য বিনামূল্যে প্রাথমিক স্বাস্থ্য পরীক্ষা ও মাতৃস্বাস্থ্য পরামর্শ সেবা দিয়েছেন।",
    image: {
      src: "/images/news/community-medical-camp.jpg",
      alt: "কমিউনিটি স্বাস্থ্য পরীক্ষা ক্যাম্প",
    },
    href: "/news",
  },
];

export function NewsSection({ articles = [] }: NewsSectionProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";

  const notices = isBn ? NOTICE_ITEMS_BN : NOTICE_ITEMS_EN;
  const newsItems = (
    articles.length >= 2
      ? articles.slice(0, 2)
      : isBn
        ? FALLBACK_NEWS_BN
        : FALLBACK_NEWS_EN
  );

  return (
    <section
      id="news"
      className="bg-light-background py-16 sm:py-20 border-b border-outline-variant"
    >
      <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column on Desktop (Second on Mobile): Field Updates & Outreach */}
          <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col gap-5">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-bold tracking-wider uppercase text-primary-brand">
                {isBn ? "সাম্প্রতিক কার্যক্রম" : "RECENT ACTIVITIES"}
              </span>
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="font-headline text-3xl sm:text-4xl font-bold text-deep-brand">
                  {isBn
                    ? "মাঠ পর্যায়ের আপডেট ও কার্যক্রম"
                    : "Field Updates & Outreach"}
                </h2>
                <Link
                  href="/news"
                  className="text-xs sm:text-sm font-semibold text-primary-brand hover:text-deep-brand transition-colors whitespace-nowrap"
                >
                  {isBn ? "সব দেখুন →" : "View all →"}
                </Link>
              </div>
            </div>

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
