"use client";

import { useLanguage } from "@/context/LanguageContext";
import type { ImpactMetric } from "@/types/rmks";

interface ImpactSectionProps {
  metrics: ImpactMetric[];
}

export function ImpactSection({ metrics }: ImpactSectionProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";

  return (
    <section id="impact" className="bg-deep-brand text-white py-20">
      <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-accent-gold">
              {isBn ? "পরিমাপযোগ্য প্রভাব" : "Measurable Reach"}
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl font-bold text-white">
              {isBn ? "আমাদের প্রভাব" : "Our Impact"}
            </h2>
          </div>
          <p className="text-sm text-light-gold">
            {isBn
              ? "আমাদের বহুমুখী উন্নয়ন কর্মসূচির মাধ্যমে যাচাইকৃত কমিউনিটি অর্জন।"
              : "Verified community reach across our multi-sector development programs."}
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric) => (
            <div
              key={metric.id}
              className="border border-white/20 bg-primary-brand rounded-xl p-6 flex flex-col gap-1.5"
            >
              <span className="font-display text-3xl sm:text-4xl font-bold text-accent-gold tabular-nums">
                {metric.value}
              </span>
              <span className="text-sm font-semibold text-white">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
