"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  previousLabel?: string;
  nextLabel?: string;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  previousLabel = "Previous",
  nextLabel = "Next",
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav
      aria-label="Pagination"
      className="flex flex-wrap items-center justify-center gap-2 pt-4"
    >
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-outline-variant bg-white text-xs sm:text-sm font-semibold text-heading-text hover:border-primary-brand hover:text-primary-brand disabled:opacity-45 disabled:pointer-events-none transition-colors"
      >
        <ChevronLeft className="w-4 h-4" aria-hidden="true" />
        <span>{previousLabel}</span>
      </button>

      {pages.map((page) => {
        const isCurrent = page === currentPage;
        return (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            aria-current={isCurrent ? "page" : undefined}
            className={`w-9 h-9 rounded-lg text-xs sm:text-sm font-bold tabular-nums transition-colors ${
              isCurrent
                ? "bg-primary-brand text-white border border-primary-brand"
                : "bg-white border border-outline-variant text-heading-text hover:border-primary-brand hover:text-primary-brand"
            }`}
          >
            {page}
          </button>
        );
      })}

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-outline-variant bg-white text-xs sm:text-sm font-semibold text-heading-text hover:border-primary-brand hover:text-primary-brand disabled:opacity-45 disabled:pointer-events-none transition-colors"
      >
        <span>{nextLabel}</span>
        <ChevronRight className="w-4 h-4" aria-hidden="true" />
      </button>
    </nav>
  );
}
