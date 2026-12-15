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
  { direction: "left", durationSeconds: 28, delaySeconds: -3 },
  { direction: "right", durationSeconds: 34, delaySeconds: -9 },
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
      className="pr-4 shrink-0"
      aria-hidden={isDuplicate || undefined}
    >
      <div className="group relative bg-white border border-outline-variant rounded-xl p-4 flex items-center justify-center w-44 sm:w-48 lg:w-52 aspect-[16/9] shadow-sm overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-primary-brand hover:shadow-md">
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-deep-brand/[0.04] group-hover:to-deep-brand/[0.08] transition-colors duration-300"
          aria-hidden="true"
        />
        {partner.logoUrl ? (
          <Image
            src={partner.logoUrl}
            alt={isDuplicate ? "" : partner.name}
            width={180}
            height={84}
            loading="lazy"
            className="relative z-10 max-h-16 max-w-[88%] w-auto object-contain transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />
        ) : (
          <span className="relative z-10 font-headline text-sm font-semibold text-deep-brand text-center px-2">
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
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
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
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-light-gold text-on-light-gold text-xs font-semibold border border-accent-gold shrink-0 w-fit">
            <span
              className="w-2 h-2 rounded-full bg-primary-brand"
              aria-hidden="true"
            />
            <span>{isBn ? "প্রাতিষ্ঠানিক নেটওয়ার্ক" : "Institutional Network"}</span>
          </span>
        </div>

        {/* Horizontal Left-Right Drift Showcase */}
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
