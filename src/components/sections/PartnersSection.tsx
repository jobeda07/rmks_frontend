"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import type { PartnerItem } from "@/types/rmks";

interface PartnersSectionProps {
  partners: PartnerItem[];
}

interface RowConfig {
  direction: "left" | "right";
  durationSeconds: number;
  delaySeconds: number;
}

const ROW_CONFIGS: RowConfig[] = [
  { direction: "left", durationSeconds: 30, delaySeconds: -3 },
  { direction: "right", durationSeconds: 34, delaySeconds: -10 },
  { direction: "left", durationSeconds: 32, delaySeconds: -6 },
];

function buildRows(partners: PartnerItem[], rowCount: number): PartnerItem[][] {
  if (partners.length === 0) return [];

  const rows: PartnerItem[][] = Array.from({ length: rowCount }, () => []);
  partners.forEach((partner, index) => {
    rows[index % rowCount].push(partner);
  });

  // Ensure every row has at least 7 cards before duplication so the track
  // always exceeds wide desktop viewports for a seamless horizontal loop.
  return rows.map((row, rowIdx) => {
    const filled = [...row];
    let fallbackIdx = rowIdx;
    while (filled.length < 7) {
      filled.push(partners[fallbackIdx % partners.length]);
      fallbackIdx += 1;
    }
    return filled;
  });
}

export function PartnersSection({ partners }: PartnersSectionProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";
  const rows = buildRows(partners, ROW_CONFIGS.length);

  const renderCard = (partner: PartnerItem, key: string, isDuplicate = false) => (
    <div
      key={key}
      className="pr-4 sm:pr-5 shrink-0"
      aria-hidden={isDuplicate || undefined}
    >
      <div className="group flex flex-col items-center justify-center w-[210px] sm:w-[240px] h-[96px] sm:h-[108px] px-6 py-4 rounded-xl border border-outline-variant/80 bg-white shadow-[0_2px_8px_rgba(15,23,42,0.04)] transition-all duration-200 hover:border-primary-brand/35 hover:bg-light-background/50">
        {partner.logoUrl ? (
          <Image
            src={partner.logoUrl}
            alt={isDuplicate ? "" : partner.name}
            width={220}
            height={96}
            loading="lazy"
            className="h-11 sm:h-12 w-auto max-w-[170px] sm:max-w-[190px] object-contain mix-blend-multiply transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
          />
        ) : (
          <span className="font-headline text-sm sm:text-base font-semibold text-deep-brand text-center px-2">
            {partner.name}
          </span>
        )}
      </div>
    </div>
  );

  return (
    <section
      id="partners"
      className="bg-light-background py-20 border-b border-outline-variant"
    >
      <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-10">
          <div className="max-w-2xl flex flex-col gap-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary-brand">
              {isBn ? "বিশ্বস্ত সহযোগিতা" : "Trusted Collaborations"}
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl font-bold text-heading-text text-balance">
              {isBn ? "আমাদের ক্লায়েন্ট ও অংশীদার" : "Our Clients & Partners"}
            </h2>
            <p className="text-base text-body-text text-pretty">
              {isBn
                ? "শীর্ষস্থানীয় ব্যাংক, আর্থিক প্রতিষ্ঠান এবং আন্তর্জাতিক উন্নয়ন সংস্থাসমূহের আস্থাভাজন।"
                : "Trusted by leading banks, financial institutions, and international development organizations."}
            </p>
          </div>
        </div>

        {/* 3-Row Horizontal Left-Right Drift Showcase */}
        <div className="relative flex flex-col gap-4">
          {/* Left & Right Edge Fade Masks */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-10 sm:w-20 bg-gradient-to-r from-light-background via-light-background/75 to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-20 w-10 sm:w-20 bg-gradient-to-l from-light-background via-light-background/75 to-transparent"
            aria-hidden="true"
          />

          {rows.map((rowItems, rowIndex) => {
            const config = ROW_CONFIGS[rowIndex];
            return (
              <div
                key={`partner-row-${rowIndex}`}
                className="row-drift-viewport relative overflow-hidden py-1"
              >
                <div
                  className={`row-drift-track flex w-max ${
                    config.direction === "left"
                      ? "row-drift-left"
                      : "row-drift-right"
                  }`}
                  style={{
                    animationDuration: `${config.durationSeconds}s`,
                    animationDelay: `${config.delaySeconds}s`,
                  }}
                >
                  {rowItems.map((partner, itemIdx) =>
                    renderCard(
                      partner,
                      `row-${rowIndex}-a-${partner.id}-${itemIdx}`,
                      false
                    )
                  )}
                  {rowItems.map((partner, itemIdx) =>
                    renderCard(
                      partner,
                      `row-${rowIndex}-b-${partner.id}-${itemIdx}`,
                      true
                    )
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
