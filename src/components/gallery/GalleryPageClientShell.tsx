"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Pagination } from "@/components/ui/Pagination";
import { useLanguage } from "@/context/LanguageContext";
import {
  newsPageContentBn,
  newsPageContentEn,
  type GalleryPhotoItem,
} from "@/data/news-page-data";
import type { NavItem, SiteSettings } from "@/types/rmks";

interface GalleryPageClientShellProps {
  enSettings: SiteSettings;
  enNavigation: NavItem[];
  bnSettings: SiteSettings;
  bnNavigation: NavItem[];
}

const PAGE_SIZE = 6;

export function GalleryPageClientShell({
  enSettings,
  enNavigation,
  bnSettings,
  bnNavigation,
}: GalleryPageClientShellProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";
  const settings = isBn ? bnSettings : enSettings;
  const navigation = isBn ? bnNavigation : enNavigation;
  const content = isBn ? newsPageContentBn : newsPageContentEn;

  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [currentPage, setCurrentPage] = useState(1);
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhotoItem | null>(
    null
  );

  const categories = Array.from(
    new Set(content.gallerySection.photos.map((p) => p.category))
  );

  const filteredPhotos = content.gallerySection.photos.filter(
    (photo) =>
      selectedCategory === "ALL" || photo.category === selectedCategory
  );

  const totalPages = Math.max(1, Math.ceil(filteredPhotos.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedPhotos = filteredPhotos.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  return (
    <>
      <Header settings={settings} navigation={navigation} />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-white border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14 lg:py-16 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-0.5 bg-accent-gold" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-wider text-primary-brand">
                {content.gallerySection.eyebrow}
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-heading-text text-balance max-w-3xl leading-[1.12]">
              {content.gallerySection.title}
            </h1>
            <p className="text-base sm:text-lg text-body-text leading-relaxed text-pretty max-w-2xl">
              {content.gallerySection.description}
            </p>
          </div>
        </section>

        {/* Photo Gallery Grid with Category Filter & Pagination */}
        <section className="bg-light-background py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-8">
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
                {content.gallerySection.allCategoriesLabel}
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

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginatedPhotos.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxPhoto(photo)}
                  aria-label={`${photo.alt} — view larger`}
                  className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-outline-variant bg-white text-left focus-visible:outline-2 focus-visible:outline-primary-brand"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-heading-text/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-hidden="true"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-deep-brand text-[11px] font-bold">
                    {photo.category}
                  </span>
                  <span className="absolute bottom-3 left-4 right-14 text-xs font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity line-clamp-1">
                    {photo.alt}
                  </span>
                  <span className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/95 text-heading-text flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-4 h-4" aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>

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

      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.alt}
          onClick={() => setLightboxPhoto(null)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setLightboxPhoto(null);
          }}
          className="fixed inset-0 z-50 bg-heading-text/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl border border-outline-variant max-w-3xl w-full overflow-hidden shadow-2xl"
          >
            <div className="relative aspect-[16/10] w-full bg-light-background">
              <Image
                src={lightboxPhoto.src}
                alt={lightboxPhoto.alt}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                aria-label="Close image preview"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 text-heading-text hover:bg-primary-brand hover:text-white flex items-center justify-center shadow-md transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-5 flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-heading-text">
                {lightboxPhoto.alt}
              </p>
              <span className="px-2.5 py-0.5 rounded-full bg-light-gold text-on-light-gold text-xs font-semibold shrink-0">
                {lightboxPhoto.category}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
