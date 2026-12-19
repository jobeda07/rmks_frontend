"use client";

import { Icon } from "@/components/ui/Icon";
import { useLanguage } from "@/context/LanguageContext";
import type { WhyRmksItem } from "@/types/rmks";

interface WhyRmksSectionProps {
  items: WhyRmksItem[];
}

export function WhyRmksSection({ items }: WhyRmksSectionProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";

  return (
    <section
      id="why-rmks"
      className="bg-light-background py-20 border-b border-outline-variant"
    >
      <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary-brand">
              {isBn ? "প্রাতিষ্ঠানিক মানদণ্ড" : "Institutional Standards"}
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl font-bold text-heading-text text-balance">
              {isBn ? "কেন RMKS বেছে নেবেন" : "Why Choose RMKS"}
            </h2>
            <p className="text-base text-body-text text-pretty">
              {isBn
                ? "জবাবদিহিতা, বহুমুখী সক্ষমতা এবং কমিউনিটির কল্যাণে দীর্ঘমেয়াদী অঙ্গীকারের ওপর প্রতিষ্ঠিত।"
                : "Built on accountability, multi-sector capability, and a long-term commitment to community well-being."}
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {items.map((item) => (
              <div
                key={item.id}
                className={`${
                  item.wide ? "sm:col-span-2" : ""
                } bg-white border border-outline-variant rounded-xl p-6 flex items-start gap-4`}
              >
                <Icon
                  name={item.icon}
                  className={`w-6 h-6 shrink-0 mt-0.5 ${
                    item.accentTone === "gold"
                      ? "text-accent-gold"
                      : "text-primary-brand"
                  }`}
                />
                <div className="flex flex-col gap-1">
                  <h3 className="font-headline text-lg font-semibold text-heading-text">
                    {item.title}
                  </h3>
                  <p className="text-sm text-body-text leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
