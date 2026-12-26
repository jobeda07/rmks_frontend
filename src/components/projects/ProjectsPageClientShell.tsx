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
  PhoneCall,
  Search,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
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

type SectorKey = "all" | "finance" | "education" | "welfare" | "housing";
type StatusKey = "all" | "running" | "upcoming" | "closed";

interface ProjectMeta {
  sector: Exclude<SectorKey, "all">;
  status: Exclude<StatusKey, "all">;
  badgeEn: string;
  badgeBn: string;
  footerNoteEn: string;
  footerNoteBn: string;
}

const PROJECT_META_BY_SLUG: Record<string, ProjectMeta> = {
  "microfinance-savings": {
    sector: "finance",
    status: "running",
    badgeEn: "Microfinance & SME",
    badgeBn: "ক্ষুদ্রঋণ ও সঞ্চয়",
    footerNoteEn: "All RMKS Branches • Active Program",
    footerNoteBn: "সকল RMKS শাখা • চলমান কার্যক্রম",
  },
  "bank-loan-support": {
    sector: "finance",
    status: "running",
    badgeEn: "Bank Loan Support",
    badgeBn: "ব্যাংক লোন সহায়তা",
    footerNoteEn: "Advisory & Documentation Desk",
    footerNoteBn: "পরামর্শ ও ডকুমেন্টেশন ডেস্ক",
  },
  "school-college-university": {
    sector: "education",
    status: "upcoming",
    badgeEn: "Education & Academia",
    badgeBn: "শিক্ষা কার্যক্রম",
    footerNoteEn: "School, College & University",
    footerNoteBn: "স্কুল, কলেজ ও বিশ্ববিদ্যালয়",
  },
  "youth-development-training": {
    sector: "education",
    status: "running",
    badgeEn: "Skills & Employment",
    badgeBn: "যুব প্রশিক্ষণ ও কর্মসংস্থান",
    footerNoteEn: "Vocational & Digital Career Lab",
    footerNoteBn: "কারিগরি ও ডিজিটাল প্রশিক্ষণ",
  },
  "medical-college-hospital": {
    sector: "welfare",
    status: "upcoming",
    badgeEn: "Health & Hospital",
    badgeBn: "স্বাস্থ্য ও হাসপাতাল",
    footerNoteEn: "Clinical & Community Health Care",
    footerNoteBn: "ক্লিনিক্যাল ও কমিউনিটি স্বাস্থ্যসেবা",
  },
  "women-child-legal-aid": {
    sector: "welfare",
    status: "upcoming",
    badgeEn: "Legal Aid • Free",
    badgeBn: "আইনি সহায়তা • বিনামূল্যে",
    footerNoteEn: "Confidential Branch Protection Desk",
    footerNoteBn: "গোপনীয় শাখা সুরক্ষা ডেস্ক",
  },
  "real-estate": {
    sector: "housing",
    status: "upcoming",
    badgeEn: "Housing & Real Estate",
    badgeBn: "আবাসন ও রিয়েল এস্টেট",
    footerNoteEn: "Residential Apartments, Flats & Plots",
    footerNoteBn: "আবাসিক অ্যাপার্টমেন্ট, ফ্ল্যাট ও প্লট",
  },
  "park-and-resort": {
    sector: "housing",
    status: "upcoming",
    badgeEn: "Eco-Tourism & Leisure",
    badgeBn: "ইকো-ট্যুরিজম ও বিনোদন",
    footerNoteEn: "Family Parks & Hospitality",
    footerNoteBn: "পারিবারিক পার্ক ও রিসোর্ট সুবিধা",
  },
  "covid-19-emergency-response": {
    sector: "welfare",
    status: "closed",
    badgeEn: "COVID-19 Relief & Certificate",
    badgeBn: "কোভিড-১৯ সেবা ও সনদ",
    footerNoteEn: "2020–2022 • Completed & Certified",
    footerNoteBn: "২০২০–২০২২ • সমাপ্ত ও সনদপ্রাপ্ত",
  },
};

const DEFAULT_META: ProjectMeta = {
  sector: "welfare",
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
    <div className="flex items-center gap-2 w-full">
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
          className="w-full pl-10 pr-4 py-2.5 text-sm rounded border border-[#C4C6D3] bg-[#FAF8FF] text-[#191B24] placeholder:text-[#444651]/70 focus:outline-none focus:border-[#004FCF] focus:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0362FC] transition-colors"
        />
      </div>
      {value.trim() !== "" && (
        <button
          type="button"
          onClick={() => onChange("")}
          className="shrink-0 px-3 py-2.5 rounded border border-[#C4C6D3] bg-[#F3F2FF] text-[#00174A] hover:bg-[#EDEDFA] font-label text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0362FC]"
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

  const [activeSector, setActiveSector] = useState<SectorKey>("all");
  const [activeStatus, setActiveStatus] = useState<StatusKey>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);

  const sectorOptions = useMemo(() => {
    const counts: Record<Exclude<SectorKey, "all">, number> = {
      finance: 0,
      education: 0,
      welfare: 0,
      housing: 0,
    };

    for (const project of projects) {
      const { sector } = getProjectMeta(project.slug);
      counts[sector] += 1;
    }

    return [
      {
        key: "all" as const,
        label: isBn ? "সকল খাত" : "All Sectors",
        count: projects.length,
      },
      {
        key: "finance" as const,
        label: isBn ? "ক্ষুদ্রঋণ ও ব্যাংক সহায়তা" : "Microfinance & Banking",
        count: counts.finance,
      },
      {
        key: "education" as const,
        label: isBn ? "শিক্ষা ও যুব প্রশিক্ষণ" : "Education & Youth Skills",
        count: counts.education,
      },
      {
        key: "welfare" as const,
        label: isBn ? "স্বাস্থ্য ও আইনি সহায়তা" : "Health & Legal Aid",
        count: counts.welfare,
      },
      {
        key: "housing" as const,
        label: isBn ? "আবাসন ও বিনোদন" : "Housing & Recreation",
        count: counts.housing,
      },
    ];
  }, [projects, isBn]);

  const { runningCount, upcomingCount, closedCount } = useMemo(() => {
    let running = 0;
    let upcoming = 0;
    let closed = 0;
    for (const project of projects) {
      const status = getProjectMeta(project.slug).status;
      if (status === "closed") {
        closed += 1;
      } else if (status === "upcoming") {
        upcoming += 1;
      } else {
        running += 1;
      }
    }
    return { runningCount: running, upcomingCount: upcoming, closedCount: closed };
  }, [projects]);

  const counterpartBySlug = useMemo(() => {
    const counterpart = isBn ? enProjects : bnProjects;
    return new Map(counterpart.map((p) => [p.slug, p]));
  }, [isBn, enProjects, bnProjects]);

  const filteredProjects = useMemo(() => {
    const statusPriority = (slug: string, status: Exclude<StatusKey, "all">) => {
      if (slug === "bank-loan-support") return 0;
      if (status === "running") return 1;
      if (status === "upcoming") return 2;
      return 3;
    };

    const query = searchQuery.trim().toLowerCase();

    return projects
      .filter((project) => {
        const meta = getProjectMeta(project.slug);
        const sectorMatch = activeSector === "all" || meta.sector === activeSector;
        const statusMatch =
          activeStatus === "all" || meta.status === activeStatus;

        if (!sectorMatch || !statusMatch) return false;
        if (!query) return true;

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
  }, [projects, activeSector, activeStatus, searchQuery, counterpartBySlug]);

  const totalItems = filteredProjects.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const endIndex = Math.min(startIndex + ITEMS_PER_PAGE, totalItems);
  const visibleProjects = filteredProjects.slice(startIndex, endIndex);

  const handleSectorChange = (sector: SectorKey) => {
    setActiveSector(sector);
    setCurrentPage(1);
  };

  const handleStatusChange = (status: StatusKey) => {
    setActiveStatus(status);
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleReset = () => {
    setActiveSector("all");
    setActiveStatus("all");
    setSearchQuery("");
    setCurrentPage(1);
  };

  return (
    <>
      <Header settings={settings} navigation={navigation} />
      <main id="top" className="flex-1 w-full bg-[#FAF8FF] text-[#191B24]">
        {/* Navy Banner */}
        <section className="bg-[#00174A] text-white py-8 sm:py-10 border-b-4 border-[#D5A52E]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-col gap-2 min-w-0">
              <span className="font-label text-xs font-bold uppercase tracking-wider text-[#D5A52E]">
                {isBn ? "RMKS কার্যক্রম তালিকা" : "RMKS PROGRAM DIRECTORY"}
              </span>

              <h1 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
                {isBn ? "আমাদের প্রকল্প ও সেবাসমূহ" : "Our Projects & Services"}
              </h1>

              <p className="font-body text-sm sm:text-base text-[#DBE1FF] max-w-2xl leading-relaxed text-pretty">
                {isBn
                  ? "আর্থিক অন্তর্ভুক্তি, ব্যাংক লোন সহায়তা, শিক্ষা, চিকিৎসা, আবাসন, আইন সহায়তা ও যুব উন্নয়নে RMKS-এর সকল প্রাতিষ্ঠানিক উদ্যোগ।"
                  : "Explore all RMKS initiatives spanning financial inclusion, bank loan support, education, healthcare, housing, legal aid, and youth empowerment."}
              </p>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <div className="px-5 py-3.5 rounded bg-[#002A77] border border-[#747682] text-center min-w-[110px]">
                <div className="font-mono text-2xl font-semibold text-[#D5A52E] tabular-nums">
                  {formatNumber(projects.length, isBn)}
                </div>
                <div className="font-label text-xs font-bold text-[#DBE1FF] mt-0.5">
                  {isBn ? "মোট প্রকল্প" : "Total Projects"}
                </div>
              </div>
              <div className="px-5 py-3.5 rounded bg-[#002A77] border border-[#747682] text-center min-w-[110px]">
                <div className="font-mono text-2xl font-semibold text-white tabular-nums">
                  {formatNumber(64, isBn)}
                </div>
                <div className="font-label text-xs font-bold text-[#DBE1FF] mt-0.5">
                  {isBn ? "জেলা" : "Districts"}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Left Filter Sidebar + Detailed Project Rows */}
        <section id="directory" className="py-10 sm:py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Filter Sidebar */}
            <aside className="lg:col-span-4 flex flex-col gap-6 order-2 lg:order-1">
              <div className="hidden lg:flex bg-white border border-[#C4C6D3] rounded-lg p-6 flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-title text-lg font-bold text-[#00174A]">
                    {isBn ? "খাত অনুযায়ী ফিল্টার" : "Filter by Sector"}
                  </h2>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="font-label text-xs font-bold text-[#004FCF] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0362FC] rounded px-1 py-0.5"
                  >
                    {isBn ? "রিসেট" : "Reset"}
                  </button>
                </div>

                <ProjectSearchField
                  value={searchQuery}
                  onChange={handleSearchChange}
                  isBn={isBn}
                />

                <div className="flex flex-col gap-1.5">
                  {sectorOptions.map((opt) => {
                    const isActive = activeSector === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => handleSectorChange(opt.key)}
                        className={`w-full px-4 py-2.5 rounded flex items-center justify-between gap-2 transition-colors text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0362FC] ${
                          isActive
                            ? "bg-[#002A77] text-white"
                            : "bg-[#F3F2FF] text-[#191B24] hover:bg-[#EDEDFA]"
                        }`}
                      >
                        <span className="font-label text-sm font-medium">
                          {opt.label}
                        </span>
                        <span className="font-mono text-sm font-semibold tabular-nums">
                          {formatNumber(opt.count, isBn)}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-4 border-t border-[#C4C6D3] flex flex-col gap-2.5">
                  <h3 className="font-title text-base font-bold text-[#00174A]">
                    {isBn ? "কার্যক্রমের অবস্থা" : "Project Status"}
                  </h3>
                  <div className="flex flex-col gap-1.5">
                    <button
                      type="button"
                      aria-pressed={activeStatus === "all"}
                      onClick={() => handleStatusChange("all")}
                      className={`w-full px-4 py-2 rounded flex items-center justify-between gap-2 transition-colors text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0362FC] ${
                        activeStatus === "all"
                          ? "bg-[#002A77] text-white"
                          : "bg-[#F3F2FF] text-[#191B24] hover:bg-[#EDEDFA]"
                      }`}
                    >
                      <span className="font-label text-xs font-bold">
                        {isBn ? "সকল কার্যক্রম" : "All Status"}
                      </span>
                      <span className="font-mono text-sm font-semibold tabular-nums">
                        {formatNumber(projects.length, isBn)}
                      </span>
                    </button>

                    <button
                      type="button"
                      aria-pressed={activeStatus === "running"}
                      onClick={() => handleStatusChange("running")}
                      className={`w-full px-4 py-2 rounded flex items-center justify-between gap-2 transition-colors text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0362FC] ${
                        activeStatus === "running"
                          ? "bg-[#002A77] text-white"
                          : "bg-[#F3F2FF] text-[#191B24] hover:bg-[#EDEDFA]"
                      }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        <span
                          className="w-2 h-2 rounded-full bg-[#0F6B3E] shrink-0"
                          aria-hidden="true"
                        />
                        <span className="font-label text-xs font-bold">
                          {isBn ? "চলমান" : "Running"}
                        </span>
                      </span>
                      <span className="font-mono text-sm font-semibold tabular-nums">
                        {formatNumber(runningCount, isBn)}
                      </span>
                    </button>

                    <button
                      type="button"
                      aria-pressed={activeStatus === "upcoming"}
                      onClick={() => handleStatusChange("upcoming")}
                      className={`w-full px-4 py-2 rounded flex items-center justify-between gap-2 transition-colors text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0362FC] ${
                        activeStatus === "upcoming"
                          ? "bg-[#002A77] text-white"
                          : "bg-[#F3F2FF] text-[#191B24] hover:bg-[#EDEDFA]"
                      }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        <Clock
                          className={`w-3.5 h-3.5 shrink-0 ${
                            activeStatus === "upcoming"
                              ? "text-[#D5A52E]"
                              : "text-[#8A6200]"
                          }`}
                          aria-hidden="true"
                        />
                        <span className="font-label text-xs font-bold">
                          {isBn ? "আসন্ন" : "Upcoming"}
                        </span>
                      </span>
                      <span className="font-mono text-sm font-semibold tabular-nums">
                        {formatNumber(upcomingCount, isBn)}
                      </span>
                    </button>

                    <button
                      type="button"
                      aria-pressed={activeStatus === "closed"}
                      onClick={() => handleStatusChange("closed")}
                      className={`w-full px-4 py-2 rounded flex items-center justify-between gap-2 transition-colors text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0362FC] ${
                        activeStatus === "closed"
                          ? "bg-[#002A77] text-white"
                          : "bg-[#F3F2FF] text-[#191B24] hover:bg-[#EDEDFA]"
                      }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        <CheckCircle2
                          className={`w-3.5 h-3.5 shrink-0 ${
                            activeStatus === "closed"
                              ? "text-[#DBE1FF]"
                              : "text-[#444651]"
                          }`}
                          aria-hidden="true"
                        />
                        <span className="font-label text-xs font-bold">
                          {isBn ? "সমাপ্ত" : "Completed"}
                        </span>
                      </span>
                      <span className="font-mono text-sm font-semibold tabular-nums">
                        {formatNumber(closedCount, isBn)}
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Helpline Card */}
              <div className="bg-[#00174A] text-white rounded-lg p-6 flex flex-col gap-2.5 border-2 border-[#D5A52E]">
                <PhoneCall
                  className="w-6 h-6 text-[#D5A52E]"
                  aria-hidden="true"
                />
                <h3 className="font-title text-lg font-bold text-white">
                  {isBn ? "সরাসরি পরামর্শ প্রয়োজন?" : "Need Direct Guidance?"}
                </h3>
                <p className="font-body text-sm text-[#DBE1FF] leading-relaxed">
                  {isBn
                    ? "আপনার পরিবার বা ব্যবসার জন্য কোন প্রকল্প বা সেবাটি উপযুক্ত তা জানতে আমাদের অফিসে কল করুন।"
                    : "Call our office to ask which RMKS project or service best fits your family or business."}
                </p>
                <a
                  href={`tel:${(settings.contact.phone || "+8801711004920").replace(/[^+\d]/g, "")}`}
                  className="font-mono text-sm font-semibold text-[#D5A52E] tabular-nums pt-1 hover:underline w-fit"
                >
                  {settings.contact.phone || "+88 01711-004920"}
                </a>
              </div>
            </aside>

            {/* Right Detailed Project Rows */}
            <div className="lg:col-span-8 flex flex-col gap-6 min-w-0 order-1 lg:order-2">
              {/* Mobile Search Bar */}
              <div className="lg:hidden bg-white border border-[#C4C6D3] rounded-lg p-3 sm:p-4 flex items-center gap-3">
                <ProjectSearchField
                  value={searchQuery}
                  onChange={handleSearchChange}
                  isBn={isBn}
                />
              </div>

              {visibleProjects.length === 0 ? (
                <div className="bg-white border border-[#C4C6D3] rounded-lg p-10 text-center flex flex-col items-center gap-3">
                  <p className="font-title text-lg font-bold text-[#00174A]">
                    {isBn
                      ? "কোনো প্রকল্প পাওয়া যায়নি"
                      : "No matching projects found"}
                  </p>
                  <p className="font-body text-sm text-[#444651]">
                    {isBn
                      ? "সব প্রকল্প দেখতে অনুগ্রহ করে ফিল্টার রিসেট করুন।"
                      : "Please reset your active filters to view all RMKS projects."}
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-1 px-4 py-2 rounded bg-[#00174A] text-white text-sm font-bold hover:bg-[#002A77] transition-colors"
                  >
                    {isBn ? "সব প্রকল্প দেখুন" : "Show All Projects"}
                  </button>
                </div>
              ) : (
                visibleProjects.map((project) => {
                  const meta = getProjectMeta(project.slug);
                  const isUpcoming = meta.status === "upcoming";
                  const categoryLabel = isBn ? meta.badgeBn : meta.badgeEn;
                  const footerLabel = isBn ? meta.footerNoteBn : meta.footerNoteEn;

                  return (
                    <article
                      key={project.id}
                      className={`relative rounded-lg overflow-hidden grid grid-cols-1 sm:grid-cols-12 border border-[#C4C6D3] transition-shadow duration-200 ${
                        isUpcoming
                          ? "bg-[#F4F5FA] cursor-not-allowed select-none"
                          : "bg-white hover:shadow-md hover:border-[#004FCF]/60"
                      }`}
                    >
                      {isUpcoming && (
                        <div
                          className="absolute inset-0 bg-[#00174A]/15 backdrop-grayscale-[30%] pointer-events-none z-10"
                          aria-hidden="true"
                        />
                      )}

                      {isUpcoming ? (
                        <div className="relative sm:col-span-4 w-full aspect-[16/10] sm:aspect-auto sm:h-full sm:min-h-[210px] bg-[#EEF0FF] block">
                          <Image
                            src={project.image.src}
                            alt={project.image.alt}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 280px"
                            className="object-cover opacity-80 grayscale-[35%]"
                          />
                        </div>
                      ) : (
                        <Link
                          href={`/our-project-and-service/${project.slug}`}
                          className="relative sm:col-span-4 w-full aspect-[16/10] sm:aspect-auto sm:h-full sm:min-h-[210px] bg-[#EEF0FF] block group"
                        >
                          <Image
                            src={project.image.src}
                            alt={project.image.alt}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 280px"
                            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        </Link>
                      )}

                      <div className="sm:col-span-8 p-5 sm:p-6 flex flex-col justify-between gap-4 min-w-0">
                        <div className="flex flex-col gap-2">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={`px-2.5 py-1 rounded font-label text-xs font-bold ${
                                  project.featured
                                    ? "bg-[#FFEFD4] text-[#261A00]"
                                    : "bg-[#F3F2FF] text-[#004FCF]"
                                }`}
                              >
                                {categoryLabel}
                              </span>

                              {meta.status === "closed" ? (
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#EDEDFA] text-[#444651] border border-[#C4C6D3] font-label text-xs font-bold">
                                  <CheckCircle2
                                    className="w-3.5 h-3.5 text-[#444651]"
                                    aria-hidden="true"
                                  />
                                  <span>{isBn ? "সমাপ্ত" : "Completed"}</span>
                                </span>
                              ) : meta.status === "upcoming" ? (
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#FFEFD4] text-[#261A00] font-label text-xs font-bold">
                                  <Clock
                                    className="w-3.5 h-3.5 text-[#8A6200]"
                                    aria-hidden="true"
                                  />
                                  <span>{isBn ? "আসন্ন" : "Upcoming"}</span>
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#D8F5E5] text-[#083D22] font-label text-xs font-bold">
                                  <span
                                    className="w-1.5 h-1.5 rounded-full bg-[#0F6B3E]"
                                    aria-hidden="true"
                                  />
                                  <span>{isBn ? "চলমান" : "Running"}</span>
                                </span>
                              )}
                            </div>

                            {project.bengaliTitle && (
                              <span className="font-mono text-xs font-semibold text-[#00174A] truncate max-w-[220px]">
                                {project.bengaliTitle}
                              </span>
                            )}
                          </div>

                          <h2 className="font-display text-xl sm:text-[22px] font-bold text-[#00174A] leading-snug">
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

                          <p className="font-body text-sm text-[#444651] leading-relaxed">
                            {project.description}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#C4C6D3]">
                          <span className="font-label text-xs font-bold text-[#444651]">
                            {footerLabel}
                          </span>

                          {isUpcoming ? (
                            <span
                              aria-disabled="true"
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#C4C6D3]/60 text-[#444651] font-label text-xs font-bold cursor-not-allowed"
                            >
                              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{isBn ? "আসন্ন কার্যক্রম" : "Coming Soon"}</span>
                            </span>
                          ) : (
                            <Link
                              href={`/our-project-and-service/${project.slug}`}
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#00174A] text-white hover:bg-[#002A77] transition-colors font-label text-xs font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0362FC]"
                            >
                              <span>{isBn ? "বিস্তারিত দেখুন" : "View Details"}</span>
                              <ArrowRight className="w-4 h-4" aria-hidden="true" />
                            </Link>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })
              )}

              {/* Pagination Bar */}
              <nav
                aria-label={
                  isBn ? "প্রকল্প তালিকা পেজিনেশন" : "Project list pagination"
                }
                className="bg-white border border-[#C4C6D3] rounded-lg px-5 py-4 flex flex-wrap items-center justify-between gap-4"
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
                    className="min-h-[36px] px-3 py-1.5 rounded border border-[#C4C6D3] bg-[#F3F2FF] text-[#444651] hover:text-[#00174A] disabled:opacity-40 disabled:pointer-events-none inline-flex items-center gap-1 font-label text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0362FC]"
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
