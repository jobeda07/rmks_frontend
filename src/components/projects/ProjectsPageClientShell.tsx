"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Search,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SplitTitle } from "@/components/ui/SplitTitle";
import { useLanguage } from "@/context/LanguageContext";
import type { NavItem, ProjectItem, SiteSettings } from "@/types/rmks";

interface ProjectsPageClientShellProps {
  enSettings: SiteSettings;
  enNavigation: NavItem[];
  enProjects: ProjectItem[];
  bnSettings: SiteSettings;
  bnNavigation: NavItem[];
  bnProjects: ProjectItem[];
}

type StatusKey = "running" | "upcoming" | "closed";

interface ProjectMeta {
  status: StatusKey;
  badgeEn: string;
  badgeBn: string;
  footerNoteEn: string;
  footerNoteBn: string;
}

const PROJECT_META_BY_SLUG: Record<string, ProjectMeta> = {
  "microfinance-savings": {
    status: "running",
    badgeEn: "Microfinance & SME",
    badgeBn: "ক্ষুদ্রঋণ ও সঞ্চয়",
    footerNoteEn: "All RMKS Branches • Active Program",
    footerNoteBn: "সকল RMKS শাখা • চলমান কার্যক্রম",
  },
  "bank-loan-support": {
    status: "running",
    badgeEn: "Bank Loan Support",
    badgeBn: "ব্যাংক লোন সহায়তা",
    footerNoteEn: "Advisory & Documentation Desk",
    footerNoteBn: "পরামর্শ ও ডকুমেন্টেশন ডেস্ক",
  },
  "school-college-university": {
    status: "upcoming",
    badgeEn: "Education & Academia",
    badgeBn: "শিক্ষা কার্যক্রম",
    footerNoteEn: "School, College & University",
    footerNoteBn: "স্কুল, কলেজ ও বিশ্ববিদ্যালয়",
  },
  "youth-development-training": {
    status: "running",
    badgeEn: "Skills & Employment",
    badgeBn: "যুব প্রশিক্ষণ ও কর্মসংস্থান",
    footerNoteEn: "Vocational & Digital Career Lab",
    footerNoteBn: "কারিগরি ও ডিজিটাল প্রশিক্ষণ",
  },
  "medical-college-hospital": {
    status: "upcoming",
    badgeEn: "Health & Hospital",
    badgeBn: "স্বাস্থ্য ও হাসপাতাল",
    footerNoteEn: "Clinical & Community Health Care",
    footerNoteBn: "ক্লিনিক্যাল ও কমিউনিটি স্বাস্থ্যসেবা",
  },
  "women-child-legal-aid": {
    status: "upcoming",
    badgeEn: "Legal Aid • Free",
    badgeBn: "আইনি সহায়তা • বিনামূল্যে",
    footerNoteEn: "Confidential Branch Protection Desk",
    footerNoteBn: "গোপনীয় শাখা সুরক্ষা ডেস্ক",
  },
  "real-estate": {
    status: "upcoming",
    badgeEn: "Housing & Real Estate",
    badgeBn: "আবাসন ও রিয়েল এস্টেট",
    footerNoteEn: "Residential Apartments, Flats & Plots",
    footerNoteBn: "আবাসিক অ্যাপার্টমেন্ট, ফ্ল্যাট ও প্লট",
  },
  "park-and-resort": {
    status: "upcoming",
    badgeEn: "Eco-Tourism & Leisure",
    badgeBn: "ইকো-ট্যুরিজম ও বিনোদন",
    footerNoteEn: "Family Parks & Hospitality",
    footerNoteBn: "পারিবারিক পার্ক ও রিসোর্ট সুবিধা",
  },
  "covid-19-emergency-response": {
    status: "closed",
    badgeEn: "COVID-19 Relief & Certificate",
    badgeBn: "কোভিড-১৯ সেবা ও সনদ",
    footerNoteEn: "2020–2022 • Completed & Certified",
    footerNoteBn: "২০২০–২০২২ • সমাপ্ত ও সনদপ্রাপ্ত",
  },
};

const DEFAULT_META: ProjectMeta = {
  status: "upcoming",
  badgeEn: "RMKS Program",
  badgeBn: "RMKS কার্যক্রম",
  footerNoteEn: "Institutional Initiative",
  footerNoteBn: "প্রাতিষ্ঠানিক উদ্যোগ",
};

const ITEMS_PER_PAGE = 12;

const BANGLA_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

function formatNumber(value: number, isBn: boolean): string {
  const str = String(value);
  if (!isBn) return str;
  return str.replace(/\d/g, (d) => BANGLA_DIGITS[Number(d)] ?? d);
}

function getProjectMeta(slug: string): ProjectMeta {
  return PROJECT_META_BY_SLUG[slug] ?? DEFAULT_META;
}

interface ProjectSearchFieldProps {
  value: string;
  onChange: (value: string) => void;
  isBn: boolean;
}

function ProjectSearchField({ value, onChange, isBn }: ProjectSearchFieldProps) {
  return (
    <div className="flex items-center gap-2 w-full sm:w-80 md:w-96">
      <div className="relative flex-1 min-w-0">
        <Search
          className="w-4 h-4 text-[#444651] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        />
        <input
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={
            isBn
              ? "প্রকল্প বা সেবার নাম দিয়ে খুঁজুন..."
              : "Search projects or services..."
          }
          aria-label={
            isBn
              ? "প্রকল্প বা সেবার নাম দিয়ে খুঁজুন"
              : "Search projects or services"
          }
          className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-[#C4C6D3] bg-white text-[#191B24] placeholder:text-[#444651]/70 shadow-xs focus:outline-none focus:border-[#004FCF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0362FC] transition-colors"
        />
      </div>
      {value.trim() !== "" && (
        <button
          type="button"
          onClick={() => onChange("")}
          className="shrink-0 px-3 py-2.5 rounded-lg border border-[#C4C6D3] bg-[#F3F2FF] text-[#00174A] hover:bg-[#EDEDFA] font-label text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0362FC]"
        >
          {isBn ? "মুছুন" : "Clear"}
        </button>
      )}
    </div>
  );
}

function ProjectsDirectoryView({
  enSettings,
  enNavigation,
  enProjects,
  bnSettings,
  bnNavigation,
  bnProjects,
}: ProjectsPageClientShellProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";
  const settings = isBn ? bnSettings : enSettings;
  const navigation = isBn ? bnNavigation : enNavigation;
  const projects = isBn ? bnProjects : enProjects;

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);

  const counterpartBySlug = useMemo(() => {
    const counterpart = isBn ? enProjects : bnProjects;
    return new Map(counterpart.map((p) => [p.slug, p]));
  }, [isBn, enProjects, bnProjects]);

  const filteredProjects = useMemo(() => {
    const statusPriority = (slug: string, status: StatusKey) => {
      if (slug === "bank-loan-support") return 0;
      if (status === "running") return 1;
      if (status === "upcoming") return 2;
      return 3;
    };

    const query = searchQuery.trim().toLowerCase();

    return projects
      .filter((project) => {
        if (!query) return true;

        const meta = getProjectMeta(project.slug);
        const counterpart = counterpartBySlug.get(project.slug);
        const searchableFields = [
          project.title,
          project.bengaliTitle,
          project.description,
          project.slug,
          meta.badgeEn,
          meta.badgeBn,
          meta.footerNoteEn,
          meta.footerNoteBn,
          counterpart?.title,
          counterpart?.description,
        ];

        return searchableFields.some(
          (field) => field && field.toLowerCase().includes(query)
        );
      })
      .sort((a, b) => {
        const aPriority = statusPriority(a.slug, getProjectMeta(a.slug).status);
        const bPriority = statusPriority(b.slug, getProjectMeta(b.slug).status);
        return aPriority - bPriority;
      });
  }, [projects, searchQuery, counterpartBySlug]);

  const totalItems = filteredProjects.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const endIndex = Math.min(startIndex + ITEMS_PER_PAGE, totalItems);
  const visibleProjects = filteredProjects.slice(startIndex, endIndex);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleReset = () => {
    setSearchQuery("");
    setCurrentPage(1);
  };

  return (
    <>
      <Header settings={settings} navigation={navigation} />
      <main id="top" className="flex-1 w-full bg-white text-[#191B24]">
        {/* Top Bar: Left Title + Right Search */}
        <section className="bg-[#FAF8FF] border-b border-[#E3E5F0] py-8 sm:py-10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="min-w-0">
              <span className="font-label text-xs font-bold uppercase tracking-wider text-[#004FCF]">
                {isBn ? "RMKS কার্যক্রম তালিকা" : "RMKS DIRECTORY"}
              </span>
              <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight text-balance">
                <SplitTitle text={isBn ? "আমাদের প্রকল্প ও সেবাসমূহ" : "Our Project and Service"} />
              </h1>
            </div>

            <div className="shrink-0">
              <ProjectSearchField
                value={searchQuery}
                onChange={handleSearchChange}
                isBn={isBn}
              />
            </div>
          </div>
        </section>

        {/* Alternating Left-Right Project List */}
        <section id="directory" className="py-12 sm:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-14 sm:gap-20">
            {visibleProjects.length === 0 ? (
              <div className="bg-[#FAF8FF] border border-[#C4C6D3] rounded-2xl p-10 text-center flex flex-col items-center gap-3">
                <p className="font-title text-lg font-bold text-[#00174A]">
                  {isBn
                    ? "কোনো প্রকল্প পাওয়া যায়নি"
                    : "No matching projects found"}
                </p>
                <p className="font-body text-sm text-[#444651]">
                  {isBn
                    ? "সব প্রকল্প দেখতে অনুগ্রহ করে সার্চ রিসেট করুন।"
                    : "Please clear your search to view all RMKS projects and services."}
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-1 px-5 py-2.5 rounded-lg bg-[#00174A] text-white text-sm font-bold hover:bg-[#002A77] transition-colors"
                >
                  {isBn ? "সব প্রকল্প দেখুন" : "Show All Projects"}
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-14 sm:gap-20">
                {visibleProjects.map((project, index) => {
                  const meta = getProjectMeta(project.slug);
                  const isUpcoming = meta.status === "upcoming";
                  const categoryLabel = isBn ? meta.badgeBn : meta.badgeEn;
                  const isTextLeft = index % 2 === 0;

                  const imageBlock = (
                    <div
                      className={`order-1 ${
                        isTextLeft ? "md:order-2" : "md:order-1"
                      }`}
                    >
                      {isUpcoming ? (
                        <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-[#EEF0FF] shadow-[0_14px_34px_rgba(0,23,74,0.10)] select-none cursor-not-allowed">
                          <Image
                            src={project.image.src}
                            alt={project.image.alt}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover opacity-80 grayscale-[35%]"
                          />
                          <div
                            className="absolute inset-0 bg-[#00174A]/15 pointer-events-none"
                            aria-hidden="true"
                          />
                        </div>
                      ) : (
                        <Link
                          href={`/our-project-and-service/${project.slug}`}
                          className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-[#EEF0FF] shadow-[0_14px_34px_rgba(0,23,74,0.10)] block group"
                        >
                          <Image
                            src={project.image.src}
                            alt={project.image.alt}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </Link>
                      )}
                    </div>
                  );

                  const textBlock = (
                    <div
                      className={`order-2 ${
                        isTextLeft ? "md:order-1" : "md:order-2"
                      } flex flex-col justify-center items-start gap-4 min-w-0`}
                    >
                      {/* 1. Title */}
                      <h2 className="font-display text-2xl sm:text-[28px] font-bold text-[#00174A] leading-snug">
                        {isUpcoming ? (
                          <span>{project.title}</span>
                        ) : (
                          <Link
                            href={`/our-project-and-service/${project.slug}`}
                            className="hover:text-[#004FCF] transition-colors"
                          >
                            {project.title}
                          </Link>
                        )}
                      </h2>

                      {/* 2. Category and Status */}
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`px-3 py-1 rounded-md font-label text-xs font-bold ${
                            project.featured
                              ? "bg-[#FFEFD4] text-[#261A00]"
                              : "bg-[#F3F2FF] text-[#004FCF]"
                          }`}
                        >
                          {categoryLabel}
                        </span>

                        {meta.status === "closed" ? (
                          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-[#EDEDFA] text-[#444651] border border-[#C4C6D3] font-label text-xs font-bold">
                            <CheckCircle2
                              className="w-3.5 h-3.5 text-[#444651]"
                              aria-hidden="true"
                            />
                            <span>{isBn ? "সমাপ্ত" : "Completed"}</span>
                          </span>
                        ) : meta.status === "upcoming" ? (
                          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-[#FFEFD4] text-[#261A00] font-label text-xs font-bold">
                            <Clock
                              className="w-3.5 h-3.5 text-[#8A6200]"
                              aria-hidden="true"
                            />
                            <span>{isBn ? "আসন্ন" : "Upcoming"}</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#D8F5E5] text-[#083D22] font-label text-xs font-bold">
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-[#0F6B3E]"
                              aria-hidden="true"
                            />
                            <span>{isBn ? "চলমান" : "Running"}</span>
                          </span>
                        )}
                      </div>

                      {/* 3. Description */}
                      <p className="font-body text-sm sm:text-[15px] text-[#444651] leading-relaxed">
                        {project.description}
                      </p>

                      {/* 4. Button */}
                      <div className="pt-1">
                        {isUpcoming ? (
                          <span
                            aria-disabled="true"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#C4C6D3]/60 text-[#444651] font-label text-xs sm:text-sm font-bold cursor-not-allowed"
                          >
                            <Clock className="w-4 h-4" aria-hidden="true" />
                            <span>
                              {isBn ? "আসন্ন কার্যক্রম" : "Coming Soon"}
                            </span>
                          </span>
                        ) : (
                          <Link
                            href={`/our-project-and-service/${project.slug}`}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#00174A] text-white hover:bg-[#002A77] transition-colors font-label text-xs sm:text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0362FC]"
                          >
                            <span>
                              {isBn ? "বিস্তারিত দেখুন" : "View Details"}
                            </span>
                            <ArrowRight
                              className="w-4 h-4"
                              aria-hidden="true"
                            />
                          </Link>
                        )}
                      </div>
                    </div>
                  );

                  return (
                    <article
                      key={project.id}
                      className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center"
                    >
                      {textBlock}
                      {imageBlock}
                    </article>
                  );
                })}
              </div>
            )}

            {/* Pagination Bar (12 items per page) */}
            <nav
              aria-label={
                isBn ? "প্রকল্প তালিকা পেজিনেশন" : "Project list pagination"
              }
              className="w-fit ml-auto bg-[#FAF8FF] border border-[#C4C6D3] rounded-xl px-4 py-3 flex flex-wrap items-center justify-end gap-4"
            >
              <span className="font-body text-sm text-[#444651]">
                {totalItems === 0
                  ? isBn
                    ? "কোনো প্রকল্প পাওয়া যায়নি"
                    : "No matching projects found"
                  : isBn
                    ? `মোট ${formatNumber(totalItems, true)}টি প্রকল্পের মধ্যে ${formatNumber(
                        startIndex + 1,
                        true
                      )}–${formatNumber(endIndex, true)}টি দেখানো হচ্ছে`
                    : `Showing ${startIndex + 1}–${endIndex} of ${totalItems} projects`}
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="min-h-[36px] px-3 py-1.5 rounded border border-[#C4C6D3] bg-white text-[#444651] hover:text-[#00174A] hover:bg-[#F3F2FF] disabled:opacity-40 disabled:pointer-events-none inline-flex items-center gap-1 font-label text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0362FC]"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  <span>{isBn ? "পূর্ববর্তী" : "Prev"}</span>
                </button>

                <div className="flex items-center gap-1.5">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (pageNum) => {
                      const isCurrent = pageNum === safePage;
                      return (
                        <button
                          key={pageNum}
                          type="button"
                          aria-current={isCurrent ? "page" : undefined}
                          onClick={() => setCurrentPage(pageNum)}
                          className={`w-9 h-9 rounded font-mono text-sm font-semibold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0362FC] ${
                            isCurrent
                              ? "bg-[#00174A] text-white"
                              : "border border-[#C4C6D3] bg-white text-[#00174A] hover:bg-[#F3F2FF]"
                          }`}
                        >
                          {formatNumber(pageNum, isBn)}
                        </button>
                      );
                    }
                  )}
                </div>

                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                  className="min-h-[36px] px-3 py-1.5 rounded border border-[#C4C6D3] bg-white text-[#00174A] hover:bg-[#F3F2FF] disabled:opacity-40 disabled:pointer-events-none inline-flex items-center gap-1 font-label text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0362FC]"
                >
                  <span>{isBn ? "পরবর্তী" : "Next"}</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </nav>
          </div>
        </section>
      </main>
      <Footer settings={settings} />
    </>
  );
}

export function ProjectsPageClientShell(props: ProjectsPageClientShellProps) {
  return <ProjectsDirectoryView {...props} />;
}
