"use client";

import Image from "next/image";
import { BadgeCheck, GraduationCap, Share2, Users } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { ImpactMetric } from "@/types/rmks";

interface ImpactSectionProps {
  metrics: ImpactMetric[];
}

const METRIC_ICONS = [Share2, Users, GraduationCap, BadgeCheck];

const CARD_EYEBROWS_EN = [
  "INITIATIVES",
  "COMMUNITY",
  "CAPACITY BUILDING",
  "TRACK RECORD",
];

const CARD_EYEBROWS_BN = [
  "উদ্যোগসমূহ",
  "কমিউনিটি",
  "দক্ষতা উন্নয়ন",
  "অভিজ্ঞতা",
];

export function ImpactSection({ metrics }: ImpactSectionProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";

  return (
    <section
      id="impact"
      className="bg-white py-14 sm:py-18 lg:py-20 border-t border-outline-variant/50"
    >
      <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Title, Description & Community Photo */}
          <div className="lg:col-span-5 flex flex-col">
            <span className="font-label text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-primary-brand">
              {isBn ? "পরিমাপযোগ্য প্রভাব" : "MEASURABLE REACH"}
            </span>

            <h2 className="font-display text-3xl sm:text-4xl font-bold text-deep-brand tracking-tight leading-[1.15] mt-2.5">
              {isBn ? (
                <>
                  সারা বাংলাদেশে
                  <br />
                  আমাদের প্রভাব
                </>
              ) : (
                <>
                  Our Impact
                  <br />
                  Across Bangladesh
                </>
              )}
            </h2>

            <p className="font-body text-sm sm:text-[15px] text-body-text leading-relaxed mt-3.5 max-w-md">
              {isBn
                ? "আমাদের বহুমুখী উন্নয়ন, শিক্ষা, স্বাস্থ্যসেবা এবং আর্থিক অন্তর্ভুক্তি কর্মসূচির মাধ্যমে যাচাইকৃত কমিউনিটি অর্জন।"
                : "Verified community reach across our multi-sector development, education, healthcare, and financial inclusion programs."}
            </p>

            <div className="relative mt-6 w-full aspect-[16/10] rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(0,42,119,0.10)] border border-outline-variant/60">
              <Image
                src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/news/community-medical-camp.jpg`}
                alt={
                  isBn
                    ? "বাংলাদেশে আরএমকেএস কমিউনিটি উন্নয়ন ও সহায়তা কার্যক্রম"
                    : "RMKS community development and outreach program across Bangladesh"
                }
                fill
                unoptimized
                className="object-cover object-center"
              />
            </div>
          </div>

          {/* Right Column: 2x2 Impact Metric Cards */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {metrics.slice(0, 4).map((metric, idx) => {
                const Icon = METRIC_ICONS[idx % METRIC_ICONS.length];
                const isFeatured = idx === 1;
                const eyebrow = isBn
                  ? CARD_EYEBROWS_BN[idx % CARD_EYEBROWS_BN.length]
                  : CARD_EYEBROWS_EN[idx % CARD_EYEBROWS_EN.length];

                return (
                  <div
                    key={metric.id}
                    className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between min-h-[168px] sm:min-h-[184px] transition-all duration-200 ${
                      isFeatured
                        ? "bg-deep-brand border border-deep-brand text-white shadow-[0_14px_34px_rgba(0,42,119,0.22)]"
                        : "bg-white border border-outline-variant/60 text-deep-brand shadow-[0_10px_30px_rgba(0,42,119,0.06)] hover:shadow-[0_14px_34px_rgba(0,42,119,0.10)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`font-label text-[11px] font-bold uppercase tracking-[0.12em] ${
                          isFeatured ? "text-white/85" : "text-primary-brand"
                        }`}
                      >
                        {eyebrow}
                      </span>
                      <Icon
                        className={`w-5 h-5 shrink-0 ${
                          isFeatured ? "text-accent-gold" : "text-primary-brand"
                        }`}
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="mt-6 sm:mt-7 flex flex-col">
                      <span
                        className={`font-display text-4xl sm:text-[42px] font-bold tabular-nums tracking-tight leading-none ${
                          isFeatured ? "text-accent-gold" : "text-deep-brand"
                        }`}
                      >
                        {metric.value}
                      </span>
                      <span
                        className={`font-headline text-sm sm:text-[15px] font-semibold mt-3 ${
                          isFeatured ? "text-white" : "text-deep-brand"
                        }`}
                      >
                        {metric.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
