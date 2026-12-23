"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

interface ServiceCardItem {
  id: string;
  label: string;
  href: string;
  icon: ReactNode;
}

function BankLoanIcon() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className="w-10 h-10 shrink-0"
      aria-hidden="true"
    >
      <path
        d="M6 15L20 7L34 15H6Z"
        fill="#f5e9c8"
        stroke="#002a77"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="12" r="1.5" fill="#d5a52e" />
      <path
        d="M10 15V29M16.5 15V29M23.5 15V29M30 15V29"
        stroke="#002a77"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M6 29H34M5 33H35"
        stroke="#002a77"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <rect
        x="17.5"
        y="21"
        width="5"
        height="8"
        rx="0.75"
        fill="#d5a52e"
        stroke="#002a77"
        strokeWidth="1.4"
      />
    </svg>
  );
}

function MicrofinanceIcon() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className="w-10 h-10 shrink-0"
      aria-hidden="true"
    >
      <circle
        cx="23"
        cy="13"
        r="7"
        fill="#f5e9c8"
        stroke="#002a77"
        strokeWidth="1.75"
      />
      <path
        d="M23 9.5V16.5M20.5 11.5C20.5 10.67 21.62 10 23 10C24.38 10 25.5 10.67 25.5 11.5C25.5 12.33 24.38 13 23 13C21.62 13 20.5 13.67 20.5 14.5C20.5 15.33 21.62 16 23 16C24.38 16 25.5 15.33 25.5 14.5"
        stroke="#d5a52e"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M6 24H12V33H6V24Z"
        fill="#d5a52e"
        stroke="#002a77"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M12 25.5H19.5C21.5 25.5 22.8 26.8 23.5 28H29.5C31.2 28 32.5 29.2 32.5 30.8C32.5 31.6 31.9 32.3 31 32.6L21.5 35C19.5 35.5 17.4 35.3 15.5 34.4L12 32.8"
        stroke="#002a77"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function JicaLanguageIcon() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className="w-10 h-10 shrink-0"
      aria-hidden="true"
    >
      <path
        d="M5 15L20 8L35 15L20 22L5 15Z"
        fill="#f5e9c8"
        stroke="#002a77"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M11 18V26.5C11 29 15 31.5 20 31.5C25 31.5 29 29 29 26.5V18"
        stroke="#002a77"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M32 16.5V26"
        stroke="#d5a52e"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="32" cy="28" r="2" fill="#d5a52e" stroke="#002a77" strokeWidth="1.3" />
    </svg>
  );
}

function SmeTradeIcon() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className="w-10 h-10 shrink-0"
      aria-hidden="true"
    >
      <path
        d="M7 10H33L35 17C35 19.2 33.2 21 31 21C29.3 21 27.9 19.9 27.3 18.4C26.7 19.9 25.3 21 23.6 21C21.9 21 20.5 19.9 20 18.4C19.5 19.9 18.1 21 16.4 21C14.7 21 13.3 19.9 12.7 18.4C12.1 19.9 10.7 21 9 21C6.8 21 5 19.2 5 17L7 10Z"
        fill="#f5e9c8"
        stroke="#002a77"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M8 21V33H32V21"
        stroke="#002a77"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="15"
        y="24"
        width="10"
        height="9"
        fill="#d5a52e"
        stroke="#002a77"
        strokeWidth="1.5"
      />
      <path
        d="M6 33H34"
        stroke="#002a77"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

function YouthTrainingIcon() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className="w-10 h-10 shrink-0"
      aria-hidden="true"
    >
      <path
        d="M15 12V9.5C15 8.4 15.9 7.5 17 7.5H23C24.1 7.5 25 8.4 25 9.5V12"
        stroke="#002a77"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <rect
        x="6"
        y="12"
        width="28"
        height="21"
        rx="2.5"
        fill="#f5e9c8"
        stroke="#002a77"
        strokeWidth="1.75"
      />
      <path
        d="M6 20.5H34"
        stroke="#002a77"
        strokeWidth="1.75"
      />
      <rect
        x="17"
        y="18"
        width="6"
        height="5"
        rx="1"
        fill="#d5a52e"
        stroke="#002a77"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function WomenEmpowermentIcon() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className="w-10 h-10 shrink-0"
      aria-hidden="true"
    >
      <circle
        cx="16"
        cy="13.5"
        r="4.5"
        fill="#f5e9c8"
        stroke="#002a77"
        strokeWidth="1.75"
      />
      <path
        d="M7.5 31C7.5 25.8 11.3 22 16 22C20.7 22 24.5 25.8 24.5 31"
        fill="#f5e9c8"
        stroke="#002a77"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle
        cx="27.5"
        cy="15.5"
        r="3.5"
        fill="#d5a52e"
        stroke="#002a77"
        strokeWidth="1.6"
      />
      <path
        d="M25 23.2C26.2 22.7 27.5 22.5 28.8 22.7C31.8 23.2 34 25.8 34 29.5"
        stroke="#002a77"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SavingsDpsIcon() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className="w-10 h-10 shrink-0"
      aria-hidden="true"
    >
      <rect
        x="7"
        y="9"
        width="26"
        height="22"
        rx="2.5"
        fill="#f5e9c8"
        stroke="#002a77"
        strokeWidth="1.75"
      />
      <rect
        x="11"
        y="13"
        width="18"
        height="14"
        rx="1.2"
        fill="#ffffff"
        stroke="#002a77"
        strokeWidth="1.5"
      />
      <circle
        cx="20"
        cy="20"
        r="4"
        fill="#d5a52e"
        stroke="#002a77"
        strokeWidth="1.5"
      />
      <path
        d="M11 31V33.5M29 31V33.5"
        stroke="#002a77"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function HealthcareWelfareIcon() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className="w-10 h-10 shrink-0"
      aria-hidden="true"
    >
      <path
        d="M20 33C20 33 7.5 25.2 7.5 16.2C7.5 12.1 10.7 9 14.6 9C17 9 19 10.2 20 12C21 10.2 23 9 25.4 9C29.3 9 32.5 12.1 32.5 16.2C32.5 25.2 20 33 20 33Z"
        fill="#f5e9c8"
        stroke="#002a77"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M20 15.5V23.5M16 19.5H24"
        stroke="#d5a52e"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

const SERVICES_EN: ServiceCardItem[] = [
  {
    id: "bank-loan",
    label: "Bank Loan Desk",
    href: "/finance",
    icon: <BankLoanIcon />,
  },
  {
    id: "microfinance",
    label: "Microfinance & Loans",
    href: "/finance",
    icon: <MicrofinanceIcon />,
  },
  {
    id: "jica-skills",
    label: "JICA & Japanese Language",
    href: "/jica-japanese",
    icon: <JicaLanguageIcon />,
  },
  {
    id: "sme-trade",
    label: "SME & Trade Finance",
    href: "/finance",
    icon: <SmeTradeIcon />,
  },
  {
    id: "youth-training",
    label: "Youth Skill Training",
    href: "/our-project-and-service",
    icon: <YouthTrainingIcon />,
  },
  {
    id: "women-empowerment",
    label: "Women Entrepreneurship",
    href: "/our-project-and-service",
    icon: <WomenEmpowermentIcon />,
  },
  {
    id: "savings-dps",
    label: "Savings & DPS Schemes",
    href: "/finance",
    icon: <SavingsDpsIcon />,
  },
  {
    id: "community-welfare",
    label: "Healthcare & Welfare",
    href: "/our-project-and-service",
    icon: <HealthcareWelfareIcon />,
  },
];

const SERVICES_BN: ServiceCardItem[] = [
  {
    id: "bank-loan",
    label: "ব্যাংক লোন ডেস্ক",
    href: "/finance",
    icon: <BankLoanIcon />,
  },
  {
    id: "microfinance",
    label: "ক্ষুদ্রঋণ কার্যক্রম",
    href: "/finance",
    icon: <MicrofinanceIcon />,
  },
  {
    id: "jica-skills",
    label: "জাইকা ও জাপানি ভাষা",
    href: "/jica-japanese",
    icon: <JicaLanguageIcon />,
  },
  {
    id: "sme-trade",
    label: "এসএমই ও ব্যবসা অর্থায়ন",
    href: "/finance",
    icon: <SmeTradeIcon />,
  },
  {
    id: "youth-training",
    label: "যুব দক্ষতা প্রশিক্ষণ",
    href: "/our-project-and-service",
    icon: <YouthTrainingIcon />,
  },
  {
    id: "women-empowerment",
    label: "নারী উদ্যোক্তা সহায়তা",
    href: "/our-project-and-service",
    icon: <WomenEmpowermentIcon />,
  },
  {
    id: "savings-dps",
    label: "সঞ্চয় ও ডিপিএস",
    href: "/finance",
    icon: <SavingsDpsIcon />,
  },
  {
    id: "community-welfare",
    label: "স্বাস্থ্য ও সমাজকল্যাণ",
    href: "/our-project-and-service",
    icon: <HealthcareWelfareIcon />,
  },
];

export function ServiceQuickTabsSection() {
  const { language } = useLanguage();
  const isBn = language === "BN";
  const items = isBn ? SERVICES_BN : SERVICES_EN;

  return (
    <section
      id="quick-services"
      aria-label={isBn ? "আমাদের সেবাসমূহ" : "Our Services"}
      className="relative z-20 bg-white pb-10 sm:pb-14 lg:pb-16 border-b border-outline-variant/60"
    >
      <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Desktop Left Column */}
          <div className="hidden lg:flex lg:col-span-4 flex-col items-start pt-10 xl:pt-12">
            <span className="font-label text-xs font-bold uppercase tracking-[0.18em] text-accent-gold">
              {isBn ? "সেবাসমূহ" : "SERVICES"}
            </span>
            <h2 className="font-display text-3xl xl:text-[34px] leading-tight font-bold text-deep-brand mt-2">
              {isBn ? "আর্থিক সমাধান ও সেবাসমূহ" : "Financial Solutions & Services"}
            </h2>
            <p className="font-body text-sm text-body-text mt-3 leading-relaxed">
              {isBn
                ? "আরএমকেএস বাংলাদেশ জুড়ে ব্যক্তি, উদ্যোক্তা ও জনগোষ্ঠীর ক্ষমতায়নে সহজলভ্য আর্থিক সেবা, ক্ষুদ্রঋণ, ব্যাংকিং সহায়তা এবং উন্নয়নমূলক সুযোগ প্রদান করে আসছে।"
                : "RMKS provides accessible financial services, microfinance, banking support and development opportunities to empower individuals, entrepreneurs and communities across Bangladesh."}
            </p>
            <Link
              href="/our-project-and-service"
              className="mt-6 inline-flex items-center justify-center px-7 py-3 rounded-full bg-accent-gold text-on-accent-gold font-label text-sm font-bold shadow-[0_6px_18px_rgba(213,165,46,0.32)] hover:bg-light-gold transition-all duration-150"
            >
              {isBn ? "আরও জানুন" : "Discover More"}
            </Link>
          </div>

          {/* Right Column (Desktop) / Full Width Overlapping Grid (Mobile) */}
          <div className="lg:col-span-8 -mt-10 sm:-mt-14 lg:-mt-20">
            <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:gap-5">
              {items.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className="group bg-white border border-outline-variant/70 rounded-md shadow-[0_8px_24px_rgba(0,42,119,0.08)] hover:shadow-[0_12px_30px_rgba(0,42,119,0.14)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col sm:flex-row items-center justify-center sm:justify-start text-center sm:text-left gap-2.5 sm:gap-4 px-3.5 py-5 sm:px-5 sm:py-5 lg:px-6 lg:py-6"
                >
                  <span className="transition-transform duration-200 group-hover:scale-105">
                    {item.icon}
                  </span>
                  <span className="font-headline text-xs sm:text-sm lg:text-[15px] font-bold text-deep-brand leading-snug group-hover:text-primary-brand transition-colors duration-200">
                    {item.label}
                  </span>
                </Link>
              ))}
            </div>

            {/* Mobile Centered CTA Button */}
            <div className="mt-7 flex justify-center lg:hidden">
              <Link
                href="/our-project-and-service"
                className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-accent-gold text-on-accent-gold font-label text-sm font-bold shadow-[0_6px_18px_rgba(213,165,46,0.32)] hover:bg-light-gold transition-all duration-150"
              >
                {isBn ? "আরও জানুন" : "Discover More"}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
