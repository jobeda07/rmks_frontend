"use client";

import { Icon } from "@/components/ui/Icon";
import { useLanguage } from "@/context/LanguageContext";
import type { FocusArea } from "@/types/rmks";

interface FocusAreasSectionProps {
  items: FocusArea[];
}

export function FocusAreasSection({ items }: FocusAreasSectionProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";

  return (
    <section
      id="focus-areas"
      className="bg-light-background py-20 border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mb-8 flex flex-col gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary-brand">
            {isBn ? "মূল স্তম্ভসমূহ" : "Core Pillars"}
          </span>
          <h2 className="font-headline text-3xl sm:text-4xl font-bold text-heading-text text-balance">
            {isBn ? "আমাদের মূল ফোকাস ক্ষেত্রসমূহ" : "Our Core Focus Areas"}
          </h2>
          <p className="text-base text-body-text text-pretty">
            {isBn
              ? "চারটি মৌলিক স্তম্ভ আমাদের প্রাতিষ্ঠানিক কার্যক্রমকে সমাজের প্রতিটি স্তরে এগিয়ে নিয়ে যায়।"
              : "Four foundational pillars guide our institutional programs across communities."}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {items.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-outline-variant rounded-xl p-6 flex flex-col gap-4 h-full"
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  item.accentTone === "gold"
                    ? "bg-light-gold text-on-light-gold"
                    : "bg-primary-container text-primary-brand"
                }`}
              >
                <Icon name={item.icon} className="w-6 h-6" />
              </div>
              <h3 className="font-headline text-xl font-semibold text-heading-text">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-body-text">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
