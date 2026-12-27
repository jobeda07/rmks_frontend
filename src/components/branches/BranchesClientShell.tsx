"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronDown, MapPin, Phone, RotateCcw, Search } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Pagination } from "@/components/ui/Pagination";
import { useLanguage } from "@/context/LanguageContext";
import {
  branchesContentBn,
  branchesContentEn,
} from "@/data/branches-data";
import type { NavItem, SiteSettings } from "@/types/rmks";

interface BranchesClientShellProps {
  enSettings: SiteSettings;
  enNavigation: NavItem[];
  bnSettings: SiteSettings;
  bnNavigation: NavItem[];
}

const PAGE_SIZE = 12;

function toTelHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function BranchesClientShell({
  enSettings,
  enNavigation,
  bnSettings,
  bnNavigation,
}: BranchesClientShellProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";
  const settings = isBn ? bnSettings : enSettings;
  const navigation = isBn ? bnNavigation : enNavigation;
  const content = isBn ? branchesContentBn : branchesContentEn;

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBranchId, setSelectedBranchId] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);
  const directoryRef = useRef<HTMLDivElement>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredBranches = content.branches.filter((branch) => {
    const matchesSelected =
      selectedBranchId === "ALL" || branch.id === selectedBranchId;
    const matchesSearch =
      !normalizedQuery ||
      branch.name.toLowerCase().includes(normalizedQuery) ||
      branch.division.toLowerCase().includes(normalizedQuery) ||
      branch.address.toLowerCase().includes(normalizedQuery);
    return matchesSelected && matchesSearch;
  });

  const totalPages = Math.max(1, Math.ceil(filteredBranches.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const paginatedBranches = filteredBranches.slice(
    startIndex,
    startIndex + PAGE_SIZE
  );

  const hasActiveFilters = normalizedQuery.length > 0 || selectedBranchId !== "ALL";

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleBranchFilterChange = (branchId: string) => {
    setSelectedBranchId(branchId);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedBranchId("ALL");
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    directoryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const showingStart = filteredBranches.length === 0 ? 0 : startIndex + 1;
  const showingEnd = Math.min(
    startIndex + paginatedBranches.length,
    filteredBranches.length
  );

  const statusText = isBn
    ? `${filteredBranches.length}টি শাখার মধ্যে ${showingStart}–${showingEnd}টি দেখানো হচ্ছে`
    : `Showing ${showingStart}–${showingEnd} of ${filteredBranches.length} ${
        filteredBranches.length === 1 ? "branch" : "branches"
      }`;

  return (
    <>
      <Header settings={settings} navigation={navigation} />

      <main className="flex-1 w-full bg-light-background">
        {/* Top Header with Title on Left & Search / Branch Filter on Right */}
        <section className="bg-white border-b border-outline-variant">
          <div className="max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8 py-7 lg:py-9">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="flex flex-col gap-1.5 max-w-xl">
                <span className="text-[11px] font-bold uppercase tracking-wider text-primary-brand">
                  {content.hero.eyebrow}
                </span>
                <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-heading-text leading-tight">
                  {content.hero.title}
                </h1>
                <p className="text-xs sm:text-sm text-body-text leading-relaxed">
                  {content.hero.description}
                </p>
              </div>

              <search className="w-full lg:w-auto flex flex-col items-stretch lg:items-end gap-2">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                  {/* Search input pill */}
                  <div className="relative sm:w-64 lg:w-72">
                    <label htmlFor="branch-search-input" className="sr-only">
                      {content.filters.searchLabel}
                    </label>
                    <Search
                      className="w-4 h-4 text-body-text absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="branch-search-input"
                      name="branchSearch"
                      type="search"
                      value={searchQuery}
                      onChange={(e) => handleSearchChange(e.target.value)}
                      placeholder={content.filters.searchPlaceholder}
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      enterKeyHint="search"
                      className="w-full min-h-[42px] pl-10 pr-4 py-2 text-xs sm:text-sm rounded-lg border border-outline-variant bg-light-background/70 text-heading-text placeholder:text-body-text focus:bg-white focus-visible:outline-2 focus-visible:outline-primary-brand focus-visible:outline-offset-1 focus:border-primary-brand transition-colors"
                    />
                  </div>

                  {/* Branch list filter pill */}
                  <div className="relative sm:w-56">
                    <label htmlFor="branch-list-filter" className="sr-only">
                      {content.filters.branchFilterLabel}
                    </label>
                    <MapPin
                      className="w-4 h-4 text-primary-brand absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <select
                      id="branch-list-filter"
                      name="branchFilter"
                      value={selectedBranchId}
                      onChange={(e) => handleBranchFilterChange(e.target.value)}
                      className="w-full min-h-[42px] appearance-none pl-9 pr-9 py-2 text-xs sm:text-sm rounded-lg border border-outline-variant bg-light-background/70 text-heading-text font-medium focus:bg-white focus-visible:outline-2 focus-visible:outline-primary-brand focus-visible:outline-offset-1 focus:border-primary-brand cursor-pointer transition-colors"
                    >
                      <option value="ALL">
                        {content.filters.allBranchesLabel} ({content.branches.length})
                      </option>
                      {content.branches.map((branch) => (
                        <option key={branch.id} value={branch.id}>
                          {branch.name}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="w-4 h-4 text-body-text absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>

                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={handleResetFilters}
                      className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-deep-brand text-white text-xs font-semibold hover:bg-primary-brand transition-colors cursor-pointer shrink-0"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{content.filters.resetLabel}</span>
                    </button>
                  )}
                </div>

                <p
                  role="status"
                  aria-live="polite"
                  className="text-[11px] font-medium text-body-text px-1"
                >
                  {statusText}
                </p>
              </search>
            </div>
          </div>
        </section>

        {/* 2-Column Branch Cards Directory */}
        <section
          ref={directoryRef}
          className="py-8 lg:py-10 scroll-mt-20"
          aria-label={content.hero.title}
        >
          <div className="max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-8">
            {paginatedBranches.length === 0 ? (
              <div className="rounded-2xl border border-outline-variant bg-white p-10 text-center flex flex-col items-center gap-3">
                <h2 className="font-headline text-lg font-bold text-heading-text">
                  {content.filters.noResultsTitle}
                </h2>
                <p className="text-sm text-body-text max-w-md">
                  {content.filters.noResultsDescription}
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-2 inline-flex items-center gap-2 rounded-full bg-deep-brand text-white px-5 py-2 text-xs font-semibold hover:bg-primary-brand transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{content.filters.resetLabel}</span>
                </button>
              </div>
            ) : (
              paginatedBranches.map((branch) => (
                <article
                  key={branch.id}
                  className="flex flex-col gap-4 pb-8 border-b border-outline-variant/80 last:border-b-0 last:pb-0"
                >
                  {/* Branch Header Row */}
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-primary-brand">
                        {branch.eyebrow}
                      </span>
                      <h2 className="font-headline text-xl sm:text-2xl font-bold text-heading-text leading-tight">
                        {branch.name}
                      </h2>
                      <p className="text-xs sm:text-sm text-body-text">
                        {branch.address}
                      </p>
                    </div>

                    <a
                      href={toTelHref(branch.phone)}
                      className="inline-flex items-center gap-2 rounded-full bg-deep-brand text-white px-3.5 py-1.5 text-xs font-semibold hover:bg-primary-brand transition-colors shrink-0 w-fit tabular-nums"
                    >
                      <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{branch.phone}</span>
                    </a>
                  </div>

                  {/* 3-Column Compact Staff Cards Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
                    {branch.staff.map((member, staffIndex) => (
                      <div
                        key={member.id}
                        className="rounded-xl bg-white border border-outline-variant overflow-hidden shadow-xs hover:border-primary-brand/50 transition-colors flex flex-col"
                      >
                        <div className="relative h-40 sm:h-44 w-full overflow-hidden bg-surface-subtle">
                          <Image
                            src={member.imageSrc}
                            alt={member.imageAlt}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover object-top"
                          />
                        </div>

                        <div className="p-3.5 sm:p-4 flex flex-col flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-semibold leading-none ${
                                staffIndex === 0
                                  ? "bg-deep-brand text-accent-gold"
                                  : "bg-primary-container text-on-primary-container"
                              }`}
                            >
                              {member.role}
                            </span>
                            <span className="text-[11px] font-normal text-body-text whitespace-nowrap">
                              {member.experience}
                            </span>
                          </div>

                          <h3 className="font-headline text-[15px] sm:text-base font-bold text-heading-text mt-2">
                            {member.name}
                          </h3>

                          <div className="border-t border-outline-variant my-2.5" />

                          <a
                            href={toTelHref(member.phone)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-brand hover:underline w-fit tabular-nums"
                          >
                            <Phone
                              className="w-3.5 h-3.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{member.phone}</span>
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              ))
            )}

            {/* Pagination (Max 12 branches per page) */}
            <Pagination
              currentPage={safePage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              previousLabel={content.filters.previousLabel}
              nextLabel={content.filters.nextLabel}
            />
          </div>
        </section>
      </main>

      <Footer settings={settings} />
    </>
  );
}
