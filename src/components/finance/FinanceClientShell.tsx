"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ArrowRight, CheckCircle2, Phone, X } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LoanDirectorySection } from "@/components/finance/LoanDirectorySection";
import { LoanEmiCalculatorSection } from "@/components/finance/LoanEmiCalculatorSection";
import { SplitTitle } from "@/components/ui/SplitTitle";
import { useLanguage } from "@/context/LanguageContext";
import type { NavItem, SiteSettings } from "@/types/rmks";
import "./finance-theme.css";

interface FinanceClientShellProps {
  enSettings: SiteSettings;
  enNavigation: NavItem[];
  bnSettings: SiteSettings;
  bnNavigation: NavItem[];
}

interface DocItem {
  codeEn: string;
  codeBn: string;
  titleEn: string;
  titleBn: string;
  icon: ReactNode;
}

interface DocCategory {
  id: string;
  titleEn: string;
  titleBn: string;
  subtitleEn: string;
  subtitleBn: string;
  tabIcon: ReactNode;
  panelIcon: ReactNode;
  items: DocItem[];
}

function toBanglaDigits(value: number | string): string {
  const digits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(value).replace(/\d/g, (d) => digits[Number(d)]);
}

const DOC_ICON_ID = (
  <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none">
    <rect x="3" y="5" width="22" height="18" rx="3" fill="#003C92" />
    <circle cx="9.5" cy="12.5" r="2.5" fill="#F0DB3F" />
    <path d="M5.5 19C5.5 17 7.3 15.5 9.5 15.5C11.7 15.5 13.5 17 13.5 19" fill="#F0DB3F" />
    <rect x="15.5" y="10.5" width="6.5" height="2" rx="1" fill="#FFFFFF" />
    <rect x="15.5" y="14.5" width="4.5" height="2" rx="1" fill="#FFFFFF" />
  </svg>
);

const DOC_ICON_PHOTO = (
  <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none">
    <rect x="5" y="4" width="18" height="20" rx="2.5" fill="#003C92" />
    <circle cx="14" cy="11.5" r="3" fill="#F0DB3F" />
    <path d="M9 19.5C9 17 11.2 15.5 14 15.5C16.8 15.5 19 17 19 19.5" fill="#F0DB3F" />
  </svg>
);

const DOC_ICON_BADGE = (
  <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none">
    <rect x="5" y="7" width="18" height="16" rx="2.5" fill="#003C92" />
    <rect x="11" y="3.5" width="6" height="5" rx="1.2" fill="#F0DB3F" />
    <rect x="8.5" y="13" width="11" height="2" rx="1" fill="#FFFFFF" />
    <rect x="8.5" y="17" width="7" height="2" rx="1" fill="#F0DB3F" />
  </svg>
);

const DOC_ICON_DOCUMENT = (
  <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none">
    <path d="M6 4H17L22 9V24H6V4Z" fill="#003C92" />
    <path d="M17 4V9H22" fill="#F0DB3F" />
    <rect x="9.5" y="13" width="9" height="2" rx="1" fill="#FFFFFF" />
    <rect x="9.5" y="17" width="6" height="2" rx="1" fill="#F0DB3F" />
  </svg>
);

const DOC_ICON_STATEMENT = (
  <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none">
    <rect x="4" y="5" width="20" height="18" rx="2.5" fill="#003C92" />
    <rect x="8" y="14" width="3" height="5" rx="1" fill="#F0DB3F" />
    <rect x="12.5" y="11" width="3" height="8" rx="1" fill="#FFFFFF" />
    <rect x="17" y="9" width="3" height="10" rx="1" fill="#F0DB3F" />
  </svg>
);

const DOC_ICON_LOCATION = (
  <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none">
    <path
      d="M14 4C9.6 4 6 7.5 6 11.8C6 17.5 14 24 14 24C14 24 22 17.5 22 11.8C22 7.5 18.4 4 14 4Z"
      fill="#003C92"
    />
    <circle cx="14" cy="11.5" r="3.5" fill="#F0DB3F" />
  </svg>
);

const DOC_ICON_SEAL = (
  <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none">
    <circle cx="14" cy="14" r="10" fill="#003C92" />
    <circle cx="14" cy="14" r="5" fill="#F0DB3F" />
    <path
      d="M12 14L13.5 15.5L16.5 12.5"
      stroke="#08213E"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const DOC_CHECKLIST_CATEGORIES: DocCategory[] = [
  {
    id: "personal",
    titleEn: "Personal & Salary Loan",
    titleBn: "পার্সোনাল ও স্যালারি লোন",
    subtitleEn: "Identity, employment & income verification",
    subtitleBn: "পরিচয়, কর্মসংস্থান ও আয় যাচাইকরণ",
    tabIcon: (
      <svg className="w-6 h-6" viewBox="0 0 32 32" fill="none">
        <rect x="4" y="6" width="24" height="20" rx="3" fill="#08213E" />
        <circle cx="11.5" cy="14" r="3" fill="#F0DB3F" />
        <path d="M7 22C7 19.8 9 18 11.5 18C14 18 16 19.8 16 22" fill="#F0DB3F" />
        <rect x="18" y="12" width="7" height="2" rx="1" fill="#FFFFFF" />
        <rect x="18" y="16" width="5" height="2" rx="1" fill="#FFFFFF" />
      </svg>
    ),
    panelIcon: (
      <svg className="w-10 h-10" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="4" y="6" width="24" height="20" rx="3" fill="#003C92" />
        <circle cx="11.5" cy="14" r="3" fill="#F0DB3F" />
        <path d="M7 22C7 19.8 9 18 11.5 18C14 18 16 19.8 16 22" fill="#F0DB3F" />
        <rect x="18" y="12" width="7" height="2" rx="1" fill="#FFFFFF" />
        <rect x="18" y="16" width="5" height="2" rx="1" fill="#FFFFFF" />
      </svg>
    ),
    items: [
      {
        codeEn: "DOC 01",
        codeBn: "নথি ০১",
        titleEn: "National ID Card (NID)",
        titleBn: "জাতীয় পরিচয়পত্র (এনআইডি)",
        icon: DOC_ICON_ID,
      },
      {
        codeEn: "DOC 02",
        codeBn: "নথি ০২",
        titleEn: "Passport-size photographs",
        titleBn: "পাসপোর্ট সাইজের ছবি",
        icon: DOC_ICON_PHOTO,
      },
      {
        codeEn: "DOC 03",
        codeBn: "নথি ০৩",
        titleEn: "Employment ID Card",
        titleBn: "চাকরির পরিচয়পত্র (এমপ্লয়মেন্ট আইডি)",
        icon: DOC_ICON_BADGE,
      },
      {
        codeEn: "DOC 04",
        codeBn: "নথি ০৪",
        titleEn: "Salary Certificate & recent pay slips",
        titleBn: "স্যালারি সার্টিফিকেট ও সাম্প্রতিক পে-স্লিপ",
        icon: DOC_ICON_DOCUMENT,
      },
      {
        codeEn: "DOC 05",
        codeBn: "নথি ০৫",
        titleEn: "6–12 months Bank Statement (per bank requirement)",
        titleBn: "৬–১২ মাসের ব্যাংক স্টেটমেন্ট (ব্যাংকের চাহিদা অনুযায়ী)",
        icon: DOC_ICON_STATEMENT,
      },
      {
        codeEn: "DOC 06",
        codeBn: "নথি ০৬",
        titleEn: "Proof of current address",
        titleBn: "বর্তমান ঠিকানার প্রমাণপত্র",
        icon: DOC_ICON_LOCATION,
      },
    ],
  },
  {
    id: "home",
    titleEn: "Home Loan",
    titleBn: "হোম লোন",
    subtitleEn: "Identity, tax, property deed & income records",
    subtitleBn: "পরিচয়, আয়কর, জমির দলিল ও আয়ের প্রমাণপত্র",
    tabIcon: (
      <svg className="w-6 h-6" viewBox="0 0 32 32" fill="none">
        <path d="M16 4L4 14H8V26H24V14H28L16 4Z" fill="#0D52BD" />
        <rect x="13.5" y="17" width="5" height="9" rx="1" fill="#F0DB3F" />
        <rect x="10" y="12" width="3.5" height="3.5" rx="0.6" fill="#FFFFFF" />
        <rect x="18.5" y="12" width="3.5" height="3.5" rx="0.6" fill="#FFFFFF" />
      </svg>
    ),
    panelIcon: (
      <svg className="w-10 h-10" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M16 4L4 14H8V26H24V14H28L16 4Z" fill="#003C92" />
        <rect x="13.5" y="17" width="5" height="9" rx="1" fill="#F0DB3F" />
        <rect x="10" y="12" width="3.5" height="3.5" rx="0.6" fill="#FFFFFF" />
        <rect x="18.5" y="12" width="3.5" height="3.5" rx="0.6" fill="#FFFFFF" />
      </svg>
    ),
    items: [
      {
        codeEn: "DOC 01",
        codeBn: "নথি ০১",
        titleEn: "Applicant & Co-applicant NID",
        titleBn: "আবেদনকারী ও সহ-আবেদনকারীর এনআইডি",
        icon: DOC_ICON_ID,
      },
      {
        codeEn: "DOC 02",
        codeBn: "নথি ০২",
        titleEn: "TIN Certificate & Tax Return",
        titleBn: "টিআইএন সনদ ও আয়কর রিটার্ন",
        icon: DOC_ICON_DOCUMENT,
      },
      {
        codeEn: "DOC 03",
        codeBn: "নথি ০৩",
        titleEn: "Title Deed, Mutation & Khatiyan",
        titleBn: "মূল দলিল, নামজারি (মিউটেশন) ও খতিয়ান",
        icon: (
          <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none">
            <path d="M14 4L4 12H7V23H21V12H24L14 4Z" fill="#003C92" />
            <rect x="11.5" y="15" width="5" height="8" rx="1" fill="#F0DB3F" />
          </svg>
        ),
      },
      {
        codeEn: "DOC 04",
        codeBn: "নথি ০৪",
        titleEn: "Approved Building Plan (RAJUK / Pourashava)",
        titleBn: "অনুমোদিত ভবন নকশা (রাজউক / পৌরসভা)",
        icon: (
          <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none">
            <rect x="4" y="5" width="20" height="18" rx="2" fill="#003C92" />
            <rect x="7" y="8" width="14" height="12" stroke="#F0DB3F" strokeWidth="1.6" />
            <line x1="14" y1="8" x2="14" y2="20" stroke="#FFFFFF" strokeWidth="1.4" />
            <line x1="7" y1="14" x2="21" y2="14" stroke="#FFFFFF" strokeWidth="1.4" />
          </svg>
        ),
      },
      {
        codeEn: "DOC 05",
        codeBn: "নথি ০৫",
        titleEn: "12 months Bank Statement",
        titleBn: "১২ মাসের ব্যাংক স্টেটমেন্ট",
        icon: DOC_ICON_STATEMENT,
      },
      {
        codeEn: "DOC 06",
        codeBn: "নথি ০৬",
        titleEn: "Income Proof (Salary / Business)",
        titleBn: "আয়ের প্রমাণপত্র (চাকরি / ব্যবসা)",
        icon: DOC_ICON_SEAL,
      },
    ],
  },
  {
    id: "sme",
    titleEn: "SME & Business Loan",
    titleBn: "এসএমই ও বিজনেস লোন",
    subtitleEn: "Trade license, financial & premises papers",
    subtitleBn: "ট্রেড লাইসেন্স, আর্থিক বিবরণী ও প্রতিষ্ঠানের নথি",
    tabIcon: (
      <svg className="w-6 h-6" viewBox="0 0 32 32" fill="none">
        <rect x="4" y="9" width="24" height="17" rx="2.5" fill="#0D52BD" />
        <path
          d="M11 9V7C11 5.9 11.9 5 13 5H19C20.1 5 21 5.9 21 7V9"
          stroke="#B8CBE0"
          strokeWidth="2.2"
        />
        <rect x="4" y="15" width="24" height="2.5" fill="#F0DB3F" />
        <rect x="14" y="14" width="4" height="5" rx="1" fill="#FFFFFF" />
      </svg>
    ),
    panelIcon: (
      <svg className="w-10 h-10" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="4" y="9" width="24" height="17" rx="2.5" fill="#003C92" />
        <path
          d="M11 9V7C11 5.9 11.9 5 13 5H19C20.1 5 21 5.9 21 7V9"
          stroke="#003C92"
          strokeWidth="2.2"
        />
        <rect x="4" y="15" width="24" height="2.5" fill="#F0DB3F" />
        <rect x="14" y="14" width="4" height="5" rx="1" fill="#FFFFFF" />
      </svg>
    ),
    items: [
      {
        codeEn: "DOC 01",
        codeBn: "নথি ০১",
        titleEn: "Valid Trade License (last 2–3 years)",
        titleBn: "বৈধ ট্রেড লাইসেন্স (সর্বশেষ ২–৩ বছরের)",
        icon: DOC_ICON_DOCUMENT,
      },
      {
        codeEn: "DOC 02",
        codeBn: "নথি ০২",
        titleEn: "Owner & Guarantor NID",
        titleBn: "মালিক ও জামিনদারের এনআইডি",
        icon: DOC_ICON_ID,
      },
      {
        codeEn: "DOC 03",
        codeBn: "নথি ০৩",
        titleEn: "12 months Business Bank Statement",
        titleBn: "১২ মাসের ব্যবসায়িক ব্যাংক স্টেটমেন্ট",
        icon: DOC_ICON_STATEMENT,
      },
      {
        codeEn: "DOC 04",
        codeBn: "নথি ০৪",
        titleEn: "TIN Certificate & VAT Registration (if applicable)",
        titleBn: "টিআইএন সনদ ও ভ্যাট নিবন্ধন (প্রযোজ্য ক্ষেত্রে)",
        icon: DOC_ICON_SEAL,
      },
      {
        codeEn: "DOC 05",
        codeBn: "নথি ০৫",
        titleEn: "Shop / Office Tenancy Agreement",
        titleBn: "দোকান / অফিসের ভাড়া চুক্তিপত্র",
        icon: (
          <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none">
            <path d="M5 11L7 5H21L23 11H5Z" fill="#F0DB3F" />
            <rect x="6" y="11" width="16" height="12" rx="1.5" fill="#003C92" />
            <rect x="11" y="15" width="6" height="8" fill="#FFFFFF" />
          </svg>
        ),
      },
      {
        codeEn: "DOC 06",
        codeBn: "নথি ০৬",
        titleEn: "Stock & Sales Ledger Summary",
        titleBn: "মজুদ (স্টক) ও বিক্রয় হিসাবের সারসংক্ষেপ",
        icon: (
          <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none">
            <rect x="5" y="4" width="18" height="20" rx="2" fill="#003C92" />
            <rect x="8.5" y="9" width="11" height="2" rx="1" fill="#F0DB3F" />
            <rect x="8.5" y="13.5" width="11" height="2" rx="1" fill="#FFFFFF" />
            <rect x="8.5" y="18" width="7" height="2" rx="1" fill="#FFFFFF" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "car",
    titleEn: "Car Loan",
    titleBn: "কার লোন",
    subtitleEn: "Identity, dealer quotation & income proof",
    subtitleBn: "পরিচয়, ডিলার কোটেশন ও আয়ের প্রমাণপত্র",
    tabIcon: (
      <svg className="w-6 h-6" viewBox="0 0 32 32" fill="none">
        <path
          d="M7 14L9.5 8.5C10 7.5 11 7 12.2 7H19.8C21 7 22 7.5 22.5 8.5L25 14H7Z"
          fill="#B8CBE0"
        />
        <rect x="4" y="14" width="24" height="8.5" rx="2.5" fill="#0D52BD" />
        <circle cx="9" cy="18.2" r="1.8" fill="#F0DB3F" />
        <circle cx="23" cy="18.2" r="1.8" fill="#F0DB3F" />
      </svg>
    ),
    panelIcon: (
      <svg className="w-10 h-10" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path
          d="M7 14L9.5 8.5C10 7.5 11 7 12.2 7H19.8C21 7 22 7.5 22.5 8.5L25 14H7Z"
          fill="#0D52BD"
        />
        <rect x="4" y="14" width="24" height="8.5" rx="2.5" fill="#003C92" />
        <circle cx="9" cy="18.2" r="1.8" fill="#F0DB3F" />
        <circle cx="23" cy="18.2" r="1.8" fill="#F0DB3F" />
        <rect x="7" y="22.5" width="3.5" height="2.5" rx="0.8" fill="#08213E" />
        <rect x="21.5" y="22.5" width="3.5" height="2.5" rx="0.8" fill="#08213E" />
      </svg>
    ),
    items: [
      {
        codeEn: "DOC 01",
        codeBn: "নথি ০১",
        titleEn: "National ID Card (NID) & TIN",
        titleBn: "জাতীয় পরিচয়পত্র (এনআইডি) ও টিআইএন",
        icon: DOC_ICON_ID,
      },
      {
        codeEn: "DOC 02",
        codeBn: "নথি ০২",
        titleEn: "Vehicle Price Quotation from Dealer",
        titleBn: "ডিলার থেকে গাড়ির মূল্য কোটেশন",
        icon: DOC_ICON_DOCUMENT,
      },
      {
        codeEn: "DOC 03",
        codeBn: "নথি ০৩",
        titleEn: "Salary Certificate or Trade License",
        titleBn: "স্যালারি সার্টিফিকেট অথবা ট্রেড লাইসেন্স",
        icon: DOC_ICON_BADGE,
      },
      {
        codeEn: "DOC 04",
        codeBn: "নথি ০৪",
        titleEn: "6–12 months Bank Statement",
        titleBn: "৬–১২ মাসের ব্যাংক স্টেটমেন্ট",
        icon: DOC_ICON_STATEMENT,
      },
      {
        codeEn: "DOC 05",
        codeBn: "নথি ০৫",
        titleEn: "Utility Bill Copy (Current Address)",
        titleBn: "ইউটিলিটি বিলের কপি (বর্তমান ঠিকানা)",
        icon: DOC_ICON_LOCATION,
      },
    ],
  },
  {
    id: "agri",
    titleEn: "Agriculture Loan",
    titleBn: "কৃষি লোন",
    subtitleEn: "Farmer ID, land & local verification papers",
    subtitleBn: "কৃষক কার্ড, জমির কাগজপত্র ও স্থানীয় প্রত্যয়ন",
    tabIcon: (
      <svg className="w-6 h-6" viewBox="0 0 32 32" fill="none">
        <path d="M16 26V13" stroke="#B8CBE0" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M16 15C16 9.5 21 6 26 6C26 11.5 21.5 15 16 15Z" fill="#0D52BD" />
        <path d="M16 18C16 13 11.5 9.5 6.5 9.5C6.5 14.5 10.5 18 16 18Z" fill="#F0DB3F" />
      </svg>
    ),
    panelIcon: (
      <svg className="w-10 h-10" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M16 26V13" stroke="#003C92" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M16 15C16 9.5 21 6 26 6C26 11.5 21.5 15 16 15Z" fill="#003C92" />
        <path d="M16 18C16 13 11.5 9.5 6.5 9.5C6.5 14.5 10.5 18 16 18Z" fill="#F0DB3F" />
        <rect x="8" y="25" width="16" height="2.5" rx="1.25" fill="#0D52BD" />
      </svg>
    ),
    items: [
      {
        codeEn: "DOC 01",
        codeBn: "নথি ০১",
        titleEn: "National ID Card (NID)",
        titleBn: "জাতীয় পরিচয়পত্র (এনআইডি)",
        icon: DOC_ICON_ID,
      },
      {
        codeEn: "DOC 02",
        codeBn: "নথি ০২",
        titleEn: "Krishi Card (if available)",
        titleBn: "কৃষি কার্ড (যদি থাকে)",
        icon: (
          <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none">
            <path d="M14 23V12" stroke="#003C92" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M14 14C14 9.5 18 6.5 22.5 6.5C22.5 11 18.8 14 14 14Z" fill="#003C92" />
            <path d="M14 16.5C14 12.2 10.2 9.2 6 9.2C6 13.5 9.5 16.5 14 16.5Z" fill="#F0DB3F" />
          </svg>
        ),
      },
      {
        codeEn: "DOC 03",
        codeBn: "নথি ০৩",
        titleEn: "Land Ownership or Lease Papers",
        titleBn: "জমির মালিকানা বা বর্গা/লিজ চুক্তির কাগজপত্র",
        icon: DOC_ICON_DOCUMENT,
      },
      {
        codeEn: "DOC 04",
        codeBn: "নথি ০৪",
        titleEn: "Local Chairman / Union Certificate",
        titleBn: "স্থানীয় চেয়ারম্যান / ইউনিয়ন পরিষদের প্রত্যয়নপত্র",
        icon: DOC_ICON_SEAL,
      },
    ],
  },
  {
    id: "expatriate",
    titleEn: "Expatriate Loan",
    titleBn: "প্রবাসী লোন",
    subtitleEn: "Passport, BMET clearance & remittance records",
    subtitleBn: "পাসপোর্ট, বিএমইটি ছাড়পত্র ও রেমিট্যান্সের তথ্য",
    tabIcon: (
      <svg className="w-6 h-6" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="11" fill="#0D52BD" />
        <ellipse cx="16" cy="16" rx="5.5" ry="11" stroke="#F0DB3F" strokeWidth="1.6" />
        <line x1="5" y1="16" x2="27" y2="16" stroke="#FFFFFF" strokeWidth="1.5" />
        <circle cx="22.5" cy="9.5" r="3" fill="#F0DB3F" />
      </svg>
    ),
    panelIcon: (
      <svg className="w-10 h-10" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <circle cx="16" cy="16" r="11" fill="#003C92" />
        <ellipse cx="16" cy="16" rx="5.5" ry="11" stroke="#F0DB3F" strokeWidth="1.6" />
        <line x1="5" y1="16" x2="27" y2="16" stroke="#FFFFFF" strokeWidth="1.5" />
        <circle cx="22.5" cy="9.5" r="3" fill="#F0DB3F" />
      </svg>
    ),
    items: [
      {
        codeEn: "DOC 01",
        codeBn: "নথি ০১",
        titleEn: "Valid Passport & Visa Copy",
        titleBn: "বৈধ পাসপোর্ট ও ভিসার কপি",
        icon: (
          <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none">
            <rect x="6" y="4" width="16" height="20" rx="2.5" fill="#003C92" />
            <circle cx="14" cy="12" r="4" fill="#F0DB3F" />
            <rect x="9.5" y="18.5" width="9" height="2" rx="1" fill="#FFFFFF" />
          </svg>
        ),
      },
      {
        codeEn: "DOC 02",
        codeBn: "নথি ০২",
        titleEn: "BMET Smart Card / Clearance",
        titleBn: "বিএমইটি স্মার্ট কার্ড / ছাড়পত্র",
        icon: DOC_ICON_ID,
      },
      {
        codeEn: "DOC 03",
        codeBn: "নথি ০৩",
        titleEn: "Job Contract / Work Permit",
        titleBn: "চাকরির চুক্তিপত্র / ওয়ার্ক পারমিট",
        icon: DOC_ICON_DOCUMENT,
      },
      {
        codeEn: "DOC 04",
        codeBn: "নথি ০৪",
        titleEn: "Applicant & Local Guarantor NID",
        titleBn: "আবেদনকারী ও স্থানীয় জামিনদারের এনআইডি",
        icon: DOC_ICON_SEAL,
      },
      {
        codeEn: "DOC 05",
        codeBn: "নথি ০৫",
        titleEn: "Remittance / Bank Account Record",
        titleBn: "রেমিট্যান্স / ব্যাংক হিসাবের বিবরণী",
        icon: DOC_ICON_STATEMENT,
      },
    ],
  },
];

interface HeroCardItem {
  src: string;
  alt: string;
  eyebrow: string;
  title: string;
  objectPos: string;
}

function MobileHeroCarousel({
  cards,
  isBn,
}: {
  cards: HeroCardItem[];
  isBn: boolean;
}) {
  const [activeSlide, setActiveSlide] = useState<number>(0);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % cards.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [cards.length]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || track.offsetParent === null) return;
    const card = track.children[activeSlide] as HTMLElement | undefined;
    if (!card) return;
    track.scrollTo({
      left: Math.max(0, card.offsetLeft - 16),
      behavior: "smooth",
    });
  }, [activeSlide]);

  return (
    <div className="bg-light-surface-container-lowest pt-4 pb-5 border-b-2 border-gold flex flex-col gap-3.5">
      <div
        ref={trackRef}
        className="relative flex gap-3.5 overflow-x-auto snap-x snap-mandatory px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {cards.map((card) => (
          <figure
            key={card.eyebrow}
            className="shrink-0 w-[82%] sm:w-[58%] snap-start rounded-xl overflow-hidden border border-light-outline-variant bg-white shadow-md flex flex-col"
          >
            <div className="h-44 overflow-hidden relative bg-navy-deep">
              <img
                src={card.src}
                alt={card.alt}
                className={`w-full h-full object-cover ${card.objectPos}`}
              />
            </div>
            <figcaption className="p-3.5 border-t-2 border-gold bg-white flex flex-col gap-0.5">
              <span
                data-design-text-token="label-sm"
                className="font-mono text-[11px] font-bold tracking-wider text-light-primary uppercase block"
              >
                {card.eyebrow}
              </span>
              <span
                data-design-text-token="title-md"
                className="font-title text-base font-bold text-navy leading-snug"
              >
                {card.title}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Pagination Dots */}
      <div
        className="flex items-center justify-center gap-1.5"
        role="tablist"
        aria-label={isBn ? "হিরো স্লাইড ইন্ডিকেটর" : "Hero slide indicators"}
      >
        {cards.map((card, idx) => {
          const isActive = idx === activeSlide;
          return (
            <button
              key={card.eyebrow}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`${isBn ? "স্লাইড" : "Slide"} ${idx + 1}`}
              onClick={() => setActiveSlide(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                isActive ? "w-6 bg-navy" : "w-1.5 bg-[#C4C6D3]"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}

export function FinanceClientShell({
  enSettings,
  enNavigation,
  bnSettings,
  bnNavigation,
}: FinanceClientShellProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";
  const settings = isBn ? bnSettings : enSettings;
  const navigation = isBn ? bnNavigation : enNavigation;

  const [activeDocTab, setActiveDocTab] = useState<string>("personal");

  const heroPillars = [
    isBn ? "সঠিক লোন নির্বাচন ও সমন্বয়" : "Right Loan Matching",
    isBn ? "নথিপত্র ও ফাইল প্রস্তুতি" : "Document Preparation",
    isBn ? "স্বচ্ছ ব্যাংক সমন্বয়" : "Transparent Bank Coordination",
  ];

  const heroCards: HeroCardItem[] = [
    {
      src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/finance/big-loan-corporate.jpg`,
      alt: isBn
        ? "বৃহৎ কর্পোরেট ও শিল্প অর্থায়ন নিয়ে ব্যাংকিং পরামর্শদাতা ও নির্বাহীদের পর্যালোচনা"
        : "Corporate executives and banking advisors reviewing large industrial and syndicate loan files",
      eyebrow: isBn ? "০১ · কর্পোরেট ও সিন্ডিকেট" : "01 · Corporate & Syndicate",
      title: isBn ? "কর্পোরেট ও শিল্প অর্থায়ন" : "Corporate & Industrial Loans",
      objectPos: "object-top",
    },
    {
      src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/projects/bank_loan_project.png`,
      alt: isBn
        ? "বাণিজ্যিক ও এসএমই ঋণের আবেদনপত্র নিয়ে ব্যাংকিং পরামর্শদাতার সাথে আলোচনা"
        : "Banking advisor consulting with business applicants on commercial and SME loan files",
      eyebrow: isBn ? "০২ · সকল ব্যাংক সমন্বয়" : "02 · All Bank Advisory",
      title: isBn ? "বাণিজ্যিক ও এসএমই অর্থায়ন" : "Commercial & SME Financing",
      objectPos: "object-top",
    },
    {
      src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/news/eco-housing-park.jpg`,
      alt: isBn
        ? "আধুনিক আবাসন ও বাণিজ্যিক রিয়েল এস্টেট প্রকল্প অর্থায়ন"
        : "Modern residential and commercial real estate development financing",
      eyebrow: isBn ? "০৩ · প্রপার্টি ও প্রজেক্ট" : "03 · Property & Project",
      title: isBn ? "হোম ও রিয়েল এস্টেট লোন" : "Home & Real Estate Loans",
      objectPos: "object-center",
    },
    {
      src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/finance/hero-slide-1.png`,
      alt: isBn
        ? "আরএমকেএস-এর মাধ্যমে ক্ষুদ্রঋণ ও সঞ্চয় সহায়তা"
        : "Microfinance loan and savings support through RMKS",
      eyebrow: isBn ? "০৪ · মাইক্রোফাইন্যান্স" : "04 · Microfinance",
      title: isBn ? "মাইক্রোফাইন্যান্স লোন" : "Microfinance Loans",
      objectPos: "object-top",
    },
  ];
  const [isInquiryOpen, setIsInquiryOpen] = useState<boolean>(false);
  const [isInquirySubmitted, setIsInquirySubmitted] = useState<boolean>(false);

  const docTabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isInquiryOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isInquiryOpen]);

  const selectDocTab = (tabId: string, index: number) => {
    setActiveDocTab(tabId);
    docTabRefs.current[index]?.scrollIntoView({
      block: "nearest",
      inline: "nearest",
    });
  };

  const handleDocTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = DOC_CHECKLIST_CATEGORIES.length;
    let nextIndex: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      nextIndex = (index + 1) % count;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      nextIndex = (index - 1 + count) % count;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      const nextCat = DOC_CHECKLIST_CATEGORIES[nextIndex];
      selectDocTab(nextCat.id, nextIndex);
      docTabRefs.current[nextIndex]?.focus();
    }
  };

  const steps = [
    {
      badge: isBn ? "ধাপ ০১" : "Step 01",
      title: isBn ? "আপনার প্রয়োজন যাচাই করুন" : "Assess Your Need",
      desc: isBn
        ? "আমাদের ব্যাংকিং ডেস্কের সাথে আপনার ঋণের উদ্দেশ্য, আয়ের ধরন এবং পরিশোধের সক্ষমতা শেয়ার করুন।"
        : "Share your loan purpose, income profile, and repayment capacity with our banking desk.",
      wrapperClass:
        "w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 sm:px-gutter-lg sm:py-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4 relative z-10",
      iconBoxClass:
        "w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-light-primary-soft border border-light-outline-variant flex items-center justify-center shrink-0",
      badgeClass: "font-mono text-label-sm uppercase tracking-wider text-light-primary tabular-nums",
      titleClass: "font-title text-headline-sm text-light-on-surface",
      descClass: "font-body text-body-md text-light-on-surface-variant md:text-right max-w-md text-pretty",
      icon: (
        <svg className="w-7 h-7 sm:w-8 sm:h-8" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="6" y="4" width="20" height="24" rx="3" fill="#003C92" />
          <rect x="11" y="2" width="10" height="4" rx="2" fill="#F0DB3F" />
          <rect x="10" y="11" width="12" height="2.2" rx="1.1" fill="#FFFFFF" />
          <rect x="10" y="16" width="8" height="2.2" rx="1.1" fill="#FFFFFF" />
          <circle cx="22" cy="22" r="5" fill="#F0DB3F" />
          <path
            d="M20 22L21.4 23.4L24.2 20.6"
            stroke="#08213E"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      badge: isBn ? "ধাপ ০২" : "Step 02",
      title: isBn ? "সঠিক ব্যাংক নির্বাচন করুন" : "Match the Right Bank",
      desc: isBn
        ? "আপনার যোগ্যতার ভিত্তিতে বিভিন্ন ব্যাংকের উপযুক্ত ঋণ পণ্যগুলো বুঝতে আমরা সহায়তা করি।"
        : "We help you understand suitable loan products across different banks based on your eligibility.",
      wrapperClass:
        "w-full lg:w-11/12 bg-light-primary-soft border border-light-outline-variant rounded-lg p-4 sm:px-gutter-lg sm:py-5 shadow-sm -mt-1 flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4 relative z-20",
      iconBoxClass:
        "w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-center shrink-0",
      badgeClass: "font-mono text-label-sm uppercase tracking-wider text-light-primary tabular-nums",
      titleClass: "font-title text-headline-sm text-light-on-primary-soft",
      descClass: "font-body text-body-md text-light-on-primary-soft md:text-right max-w-md text-pretty",
      icon: (
        <svg className="w-7 h-7 sm:w-8 sm:h-8" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M16 4L4 10.5V13H28V10.5L16 4Z" fill="#003C92" />
          <circle cx="16" cy="9" r="1.8" fill="#F0DB3F" />
          <rect x="7" y="14.5" width="3" height="9.5" rx="0.8" fill="#0D52BD" />
          <rect x="14.5" y="14.5" width="3" height="9.5" rx="0.8" fill="#0D52BD" />
          <rect x="22" y="14.5" width="3" height="9.5" rx="0.8" fill="#0D52BD" />
          <rect x="4" y="25" width="24" height="3" rx="1.2" fill="#003C92" />
          <rect x="6" y="25" width="20" height="1" fill="#F0DB3F" />
        </svg>
      ),
    },
    {
      badge: isBn ? "ধাপ ০৩" : "Step 03",
      title: isBn ? "আপনার ফাইল প্রস্তুত করুন" : "Prepare Your File",
      desc: isBn
        ? "এনআইডি, আয়ের প্রমাণপত্র, ব্যাংক স্টেটমেন্ট এবং সম্পত্তি বা ব্যবসার কাগজপত্র নির্ভুলভাবে গুছিয়ে নিন।"
        : "Organize NID, income proof, bank statements, and property or business papers accurately.",
      wrapperClass:
        "w-full lg:w-10/12 bg-light-primary text-light-on-primary rounded-lg p-4 sm:px-gutter-lg sm:py-5 shadow-md -mt-1 flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4 relative z-30",
      iconBoxClass:
        "w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-light-primary-container flex items-center justify-center shrink-0",
      badgeClass: "font-mono text-label-sm uppercase tracking-wider text-gold tabular-nums",
      titleClass: "font-title text-headline-sm text-light-on-primary",
      descClass: "font-body text-body-md text-light-on-primary md:text-right max-w-md text-pretty",
      icon: (
        <svg className="w-7 h-7 sm:w-8 sm:h-8" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M4 8C4 6.34315 5.34315 5 7 5H13L15.5 8H25C26.6569 8 28 9.34315 28 11V24C28 25.6569 26.6569 27 25 27H7C5.34315 27 4 25.6569 4 24V8Z"
            fill="#FFFFFF"
          />
          <rect x="9" y="13" width="14" height="2.2" rx="1.1" fill="#003C92" />
          <rect x="9" y="17.5" width="9" height="2.2" rx="1.1" fill="#003C92" />
          <circle cx="22.5" cy="21.5" r="4.5" fill="#F0DB3F" />
          <path
            d="M20.8 21.5L22 22.7L24.5 20.2"
            stroke="#08213E"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      badge: isBn ? "ধাপ ০৪" : "Step 04",
      title: isBn ? "সমন্বয় ও ফলো-আপ" : "Coordinate & Follow Up",
      desc: isBn
        ? "আপনার সম্মতিতে আমরা অনুমোদিত ব্যাংক কর্মকর্তাদের সাথে সমন্বয় করি এবং ফাইলের অগ্রগতি ফলো-আপ করি।"
        : "With your consent, we coordinate with authorized bank officers and follow up on your file.",
      wrapperClass:
        "w-full lg:w-9/12 bg-navy text-on-navy rounded-lg p-4 sm:px-gutter-lg sm:py-5 shadow-lg -mt-1 flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4 relative z-40",
      iconBoxClass:
        "w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-navy-deep border border-light-outline flex items-center justify-center shrink-0",
      badgeClass: "font-mono text-label-sm uppercase tracking-wider text-gold tabular-nums",
      titleClass: "font-title text-headline-sm text-on-navy",
      descClass: "font-body text-body-md text-navy-muted md:text-right max-w-md text-pretty",
      icon: (
        <svg className="w-7 h-7 sm:w-8 sm:h-8" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="11" r="6" fill="#F0DB3F" />
          <path
            d="M13.5 11L15.2 12.7L18.8 9.1"
            stroke="#08213E"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5 20C5 18.5 6.5 17.5 8 18L15 20.5H23.5C24.8807 20.5 26 21.6193 26 23C26 24.3807 24.8807 25.5 23.5 25.5H13.5L6.5 23.2C5.6 22.9 5 22 5 21V20Z"
            fill="#FFFFFF"
          />
        </svg>
      ),
    },
  ];

  const safeguards = [
    {
      label: isBn ? "সুরক্ষা ০১" : "Safeguard 01",
      title: isBn ? "মিথ্যা অনুমোদনের নিশ্চয়তা নয়" : "No False Approval Guarantees",
      desc: isBn
        ? "আমরা তথ্য ও ফাইল প্রস্তুতিতে সহায়তা করি, তবে ঋণ অনুমোদনের চূড়ান্ত সিদ্ধান্ত সম্পূর্ণভাবে সংশ্লিষ্ট ব্যাংকের ওপর নির্ভর করে।"
        : "We assist with information and file preparation, but loan approval decisions rest strictly with the respective bank.",
      icon: (
        <svg className="w-7 h-7 sm:w-8 sm:h-8" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 2L4 5.5V11.5C4 16.8 7.4 21.6 12 23C16.6 21.6 20 16.8 20 11.5V5.5L12 2Z"
            fill="#003C92"
          />
          <circle cx="12" cy="12" r="4.5" fill="#F0DB3F" />
          <path
            d="M10.2 12L11.5 13.3L14.2 10.6"
            stroke="#08213E"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      label: isBn ? "সুরক্ষা ০২" : "Safeguard 02",
      title: isBn ? "অনুমোদনের জন্য কোনো ব্যক্তিগত ফি নয়" : "Zero Personal Fees for Approval",
      desc: isBn
        ? "ঋণ অনুমোদন করিয়ে দেওয়ার নামে আরএমকেএস-এর কোনো কর্মকর্তার ব্যক্তিগত অর্থ গ্রহণ করার অনুমতি নেই।"
        : "No RMKS officer is permitted to accept personal money in the name of securing loan approval.",
      icon: (
        <svg className="w-7 h-7 sm:w-8 sm:h-8" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="#003C92" />
          <circle cx="12" cy="12" r="5" fill="#F0DB3F" />
          <path d="M6.5 6.5L17.5 17.5" stroke="#08213E" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      label: isBn ? "সুরক্ষা ০৩" : "Safeguard 03",
      title: isBn ? "নথিপত্রের কঠোর গোপনীয়তা" : "Strict Document Confidentiality",
      desc: isBn
        ? "আপনার এনআইডি, ব্যাংক স্টেটমেন্ট এবং আর্থিক নথিপত্র সম্পূর্ণ গোপনীয়তা ও যত্নের সাথে সংরক্ষণ করা হয়।"
        : "Your NID, bank statements, and financial records are handled with complete privacy and care.",
      icon: (
        <svg className="w-7 h-7 sm:w-8 sm:h-8" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M8 10V7.5C8 5.3 9.8 3.5 12 3.5C14.2 3.5 16 5.3 16 7.5V10"
            stroke="#003C92"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <rect x="5" y="10" width="14" height="10.5" rx="2.5" fill="#003C92" />
          <circle cx="12" cy="15" r="2.2" fill="#F0DB3F" />
        </svg>
      ),
    },
    {
      label: isBn ? "সুরক্ষা ০৪" : "Safeguard 04",
      title: isBn ? "শুধুমাত্র সঠিক ও বৈধ তথ্য" : "Authentic Information Only",
      desc: isBn
        ? "আমরা কখনোই জাল নথিপত্র বা অসত্য তথ্য সমর্থন করি না, এবং ব্যাংকিং আইনের সম্পূর্ণ পরিপালন নিশ্চিত করি।"
        : "We never support forged documents or inaccurate disclosures, ensuring full compliance with banking laws.",
      icon: (
        <svg className="w-7 h-7 sm:w-8 sm:h-8" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="5" y="3" width="14" height="18" rx="2" fill="#003C92" />
          <rect x="8" y="7.5" width="8" height="2" rx="1" fill="#FFFFFF" />
          <rect x="8" y="11.5" width="5" height="2" rx="1" fill="#FFFFFF" />
          <circle cx="16.5" cy="16.5" r="4" fill="#F0DB3F" />
          <path
            d="M15 16.5L16.1 17.6L18.2 15.5"
            stroke="#08213E"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
  ];

  const inquiryCategories = isBn
    ? [
        "ব্যক্তিগত ও রিটেইল",
        "হোম ও প্রপার্টি",
        "যানবাহন অর্থায়ন",
        "এসএমই ও ব্যবসা",
        "কৃষি ও গ্রামীণ",
        "প্রবাসী ও বিশেষ",
        "অন্যান্য ব্যাংকিং সেবা",
      ]
    : [
        "Personal & Retail",
        "Home & Property",
        "Vehicle Finance",
        "SME & Business",
        "Agriculture & Rural",
        "Expatriate & Special",
        "Other Banking Services",
      ];

  return (
    <>
      <Header settings={settings} navigation={navigation} />

      <div className="finance-shell flex-1 flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
        <main className="flex-1">
          {/* Hero Section: Mobile Auto-Carousel + Navy Card | Tablet & Desktop Navy Banner + 4-Card Showcase */}
          <section className="relative bg-light-surface-container-lowest border-b border-light-outline-variant">
            {/* Mobile View (< md): Top Auto-Sliding Carousel (3s) + Bottom Dark Navy Content */}
            <div className="md:hidden flex flex-col">
              <MobileHeroCarousel cards={heroCards} isBn={isBn} />

              {/* Mobile Bottom Dark Navy Content */}
              <div className="bg-navy px-4 py-7 flex flex-col gap-5">
                <div className="flex flex-col gap-2.5">
                  <h1
                    data-design-text-token="display-lg"
                    className="font-headline text-display-lg-mobile text-on-navy text-balance"
                  >
                    <SplitTitle
                      text={isBn ? "ব্যাংকিং ও লোন সহায়তা সেবা" : "Banking & Loan Support Services"}
                      firstClassName="text-white"
                      secondClassName="text-accent-gold"
                    />
                  </h1>
                  <p
                    data-design-text-token="body-lg"
                    className="font-body text-sm leading-relaxed text-navy-muted text-pretty"
                  >
                    {isBn
                      ? "কর্পোরেট, শিল্প, এসএমই, রিয়েল এস্টেট এবং ব্যক্তিগত ঋণের জন্য প্রজেক্ট প্রোফাইল তৈরি থেকে শুরু করে দেশের সকল ব্যাংকের সাথে সমন্বয়ের মাধ্যমে পূর্ণাঙ্গ ঋণ সহায়তা।"
                      : "Strategic advisory and end-to-end bank coordination for corporate, industrial, SME, real estate, and personal loans — from project profiling to final sanction across all banks in Bangladesh."}
                  </p>
                </div>

                <ul
                  className="flex flex-col gap-2.5"
                  aria-label={isBn ? "মূল সেবার স্তম্ভসমূহ" : "Core service pillars"}
                >
                  {heroPillars.map((pillar) => (
                    <li key={pillar} className="flex items-center gap-2.5 text-on-navy">
                      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" fill="#D5A52E" />
                        <path
                          d="M8 12.5L10.8 15.2L16.5 9.5"
                          stroke="#00174A"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span data-design-text-token="label-lg" className="font-label text-sm">
                        {pillar}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col gap-2.5 pt-1">
                  <a
                    href="#contact-desk"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-accent-gold text-navy font-semibold hover:bg-accent-gold/90 transition-colors"
                  >
                    <span data-design-text-token="label-lg" className="font-label text-sm font-bold">
                      {isBn ? "ব্যাংকিং ডেস্কে যোগাযোগ করুন" : "Contact Banking Desk"}
                    </span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href="tel:01704188000"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white/5 text-on-navy border border-white/25 hover:bg-white/10 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                    <span data-design-text-token="label-lg" className="font-label text-sm font-semibold tabular-nums">
                      {isBn ? "০১৭০৪১৮৮০০০" : "01704188000"}
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {/* Tablet & Desktop View (md+): Navy Executive Banner + Overlapping 4-Card Showcase */}
            <div className="hidden md:block relative">
              {/* Dark Navy Top Backdrop with Gold Divider Line */}
              <div
                className="absolute inset-x-0 top-0 h-[62%] lg:h-[74%] bg-navy border-b-2 border-gold pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative z-10 max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 lg:pt-14 pb-10 lg:pb-14 flex flex-col gap-8 lg:gap-10">
                {/* Top Row: Editorial Heading (Left) + Value Pillars & CTAs (Right) */}
                <div className="grid grid-cols-12 gap-6 lg:gap-8 items-end">
                  {/* Left 7 Columns */}
                  <div className="col-span-7 flex flex-col gap-4">
                    <h1
                      data-design-text-token="display-lg"
                      className="font-headline text-display-lg-mobile lg:text-display-lg text-on-navy text-balance"
                    >
                      <SplitTitle
                        text={isBn ? "ব্যাংকিং ও লোন সহায়তা সেবা" : "Banking & Loan Support Services"}
                        firstClassName="text-white"
                        secondClassName="text-accent-gold"
                      />
                    </h1>
                    <p
                      data-design-text-token="body-lg"
                      className="font-body text-body-lg text-navy-muted text-pretty max-w-xl"
                    >
                      {isBn
                        ? "কর্পোরেট, শিল্প, এসএমই, রিয়েল এস্টেট এবং ব্যক্তিগত ঋণের জন্য প্রজেক্ট প্রোফাইল তৈরি থেকে শুরু করে দেশের সকল ব্যাংকের সাথে সমন্বয়ের মাধ্যমে পূর্ণাঙ্গ ঋণ সহায়তা।"
                        : "Strategic advisory and end-to-end bank coordination for corporate, industrial, SME, real estate, and personal loans — from project profiling to final sanction across all banks in Bangladesh."}
                    </p>
                  </div>

                  {/* Right 5 Columns */}
                  <div className="col-span-5 flex flex-col items-end gap-5">
                    {/* Compact Vertical Value Stack */}
                    <ul
                      className="flex flex-col gap-2.5"
                      aria-label={isBn ? "মূল সেবার স্তম্ভসমূহ" : "Core service pillars"}
                    >
                      {heroPillars.map((pillar) => (
                        <li key={pillar} className="flex items-center gap-3 text-on-navy">
                          <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <circle cx="12" cy="12" r="10" fill="#D5A52E" />
                            <path
                              d="M8 12.5L10.8 15.2L16.5 9.5"
                              stroke="#00174A"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          <span data-design-text-token="label-lg" className="font-label text-label-lg">
                            {pillar}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* Primary & Secondary Actions */}
                    <div className="flex flex-wrap items-center justify-end gap-3">
                      <a
                        href="#contact-desk"
                        data-component-id="button-primary"
                        data-component-type="button"
                        data-component-variant="primary"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-accent-gold text-navy font-semibold hover:bg-accent-gold/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy transition-colors duration-state-change ease-state-change"
                      >
                        <span data-design-text-token="label-lg" className="font-label text-label-lg">
                          {isBn ? "ব্যাংকিং ডেস্কে যোগাযোগ করুন" : "Contact Banking Desk"}
                        </span>
                        <ArrowRight className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                      </a>

                      <a
                        href="tel:01704188000"
                        data-component-id="button-with-icon"
                        data-component-type="button"
                        data-component-variant="with-icon"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white/5 text-on-navy border border-white/25 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold transition-colors duration-state-change ease-state-change"
                      >
                        <Phone className="w-[18px] h-[18px] text-gold shrink-0" aria-hidden="true" />
                        <span data-design-text-token="label-lg" className="font-label text-label-lg tabular-nums">
                          {isBn ? "০১৭০৪১৮৮০০০" : "01704188000"}
                        </span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Bottom Row: 4-Card Showcase Overlapping the Navy-to-Light Seam */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                  {heroCards.map((card) => (
                    <figure
                      key={card.eyebrow}
                      className="rounded-xl overflow-hidden border border-light-outline-variant bg-white shadow-md flex flex-col"
                    >
                      <div className="h-48 overflow-hidden relative bg-navy-deep">
                        <img
                          src={card.src}
                          alt={card.alt}
                          className={`w-full h-full object-cover ${card.objectPos}`}
                        />
                      </div>
                      <figcaption className="p-4 border-t-2 border-gold bg-white flex flex-col gap-1 flex-1">
                        <span
                          data-design-text-token="label-sm"
                          className="font-mono text-[11px] font-bold tracking-wider text-light-primary uppercase block"
                        >
                          {card.eyebrow}
                        </span>
                        <span
                          data-design-text-token="title-md"
                          className="font-title text-base font-bold text-navy leading-snug"
                        >
                          {card.title}
                        </span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: How It Works (4-Step Loan Guidance) */}
          <section
            id="how-it-works"
            className="bg-light-surface py-section-sm lg:py-section-lg border-b border-light-outline-variant"
          >
            <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-gutter-xl">
              <div className="flex flex-col gap-gutter-sm max-w-2xl">
                <span data-design-text-token="label-md" className="font-label text-label-md uppercase tracking-wider text-light-primary">
                  {isBn ? "কার্যপ্রণালী" : "How It Works"}
                </span>
                <h2
                  data-design-text-token="headline-lg"
                  className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance"
                >
                  {isBn ? "সহজ ৪-ধাপের ঋণ নির্দেশনা" : "Simple 4-Step Loan Guidance"}
                </h2>
                <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {isBn
                    ? "আমরা ব্যাংক আবেদনের প্রক্রিয়া সহজ করি যাতে শাখায় যাওয়ার আগেই আপনি বুঝতে পারেন কোন সেবাটি আপনার জন্য উপযুক্ত।"
                    : "We simplify the bank application journey so you know what fits your needs before visiting a branch."}
                </p>
              </div>

              {/* Stepped Tonal Progression Stack */}
              <div className="flex flex-col items-start w-full relative z-0">
                {steps.map((step) => (
                  <article key={step.badge} className={step.wrapperClass}>
                    <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                      <div className={step.iconBoxClass}>{step.icon}</div>
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <span data-design-text-token="label-sm" className={step.badgeClass}>
                          {step.badge}
                        </span>
                        <h3 data-design-text-token="headline-sm" className={step.titleClass}>
                          {step.title}
                        </h3>
                      </div>
                    </div>
                    <p data-design-text-token="body-md" className={step.descClass}>
                      {step.desc}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Section 3: Loan & Banking Directory */}
          <LoanDirectorySection />

          {/* Section 3B: Loan EMI Calculator */}
          <LoanEmiCalculatorSection />

          {/* Section 4: Document Checklist */}
          <section
            id="document-checklist"
            className="bg-light-surface py-section-sm lg:py-section-lg border-b border-light-outline-variant"
          >
            <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-gutter-xl">
              <div className="flex flex-col gap-gutter-sm max-w-2xl">
                <span data-design-text-token="label-md" className="font-label text-label-md uppercase tracking-wider text-light-primary">
                  {isBn ? "নথিপত্রের তালিকা" : "Document Checklist"}
                </span>
                <h2
                  data-design-text-token="headline-lg"
                  className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance"
                >
                  {isBn ? "প্রয়োজনীয় প্রাথমিক নথিপত্র" : "Basic Documents You Will Need"}
                </h2>
                <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {isBn
                    ? "আবেদন জমা দেওয়ার আগে সাধারণত কোন নথিপত্র প্রয়োজন তা দেখতে লোনের ধরন নির্বাচন করুন।"
                    : "Select a loan type to see the standard documents required before submitting an application."}
                </p>
              </div>

              {/* COMPONENT: tabs-with-icon (Institutional Banking Dossier) */}
              <div
                id="checklist-tabs"
                data-component-id="tabs-with-icon"
                data-component-type="tabs"
                data-component-variant="vertical"
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-12"
              >
                {/* Left Vertical Tab Rail (Horizontal Scrollable on Mobile, Vertical Rail on lg+) */}
                <div className="lg:col-span-4 bg-navy text-on-navy p-4 sm:p-gutter-lg flex flex-col justify-between gap-4 lg:gap-gutter-lg">
                  <div className="flex flex-col gap-3 sm:gap-gutter-md">
                    <div className="flex items-center justify-between pb-2.5 sm:pb-3 border-b border-light-primary">
                      <span data-design-text-token="label-md" className="font-label text-label-md uppercase tracking-wider text-gold">
                        {isBn ? "নথিপত্র ডসিয়ার" : "Document Dossier"}
                      </span>
                      <span data-design-text-token="label-sm" className="font-mono text-label-sm text-navy-muted">
                        {isBn ? "৬টি ক্যাটাগরি" : "6 Categories"}
                      </span>
                    </div>

                    <div
                      role="tablist"
                      aria-orientation="vertical"
                      aria-label={isBn ? "লোনের নথিপত্রের তালিকা" : "Loan document checklists"}
                      className="grid grid-cols-2 lg:flex lg:flex-col gap-2"
                    >
                      {DOC_CHECKLIST_CATEGORIES.map((category, index) => {
                        const isSelected = activeDocTab === category.id;
                        const countText = isBn
                          ? `${toBanglaDigits(category.items.length)}টি নথি`
                          : `${category.items.length} Documents`;
                        return (
                          <button
                            key={category.id}
                            ref={(el) => {
                              docTabRefs.current[index] = el;
                            }}
                            type="button"
                            role="tab"
                            id={`doc-tab-${category.id}`}
                            aria-selected={isSelected}
                            tabIndex={isSelected ? 0 : -1}
                            onClick={() => selectDocTab(category.id, index)}
                            onKeyDown={(e) => handleDocTabKeyDown(e, index)}
                            className={`doc-tab w-full flex items-center justify-between gap-2 sm:gap-3 px-2.5 sm:px-3.5 py-2.5 sm:py-3 rounded-md border-b-4 lg:border-b-0 lg:border-l-4 text-left transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                              isSelected
                                ? "border-gold bg-light-primary text-light-on-primary"
                                : "border-transparent bg-navy-deep text-navy-muted hover:text-on-navy hover:bg-light-primary-container"
                            }`}
                          >
                            <span className="flex items-center gap-2 sm:gap-3 min-w-0">
                              <span
                                className={`doc-tab-icon w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shrink-0 ${
                                  isSelected ? "bg-light-primary-container" : "bg-navy"
                                }`}
                                aria-hidden="true"
                              >
                                {category.tabIcon}
                              </span>
                              <span className="flex flex-col min-w-0">
                                <span data-design-text-token="label-lg" className="font-label text-xs sm:text-label-lg leading-tight lg:truncate">
                                  {isBn ? category.titleBn : category.titleEn}
                                </span>
                                <span
                                  data-design-text-token="label-sm"
                                  className={`doc-tab-sub font-mono text-label-sm tabular-nums ${
                                    isSelected ? "text-gold" : "text-navy-muted"
                                  }`}
                                >
                                  {countText}
                                </span>
                              </span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* File Assistance Footer inside Navy Rail (Desktop) */}
                  <div className="hidden lg:flex border-t border-light-primary pt-4 items-center gap-3.5">
                    <div className="w-12 h-12 rounded-full bg-navy-deep flex items-center justify-center shrink-0">
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path
                          d="M4 5C4 3.9 4.9 3 6 3H14L19 8V19C19 20.1 18.1 21 17 21H6C4.9 21 4 20.1 4 19V5Z"
                          fill="#0D52BD"
                        />
                        <path d="M14 3V8H19" fill="#F0DB3F" />
                        <rect x="7.5" y="11.5" width="8" height="1.8" rx="0.9" fill="#FFFFFF" />
                        <rect x="7.5" y="15" width="5.5" height="1.8" rx="0.9" fill="#F0DB3F" />
                      </svg>
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <span data-design-text-token="label-md" className="font-label text-label-md text-on-navy">
                        {isBn ? "ফাইল প্রস্তুতি সহায়তা" : "File Preparation Support"}
                      </span>
                      <a
                        href="tel:01704188000"
                        data-design-text-token="label-sm"
                        className="font-mono text-label-sm text-gold hover:underline"
                      >
                        {isBn ? "হেল্পলাইন: ০১৭০৪১৮৮০০০" : "Helpline: 01704188000"}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Right Detail Checklist Panels */}
                <div className="lg:col-span-8 flex flex-col justify-between">
                  {DOC_CHECKLIST_CATEGORIES.map((category) => {
                    const isSelected = activeDocTab === category.id;
                    const itemCount = category.items.length;
                    return (
                      <div
                        key={category.id}
                        role="tabpanel"
                        id={`doc-panel-${category.id}`}
                        aria-labelledby={`doc-tab-${category.id}`}
                        tabIndex={isSelected ? 0 : undefined}
                        hidden={!isSelected}
                        className="doc-panel flex flex-col h-full justify-between focus-visible:outline-none"
                      >
                        <div>
                          <div className="bg-light-surface-container-low px-4 sm:px-gutter-lg lg:px-8 py-4 sm:py-5 border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-3 sm:gap-4">
                            <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex items-center justify-center shrink-0">
                                {category.panelIcon}
                              </div>
                              <div className="flex flex-col gap-0.5 min-w-0">
                                <h3 data-design-text-token="headline-md" className="font-headline text-xl sm:text-headline-md text-light-on-surface">
                                  {isBn ? category.titleBn : category.titleEn}
                                </h3>
                                <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">
                                  {isBn ? category.subtitleBn : category.subtitleEn}
                                </p>
                              </div>
                            </div>
                            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy text-on-navy shrink-0">
                              <span className="w-2 h-2 rounded-full bg-gold" aria-hidden="true" />
                              <span data-design-text-token="label-sm" className="font-mono text-label-sm">
                                {isBn ? `${toBanglaDigits(itemCount)}টি নথি` : `${itemCount} Items`}
                              </span>
                            </span>
                          </div>

                          <ul className="px-4 sm:px-gutter-lg lg:px-8 py-2 sm:py-gutter-md grid grid-cols-1 md:grid-cols-2 gap-x-gutter-xl">
                            {category.items.map((item, idx) => {
                              const isLast = idx === itemCount - 1;
                              const isSecondLast = idx === itemCount - 2;
                              const borderClass = isLast
                                ? ""
                                : isSecondLast && itemCount % 2 === 0
                                  ? "border-b border-light-outline-variant md:border-b-0"
                                  : "border-b border-light-outline-variant";
                              return (
                                <li
                                  key={item.codeEn}
                                  className={`flex items-center gap-3.5 sm:gap-4 py-3.5 sm:py-4 ${borderClass}`}
                                >
                                  <span
                                    className="w-11 h-11 sm:w-12 sm:h-12 rounded-md bg-light-primary-soft flex items-center justify-center shrink-0"
                                    aria-hidden="true"
                                  >
                                    {item.icon}
                                  </span>
                                  <div className="flex flex-col gap-0.5 min-w-0">
                                    <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">
                                      {isBn ? item.titleBn : item.titleEn}
                                    </span>
                                  </div>
                                </li>
                              );
                            })}
                          </ul>
                        </div>

                        <div className="bg-light-surface-container-low border-t border-light-outline-variant px-4 sm:px-gutter-lg lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">
                            {isBn
                              ? "প্রতিটি ব্যাংকের অভ্যন্তরীণ চেকলিস্ট অনুযায়ী অতিরিক্ত নথিপত্রের প্রয়োজন হতে পারে।"
                              : "Additional documents may be required depending on each bank's internal checklist."}
                          </p>
                          <a
                            href="#contact-desk"
                            data-design-text-token="label-md"
                            className="px-4 py-2.5 sm:py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap shrink-0 text-center"
                          >
                            {isBn ? "ব্যাংকিং ডেস্কে যোগাযোগ করুন" : "Contact Banking Desk"}
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* Section 5: Transparency & Ethics */}
          <section
            id="transparency"
            className="bg-light-surface-container-low py-section-sm lg:py-section-lg border-b border-light-outline-variant"
          >
            <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-gutter-xl">
              <div className="flex flex-col gap-gutter-sm max-w-2xl">
                <span data-design-text-token="label-md" className="font-label text-label-md uppercase tracking-wider text-light-primary">
                  {isBn ? "স্বচ্ছতা ও নৈতিকতা" : "Transparency & Ethics"}
                </span>
                <h2
                  data-design-text-token="headline-lg"
                  className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance"
                >
                  {isBn ? "নিরাপদ ব্যাংকিং সহায়তায় আমাদের অঙ্গীকার" : "Our Commitment to Safe Banking Support"}
                </h2>
                <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {isBn
                    ? "প্রতিটি আবেদনকারীর অধিকার, গোপনীয়তা এবং অর্থ সুরক্ষিত রাখতে আরএমকেএস কঠোর নৈতিক নীতিমালা অনুসরণ করে।"
                    : "RMKS operates with strict ethical safeguards to protect every applicant's rights, privacy, and finances."}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-gutter-lg items-stretch">
                {safeguards.map((item) => (
                  <article
                    key={item.label}
                    className="h-full bg-light-surface-container-lowest border border-light-outline-variant border-l-4 border-l-navy rounded-r-lg p-4 sm:p-gutter-lg flex items-start gap-3.5 sm:gap-gutter-md shadow-sm"
                  >
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-light-primary-soft border border-light-outline-variant flex items-center justify-center shrink-0">
                      {item.icon}
                    </div>
                    <div className="flex flex-col gap-1.5 min-w-0">
                      <span data-design-text-token="label-sm" className="font-mono text-label-sm uppercase tracking-wider text-light-primary">
                        {item.label}
                      </span>
                      <h3 data-design-text-token="headline-sm" className="font-title text-headline-sm text-light-on-surface">
                        {item.title}
                      </h3>
                      <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant text-pretty">
                        {item.desc}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Section 6: Bottom CTA Banner */}
          <section id="contact-desk" className="bg-light-surface-container-lowest py-section-sm lg:py-section-lg">
            <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-navy text-on-navy rounded-xl p-5 sm:p-gutter-xl lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-gutter-xl items-center shadow-lg">
                <div className="lg:col-span-8 flex flex-col gap-3 sm:gap-gutter-md">
                  <span data-design-text-token="label-md" className="font-label text-label-md uppercase tracking-wider text-gold">
                    {isBn ? "আরএমকেএস ব্যাংকিং সহায়তা ডেস্ক" : "RMKS Banking Support Desk"}
                  </span>
                  <h2
                    data-design-text-token="headline-lg"
                    className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-navy text-balance"
                  >
                    {isBn
                      ? "মানবতার সেবায় আমাদের অঙ্গীকার: ব্যাংকিং সেবায় স্বচ্ছতা ও সহযোগিতা।"
                      : "Our commitment in serving humanity: transparency and cooperation in banking services."}
                  </h2>
                  <p data-design-text-token="body-md" className="font-body text-body-md text-navy-muted max-w-prose text-pretty">
                    {isBn
                      ? "সঠিক ব্যাংক ঋণ নির্বাচন বা আবেদন ফাইল প্রস্তুত করতে সহায়তা প্রয়োজন? আমাদের প্রশিক্ষিত ব্যাংকিং সমন্বয়কারীদের সাথে যোগাযোগ করুন।"
                      : "Need help choosing the right bank loan or preparing your application file? Reach out to our trained banking coordinators."}
                  </p>
                  <p data-design-text-token="label-sm" className="font-mono text-label-sm text-navy-muted pt-1">
                    {isBn
                      ? "সূত্র: RMKS/BS/2026/001 — রূপালী মানব কল্যাণ সোসাইটি (RMKS)"
                      : "Ref: RMKS/BS/2026/001 — Rupali Manab Kallyan Society (RMKS)"}
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-col gap-3 sm:gap-gutter-md">
                  <button
                    id="open-inquiry-btn"
                    type="button"
                    onClick={() => {
                      setIsInquirySubmitted(false);
                      setIsInquiryOpen(true);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 rounded bg-gold text-on-gold hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold transition-opacity duration-state-change cursor-pointer"
                  >
                    <span data-design-text-token="label-lg" className="font-label text-label-lg">
                      {isBn ? "অনুসন্ধান পাঠান" : "Submit an Inquiry"}
                    </span>
                    <ArrowRight className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                  </button>

                  <a
                    href="tel:01704188000"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 rounded bg-navy-deep text-on-navy-deep border border-light-outline hover:bg-light-primary transition-colors duration-state-change"
                  >
                    <Phone className="w-[18px] h-[18px] text-gold shrink-0" aria-hidden="true" />
                    <span data-design-text-token="label-lg" className="font-label text-label-lg tabular-nums">
                      {isBn ? "সরাসরি হেল্পলাইন: ০১৭০৪১৮৮০০০" : "Direct Helpline: 01704188000"}
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Native Inquiry Modal */}
        <dialog
          ref={dialogRef}
          id="inquiry-modal"
          aria-labelledby="inquiry-title"
          onClose={() => setIsInquiryOpen(false)}
          onClick={(e) => {
            if (e.target === dialogRef.current) setIsInquiryOpen(false);
          }}
          className="finance-dialog m-auto bg-transparent p-4 max-w-lg w-full open:flex items-center justify-center"
        >
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg w-full p-5 sm:p-gutter-xl shadow-xl flex flex-col gap-gutter-md max-h-[90dvh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-md uppercase tracking-wider text-light-primary">
                  {isBn ? "আরএমকেএস ব্যাংকিং ডেস্ক" : "RMKS Banking Desk"}
                </span>
                <h3 id="inquiry-title" className="font-headline text-headline-md text-light-on-surface">
                  {isBn ? "লোন পরামর্শের জন্য অনুরোধ করুন" : "Request Loan Guidance"}
                </h3>
              </div>
              <button
                id="close-inquiry-btn"
                type="button"
                aria-label={isBn ? "অনুসন্ধান ফর্ম বন্ধ করুন" : "Close inquiry modal"}
                onClick={() => setIsInquiryOpen(false)}
                className="w-9 h-9 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <form
              id="inquiry-form"
              hidden={isInquirySubmitted}
              onSubmit={(e) => {
                e.preventDefault();
                setIsInquirySubmitted(true);
              }}
              className="flex flex-col gap-gutter-md"
            >
              <div className="flex flex-col gap-1.5">
                <label htmlFor="inq-name" className="font-label text-label-lg text-light-on-surface">
                  {isBn ? "পূর্ণ নাম" : "Full Name"}
                </label>
                <input
                  id="inq-name"
                  type="text"
                  required
                  placeholder={isBn ? "আপনার পূর্ণ নাম লিখুন" : "Enter your full name"}
                  className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="inq-phone" className="font-label text-label-lg text-light-on-surface">
                  {isBn ? "মোবাইল নম্বর" : "Mobile Number"}
                </label>
                <input
                  id="inq-phone"
                  type="tel"
                  required
                  placeholder={isBn ? "০১XXXXXXXXX" : "01XXXXXXXXX"}
                  className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="inq-category" className="font-label text-label-lg text-light-on-surface">
                  {isBn ? "লোনের ধরন" : "Loan Category"}
                </label>
                <select
                  id="inq-category"
                  className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-light-on-surface focus:border-light-primary focus:outline-none"
                >
                  {inquiryCategories.map((cat) => (
                    <option key={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
              >
                <span className="font-label text-label-lg">
                  {isBn ? "ব্যাংকিং ডেস্কে অনুরোধ পাঠান" : "Send Inquiry to Banking Desk"}
                </span>
              </button>
            </form>

            <div
              id="inquiry-success"
              hidden={!isInquirySubmitted}
              className="p-4 rounded bg-success-container text-on-success-container flex items-center gap-3"
            >
              <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
              <p className="font-body text-body-md">
                {isBn
                  ? "আপনার অনুরোধটি গ্রহণ করা হয়েছে। আমাদের ব্যাংকিং সমন্বয়কারী শীঘ্রই যোগাযোগ করবেন, অথবা সরাসরি ০১৭০৪১৮৮০০০ নম্বরে কল করুন।"
                  : "Your inquiry has been noted. Our banking coordinator will reach out shortly, or call 01704188000 directly."}
              </p>
            </div>
          </div>
        </dialog>
      </div>

      <Footer settings={settings} />
    </>
  );
}
