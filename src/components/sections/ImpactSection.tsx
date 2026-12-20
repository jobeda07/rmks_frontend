"use client";

import { BadgeCheck, Boxes, GraduationCap, Users } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { ImpactMetric } from "@/types/rmks";

interface ImpactSectionProps {
  metrics: ImpactMetric[];
}

const METRIC_ICONS = [Boxes, Users, GraduationCap, BadgeCheck];

const DEFAULT_DESCRIPTIONS_EN = [
  "Multi-sector initiatives across Bangladesh",
  "Individuals & families empowered",
  "Skill, IT & JICA language courses",
  "Trusted community service since 2007",
];

const DEFAULT_DESCRIPTIONS_BN = [
  "সারা বাংলাদেশে বহুমুখী উন্নয়ন উদ্যোগ",
  "ক্ষমতায়িত ব্যক্তি ও পরিবারসমূহ",
  "দক্ষতা, আইটি ও JICA ভাষা কোর্স",
  "২০০৭ সাল থেকে বিশ্বস্ত কমিউনিটি সেবা",
];

export function ImpactSection({ metrics }: ImpactSectionProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";

  return (
    <section id="impact" className="bg-deep-brand text-white py-16 sm:py-20">
      <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-white/15">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2.5">
              <span
                className="w-6 h-[2px] bg-accent-gold rounded-full"
                aria-hidden="true"
              />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-accent-gold">
                {isBn ? "পরিমাপযোগ্য প্রভাব" : "Measurable Reach"}
              </span>
            </div>
            <h2 className="font-headline text-3xl sm:text-4xl font-bold text-white tracking-tight">
              {isBn ? "আমাদের প্রভাব" : "Our Impact"}
            </h2>
          </div>

          <p className="text-sm sm:text-[15px] text-white/80 max-w-sm leading-relaxed">
            {isBn
              ? "আমাদের বহুমুখী উন্নয়ন কর্মসূচির মাধ্যমে যাচাইকৃত কমিউনিটি অর্জন।"
              : "Verified community reach across our multi-sector development programs."}
          </p>
        </div>

        {/* 4-Column Impact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 mt-8 sm:mt-10">
          {metrics.map((metric, idx) => {
            const Icon = METRIC_ICONS[idx % METRIC_ICONS.length];
            const fallbackDesc = isBn
              ? DEFAULT_DESCRIPTIONS_BN[idx % DEFAULT_DESCRIPTIONS_BN.length]
              : DEFAULT_DESCRIPTIONS_EN[idx % DEFAULT_DESCRIPTIONS_EN.length];
            const description = metric.description || fallbackDesc;

            return (
              <div
                key={metric.id}
                className="group rounded-2xl border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] hover:border-white/25 transition-all duration-300 p-6 sm:p-7 flex flex-col justify-between"
              >
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white/[0.08] border border-white/10 flex items-center justify-center text-accent-gold transition-transform duration-300 group-hover:scale-105">
                  <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                </div>

                <div className="mt-7 sm:mt-8 flex flex-col">
                  <span className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-accent-gold tabular-nums tracking-tight leading-none">
                    {metric.value}
                  </span>
                  <span className="text-base sm:text-lg font-bold text-white mt-3">
                    {metric.label}
                  </span>
                  {description && (
                    <p className="text-xs sm:text-sm text-white/70 mt-1.5 leading-relaxed">
                      {description}
                    </p>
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
