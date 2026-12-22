"use client";

import { useState } from "react";
import {
  GraduationCap,
  HandCoins,
  Landmark,
  PiggyBank,
  Store,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface ServiceTabItem {
  id: string;
  label: string;
  title: string;
  description: string;
  badge: string;
  icon: LucideIcon;
  iconColorClass: string;
}

const TABS_EN: ServiceTabItem[] = [
  {
    id: "bank-loan",
    label: "Bank Loan Desk",
    title: "Bank Loan Desk — Guided SME, commercial & personal loan processing",
    description:
      "End-to-end documentation support, bank coordination, and transparent advisory so members and entrepreneurs secure formal bank financing faster.",
    badge: "Dedicated Desk",
    icon: Landmark,
    iconColorClass: "text-deep-brand",
  },
  {
    id: "microfinance",
    label: "Microfinance",
    title: "Microfinance — Collateral-free village & urban group loans",
    description:
      "Start with ৳15,000 to ৳1,00,000 without land papers. Pay weekly or monthly with a clear passbook.",
    badge: "3-Day Approval",
    icon: HandCoins,
    iconColorClass: "text-primary-brand",
  },
  {
    id: "jica-skills",
    label: "JICA & Skills",
    title: "JICA & Skills — Japanese language training & career placement",
    description:
      "Structured JLPT N5–N4 preparation, 5S workplace orientation, and technical skill tracks for overseas and domestic employment.",
    badge: "JLPT N4 & Placement",
    icon: GraduationCap,
    iconColorClass: "text-primary-brand",
  },
  {
    id: "sme-trade",
    label: "SME & Trade",
    title: "SME & Trade — Working capital for growing shops & enterprises",
    description:
      "Flexible business expansion financing for retail traders, agro-dealers, workshops, and women-led small enterprises.",
    badge: "Flexible Terms",
    icon: Store,
    iconColorClass: "text-primary-brand",
  },
  {
    id: "savings-dps",
    label: "Savings & DPS",
    title: "Savings & DPS — Safe weekly & monthly family deposit schemes",
    description:
      "Build long-term household security with disciplined passbook savings, competitive profit rates, and easy withdrawal access.",
    badge: "High Security",
    icon: PiggyBank,
    iconColorClass: "text-emerald-700",
  },
];

const TABS_BN: ServiceTabItem[] = [
  {
    id: "bank-loan",
    label: "ব্যাংক লোন ডেস্ক",
    title: "ব্যাংক লোন ডেস্ক — দ্রুত ও সঠিক এসএমই এবং ব্যক্তিগত ব্যাংক ঋণ সহায়তা",
    description:
      "কাগজপত্র প্রস্তুত, ব্যাংক সমন্বয় ও স্বচ্ছ পরামর্শের মাধ্যমে সদস্য ও উদ্যোক্তাদের আনুষ্ঠানিক ব্যাংক ঋণ প্রাপ্তি সহজ করা হয়।",
    badge: "ডেডিকেটেড ডেস্ক",
    icon: Landmark,
    iconColorClass: "text-deep-brand",
  },
  {
    id: "microfinance",
    label: "ক্ষুদ্রঋণ",
    title: "ক্ষুদ্রঋণ — জামানতবিহীন গ্রামীণ ও শহুরে দলীয় ঋণ সহায়তা",
    description:
      "জমির দলিল ছাড়াই ১৫,০০০ থেকে ১,০০,০০০ টাকা পর্যন্ত ঋণ দিয়ে শুরু করুন। স্বচ্ছ পাসবুকের মাধ্যমে সাপ্তাহিক বা মাসিক কিস্তিতে পরিশোধ করুন।",
    badge: "৩ দিনে অনুমোদন",
    icon: HandCoins,
    iconColorClass: "text-primary-brand",
  },
  {
    id: "jica-skills",
    label: "জাইকা ও দক্ষতা",
    title: "জাইকা ও দক্ষতা — জাপানি ভাষা প্রশিক্ষণ ও কর্মসংস্থান প্রস্তুতি",
    description:
      "দেশ ও বিদেশে কর্মসংস্থানের জন্য JLPT N5–N4 ভাষা শিক্ষা, 5S কর্মক্ষেত্র প্রশিক্ষণ এবং কারিগরি দক্ষতা উন্নয়ন।",
    badge: "JLPT N4 ও প্লেসমেন্ট",
    icon: GraduationCap,
    iconColorClass: "text-primary-brand",
  },
  {
    id: "sme-trade",
    label: "এসএমই ও ব্যবসা",
    title: "এসএমই ও ব্যবসা — প্রসারমাণ দোকান ও ক্ষুদ্র উদ্যোক্তাদের মূলধন সহায়তা",
    description:
      "খুচরা ব্যবসায়ী, কৃষি উপকরণ বিক্রেতা, কর্মশালা ও নারী উদ্যোক্তাদের ব্যবসা সম্প্রসারণে সহজ শর্তে অর্থায়ন।",
    badge: "সহজ শর্ত",
    icon: Store,
    iconColorClass: "text-primary-brand",
  },
  {
    id: "savings-dps",
    label: "সঞ্চয় ও ডিপিএস",
    title: "সঞ্চয় ও ডিপিএস — নিরাপদ সাপ্তাহিক ও মাসিক পারিবারিক সঞ্চয় প্রকল্প",
    description:
      "নিয়মিত পাসবুক সঞ্চয়, আকর্ষণীয় মুনাফা এবং প্রয়োজনে সহজ উত্তোলনের সুবিধাসহ পরিবারের ভবিষ্যৎ সুরক্ষা নিশ্চিত করুন।",
    badge: "সর্বোচ্চ নিরাপত্তা",
    icon: PiggyBank,
    iconColorClass: "text-emerald-700",
  },
];

export function ServiceQuickTabsSection() {
  const { language } = useLanguage();
  const isBn = language === "BN";
  const tabs = isBn ? TABS_BN : TABS_EN;
  const [activeId, setActiveId] = useState<string>(tabs[0].id);

  const activeTab = tabs.find((item) => item.id === activeId) ?? tabs[0];

  return (
    <section
      id="quick-services"
      aria-label={isBn ? "প্রধান সেবাসমূহ" : "Core service highlights"}
      className="bg-light-background py-8 sm:py-10 border-b border-outline-variant"
    >
      <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Tab Selector Row */}
        <div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3"
          role="tablist"
          aria-label={isBn ? "সেবা নির্বাচন করুন" : "Select a service"}
        >
          {tabs.map((tab, index) => {
            const isActive = tab.id === activeTab.id;
            const IconComponent = tab.icon;
            const isLastOddMobile = index === tabs.length - 1;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(tab.id)}
                className={`flex items-center justify-center sm:justify-start gap-2.5 px-4 py-3.5 rounded-xl font-headline text-sm sm:text-[15px] font-bold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-primary-brand ${
                  isLastOddMobile ? "col-span-2 sm:col-span-1" : ""
                } ${
                  isActive
                    ? "bg-deep-brand text-white border-2 border-accent-gold shadow-md"
                    : "bg-white text-deep-brand border border-outline-variant hover:border-primary-brand/40 shadow-xs"
                }`}
              >
                <IconComponent
                  className={`w-5 h-5 shrink-0 ${
                    isActive ? "text-accent-gold" : tab.iconColorClass
                  }`}
                  aria-hidden="true"
                />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Details Card */}
        <div
          role="tabpanel"
          className="mt-3.5 bg-white border border-outline-variant rounded-xl p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="min-w-0">
            <h3 className="font-headline text-base sm:text-lg font-bold text-deep-brand leading-snug">
              {activeTab.title}
            </h3>
            <p className="text-xs sm:text-sm text-body-text mt-1 leading-relaxed">
              {activeTab.description}
            </p>
          </div>

          <span className="inline-flex items-center px-4 py-2 rounded-full bg-light-gold text-on-light-gold text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 self-start sm:self-center">
            {activeTab.badge}
          </span>
        </div>
      </div>
    </section>
  );
}
