"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Search,
  SearchX,
  X,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/context/LanguageContext";
import {
  careerContentBn,
  careerContentEn,
  type JobCategoryKey,
  type JobLocationKey,
  type JobPosting,
} from "@/data/career-data";
import type { NavItem, SiteSettings } from "@/types/rmks";

interface CareerClientShellProps {
  enSettings: SiteSettings;
  enNavigation: NavItem[];
  bnSettings: SiteSettings;
  bnNavigation: NavItem[];
}

const ITEMS_PER_PAGE = 4;

export function CareerClientShell({
  enSettings,
  enNavigation,
  bnSettings,
  bnNavigation,
}: CareerClientShellProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";
  const settings = isBn ? bnSettings : enSettings;
  const navigation = isBn ? bnNavigation : enNavigation;
  const content = isBn ? careerContentBn : careerContentEn;

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | JobCategoryKey
  >("all");
  const [selectedLocation, setSelectedLocation] = useState<
    "all" | JobLocationKey
  >("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [activeJobId, setActiveJobId] = useState<string | null>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);

  const filteredJobs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return content.jobs.filter((job) => {
      const matchesCategory =
        selectedCategory === "all" || job.categoryKey === selectedCategory;
      const matchesLocation =
        selectedLocation === "all" || job.locationKey === selectedLocation;
      const matchesQuery =
        !query ||
        job.title.toLowerCase().includes(query) ||
        job.summary.toLowerCase().includes(query) ||
        job.categoryLabel.toLowerCase().includes(query) ||
        job.locationLabel.toLowerCase().includes(query);
      return matchesCategory && matchesLocation && matchesQuery;
    });
  }, [content.jobs, searchQuery, selectedCategory, selectedLocation]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredJobs.length / ITEMS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedJobs = filteredJobs.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedCategory !== "all" ||
    selectedLocation !== "all";

  const activeJob: JobPosting | null = useMemo(
    () => content.jobs.find((j) => j.id === activeJobId) ?? null,
    [content.jobs, activeJobId]
  );

  // Light-dismiss fallback for browsers without <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const openJobDialog = (jobId: string) => {
    setActiveJobId(jobId);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedLocation("all");
    setCurrentPage(1);
  };

  const showingStart = filteredJobs.length === 0 ? 0 : startIndex + 1;
  const showingEnd = Math.min(
    startIndex + ITEMS_PER_PAGE,
    filteredJobs.length
  );

  return (
    <>
      <Header settings={settings} navigation={navigation} />

      <main className="flex-1 bg-light-background">
        {/* 1. Career Hero */}
        <section className="bg-white border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <span
                    className="w-8 h-0.5 bg-accent-gold"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-bold uppercase tracking-wider text-primary-brand">
                    {content.hero.eyebrow}
                  </span>
                </div>

                <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-heading-text text-balance leading-[1.16]">
                  {content.hero.titlePrefix}{" "}
                  <span className="text-primary-brand">
                    {content.hero.titleHighlight}
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-body-text leading-relaxed text-pretty max-w-2xl">
                  {content.hero.description}
                </p>
              </div>

              <div className="lg:col-span-5 grid grid-cols-3 gap-3 sm:gap-4">
                {content.hero.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-outline-variant bg-light-background p-4 sm:p-5 flex flex-col gap-1"
                  >
                    <span className="font-display text-2xl sm:text-3xl font-bold text-deep-brand tabular-nums">
                      {stat.value}
                    </span>
                    <span className="text-xs font-medium text-body-text leading-snug">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 2. Open Positions Filter & Grid */}
        <section className="py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-6">
            {/* Search & Filter Bar */}
            <search>
              <div className="rounded-2xl bg-white border border-outline-variant p-4 sm:p-5 shadow-xs grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                {/* Search Input */}
                <div className="md:col-span-5 flex flex-col gap-1.5">
                  <label
                    htmlFor="career-search"
                    className="text-xs font-semibold text-heading-text"
                  >
                    {content.filters.searchLabel}
                  </label>
                  <div className="relative">
                    <Search
                      className="w-4 h-4 text-outline pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                    <input
                      id="career-search"
                      type="search"
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setCurrentPage(1);
                      }}
                      placeholder={content.filters.searchPlaceholder}
                      className="w-full min-h-[48px] pl-10 pr-4 py-2.5 rounded-lg border border-outline-variant bg-light-background/50 text-base sm:text-sm text-heading-text placeholder:text-outline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-brand focus-visible:border-primary-brand transition-colors"
                    />
                  </div>
                </div>

                {/* Category Select */}
                <div className="md:col-span-4 flex flex-col gap-1.5">
                  <label
                    htmlFor="career-category"
                    className="text-xs font-semibold text-heading-text"
                  >
                    {content.filters.categoryLabel}
                  </label>
                  <div className="relative">
                    <select
                      id="career-category"
                      value={selectedCategory}
                      onChange={(e) => {
                        setSelectedCategory(
                          e.target.value as "all" | JobCategoryKey
                        );
                        setCurrentPage(1);
                      }}
                      className="w-full min-h-[48px] appearance-none pl-4 pr-10 py-2.5 rounded-lg border border-outline-variant bg-light-background/50 text-base sm:text-sm text-heading-text focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-brand focus-visible:border-primary-brand transition-colors cursor-pointer"
                    >
                      <option value="all">
                        {content.filters.allCategoriesLabel} (
                        {content.jobs.length})
                      </option>
                      {content.filters.categories.map((cat) => (
                        <option key={cat.key} value={cat.key}>
                          {cat.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="w-4 h-4 text-body-text pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                {/* Location Select */}
                <div className="md:col-span-3 flex flex-col gap-1.5">
                  <label
                    htmlFor="career-location"
                    className="text-xs font-semibold text-heading-text"
                  >
                    {content.filters.locationLabel}
                  </label>
                  <div className="relative">
                    <select
                      id="career-location"
                      value={selectedLocation}
                      onChange={(e) => {
                        setSelectedLocation(
                          e.target.value as "all" | JobLocationKey
                        );
                        setCurrentPage(1);
                      }}
                      className="w-full min-h-[48px] appearance-none pl-4 pr-10 py-2.5 rounded-lg border border-outline-variant bg-light-background/50 text-base sm:text-sm text-heading-text focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-brand focus-visible:border-primary-brand transition-colors cursor-pointer"
                    >
                      <option value="all">
                        {content.filters.allLocationsLabel}
                      </option>
                      {content.filters.locations.map((loc) => (
                        <option key={loc.key} value={loc.key}>
                          {loc.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="w-4 h-4 text-body-text pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>
            </search>

            {/* Results Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-body-text tabular-nums">
                {content.filters.showingPrefix}{" "}
                <span className="font-semibold text-heading-text">
                  {showingStart}–{showingEnd}
                </span>{" "}
                {content.filters.ofLabel}{" "}
                <span className="font-semibold text-heading-text">
                  {filteredJobs.length}
                </span>{" "}
                {content.filters.positionsLabel}
              </p>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-semibold text-primary-brand hover:text-deep-brand underline underline-offset-4 cursor-pointer"
                >
                  {content.filters.clearAllLabel}
                </button>
              )}
            </div>

            {/* Job Cards Grid or Empty State */}
            {paginatedJobs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {paginatedJobs.map((job) => (
                  <article
                    key={job.id}
                    className="rounded-2xl bg-white border border-outline-variant p-6 sm:p-7 shadow-xs flex flex-col justify-between gap-5 hover:border-primary-brand/60 transition-colors"
                  >
                    <div className="flex flex-col gap-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary-container text-on-primary-container text-xs font-semibold">
                          {job.categoryLabel}
                        </span>
                        <span className="text-xs text-body-text flex items-center gap-1.5">
                          <span>{job.employmentType}</span>
                          <span aria-hidden="true">·</span>
                          <span>{job.deadline}</span>
                        </span>
                      </div>

                      <h2 className="font-headline text-xl font-bold text-heading-text leading-snug">
                        {job.title}
                      </h2>

                      <p className="text-sm text-body-text leading-relaxed">
                        {job.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-outline-variant/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-body-text">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin
                            className="w-3.5 h-3.5 text-primary-brand shrink-0"
                            aria-hidden="true"
                          />
                          <span>{job.locationLabel}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Briefcase
                            className="w-3.5 h-3.5 text-primary-brand shrink-0"
                            aria-hidden="true"
                          />
                          <span>{job.experienceLabel}</span>
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => openJobDialog(job.id)}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[42px] rounded-lg bg-primary-brand text-white text-xs font-semibold hover:bg-deep-brand transition-colors cursor-pointer shrink-0"
                      >
                        <span>{content.filters.viewDetailsLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl bg-white border border-outline-variant p-10 sm:p-12 text-center flex flex-col items-center gap-3">
                <span className="w-12 h-12 rounded-full bg-light-background border border-outline-variant flex items-center justify-center text-body-text">
                  <SearchX className="w-5 h-5" aria-hidden="true" />
                </span>
                <h2 className="font-headline text-lg font-bold text-heading-text">
                  {content.filters.emptyTitle}
                </h2>
                <p className="text-sm text-body-text max-w-md">
                  {content.filters.emptyDescription}
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-primary-brand text-white text-xs font-semibold hover:bg-deep-brand transition-colors cursor-pointer"
                >
                  {content.filters.resetFiltersLabel}
                </button>
              </div>
            )}

            {/* Pagination */}
            {filteredJobs.length > ITEMS_PER_PAGE && (
              <nav
                aria-label="Job listings pagination"
                className="pt-2 flex flex-wrap items-center justify-between gap-4"
              >
                <span className="text-xs font-medium text-body-text tabular-nums">
                  {content.filters.pageLabel} {safePage} {content.filters.ofLabel}{" "}
                  {totalPages}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    className="inline-flex items-center gap-1 px-3.5 py-2 min-h-[40px] rounded-lg border border-outline-variant bg-white text-xs font-semibold text-heading-text hover:border-primary-brand disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer transition-colors"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{content.filters.previousLabel}</span>
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (pageNum) => (
                      <button
                        key={pageNum}
                        type="button"
                        aria-current={pageNum === safePage ? "page" : undefined}
                        onClick={() => setCurrentPage(pageNum)}
                        className={`w-10 h-10 rounded-lg text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                          pageNum === safePage
                            ? "bg-primary-brand text-white"
                            : "border border-outline-variant bg-white text-heading-text hover:border-primary-brand"
                        }`}
                      >
                        {pageNum}
                      </button>
                    )
                  )}

                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() =>
                      setCurrentPage((p) => Math.min(totalPages, p + 1))
                    }
                    className="inline-flex items-center gap-1 px-3.5 py-2 min-h-[40px] rounded-lg border border-outline-variant bg-white text-xs font-semibold text-heading-text hover:border-primary-brand disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer transition-colors"
                  >
                    <span>{content.filters.nextLabel}</span>
                    <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </nav>
            )}
          </div>
        </section>

        {/* 3. Institutional Culture */}
        <section className="bg-white py-14 lg:py-16 border-t border-outline-variant">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-8">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-primary-brand">
                {content.culture.eyebrow}
              </span>
              <h2 className="font-headline text-2xl sm:text-3xl font-bold text-heading-text">
                {content.culture.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {content.culture.pillars.map((pillar) => (
                <div
                  key={pillar.number}
                  className="rounded-2xl border border-outline-variant bg-light-background p-6 sm:p-7 flex flex-col gap-3"
                >
                  <span className="font-display text-2xl font-bold text-accent-gold tabular-nums">
                    {pillar.number}
                  </span>
                  <h3 className="font-headline text-lg font-bold text-heading-text">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-body-text leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Native Accessible Job Details Modal */}
      <dialog
        ref={dialogRef}
        aria-labelledby="job-dialog-title"
        onClose={() => {
          if (dialogRef.current) {
            dialogRef.current.returnValue = "";
          }
          setActiveJobId(null);
        }}
        {...({ closedby: "any" } as Record<string, string>)}
        className="m-auto w-[min(92vw,40rem)] max-h-[85vh] rounded-2xl border border-outline-variant bg-white p-0 shadow-xl text-heading-text"
      >
        {activeJob && (
          <div className="flex flex-col max-h-[85vh]">
            <div className="flex items-start justify-between gap-4 p-6 border-b border-outline-variant">
              <div className="flex flex-col gap-2">
                <span className="inline-flex w-fit items-center px-3 py-1 rounded-full bg-primary-container text-on-primary-container text-xs font-semibold">
                  {activeJob.categoryLabel}
                </span>
                <h1
                  id="job-dialog-title"
                  className="font-headline text-xl sm:text-2xl font-bold text-heading-text"
                >
                  {activeJob.title}
                </h1>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-body-text">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin
                      className="w-3.5 h-3.5 text-primary-brand"
                      aria-hidden="true"
                    />
                    {activeJob.locationLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase
                      className="w-3.5 h-3.5 text-primary-brand"
                      aria-hidden="true"
                    />
                    {activeJob.experienceLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock
                      className="w-3.5 h-3.5 text-primary-brand"
                      aria-hidden="true"
                    />
                    {activeJob.deadline}
                  </span>
                </div>
              </div>

              <form method="dialog">
                <button
                  type="submit"
                  autoFocus
                  aria-label={content.dialog.closeLabel}
                  className="w-9 h-9 rounded-lg border border-outline-variant flex items-center justify-center text-body-text hover:text-heading-text hover:border-primary-brand transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            </div>

            <div className="p-6 overflow-y-auto flex flex-col gap-5 text-sm text-body-text leading-relaxed">
              <p>{activeJob.summary}</p>

              <div className="flex flex-col gap-2">
                <h2 className="font-headline text-base font-bold text-heading-text">
                  {content.dialog.responsibilitiesTitle}
                </h2>
                <ul className="list-disc pl-5 flex flex-col gap-1.5">
                  {activeJob.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-2">
                <h2 className="font-headline text-base font-bold text-heading-text">
                  {content.dialog.requirementsTitle}
                </h2>
                <ul className="list-disc pl-5 flex flex-col gap-1.5">
                  {activeJob.requirements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-6 border-t border-outline-variant bg-light-background flex flex-wrap items-center justify-end gap-3">
              <form method="dialog">
                <button
                  type="submit"
                  className="px-4 py-2.5 min-h-[44px] rounded-lg border border-outline-variant bg-white text-xs font-semibold text-heading-text hover:border-primary-brand transition-colors cursor-pointer"
                >
                  {content.dialog.closeLabel}
                </button>
              </form>
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-primary-brand text-white text-xs font-semibold hover:bg-deep-brand transition-colors"
              >
                <span>{content.dialog.applyCtaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </dialog>

      <Footer settings={settings} />
    </>
  );
}
