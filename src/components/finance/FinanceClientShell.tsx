"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Info, Phone, X } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/context/LanguageContext";
import type { NavItem, SiteSettings } from "@/types/rmks";
import "./finance-theme.css";

interface FinanceClientShellProps {
  enSettings: SiteSettings;
  enNavigation: NavItem[];
  bnSettings: SiteSettings;
  bnNavigation: NavItem[];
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

  const [activeDirTab, setActiveDirTab] = useState<string>("personal");
  const [activeDocTab, setActiveDocTab] = useState<string>("personal");
  const [isInquiryOpen, setIsInquiryOpen] = useState<boolean>(false);
  const [isInquirySubmitted, setIsInquirySubmitted] = useState<boolean>(false);

  return (
    <>
      <Header settings={settings} navigation={navigation} />

      <div className="finance-shell flex-1 flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
<main className="flex-1">
      {/* Hero Section: Staggered 4-Photo Bento Mosaic */}
      <section className="bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8 py-section-sm lg:py-section-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            {/* Left 5 Columns: Crisp Editorial Column + Trust Strip */}
            <div className="lg:col-span-5 flex flex-col items-start gap-gutter-lg">
              {/* COMPONENT: badge-status */}
              <span data-component-id="badge-status" data-component-type="badge" data-component-variant="status" role="status" className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-light-primary-soft text-light-on-primary-soft border border-light-outline-variant">
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M3 10L12 4L21 10H3Z" fill="#003C92"></path>
                  <rect x="5" y="12" width="2.5" height="6" rx="0.5" fill="#F0DB3F"></rect>
                  <rect x="10.75" y="12" width="2.5" height="6" rx="0.5" fill="#003C92"></rect>
                  <rect x="16.5" y="12" width="2.5" height="6" rx="0.5" fill="#F0DB3F"></rect>
                  <rect x="3" y="19" width="18" height="2" rx="1" fill="#003C92"></rect>
                </svg>
                <span data-design-text-token="label-md" className="font-label text-label-md uppercase tracking-wider">All Bank Support Service</span>
              </span>

              <div className="flex flex-col gap-gutter-sm">
                <h1 data-design-text-token="display-lg" className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
                  Banking &amp; Loan Support Services
                </h1>
                <p data-design-text-token="body-lg" className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                  Clear guidance on bank loans and financial services for individuals, salaried employees, entrepreneurs, farmers, and expatriates — from eligibility checks to document preparation.
                </p>
              </div>

              {/* Compact Vertical Value Stack */}
              <ul className="flex flex-col gap-2.5 w-full" aria-label="Core service pillars">
                <li className="flex items-center gap-3 text-light-on-surface">
                  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" fill="#146C43"></circle>
                    <path d="M8 12.5L10.8 15.2L16.5 9.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path>
                  </svg>
                  <span data-design-text-token="label-lg" className="font-label text-label-lg">Right Loan Matching</span>
                </li>
                <li className="flex items-center gap-3 text-light-on-surface">
                  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" fill="#146C43"></circle>
                    <path d="M8 12.5L10.8 15.2L16.5 9.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path>
                  </svg>
                  <span data-design-text-token="label-lg" className="font-label text-label-lg">Document Preparation</span>
                </li>
                <li className="flex items-center gap-3 text-light-on-surface">
                  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" fill="#146C43"></circle>
                    <path d="M8 12.5L10.8 15.2L16.5 9.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path>
                  </svg>
                  <span data-design-text-token="label-lg" className="font-label text-label-lg">Transparent Bank Coordination</span>
                </li>
              </ul>

              {/* Primary & Secondary Actions */}
              <div className="flex flex-wrap items-center gap-gutter-sm pt-1">
                {/* COMPONENT: button-primary */}
                <a href="#contact-desk" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change">
                  <span data-design-text-token="label-lg" className="font-label text-label-lg">Contact Banking Desk</span>
                  <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
                </a>

                {/* COMPONENT: button-with-icon */}
                <a href="tel:01704188000" data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change">
                  <Phone className="w-[18px] h-[18px] text-light-primary" aria-hidden="true" />
                  <span data-design-text-token="label-lg" className="font-label text-label-lg tabular-nums">01704188000</span>
                </a>
              </div>

              {/* Grounded Institutional Trust Strip */}
              <div className="w-full pt-4 border-t border-light-outline-variant grid grid-cols-3 gap-3">
                <div className="flex flex-col gap-0.5">
                  <span data-design-text-token="headline-sm" className="font-headline text-headline-sm text-navy tabular-nums">7+</span>
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Loan Categories</span>
                </div>
                <div className="flex flex-col gap-0.5 border-l border-light-outline-variant pl-3">
                  <span data-design-text-token="headline-sm" className="font-headline text-headline-sm text-navy">All Banks</span>
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Guidance Desk</span>
                </div>
                <div className="flex flex-col gap-0.5 border-l border-light-outline-variant pl-3">
                  <span data-design-text-token="headline-sm" className="font-headline text-headline-sm text-navy">Zero Fees</span>
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">For Approval</span>
                </div>
              </div>
            </div>

            {/* Right 7 Columns: Staggered 4-Photo Bento Mosaic */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-start">
              {/* Sub-column 1 (Tall Top + Medium Bottom) */}
              <div className="flex flex-col gap-gutter-md">
                <figure className="rounded-xl overflow-hidden border border-light-outline-variant shadow-md h-64 relative">
                  <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/finance/hero-slide-1.png`} alt="Women microfinance and savings passbook support through RMKS" className="w-full h-full object-cover object-top" />
                  <figcaption className="absolute bottom-2 left-2 right-2 bg-navy/90 text-on-navy px-3 py-2 rounded-lg">
                    <span data-design-text-token="label-sm" className="font-mono text-label-sm text-gold uppercase block">01 · Microfinance</span>
                    <span data-design-text-token="title-md" className="font-title text-title-md text-on-navy">Women Savings Support</span>
                  </figcaption>
                </figure>

                <figure className="rounded-xl overflow-hidden border border-light-outline-variant shadow-md h-48 relative">
                  <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/news/microfinance-sme-forum.jpg`} alt="Small textile and retail entrepreneur supported by SME banking guidance" className="w-full h-full object-cover object-top" />
                  <figcaption className="absolute bottom-2 left-2 right-2 bg-navy/90 text-on-navy px-3 py-2 rounded-lg">
                    <span data-design-text-token="label-sm" className="font-mono text-label-sm text-gold uppercase block">03 · SME &amp; Retail</span>
                    <span data-design-text-token="title-md" className="font-title text-title-md text-on-navy">Enterprise Financing</span>
                  </figcaption>
                </figure>
              </div>

              {/* Sub-column 2 (Staggered Downward: Medium Top + Tall Bottom) */}
              <div className="flex flex-col gap-gutter-md lg:mt-8">
                <figure className="rounded-xl overflow-hidden border border-light-outline-variant shadow-md h-48 relative">
                  <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/finance/hero-slide-2.png`} alt="RMKS field banking officer coordinating transparent group loan disbursement" className="w-full h-full object-cover object-top" />
                  <figcaption className="absolute bottom-2 left-2 right-2 bg-navy/90 text-on-navy px-3 py-2 rounded-lg">
                    <span data-design-text-token="label-sm" className="font-mono text-label-sm text-gold uppercase block">02 · Field Desk</span>
                    <span data-design-text-token="title-md" className="font-title text-title-md text-on-navy">Group Loan Guidance</span>
                  </figcaption>
                </figure>

                <figure className="rounded-xl overflow-hidden border border-light-outline-variant shadow-md h-64 relative">
                  <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/news/bank-loan-advisory.jpg`} alt="Authorized bank officer consulting with enterprise applicants" className="w-full h-full object-cover object-top" />
                  <figcaption className="absolute bottom-2 left-2 right-2 bg-navy/90 text-on-navy px-3 py-2 rounded-lg">
                    <span data-design-text-token="label-sm" className="font-mono text-label-sm text-gold uppercase block">04 · Bank Desk</span>
                    <span data-design-text-token="title-md" className="font-title text-title-md text-on-navy">Authorized Consultation</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: How It Works (4-Step Loan Guidance) */}
      <section id="how-it-works" className="bg-light-surface py-section-sm lg:py-section-lg border-b border-light-outline-variant">
        <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span data-design-text-token="label-md" className="font-label text-label-md uppercase tracking-wider text-light-primary">How It Works</span>
            <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              Simple 4-Step Loan Guidance
            </h2>
            <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant text-pretty">
              We simplify the bank application journey so you know what fits your needs before visiting a branch.
            </p>
          </div>

          {/* Stepped Tonal Progression Stack */}
          <div className="flex flex-col items-start">
            {/* Step 01: Full Width (Crisp White) */}
            <article className="w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg px-gutter-lg py-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
              <div className="flex items-center gap-4 shrink-0">
                <div className="w-14 h-14 rounded-lg bg-light-primary-soft border border-light-outline-variant flex items-center justify-center shrink-0">
                  <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                    <rect x="6" y="4" width="20" height="24" rx="3" fill="#003C92"></rect>
                    <rect x="11" y="2" width="10" height="4" rx="2" fill="#F0DB3F"></rect>
                    <rect x="10" y="11" width="12" height="2.2" rx="1.1" fill="#FFFFFF"></rect>
                    <rect x="10" y="16" width="8" height="2.2" rx="1.1" fill="#FFFFFF"></rect>
                    <circle cx="22" cy="22" r="5" fill="#F0DB3F"></circle>
                    <path d="M20 22L21.4 23.4L24.2 20.6" stroke="#08213E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path>
                  </svg>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span data-design-text-token="label-sm" className="font-mono text-label-sm uppercase tracking-wider text-light-primary tabular-nums">Step 01</span>
                  <h3 data-design-text-token="headline-sm" className="font-title text-headline-sm text-light-on-surface">Assess Your Need</h3>
                </div>
              </div>
              <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant md:text-right max-w-md text-pretty">
                Share your loan purpose, income profile, and repayment capacity with our banking desk.
              </p>
            </article>

            {/* Step 02: Stepped Inward (Soft Trust Blue) */}
            <article className="w-full lg:w-11/12 bg-light-primary-soft border border-light-outline-variant rounded-lg px-gutter-lg py-5 shadow-sm -mt-1 flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-20">
              <div className="flex items-center gap-4 shrink-0">
                <div className="w-14 h-14 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-center shrink-0">
                  <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                    <path d="M16 4L4 10.5V13H28V10.5L16 4Z" fill="#003C92"></path>
                    <circle cx="16" cy="9" r="1.8" fill="#F0DB3F"></circle>
                    <rect x="7" y="14.5" width="3" height="9.5" rx="0.8" fill="#0D52BD"></rect>
                    <rect x="14.5" y="14.5" width="3" height="9.5" rx="0.8" fill="#0D52BD"></rect>
                    <rect x="22" y="14.5" width="3" height="9.5" rx="0.8" fill="#0D52BD"></rect>
                    <rect x="4" y="25" width="24" height="3" rx="1.2" fill="#003C92"></rect>
                    <rect x="6" y="25" width="20" height="1" fill="#F0DB3F"></rect>
                  </svg>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span data-design-text-token="label-sm" className="font-mono text-label-sm uppercase tracking-wider text-light-primary tabular-nums">Step 02</span>
                  <h3 data-design-text-token="headline-sm" className="font-title text-headline-sm text-light-on-primary-soft">Match the Right Bank</h3>
                </div>
              </div>
              <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-primary-soft md:text-right max-w-md text-pretty">
                We help you understand suitable loan products across different banks based on your eligibility.
              </p>
            </article>

            {/* Step 03: Stepped Inward (Trust Blue) */}
            <article className="w-full lg:w-10/12 bg-light-primary text-light-on-primary rounded-lg px-gutter-lg py-5 shadow-md -mt-1 flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-30">
              <div className="flex items-center gap-4 shrink-0">
                <div className="w-14 h-14 rounded-lg bg-light-primary-container flex items-center justify-center shrink-0">
                  <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                    <path d="M4 8C4 6.34315 5.34315 5 7 5H13L15.5 8H25C26.6569 8 28 9.34315 28 11V24C28 25.6569 26.6569 27 25 27H7C5.34315 27 4 25.6569 4 24V8Z" fill="#FFFFFF"></path>
                    <rect x="9" y="13" width="14" height="2.2" rx="1.1" fill="#003C92"></rect>
                    <rect x="9" y="17.5" width="9" height="2.2" rx="1.1" fill="#003C92"></rect>
                    <circle cx="22.5" cy="21.5" r="4.5" fill="#F0DB3F"></circle>
                    <path d="M20.8 21.5L22 22.7L24.5 20.2" stroke="#08213E" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
                  </svg>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span data-design-text-token="label-sm" className="font-mono text-label-sm uppercase tracking-wider text-gold tabular-nums">Step 03</span>
                  <h3 data-design-text-token="headline-sm" className="font-title text-headline-sm text-light-on-primary">Prepare Your File</h3>
                </div>
              </div>
              <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-primary md:text-right max-w-md text-pretty">
                Organize NID, income proof, bank statements, and property or business papers accurately.
              </p>
            </article>

            {/* Step 04: Stepped Inward (Sovereign Navy) */}
            <article className="w-full lg:w-9/12 bg-navy text-on-navy rounded-lg px-gutter-lg py-5 shadow-lg -mt-1 flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-40">
              <div className="flex items-center gap-4 shrink-0">
                <div className="w-14 h-14 rounded-lg bg-navy-deep border border-light-outline flex items-center justify-center shrink-0">
                  <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                    <circle cx="16" cy="11" r="6" fill="#F0DB3F"></circle>
                    <path d="M13.5 11L15.2 12.7L18.8 9.1" stroke="#08213E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path>
                    <path d="M5 20C5 18.5 6.5 17.5 8 18L15 20.5H23.5C24.8807 20.5 26 21.6193 26 23C26 24.3807 24.8807 25.5 23.5 25.5H13.5L6.5 23.2C5.6 22.9 5 22 5 21V20Z" fill="#FFFFFF"></path>
                  </svg>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span data-design-text-token="label-sm" className="font-mono text-label-sm uppercase tracking-wider text-gold tabular-nums">Step 04</span>
                  <h3 data-design-text-token="headline-sm" className="font-title text-headline-sm text-on-navy">Coordinate &amp; Follow Up</h3>
                </div>
              </div>
              <p data-design-text-token="body-md" className="font-body text-body-md text-navy-muted md:text-right max-w-md text-pretty">
                With your consent, we coordinate with authorized bank officers and follow up on your file.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Section 3: Loan & Banking Directory */}
      <section id="loan-directory" className="bg-light-surface-container-lowest py-section-sm lg:py-section-lg border-b border-light-outline-variant">
        <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span data-design-text-token="label-md" className="font-label text-label-md uppercase tracking-wider text-light-primary">Loan &amp; Banking Directory</span>
            <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              Explore Banking &amp; Loan Categories
            </h2>
            <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Select a category below to view available loan types in a clear, organized format.
            </p>
          </div>

          {/* COMPONENT: tabs-horizontal */}
          <div id="directory-tabs" data-component-id="tabs-horizontal" data-component-type="tabs" data-component-variant="horizontal" className="flex flex-col gap-gutter-lg">
            <div role="tablist" aria-label="Banking and loan categories" className="flex flex-wrap items-center gap-2">
              <button type="button" role="tab" id="dir-tab-personal" aria-selected={activeDirTab === "personal"} aria-controls="dir-panel-personal" tabIndex={activeDirTab === "personal" ? 0 : -1} onClick={() => setActiveDirTab("personal")} className={`dir-tab px-4 py-2.5 rounded-full border transition-colors duration-state-change ease-state-change cursor-pointer ${activeDirTab === "personal" ? "bg-light-primary text-light-on-primary border-light-primary" : "bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary hover:text-light-on-surface"}`}>
                <span data-design-text-token="label-lg" className="font-label text-label-lg">Personal &amp; Retail</span>
              </button>
              <button type="button" role="tab" id="dir-tab-home" aria-selected={activeDirTab === "home"} aria-controls="dir-panel-home" tabIndex={activeDirTab === "home" ? 0 : -1} onClick={() => setActiveDirTab("home")} className={`dir-tab px-4 py-2.5 rounded-full border transition-colors duration-state-change ease-state-change cursor-pointer ${activeDirTab === "home" ? "bg-light-primary text-light-on-primary border-light-primary" : "bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary hover:text-light-on-surface"}`}>
                <span data-design-text-token="label-lg" className="font-label text-label-lg">Home &amp; Property</span>
              </button>
              <button type="button" role="tab" id="dir-tab-vehicle" aria-selected={activeDirTab === "vehicle"} aria-controls="dir-panel-vehicle" tabIndex={activeDirTab === "vehicle" ? 0 : -1} onClick={() => setActiveDirTab("vehicle")} className={`dir-tab px-4 py-2.5 rounded-full border transition-colors duration-state-change ease-state-change cursor-pointer ${activeDirTab === "vehicle" ? "bg-light-primary text-light-on-primary border-light-primary" : "bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary hover:text-light-on-surface"}`}>
                <span data-design-text-token="label-lg" className="font-label text-label-lg">Vehicle Finance</span>
              </button>
              <button type="button" role="tab" id="dir-tab-sme" aria-selected={activeDirTab === "sme"} aria-controls="dir-panel-sme" tabIndex={activeDirTab === "sme" ? 0 : -1} onClick={() => setActiveDirTab("sme")} className={`dir-tab px-4 py-2.5 rounded-full border transition-colors duration-state-change ease-state-change cursor-pointer ${activeDirTab === "sme" ? "bg-light-primary text-light-on-primary border-light-primary" : "bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary hover:text-light-on-surface"}`}>
                <span data-design-text-token="label-lg" className="font-label text-label-lg">SME &amp; Business</span>
              </button>
              <button type="button" role="tab" id="dir-tab-agri" aria-selected={activeDirTab === "agri"} aria-controls="dir-panel-agri" tabIndex={activeDirTab === "agri" ? 0 : -1} onClick={() => setActiveDirTab("agri")} className={`dir-tab px-4 py-2.5 rounded-full border transition-colors duration-state-change ease-state-change cursor-pointer ${activeDirTab === "agri" ? "bg-light-primary text-light-on-primary border-light-primary" : "bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary hover:text-light-on-surface"}`}>
                <span data-design-text-token="label-lg" className="font-label text-label-lg">Agriculture &amp; Rural</span>
              </button>
              <button type="button" role="tab" id="dir-tab-expatriate" aria-selected={activeDirTab === "expatriate"} aria-controls="dir-panel-expatriate" tabIndex={activeDirTab === "expatriate" ? 0 : -1} onClick={() => setActiveDirTab("expatriate")} className={`dir-tab px-4 py-2.5 rounded-full border transition-colors duration-state-change ease-state-change cursor-pointer ${activeDirTab === "expatriate" ? "bg-light-primary text-light-on-primary border-light-primary" : "bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary hover:text-light-on-surface"}`}>
                <span data-design-text-token="label-lg" className="font-label text-label-lg">Expatriate &amp; Special</span>
              </button>
              <button type="button" role="tab" id="dir-tab-other" aria-selected={activeDirTab === "other"} aria-controls="dir-panel-other" tabIndex={activeDirTab === "other" ? 0 : -1} onClick={() => setActiveDirTab("other")} className={`dir-tab px-4 py-2.5 rounded-full border transition-colors duration-state-change ease-state-change cursor-pointer ${activeDirTab === "other" ? "bg-light-primary text-light-on-primary border-light-primary" : "bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary hover:text-light-on-surface"}`}>
                <span data-design-text-token="label-lg" className="font-label text-label-lg">Other Banking Services</span>
              </button>
            </div>

            {/* Panel: Personal & Retail (Default Active) */}
            <div role="tabpanel" id="dir-panel-personal" aria-labelledby="dir-tab-personal" tabIndex={0} hidden={activeDirTab !== "personal"} className="dir-panel bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-lg">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-light-outline-variant pb-4">
                <div className="flex flex-col gap-1">
                  <h3 data-design-text-token="headline-md" className="font-headline text-headline-md text-light-on-surface">Personal &amp; Retail</h3>
                  <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant">
                    Everyday financing solutions for salaried professionals, individuals, and deposit holders.
                  </p>
                </div>
                <span data-component-id="badge-numeric" data-component-type="badge" data-component-variant="numeric" role="status" className="inline-flex items-center px-3 py-1 rounded-full bg-light-primary-soft text-light-on-primary-soft border border-light-outline-variant">
                  <span data-design-text-token="label-sm" className="font-mono text-label-sm">8 Services</span>
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant border-l-4 border-l-light-primary rounded-r-md p-5 flex flex-col gap-3.5 hover:bg-light-primary-soft transition-colors duration-state-change shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-12 h-12 rounded-lg bg-light-primary-soft border border-light-outline-variant flex items-center justify-center shrink-0">
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <circle cx="12" cy="7.5" r="3.5" fill="#003C92"></circle>
                        <path d="M5 19.5C5 15.9 8.1 13.5 12 13.5C15.9 13.5 19 15.9 19 19.5" fill="#003C92"></path>
                        <circle cx="18" cy="17.5" r="3.5" fill="#F0DB3F"></circle>
                      </svg>
                    </div>
                    <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">01</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Personal Loan</h4>
                    <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Unsecured financing for urgent personal or family needs.</p>
                  </div>
                </article>
                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant border-l-4 border-l-light-primary rounded-r-md p-5 flex flex-col gap-3.5 hover:bg-light-primary-soft transition-colors duration-state-change shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-12 h-12 rounded-lg bg-light-primary-soft border border-light-outline-variant flex items-center justify-center shrink-0">
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <rect x="3" y="6" width="18" height="13" rx="2" fill="#003C92"></rect>
                        <rect x="3" y="9" width="18" height="3" fill="#F0DB3F"></rect>
                        <rect x="6" y="14.5" width="6" height="2" rx="1" fill="#FFFFFF"></rect>
                      </svg>
                    </div>
                    <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">02</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Salary Loan</h4>
                    <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Tailored loan facility for regular salaried employees.</p>
                  </div>
                </article>
                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant border-l-4 border-l-light-primary rounded-r-md p-5 flex flex-col gap-3.5 hover:bg-light-primary-soft transition-colors duration-state-change shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-12 h-12 rounded-lg bg-light-primary-soft border border-light-outline-variant flex items-center justify-center shrink-0">
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <rect x="8" y="4" width="8" height="3" rx="1" fill="#F0DB3F"></rect>
                        <rect x="3" y="7" width="18" height="13" rx="2" fill="#003C92"></rect>
                        <rect x="10" y="11" width="4" height="3" rx="0.8" fill="#F0DB3F"></rect>
                      </svg>
                    </div>
                    <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">03</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Professional Loan</h4>
                    <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Dedicated credit support for doctors, engineers, and professionals.</p>
                  </div>
                </article>
                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant border-l-4 border-l-light-primary rounded-r-md p-5 flex flex-col gap-3.5 hover:bg-light-primary-soft transition-colors duration-state-change shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-12 h-12 rounded-lg bg-light-primary-soft border border-light-outline-variant flex items-center justify-center shrink-0">
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <rect x="4" y="4" width="16" height="16" rx="4" fill="#003C92"></rect>
                        <rect x="10.5" y="7" width="3" height="10" rx="1" fill="#F0DB3F"></rect>
                        <rect x="7" y="10.5" width="10" height="3" rx="1" fill="#F0DB3F"></rect>
                      </svg>
                    </div>
                    <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">04</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Medical Loan</h4>
                    <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Financial assistance for planned or emergency healthcare expenses.</p>
                  </div>
                </article>
                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant border-l-4 border-l-light-primary rounded-r-md p-5 flex flex-col gap-3.5 hover:bg-light-primary-soft transition-colors duration-state-change shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-12 h-12 rounded-lg bg-light-primary-soft border border-light-outline-variant flex items-center justify-center shrink-0">
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M12 4L2 9L12 14L22 9L12 4Z" fill="#003C92"></path>
                        <path d="M6 11.5V16.5C6 18.2 8.7 19.5 12 19.5C15.3 19.5 18 18.2 18 16.5V11.5L12 14.5L6 11.5Z" fill="#0D52BD"></path>
                        <rect x="20" y="9.5" width="2" height="6" rx="1" fill="#F0DB3F"></rect>
                      </svg>
                    </div>
                    <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">05</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Education Loan</h4>
                    <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Support for higher studies, tuition, and academic expenses.</p>
                  </div>
                </article>
                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant border-l-4 border-l-light-primary rounded-r-md p-5 flex flex-col gap-3.5 hover:bg-light-primary-soft transition-colors duration-state-change shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-12 h-12 rounded-lg bg-light-primary-soft border border-light-outline-variant flex items-center justify-center shrink-0">
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M6 8H18L19.5 20H4.5L6 8Z" fill="#003C92"></path>
                        <path d="M9 8V6.5C9 4.8 10.3 3.5 12 3.5C13.7 3.5 15 4.8 15 6.5V8" stroke="#F0DB3F" strokeWidth="2" strokeLinecap="round"></path>
                        <circle cx="12" cy="14" r="2.2" fill="#F0DB3F"></circle>
                      </svg>
                    </div>
                    <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">06</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Consumer Loan</h4>
                    <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Financing for household appliances and essential consumer goods.</p>
                  </div>
                </article>
                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant border-l-4 border-l-light-primary rounded-r-md p-5 flex flex-col gap-3.5 hover:bg-light-primary-soft transition-colors duration-state-change shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-12 h-12 rounded-lg bg-light-primary-soft border border-light-outline-variant flex items-center justify-center shrink-0">
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <rect x="4" y="4" width="16" height="16" rx="3" fill="#003C92"></rect>
                        <circle cx="12" cy="12" r="4.5" fill="#F0DB3F"></circle>
                        <circle cx="12" cy="12" r="1.8" fill="#08213E"></circle>
                      </svg>
                    </div>
                    <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">07</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Loan Against FDR</h4>
                    <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Quick liquidity backed by your Fixed Deposit Receipt.</p>
                  </div>
                </article>
                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant border-l-4 border-l-light-primary rounded-r-md p-5 flex flex-col gap-3.5 hover:bg-light-primary-soft transition-colors duration-state-change shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-12 h-12 rounded-lg bg-light-primary-soft border border-light-outline-variant flex items-center justify-center shrink-0">
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <ellipse cx="12" cy="7" rx="7" ry="3" fill="#F0DB3F"></ellipse>
                        <path d="M5 10.5C5 12.2 8.1 13.5 12 13.5C15.9 13.5 19 12.2 19 10.5V14.5C19 16.2 15.9 17.5 12 17.5C8.1 17.5 5 16.2 5 14.5V10.5Z" fill="#003C92"></path>
                        <path d="M5 15.5C5 17.2 8.1 18.5 12 18.5C15.9 18.5 19 17.2 19 15.5V18.5C19 20.2 15.9 21.5 12 21.5C8.1 21.5 5 20.2 5 18.5V15.5Z" fill="#0D52BD"></path>
                      </svg>
                    </div>
                    <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">08</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Loan Against DPS</h4>
                    <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Borrow against your active Deposit Pension Scheme savings.</p>
                  </div>
                </article>
              </div>

              <div className="flex items-start gap-2.5 bg-light-surface-container-low border border-light-outline-variant rounded p-4">
                <Info className="w-[18px] h-[18px] text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">
                  Note: All loan products are not available at every bank. Final eligibility, interest/profit rates, loan limits, and terms are determined by each bank&#39;s own policy.
                </p>
              </div>
            </div>

            {/* Panel: Home & Property */}
            <div role="tabpanel" id="dir-panel-home" aria-labelledby="dir-tab-home" tabIndex={0} hidden={activeDirTab !== "home"} className="dir-panel bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-lg">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-light-outline-variant pb-4">
                <div className="flex flex-col gap-1">
                  <h3 data-design-text-token="headline-md" className="font-headline text-headline-md text-light-on-surface">Home &amp; Property</h3>
                  <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant">Long-term housing and real estate financing guidance across partner banks.</p>
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-light-primary-soft text-light-on-primary-soft border border-light-outline-variant">
                  <span data-design-text-token="label-sm" className="font-mono text-label-sm">4 Services</span>
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant border-l-4 border-l-light-primary rounded-r-md p-5 flex flex-col gap-3.5 hover:bg-light-primary-soft transition-colors duration-state-change shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-12 h-12 rounded-lg bg-light-primary-soft border border-light-outline-variant flex items-center justify-center shrink-0">
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <rect x="4" y="4" width="10" height="16" rx="1.5" fill="#003C92"></rect>
                        <rect x="14" y="9" width="6" height="11" rx="1" fill="#0D52BD"></rect>
                        <rect x="7" y="7" width="4" height="2.5" rx="0.5" fill="#F0DB3F"></rect>
                        <rect x="7" y="11.5" width="4" height="2.5" rx="0.5" fill="#FFFFFF"></rect>
                      </svg>
                    </div>
                    <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">01</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Apartment Purchase Loan</h4>
                    <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Financing for ready or under-construction residential flats.</p>
                  </div>
                </article>
                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant border-l-4 border-l-light-primary rounded-r-md p-5 flex flex-col gap-3.5 hover:bg-light-primary-soft transition-colors duration-state-change shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-12 h-12 rounded-lg bg-light-primary-soft border border-light-outline-variant flex items-center justify-center shrink-0">
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M12 3L3 10.5H5.5V20H18.5V10.5H21L12 3Z" fill="#003C92"></path>
                        <rect x="10" y="13" width="4" height="7" rx="0.8" fill="#F0DB3F"></rect>
                      </svg>
                    </div>
                    <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">02</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Home Construction Loan</h4>
                    <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Support for building a residential home on owned land.</p>
                  </div>
                </article>
                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant border-l-4 border-l-light-primary rounded-r-md p-5 flex flex-col gap-3.5 hover:bg-light-primary-soft transition-colors duration-state-change shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-12 h-12 rounded-lg bg-light-primary-soft border border-light-outline-variant flex items-center justify-center shrink-0">
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <rect x="4" y="10" width="16" height="10" rx="1.5" fill="#003C92"></rect>
                        <path d="M3 10L12 4L21 10H3Z" fill="#F0DB3F"></path>
                        <rect x="9" y="13.5" width="6" height="3" rx="0.8" fill="#FFFFFF"></rect>
                      </svg>
                    </div>
                    <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">03</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Home Renovation Loan</h4>
                    <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Upgrade or extend an existing family residence.</p>
                  </div>
                </article>
                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant border-l-4 border-l-light-primary rounded-r-md p-5 flex flex-col gap-3.5 hover:bg-light-primary-soft transition-colors duration-state-change shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-12 h-12 rounded-lg bg-light-primary-soft border border-light-outline-variant flex items-center justify-center shrink-0">
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M12 3L4 8.5V19H20V8.5L12 3Z" fill="#003C92"></path>
                        <circle cx="12" cy="12.5" r="3.5" fill="#F0DB3F"></circle>
                      </svg>
                    </div>
                    <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">04</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Home Equity Loan</h4>
                    <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Secured financing against existing residential property.</p>
                  </div>
                </article>
              </div>
              <div className="flex items-start gap-2.5 bg-light-surface-container-low border border-light-outline-variant rounded p-4">
                <Info className="w-[18px] h-[18px] text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">
                  Note: All loan products are not available at every bank. Final eligibility, interest/profit rates, loan limits, and terms are determined by each bank&#39;s own policy.
                </p>
              </div>
            </div>

            {/* Panel: Vehicle Finance */}
            <div role="tabpanel" id="dir-panel-vehicle" aria-labelledby="dir-tab-vehicle" tabIndex={0} hidden={activeDirTab !== "vehicle"} className="dir-panel bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-lg">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-light-outline-variant pb-4">
                <div className="flex flex-col gap-1">
                  <h3 data-design-text-token="headline-md" className="font-headline text-headline-md text-light-on-surface">Vehicle Finance</h3>
                  <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant">Auto loans for personal cars, reconditioned vehicles, and commercial transport.</p>
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-light-primary-soft text-light-on-primary-soft border border-light-outline-variant">
                  <span data-design-text-token="label-sm" className="font-mono text-label-sm">3 Services</span>
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant border-l-4 border-l-light-primary rounded-r-md p-5 flex flex-col gap-3.5 hover:bg-light-primary-soft transition-colors duration-state-change shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-12 h-12 rounded-lg bg-light-primary-soft border border-light-outline-variant flex items-center justify-center shrink-0">
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M5 12L7 7H17L19 12V18H17V16.5H7V18H5V12Z" fill="#003C92"></path>
                        <circle cx="8" cy="14" r="1.5" fill="#F0DB3F"></circle>
                        <circle cx="16" cy="14" r="1.5" fill="#F0DB3F"></circle>
                      </svg>
                    </div>
                    <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">01</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">New &amp; Reconditioned Car Loan</h4>
                    <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Structured auto financing for salaried and self-employed buyers.</p>
                  </div>
                </article>
                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant border-l-4 border-l-light-primary rounded-r-md p-5 flex flex-col gap-3.5 hover:bg-light-primary-soft transition-colors duration-state-change shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-12 h-12 rounded-lg bg-light-primary-soft border border-light-outline-variant flex items-center justify-center shrink-0">
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <circle cx="7" cy="16" r="3" fill="#003C92"></circle>
                        <circle cx="17" cy="16" r="3" fill="#003C92"></circle>
                        <path d="M7 16L11 10H15L17 16" stroke="#F0DB3F" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path>
                      </svg>
                    </div>
                    <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">02</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Two-Wheeler Finance</h4>
                    <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Accessible financing for commuter motorcycles and scooters.</p>
                  </div>
                </article>
                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant border-l-4 border-l-light-primary rounded-r-md p-5 flex flex-col gap-3.5 hover:bg-light-primary-soft transition-colors duration-state-change shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-12 h-12 rounded-lg bg-light-primary-soft border border-light-outline-variant flex items-center justify-center shrink-0">
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <rect x="3" y="7" width="12" height="9" rx="1.5" fill="#003C92"></rect>
                        <path d="M15 10H19L21 13V16H15V10Z" fill="#0D52BD"></path>
                        <circle cx="7" cy="17" r="2" fill="#F0DB3F"></circle>
                        <circle cx="18" cy="17" r="2" fill="#F0DB3F"></circle>
                      </svg>
                    </div>
                    <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">03</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Commercial Vehicle Loan</h4>
                    <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Fleet and transport financing for business operators.</p>
                  </div>
                </article>
              </div>
              <div className="flex items-start gap-2.5 bg-light-surface-container-low border border-light-outline-variant rounded p-4">
                <Info className="w-[18px] h-[18px] text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">
                  Note: All loan products are not available at every bank. Final eligibility, interest/profit rates, loan limits, and terms are determined by each bank&#39;s own policy.
                </p>
              </div>
            </div>

            {/* Panel: SME & Business */}
            <div role="tabpanel" id="dir-panel-sme" aria-labelledby="dir-tab-sme" tabIndex={0} hidden={activeDirTab !== "sme"} className="dir-panel bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-lg">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-light-outline-variant pb-4">
                <div className="flex flex-col gap-1">
                  <h3 data-design-text-token="headline-md" className="font-headline text-headline-md text-light-on-surface">SME &amp; Business</h3>
                  <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant">Working capital and enterprise growth facilities for traders and entrepreneurs.</p>
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-light-primary-soft text-light-on-primary-soft border border-light-outline-variant">
                  <span data-design-text-token="label-sm" className="font-mono text-label-sm">4 Services</span>
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant border-l-4 border-l-light-primary rounded-r-md p-5 flex flex-col gap-3.5 hover:bg-light-primary-soft transition-colors duration-state-change shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-12 h-12 rounded-lg bg-light-primary-soft border border-light-outline-variant flex items-center justify-center shrink-0">
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <rect x="4" y="12" width="4" height="8" rx="1" fill="#003C92"></rect>
                        <rect x="10" y="8" width="4" height="12" rx="1" fill="#0D52BD"></rect>
                        <rect x="16" y="5" width="4" height="15" rx="1" fill="#F0DB3F"></rect>
                      </svg>
                    </div>
                    <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">01</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Working Capital Loan</h4>
                    <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Short-term liquidity for inventory, payroll, and daily operations.</p>
                  </div>
                </article>
                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant border-l-4 border-l-light-primary rounded-r-md p-5 flex flex-col gap-3.5 hover:bg-light-primary-soft transition-colors duration-state-change shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-12 h-12 rounded-lg bg-light-primary-soft border border-light-outline-variant flex items-center justify-center shrink-0">
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <rect x="4" y="6" width="16" height="13" rx="2" fill="#003C92"></rect>
                        <rect x="8" y="3" width="8" height="3" rx="1" fill="#F0DB3F"></rect>
                        <rect x="8" y="11" width="8" height="2.5" rx="0.8" fill="#F0DB3F"></rect>
                      </svg>
                    </div>
                    <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">02</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">SME Term Loan</h4>
                    <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Equipment purchase and business expansion financing.</p>
                  </div>
                </article>
                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant border-l-4 border-l-light-primary rounded-r-md p-5 flex flex-col gap-3.5 hover:bg-light-primary-soft transition-colors duration-state-change shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-12 h-12 rounded-lg bg-light-primary-soft border border-light-outline-variant flex items-center justify-center shrink-0">
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <circle cx="12" cy="8" r="3.5" fill="#003C92"></circle>
                        <path d="M5 19C5 15.5 8 13.5 12 13.5C16 13.5 19 15.5 19 19H5Z" fill="#0D52BD"></path>
                        <circle cx="17.5" cy="7.5" r="2.5" fill="#F0DB3F"></circle>
                      </svg>
                    </div>
                    <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">03</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Women Entrepreneur Loan</h4>
                    <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Concessional SME credit facilities for women-led businesses.</p>
                  </div>
                </article>
                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant border-l-4 border-l-light-primary rounded-r-md p-5 flex flex-col gap-3.5 hover:bg-light-primary-soft transition-colors duration-state-change shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-12 h-12 rounded-lg bg-light-primary-soft border border-light-outline-variant flex items-center justify-center shrink-0">
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <rect x="3" y="7" width="18" height="11" rx="2" fill="#003C92"></rect>
                        <circle cx="12" cy="12.5" r="3" fill="#F0DB3F"></circle>
                      </svg>
                    </div>
                    <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">04</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Trade &amp; CC Hypo</h4>
                    <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Revolving credit lines backed by business stock and receivables.</p>
                  </div>
                </article>
              </div>
              <div className="flex items-start gap-2.5 bg-light-surface-container-low border border-light-outline-variant rounded p-4">
                <Info className="w-[18px] h-[18px] text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">
                  Note: All loan products are not available at every bank. Final eligibility, interest/profit rates, loan limits, and terms are determined by each bank&#39;s own policy.
                </p>
              </div>
            </div>

            {/* Panel: Agriculture & Rural */}
            <div role="tabpanel" id="dir-panel-agri" aria-labelledby="dir-tab-agri" tabIndex={0} hidden={activeDirTab !== "agri"} className="dir-panel bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-lg">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-light-outline-variant pb-4">
                <div className="flex flex-col gap-1">
                  <h3 data-design-text-token="headline-md" className="font-headline text-headline-md text-light-on-surface">Agriculture &amp; Rural</h3>
                  <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant">Seasonal and rural enterprise credit support for farmers and agro-producers.</p>
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-light-primary-soft text-light-on-primary-soft border border-light-outline-variant">
                  <span data-design-text-token="label-sm" className="font-mono text-label-sm">3 Services</span>
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant border-l-4 border-l-light-primary rounded-r-md p-5 flex flex-col gap-3.5 hover:bg-light-primary-soft transition-colors duration-state-change shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-12 h-12 rounded-lg bg-light-primary-soft border border-light-outline-variant flex items-center justify-center shrink-0">
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M12 4C8 4 6 7 6 11C6 15 9 19 12 19C15 19 18 15 18 11C18 7 16 4 12 4Z" fill="#003C92"></path>
                        <circle cx="12" cy="11" r="3" fill="#F0DB3F"></circle>
                      </svg>
                    </div>
                    <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">01</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Crop &amp; Seasonal Loan</h4>
                    <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Low-interest financing for seeds, fertilizer, and harvest cycles.</p>
                  </div>
                </article>
                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant border-l-4 border-l-light-primary rounded-r-md p-5 flex flex-col gap-3.5 hover:bg-light-primary-soft transition-colors duration-state-change shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-12 h-12 rounded-lg bg-light-primary-soft border border-light-outline-variant flex items-center justify-center shrink-0">
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <rect x="4" y="9" width="16" height="10" rx="2" fill="#003C92"></rect>
                        <path d="M8 9V6.5C8 5.1 9.8 4 12 4C14.2 4 16 5.1 16 6.5V9" fill="#F0DB3F"></path>
                      </svg>
                    </div>
                    <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">02</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Dairy &amp; Livestock Loan</h4>
                    <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Capital support for cattle, poultry, and fisheries farms.</p>
                  </div>
                </article>
                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant border-l-4 border-l-light-primary rounded-r-md p-5 flex flex-col gap-3.5 hover:bg-light-primary-soft transition-colors duration-state-change shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-12 h-12 rounded-lg bg-light-primary-soft border border-light-outline-variant flex items-center justify-center shrink-0">
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <rect x="5" y="7" width="12" height="7" rx="1.5" fill="#003C92"></rect>
                        <circle cx="8" cy="16" r="3" fill="#F0DB3F"></circle>
                        <circle cx="17" cy="16.5" r="2" fill="#F0DB3F"></circle>
                      </svg>
                    </div>
                    <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">03</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Agro-Machinery Loan</h4>
                    <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Financing for irrigation pumps, tractors, and farm equipment.</p>
                  </div>
                </article>
              </div>
              <div className="flex items-start gap-2.5 bg-light-surface-container-low border border-light-outline-variant rounded p-4">
                <Info className="w-[18px] h-[18px] text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">
                  Note: All loan products are not available at every bank. Final eligibility, interest/profit rates, loan limits, and terms are determined by each bank&#39;s own policy.
                </p>
              </div>
            </div>

            {/* Panel: Expatriate & Special */}
            <div role="tabpanel" id="dir-panel-expatriate" aria-labelledby="dir-tab-expatriate" tabIndex={0} hidden={activeDirTab !== "expatriate"} className="dir-panel bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-lg">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-light-outline-variant pb-4">
                <div className="flex flex-col gap-1">
                  <h3 data-design-text-token="headline-md" className="font-headline text-headline-md text-light-on-surface">Expatriate &amp; Special</h3>
                  <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant">Dedicated banking assistance for overseas workers and remittance families.</p>
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-light-primary-soft text-light-on-primary-soft border border-light-outline-variant">
                  <span data-design-text-token="label-sm" className="font-mono text-label-sm">3 Services</span>
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant border-l-4 border-l-light-primary rounded-r-md p-5 flex flex-col gap-3.5 hover:bg-light-primary-soft transition-colors duration-state-change shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-12 h-12 rounded-lg bg-light-primary-soft border border-light-outline-variant flex items-center justify-center shrink-0">
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <circle cx="12" cy="12" r="8" fill="#003C92"></circle>
                        <path d="M4 12H20" stroke="#F0DB3F" strokeWidth="2"></path>
                        <ellipse cx="12" cy="12" rx="3.5" ry="8" stroke="#F0DB3F" strokeWidth="1.8"></ellipse>
                      </svg>
                    </div>
                    <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">01</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Migration Loan</h4>
                    <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Verified overseas employment financing for visa and travel costs.</p>
                  </div>
                </article>
                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant border-l-4 border-l-light-primary rounded-r-md p-5 flex flex-col gap-3.5 hover:bg-light-primary-soft transition-colors duration-state-change shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-12 h-12 rounded-lg bg-light-primary-soft border border-light-outline-variant flex items-center justify-center shrink-0">
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M12 3L4 9.5V20H20V9.5L12 3Z" fill="#003C92"></path>
                        <circle cx="12" cy="13" r="3" fill="#F0DB3F"></circle>
                      </svg>
                    </div>
                    <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">02</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Expatriate Housing Loan</h4>
                    <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Property financing tailored for non-resident Bangladeshi earners.</p>
                  </div>
                </article>
                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant border-l-4 border-l-light-primary rounded-r-md p-5 flex flex-col gap-3.5 hover:bg-light-primary-soft transition-colors duration-state-change shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-12 h-12 rounded-lg bg-light-primary-soft border border-light-outline-variant flex items-center justify-center shrink-0">
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <rect x="4" y="5" width="16" height="14" rx="2" fill="#003C92"></rect>
                        <circle cx="12" cy="12" r="3.5" fill="#F0DB3F"></circle>
                      </svg>
                    </div>
                    <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">03</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Rehabilitation Loan</h4>
                    <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Self-employment capital for returning expatriate workers.</p>
                  </div>
                </article>
              </div>
              <div className="flex items-start gap-2.5 bg-light-surface-container-low border border-light-outline-variant rounded p-4">
                <Info className="w-[18px] h-[18px] text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">
                  Note: All loan products are not available at every bank. Final eligibility, interest/profit rates, loan limits, and terms are determined by each bank&#39;s own policy.
                </p>
              </div>
            </div>

            {/* Panel: Other Banking Services */}
            <div role="tabpanel" id="dir-panel-other" aria-labelledby="dir-tab-other" tabIndex={0} hidden={activeDirTab !== "other"} className="dir-panel bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-lg">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-light-outline-variant pb-4">
                <div className="flex flex-col gap-1">
                  <h3 data-design-text-token="headline-md" className="font-headline text-headline-md text-light-on-surface">Other Banking Services</h3>
                  <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant">Essential account, deposit, and financial inclusion guidance.</p>
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-light-primary-soft text-light-on-primary-soft border border-light-outline-variant">
                  <span data-design-text-token="label-sm" className="font-mono text-label-sm">3 Services</span>
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant border-l-4 border-l-light-primary rounded-r-md p-5 flex flex-col gap-3.5 hover:bg-light-primary-soft transition-colors duration-state-change shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-12 h-12 rounded-lg bg-light-primary-soft border border-light-outline-variant flex items-center justify-center shrink-0">
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <rect x="4" y="4" width="16" height="16" rx="2.5" fill="#003C92"></rect>
                        <circle cx="12" cy="10" r="2.5" fill="#F0DB3F"></circle>
                        <rect x="8" y="14.5" width="8" height="2" rx="1" fill="#FFFFFF"></rect>
                      </svg>
                    </div>
                    <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">01</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Account Opening Guidance</h4>
                    <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Savings, current, and student account KYC file preparation.</p>
                  </div>
                </article>
                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant border-l-4 border-l-light-primary rounded-r-md p-5 flex flex-col gap-3.5 hover:bg-light-primary-soft transition-colors duration-state-change shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-12 h-12 rounded-lg bg-light-primary-soft border border-light-outline-variant flex items-center justify-center shrink-0">
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <ellipse cx="12" cy="7" rx="7" ry="3" fill="#F0DB3F"></ellipse>
                        <path d="M5 10.5C5 12.2 8.1 13.5 12 13.5C15.9 13.5 19 12.2 19 10.5V16.5C19 18.2 15.9 19.5 12 19.5C8.1 19.5 5 18.2 5 16.5V10.5Z" fill="#003C92"></path>
                      </svg>
                    </div>
                    <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">02</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">FDR &amp; DPS Schemes</h4>
                    <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Comparison of fixed and monthly deposit schemes across banks.</p>
                  </div>
                </article>
                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant border-l-4 border-l-light-primary rounded-r-md p-5 flex flex-col gap-3.5 hover:bg-light-primary-soft transition-colors duration-state-change shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-12 h-12 rounded-lg bg-light-primary-soft border border-light-outline-variant flex items-center justify-center shrink-0">
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <rect x="3" y="6" width="18" height="12" rx="2" fill="#003C92"></rect>
                        <rect x="3" y="9" width="18" height="2.5" fill="#F0DB3F"></rect>
                        <rect x="6" y="14" width="5" height="1.8" rx="0.8" fill="#FFFFFF"></rect>
                      </svg>
                    </div>
                    <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">03</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Remittance &amp; Cards</h4>
                    <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Support for official remittance channels and debit/credit card applications.</p>
                  </div>
                </article>
              </div>
              <div className="flex items-start gap-2.5 bg-light-surface-container-low border border-light-outline-variant rounded p-4">
                <Info className="w-[18px] h-[18px] text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">
                  Note: All loan products are not available at every bank. Final eligibility, interest/profit rates, loan limits, and terms are determined by each bank&#39;s own policy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Document Checklist */}
      <section id="document-checklist" className="bg-light-surface py-section-sm lg:py-section-lg border-b border-light-outline-variant">
        <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span data-design-text-token="label-md" className="font-label text-label-md uppercase tracking-wider text-light-primary">Document Checklist</span>
            <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              Basic Documents You Will Need
            </h2>
            <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Select a loan type to see the standard documents required before submitting an application.
            </p>
          </div>

          {/* COMPONENT: tabs-with-icon (Institutional Banking Dossier) */}
          <div id="checklist-tabs" data-component-id="tabs-with-icon" data-component-type="tabs" data-component-variant="vertical" className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* Left Vertical Tab Rail (Sovereign Navy) */}
            <div className="lg:col-span-4 bg-navy text-on-navy p-gutter-lg flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between pb-3 border-b border-light-primary">
                  <span data-design-text-token="label-md" className="font-label text-label-md uppercase tracking-wider text-gold">Document Dossier</span>
                  <span data-design-text-token="label-sm" className="font-mono text-label-sm text-navy-muted">6 Categories</span>
                </div>
                <div role="tablist" aria-orientation="vertical" aria-label="Loan document checklists" className="flex flex-col gap-2">
                  <button type="button" role="tab" id="doc-tab-personal" aria-selected={activeDocTab === "personal"} aria-controls="doc-panel-personal" tabIndex={activeDocTab === "personal" ? 0 : -1} onClick={() => setActiveDocTab("personal")} className={`doc-tab flex items-center justify-between gap-3 px-3.5 py-3 rounded-md border-l-4 text-left transition-colors duration-state-change cursor-pointer ${activeDocTab === "personal" ? "border-gold bg-light-primary text-light-on-primary" : "border-transparent bg-navy-deep text-navy-muted hover:text-on-navy hover:bg-light-primary-container"}`}>
                    <span className="flex items-center gap-3 min-w-0">
                      <span className="doc-tab-icon w-10 h-10 rounded-full bg-light-primary-container flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-6 h-6" viewBox="0 0 32 32" fill="none">
                          <rect x="4" y="6" width="24" height="20" rx="3" fill="#08213E"></rect>
                          <circle cx="11.5" cy="14" r="3" fill="#F0DB3F"></circle>
                          <path d="M7 22C7 19.8 9 18 11.5 18C14 18 16 19.8 16 22" fill="#F0DB3F"></path>
                          <rect x="18" y="12" width="7" height="2" rx="1" fill="#FFFFFF"></rect>
                          <rect x="18" y="16" width="5" height="2" rx="1" fill="#FFFFFF"></rect>
                        </svg>
                      </span>
                      <span className="flex flex-col min-w-0">
                        <span data-design-text-token="label-lg" className="font-label text-label-lg truncate">Personal &amp; Salary Loan</span>
                        <span data-design-text-token="label-sm" className="doc-tab-sub font-mono text-label-sm text-gold tabular-nums">01 • 6 Documents</span>
                      </span>
                    </span>
                  </button>

                  <button type="button" role="tab" id="doc-tab-home" aria-selected={activeDocTab === "home"} aria-controls="doc-panel-home" tabIndex={activeDocTab === "home" ? 0 : -1} onClick={() => setActiveDocTab("home")} className={`doc-tab flex items-center justify-between gap-3 px-3.5 py-3 rounded-md border-l-4 text-left transition-colors duration-state-change cursor-pointer ${activeDocTab === "home" ? "border-gold bg-light-primary text-light-on-primary" : "border-transparent bg-navy-deep text-navy-muted hover:text-on-navy hover:bg-light-primary-container"}`}>
                    <span className="flex items-center gap-3 min-w-0">
                      <span className="doc-tab-icon w-10 h-10 rounded-full bg-navy flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-6 h-6" viewBox="0 0 32 32" fill="none">
                          <path d="M16 4L4 14H8V26H24V14H28L16 4Z" fill="#0D52BD"></path>
                          <rect x="13.5" y="17" width="5" height="9" rx="1" fill="#F0DB3F"></rect>
                          <rect x="10" y="12" width="3.5" height="3.5" rx="0.6" fill="#FFFFFF"></rect>
                          <rect x="18.5" y="12" width="3.5" height="3.5" rx="0.6" fill="#FFFFFF"></rect>
                        </svg>
                      </span>
                      <span className="flex flex-col min-w-0">
                        <span data-design-text-token="label-lg" className="font-label text-label-lg truncate">Home Loan</span>
                        <span data-design-text-token="label-sm" className="doc-tab-sub font-mono text-label-sm text-navy-muted tabular-nums">02 • 6 Documents</span>
                      </span>
                    </span>
                  </button>

                  <button type="button" role="tab" id="doc-tab-sme" aria-selected={activeDocTab === "sme"} aria-controls="doc-panel-sme" tabIndex={activeDocTab === "sme" ? 0 : -1} onClick={() => setActiveDocTab("sme")} className={`doc-tab flex items-center justify-between gap-3 px-3.5 py-3 rounded-md border-l-4 text-left transition-colors duration-state-change cursor-pointer ${activeDocTab === "sme" ? "border-gold bg-light-primary text-light-on-primary" : "border-transparent bg-navy-deep text-navy-muted hover:text-on-navy hover:bg-light-primary-container"}`}>
                    <span className="flex items-center gap-3 min-w-0">
                      <span className="doc-tab-icon w-10 h-10 rounded-full bg-navy flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-6 h-6" viewBox="0 0 32 32" fill="none">
                          <rect x="4" y="9" width="24" height="17" rx="2.5" fill="#0D52BD"></rect>
                          <path d="M11 9V7C11 5.9 11.9 5 13 5H19C20.1 5 21 5.9 21 7V9" stroke="#B8CBE0" strokeWidth="2.2"></path>
                          <rect x="4" y="15" width="24" height="2.5" fill="#F0DB3F"></rect>
                          <rect x="14" y="14" width="4" height="5" rx="1" fill="#FFFFFF"></rect>
                        </svg>
                      </span>
                      <span className="flex flex-col min-w-0">
                        <span data-design-text-token="label-lg" className="font-label text-label-lg truncate">SME &amp; Business Loan</span>
                        <span data-design-text-token="label-sm" className="doc-tab-sub font-mono text-label-sm text-navy-muted tabular-nums">03 • 6 Documents</span>
                      </span>
                    </span>
                  </button>

                  <button type="button" role="tab" id="doc-tab-car" aria-selected={activeDocTab === "car"} aria-controls="doc-panel-car" tabIndex={activeDocTab === "car" ? 0 : -1} onClick={() => setActiveDocTab("car")} className={`doc-tab flex items-center justify-between gap-3 px-3.5 py-3 rounded-md border-l-4 text-left transition-colors duration-state-change cursor-pointer ${activeDocTab === "car" ? "border-gold bg-light-primary text-light-on-primary" : "border-transparent bg-navy-deep text-navy-muted hover:text-on-navy hover:bg-light-primary-container"}`}>
                    <span className="flex items-center gap-3 min-w-0">
                      <span className="doc-tab-icon w-10 h-10 rounded-full bg-navy flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-6 h-6" viewBox="0 0 32 32" fill="none">
                          <path d="M7 14L9.5 8.5C10 7.5 11 7 12.2 7H19.8C21 7 22 7.5 22.5 8.5L25 14H7Z" fill="#B8CBE0"></path>
                          <rect x="4" y="14" width="24" height="8.5" rx="2.5" fill="#0D52BD"></rect>
                          <circle cx="9" cy="18.2" r="1.8" fill="#F0DB3F"></circle>
                          <circle cx="23" cy="18.2" r="1.8" fill="#F0DB3F"></circle>
                        </svg>
                      </span>
                      <span className="flex flex-col min-w-0">
                        <span data-design-text-token="label-lg" className="font-label text-label-lg truncate">Car Loan</span>
                        <span data-design-text-token="label-sm" className="doc-tab-sub font-mono text-label-sm text-navy-muted tabular-nums">04 • 5 Documents</span>
                      </span>
                    </span>
                  </button>

                  <button type="button" role="tab" id="doc-tab-agri" aria-selected={activeDocTab === "agri"} aria-controls="doc-panel-agri" tabIndex={activeDocTab === "agri" ? 0 : -1} onClick={() => setActiveDocTab("agri")} className={`doc-tab flex items-center justify-between gap-3 px-3.5 py-3 rounded-md border-l-4 text-left transition-colors duration-state-change cursor-pointer ${activeDocTab === "agri" ? "border-gold bg-light-primary text-light-on-primary" : "border-transparent bg-navy-deep text-navy-muted hover:text-on-navy hover:bg-light-primary-container"}`}>
                    <span className="flex items-center gap-3 min-w-0">
                      <span className="doc-tab-icon w-10 h-10 rounded-full bg-navy flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-6 h-6" viewBox="0 0 32 32" fill="none">
                          <path d="M16 26V13" stroke="#B8CBE0" strokeWidth="2.4" strokeLinecap="round"></path>
                          <path d="M16 15C16 9.5 21 6 26 6C26 11.5 21.5 15 16 15Z" fill="#0D52BD"></path>
                          <path d="M16 18C16 13 11.5 9.5 6.5 9.5C6.5 14.5 10.5 18 16 18Z" fill="#F0DB3F"></path>
                        </svg>
                      </span>
                      <span className="flex flex-col min-w-0">
                        <span data-design-text-token="label-lg" className="font-label text-label-lg truncate">Agriculture Loan</span>
                        <span data-design-text-token="label-sm" className="doc-tab-sub font-mono text-label-sm text-navy-muted tabular-nums">05 • 4 Documents</span>
                      </span>
                    </span>
                  </button>

                  <button type="button" role="tab" id="doc-tab-expatriate" aria-selected={activeDocTab === "expatriate"} aria-controls="doc-panel-expatriate" tabIndex={activeDocTab === "expatriate" ? 0 : -1} onClick={() => setActiveDocTab("expatriate")} className={`doc-tab flex items-center justify-between gap-3 px-3.5 py-3 rounded-md border-l-4 text-left transition-colors duration-state-change cursor-pointer ${activeDocTab === "expatriate" ? "border-gold bg-light-primary text-light-on-primary" : "border-transparent bg-navy-deep text-navy-muted hover:text-on-navy hover:bg-light-primary-container"}`}>
                    <span className="flex items-center gap-3 min-w-0">
                      <span className="doc-tab-icon w-10 h-10 rounded-full bg-navy flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-6 h-6" viewBox="0 0 32 32" fill="none">
                          <circle cx="16" cy="16" r="11" fill="#0D52BD"></circle>
                          <ellipse cx="16" cy="16" rx="5.5" ry="11" stroke="#F0DB3F" strokeWidth="1.6"></ellipse>
                          <line x1="5" y1="16" x2="27" y2="16" stroke="#FFFFFF" strokeWidth="1.5"></line>
                          <circle cx="22.5" cy="9.5" r="3" fill="#F0DB3F"></circle>
                        </svg>
                      </span>
                      <span className="flex flex-col min-w-0">
                        <span data-design-text-token="label-lg" className="font-label text-label-lg truncate">Expatriate Loan</span>
                        <span data-design-text-token="label-sm" className="doc-tab-sub font-mono text-label-sm text-navy-muted tabular-nums">06 • 5 Documents</span>
                      </span>
                    </span>
                  </button>
                </div>
              </div>

              {/* File Assistance Footer inside Navy Rail */}
              <div className="border-t border-light-primary pt-4 flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-full bg-navy-deep flex items-center justify-center shrink-0">
                  <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M4 5C4 3.9 4.9 3 6 3H14L19 8V19C19 20.1 18.1 21 17 21H6C4.9 21 4 20.1 4 19V5Z" fill="#0D52BD"></path>
                    <path d="M14 3V8H19" fill="#F0DB3F"></path>
                    <rect x="7.5" y="11.5" width="8" height="1.8" rx="0.9" fill="#FFFFFF"></rect>
                    <rect x="7.5" y="15" width="5.5" height="1.8" rx="0.9" fill="#F0DB3F"></rect>
                  </svg>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span data-design-text-token="label-md" className="font-label text-label-md text-on-navy">File Preparation Support</span>
                  <a href="tel:01704188000" data-design-text-token="label-sm" className="font-mono text-label-sm text-gold hover:underline">Helpline: 01704188000</a>
                </div>
              </div>
            </div>

            {/* Right Detail Checklist Panels */}
            <div className="lg:col-span-8 flex flex-col justify-between">
              {/* Personal & Salary Loan (Default Active) */}
              <div role="tabpanel" id="doc-panel-personal" aria-labelledby="doc-tab-personal" tabIndex={0} hidden={activeDocTab !== "personal"} className="doc-panel flex flex-col h-full justify-between">
                <div>
                  <div className="bg-light-surface-container-low px-gutter-lg lg:px-gutter-xl py-5 border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex items-center justify-center shrink-0">
                        <svg className="w-10 h-10" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                          <rect x="4" y="6" width="24" height="20" rx="3" fill="#003C92"></rect>
                          <circle cx="11.5" cy="14" r="3" fill="#F0DB3F"></circle>
                          <path d="M7 22C7 19.8 9 18 11.5 18C14 18 16 19.8 16 22" fill="#F0DB3F"></path>
                          <rect x="18" y="12" width="7" height="2" rx="1" fill="#FFFFFF"></rect>
                          <rect x="18" y="16" width="5" height="2" rx="1" fill="#FFFFFF"></rect>
                        </svg>
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <h3 data-design-text-token="headline-md" className="font-headline text-headline-md text-light-on-surface">Personal &amp; Salary Loan</h3>
                        <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Identity, employment &amp; income verification</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy text-on-navy">
                      <span className="w-2 h-2 rounded-full bg-gold" aria-hidden="true"></span>
                      <span data-design-text-token="label-sm" className="font-mono text-label-sm">6 Items</span>
                    </span>
                  </div>

                  <ul className="px-gutter-lg lg:px-gutter-xl py-gutter-md grid grid-cols-1 md:grid-cols-2 gap-x-gutter-xl">
                    <li className="flex items-center gap-4 py-4 border-b border-light-outline-variant">
                      <span className="w-12 h-12 rounded-md bg-light-primary-soft flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none"><rect x="3" y="5" width="22" height="18" rx="3" fill="#003C92"></rect><circle cx="9.5" cy="12.5" r="2.5" fill="#F0DB3F"></circle><path d="M5.5 19C5.5 17 7.3 15.5 9.5 15.5C11.7 15.5 13.5 17 13.5 19" fill="#F0DB3F"></path><rect x="15.5" y="10.5" width="6.5" height="2" rx="1" fill="#FFFFFF"></rect><rect x="15.5" y="14.5" width="4.5" height="2" rx="1" fill="#FFFFFF"></rect></svg>
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">DOC 01</span>
                        <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">National ID Card (NID)</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-4 py-4 border-b border-light-outline-variant">
                      <span className="w-12 h-12 rounded-md bg-light-primary-soft flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none"><rect x="5" y="4" width="18" height="20" rx="2.5" fill="#003C92"></rect><circle cx="14" cy="11.5" r="3" fill="#F0DB3F"></circle><path d="M9 19.5C9 17 11.2 15.5 14 15.5C16.8 15.5 19 17 19 19.5" fill="#F0DB3F"></path></svg>
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">DOC 02</span>
                        <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Passport-size photographs</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-4 py-4 border-b border-light-outline-variant">
                      <span className="w-12 h-12 rounded-md bg-light-primary-soft flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none"><rect x="5" y="7" width="18" height="16" rx="2.5" fill="#003C92"></rect><rect x="11" y="3.5" width="6" height="5" rx="1.2" fill="#F0DB3F"></rect><rect x="8.5" y="13" width="11" height="2" rx="1" fill="#FFFFFF"></rect><rect x="8.5" y="17" width="7" height="2" rx="1" fill="#F0DB3F"></rect></svg>
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">DOC 03</span>
                        <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Employment ID Card</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-4 py-4 border-b border-light-outline-variant">
                      <span className="w-12 h-12 rounded-md bg-light-primary-soft flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none"><path d="M6 4H17L22 9V24H6V4Z" fill="#003C92"></path><path d="M17 4V9H22" fill="#F0DB3F"></path><rect x="9.5" y="13" width="9" height="2" rx="1" fill="#FFFFFF"></rect><rect x="9.5" y="17" width="6" height="2" rx="1" fill="#F0DB3F"></rect></svg>
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">DOC 04</span>
                        <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Salary Certificate &amp; recent pay slips</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-4 py-4 border-b border-light-outline-variant md:border-b-0">
                      <span className="w-12 h-12 rounded-md bg-light-primary-soft flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none"><rect x="4" y="5" width="20" height="18" rx="2.5" fill="#003C92"></rect><rect x="8" y="14" width="3" height="5" rx="1" fill="#F0DB3F"></rect><rect x="12.5" y="11" width="3" height="8" rx="1" fill="#FFFFFF"></rect><rect x="17" y="9" width="3" height="10" rx="1" fill="#F0DB3F"></rect></svg>
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">DOC 05</span>
                        <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">6–12 months Bank Statement (per bank requirement)</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-4 py-4">
                      <span className="w-12 h-12 rounded-md bg-light-primary-soft flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none"><path d="M14 4C9.6 4 6 7.5 6 11.8C6 17.5 14 24 14 24C14 24 22 17.5 22 11.8C22 7.5 18.4 4 14 4Z" fill="#003C92"></path><circle cx="14" cy="11.5" r="3.5" fill="#F0DB3F"></circle></svg>
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">DOC 06</span>
                        <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Proof of current address</span>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="bg-light-surface-container-low border-t border-light-outline-variant px-gutter-lg lg:px-gutter-xl py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">
                    Additional documents may be required depending on each bank&#39;s internal checklist.
                  </p>
                  <a href="#contact-desk" data-design-text-token="label-md" className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap shrink-0">Contact Banking Desk</a>
                </div>
              </div>

              {/* Home Loan */}
              <div role="tabpanel" id="doc-panel-home" aria-labelledby="doc-tab-home" tabIndex={0} hidden={activeDocTab !== "home"} className="doc-panel flex flex-col h-full justify-between">
                <div>
                  <div className="bg-light-surface-container-low px-gutter-lg lg:px-gutter-xl py-5 border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex items-center justify-center shrink-0">
                        <svg className="w-10 h-10" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                          <path d="M16 4L4 14H8V26H24V14H28L16 4Z" fill="#003C92"></path>
                          <rect x="13.5" y="17" width="5" height="9" rx="1" fill="#F0DB3F"></rect>
                          <rect x="10" y="12" width="3.5" height="3.5" rx="0.6" fill="#FFFFFF"></rect>
                          <rect x="18.5" y="12" width="3.5" height="3.5" rx="0.6" fill="#FFFFFF"></rect>
                        </svg>
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <h3 data-design-text-token="headline-md" className="font-headline text-headline-md text-light-on-surface">Home Loan</h3>
                        <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Identity, tax, property deed &amp; income records</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy text-on-navy">
                      <span className="w-2 h-2 rounded-full bg-gold" aria-hidden="true"></span>
                      <span data-design-text-token="label-sm" className="font-mono text-label-sm">6 Items</span>
                    </span>
                  </div>

                  <ul className="px-gutter-lg lg:px-gutter-xl py-gutter-md grid grid-cols-1 md:grid-cols-2 gap-x-gutter-xl">
                    <li className="flex items-center gap-4 py-4 border-b border-light-outline-variant">
                      <span className="w-12 h-12 rounded-md bg-light-primary-soft flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none"><rect x="3" y="5" width="22" height="18" rx="3" fill="#003C92"></rect><circle cx="9.5" cy="12.5" r="2.5" fill="#F0DB3F"></circle><path d="M5.5 19C5.5 17 7.3 15.5 9.5 15.5C11.7 15.5 13.5 17 13.5 19" fill="#F0DB3F"></path><rect x="15.5" y="10.5" width="6.5" height="2" rx="1" fill="#FFFFFF"></rect><rect x="15.5" y="14.5" width="4.5" height="2" rx="1" fill="#FFFFFF"></rect></svg>
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">DOC 01</span>
                        <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Applicant &amp; Co-applicant NID</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-4 py-4 border-b border-light-outline-variant">
                      <span className="w-12 h-12 rounded-md bg-light-primary-soft flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none"><path d="M6 4H17L22 9V24H6V4Z" fill="#003C92"></path><path d="M17 4V9H22" fill="#F0DB3F"></path><rect x="9.5" y="13" width="9" height="2" rx="1" fill="#FFFFFF"></rect><rect x="9.5" y="17" width="6" height="2" rx="1" fill="#F0DB3F"></rect></svg>
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">DOC 02</span>
                        <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">TIN Certificate &amp; Tax Return</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-4 py-4 border-b border-light-outline-variant">
                      <span className="w-12 h-12 rounded-md bg-light-primary-soft flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none"><path d="M14 4L4 12H7V23H21V12H24L14 4Z" fill="#003C92"></path><rect x="11.5" y="15" width="5" height="8" rx="1" fill="#F0DB3F"></rect></svg>
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">DOC 03</span>
                        <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Title Deed, Mutation &amp; Khatiyan</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-4 py-4 border-b border-light-outline-variant">
                      <span className="w-12 h-12 rounded-md bg-light-primary-soft flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none"><rect x="4" y="5" width="20" height="18" rx="2" fill="#003C92"></rect><rect x="7" y="8" width="14" height="12" stroke="#F0DB3F" strokeWidth="1.6"></rect><line x1="14" y1="8" x2="14" y2="20" stroke="#FFFFFF" strokeWidth="1.4"></line><line x1="7" y1="14" x2="21" y2="14" stroke="#FFFFFF" strokeWidth="1.4"></line></svg>
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">DOC 04</span>
                        <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Approved Building Plan (RAJUK / Pourashava)</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-4 py-4 border-b border-light-outline-variant md:border-b-0">
                      <span className="w-12 h-12 rounded-md bg-light-primary-soft flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none"><rect x="4" y="5" width="20" height="18" rx="2.5" fill="#003C92"></rect><rect x="8" y="14" width="3" height="5" rx="1" fill="#F0DB3F"></rect><rect x="12.5" y="11" width="3" height="8" rx="1" fill="#FFFFFF"></rect><rect x="17" y="9" width="3" height="10" rx="1" fill="#F0DB3F"></rect></svg>
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">DOC 05</span>
                        <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">12 months Bank Statement</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-4 py-4">
                      <span className="w-12 h-12 rounded-md bg-light-primary-soft flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="10" fill="#003C92"></circle><circle cx="14" cy="14" r="5" fill="#F0DB3F"></circle><path d="M12 14L13.5 15.5L16.5 12.5" stroke="#08213E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">DOC 06</span>
                        <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Income Proof (Salary / Business)</span>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="bg-light-surface-container-low border-t border-light-outline-variant px-gutter-lg lg:px-gutter-xl py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">
                    Additional documents may be required depending on each bank&#39;s internal checklist.
                  </p>
                  <a href="#contact-desk" data-design-text-token="label-md" className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap shrink-0">Contact Banking Desk</a>
                </div>
              </div>

              {/* SME & Business Loan */}
              <div role="tabpanel" id="doc-panel-sme" aria-labelledby="doc-tab-sme" tabIndex={0} hidden={activeDocTab !== "sme"} className="doc-panel flex flex-col h-full justify-between">
                <div>
                  <div className="bg-light-surface-container-low px-gutter-lg lg:px-gutter-xl py-5 border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex items-center justify-center shrink-0">
                        <svg className="w-10 h-10" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                          <rect x="4" y="9" width="24" height="17" rx="2.5" fill="#003C92"></rect>
                          <path d="M11 9V7C11 5.9 11.9 5 13 5H19C20.1 5 21 5.9 21 7V9" stroke="#003C92" strokeWidth="2.2"></path>
                          <rect x="4" y="15" width="24" height="2.5" fill="#F0DB3F"></rect>
                          <rect x="14" y="14" width="4" height="5" rx="1" fill="#FFFFFF"></rect>
                        </svg>
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <h3 data-design-text-token="headline-md" className="font-headline text-headline-md text-light-on-surface">SME &amp; Business Loan</h3>
                        <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Trade license, financial &amp; premises papers</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy text-on-navy">
                      <span className="w-2 h-2 rounded-full bg-gold" aria-hidden="true"></span>
                      <span data-design-text-token="label-sm" className="font-mono text-label-sm">6 Items</span>
                    </span>
                  </div>

                  <ul className="px-gutter-lg lg:px-gutter-xl py-gutter-md grid grid-cols-1 md:grid-cols-2 gap-x-gutter-xl">
                    <li className="flex items-center gap-4 py-4 border-b border-light-outline-variant">
                      <span className="w-12 h-12 rounded-md bg-light-primary-soft flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none"><path d="M6 4H17L22 9V24H6V4Z" fill="#003C92"></path><path d="M17 4V9H22" fill="#F0DB3F"></path><rect x="9.5" y="13" width="9" height="2" rx="1" fill="#FFFFFF"></rect><rect x="9.5" y="17" width="6" height="2" rx="1" fill="#F0DB3F"></rect></svg>
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">DOC 01</span>
                        <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Valid Trade License (last 2–3 years)</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-4 py-4 border-b border-light-outline-variant">
                      <span className="w-12 h-12 rounded-md bg-light-primary-soft flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none"><rect x="3" y="5" width="22" height="18" rx="3" fill="#003C92"></rect><circle cx="9.5" cy="12.5" r="2.5" fill="#F0DB3F"></circle><path d="M5.5 19C5.5 17 7.3 15.5 9.5 15.5C11.7 15.5 13.5 17 13.5 19" fill="#F0DB3F"></path><rect x="15.5" y="10.5" width="6.5" height="2" rx="1" fill="#FFFFFF"></rect></svg>
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">DOC 02</span>
                        <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Owner &amp; Guarantor NID</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-4 py-4 border-b border-light-outline-variant">
                      <span className="w-12 h-12 rounded-md bg-light-primary-soft flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none"><rect x="4" y="5" width="20" height="18" rx="2.5" fill="#003C92"></rect><rect x="8" y="14" width="3" height="5" rx="1" fill="#F0DB3F"></rect><rect x="12.5" y="11" width="3" height="8" rx="1" fill="#FFFFFF"></rect><rect x="17" y="9" width="3" height="10" rx="1" fill="#F0DB3F"></rect></svg>
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">DOC 03</span>
                        <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">12 months Business Bank Statement</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-4 py-4 border-b border-light-outline-variant">
                      <span className="w-12 h-12 rounded-md bg-light-primary-soft flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="10" fill="#003C92"></circle><circle cx="14" cy="14" r="5" fill="#F0DB3F"></circle><path d="M12 14L13.5 15.5L16.5 12.5" stroke="#08213E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">DOC 04</span>
                        <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">TIN Certificate &amp; VAT Registration (if applicable)</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-4 py-4 border-b border-light-outline-variant md:border-b-0">
                      <span className="w-12 h-12 rounded-md bg-light-primary-soft flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none"><path d="M5 11L7 5H21L23 11H5Z" fill="#F0DB3F"></path><rect x="6" y="11" width="16" height="12" rx="1.5" fill="#003C92"></rect><rect x="11" y="15" width="6" height="8" fill="#FFFFFF"></rect></svg>
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">DOC 05</span>
                        <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Shop / Office Tenancy Agreement</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-4 py-4">
                      <span className="w-12 h-12 rounded-md bg-light-primary-soft flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none"><rect x="5" y="4" width="18" height="20" rx="2" fill="#003C92"></rect><rect x="8.5" y="9" width="11" height="2" rx="1" fill="#F0DB3F"></rect><rect x="8.5" y="13.5" width="11" height="2" rx="1" fill="#FFFFFF"></rect><rect x="8.5" y="18" width="7" height="2" rx="1" fill="#FFFFFF"></rect></svg>
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">DOC 06</span>
                        <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Stock &amp; Sales Ledger Summary</span>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="bg-light-surface-container-low border-t border-light-outline-variant px-gutter-lg lg:px-gutter-xl py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">
                    Additional documents may be required depending on each bank&#39;s internal checklist.
                  </p>
                  <a href="#contact-desk" data-design-text-token="label-md" className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap shrink-0">Contact Banking Desk</a>
                </div>
              </div>

              {/* Car Loan */}
              <div role="tabpanel" id="doc-panel-car" aria-labelledby="doc-tab-car" tabIndex={0} hidden={activeDocTab !== "car"} className="doc-panel flex flex-col h-full justify-between">
                <div>
                  <div className="bg-light-surface-container-low px-gutter-lg lg:px-gutter-xl py-5 border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex items-center justify-center shrink-0">
                        <svg className="w-10 h-10" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                          <path d="M7 14L9.5 8.5C10 7.5 11 7 12.2 7H19.8C21 7 22 7.5 22.5 8.5L25 14H7Z" fill="#0D52BD"></path>
                          <rect x="4" y="14" width="24" height="8.5" rx="2.5" fill="#003C92"></rect>
                          <circle cx="9" cy="18.2" r="1.8" fill="#F0DB3F"></circle>
                          <circle cx="23" cy="18.2" r="1.8" fill="#F0DB3F"></circle>
                          <rect x="7" y="22.5" width="3.5" height="2.5" rx="0.8" fill="#08213E"></rect>
                          <rect x="21.5" y="22.5" width="3.5" height="2.5" rx="0.8" fill="#08213E"></rect>
                        </svg>
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <h3 data-design-text-token="headline-md" className="font-headline text-headline-md text-light-on-surface">Car Loan</h3>
                        <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Identity, dealer quotation &amp; income proof</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy text-on-navy">
                      <span className="w-2 h-2 rounded-full bg-gold" aria-hidden="true"></span>
                      <span data-design-text-token="label-sm" className="font-mono text-label-sm">5 Items</span>
                    </span>
                  </div>

                  <ul className="px-gutter-lg lg:px-gutter-xl py-gutter-md grid grid-cols-1 md:grid-cols-2 gap-x-gutter-xl">
                    <li className="flex items-center gap-4 py-4 border-b border-light-outline-variant">
                      <span className="w-12 h-12 rounded-md bg-light-primary-soft flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none"><rect x="3" y="5" width="22" height="18" rx="3" fill="#003C92"></rect><circle cx="9.5" cy="12.5" r="2.5" fill="#F0DB3F"></circle><path d="M5.5 19C5.5 17 7.3 15.5 9.5 15.5C11.7 15.5 13.5 17 13.5 19" fill="#F0DB3F"></path><rect x="15.5" y="10.5" width="6.5" height="2" rx="1" fill="#FFFFFF"></rect></svg>
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">DOC 01</span>
                        <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">National ID Card (NID) &amp; TIN</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-4 py-4 border-b border-light-outline-variant">
                      <span className="w-12 h-12 rounded-md bg-light-primary-soft flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none"><path d="M6 4H17L22 9V24H6V4Z" fill="#003C92"></path><path d="M17 4V9H22" fill="#F0DB3F"></path><rect x="9.5" y="13" width="9" height="2" rx="1" fill="#FFFFFF"></rect><rect x="9.5" y="17" width="6" height="2" rx="1" fill="#F0DB3F"></rect></svg>
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">DOC 02</span>
                        <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Vehicle Price Quotation from Dealer</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-4 py-4 border-b border-light-outline-variant">
                      <span className="w-12 h-12 rounded-md bg-light-primary-soft flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none"><rect x="5" y="7" width="18" height="16" rx="2.5" fill="#003C92"></rect><rect x="11" y="3.5" width="6" height="5" rx="1.2" fill="#F0DB3F"></rect><rect x="8.5" y="13" width="11" height="2" rx="1" fill="#FFFFFF"></rect></svg>
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">DOC 03</span>
                        <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Salary Certificate or Trade License</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-4 py-4 border-b border-light-outline-variant">
                      <span className="w-12 h-12 rounded-md bg-light-primary-soft flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none"><rect x="4" y="5" width="20" height="18" rx="2.5" fill="#003C92"></rect><rect x="8" y="14" width="3" height="5" rx="1" fill="#F0DB3F"></rect><rect x="12.5" y="11" width="3" height="8" rx="1" fill="#FFFFFF"></rect><rect x="17" y="9" width="3" height="10" rx="1" fill="#F0DB3F"></rect></svg>
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">DOC 04</span>
                        <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">6–12 months Bank Statement</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-4 py-4">
                      <span className="w-12 h-12 rounded-md bg-light-primary-soft flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none"><path d="M14 4C9.6 4 6 7.5 6 11.8C6 17.5 14 24 14 24C14 24 22 17.5 22 11.8C22 7.5 18.4 4 14 4Z" fill="#003C92"></path><circle cx="14" cy="11.5" r="3.5" fill="#F0DB3F"></circle></svg>
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">DOC 05</span>
                        <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Utility Bill Copy (Current Address)</span>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="bg-light-surface-container-low border-t border-light-outline-variant px-gutter-lg lg:px-gutter-xl py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">
                    Additional documents may be required depending on each bank&#39;s internal checklist.
                  </p>
                  <a href="#contact-desk" data-design-text-token="label-md" className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap shrink-0">Contact Banking Desk</a>
                </div>
              </div>

              {/* Agriculture Loan */}
              <div role="tabpanel" id="doc-panel-agri" aria-labelledby="doc-tab-agri" tabIndex={0} hidden={activeDocTab !== "agri"} className="doc-panel flex flex-col h-full justify-between">
                <div>
                  <div className="bg-light-surface-container-low px-gutter-lg lg:px-gutter-xl py-5 border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex items-center justify-center shrink-0">
                        <svg className="w-10 h-10" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                          <path d="M16 26V13" stroke="#003C92" strokeWidth="2.4" strokeLinecap="round"></path>
                          <path d="M16 15C16 9.5 21 6 26 6C26 11.5 21.5 15 16 15Z" fill="#003C92"></path>
                          <path d="M16 18C16 13 11.5 9.5 6.5 9.5C6.5 14.5 10.5 18 16 18Z" fill="#F0DB3F"></path>
                          <rect x="8" y="25" width="16" height="2.5" rx="1.25" fill="#0D52BD"></rect>
                        </svg>
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <h3 data-design-text-token="headline-md" className="font-headline text-headline-md text-light-on-surface">Agriculture Loan</h3>
                        <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Farmer ID, land &amp; local verification papers</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy text-on-navy">
                      <span className="w-2 h-2 rounded-full bg-gold" aria-hidden="true"></span>
                      <span data-design-text-token="label-sm" className="font-mono text-label-sm">4 Items</span>
                    </span>
                  </div>

                  <ul className="px-gutter-lg lg:px-gutter-xl py-gutter-md grid grid-cols-1 md:grid-cols-2 gap-x-gutter-xl">
                    <li className="flex items-center gap-4 py-4 border-b border-light-outline-variant">
                      <span className="w-12 h-12 rounded-md bg-light-primary-soft flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none"><rect x="3" y="5" width="22" height="18" rx="3" fill="#003C92"></rect><circle cx="9.5" cy="12.5" r="2.5" fill="#F0DB3F"></circle><path d="M5.5 19C5.5 17 7.3 15.5 9.5 15.5C11.7 15.5 13.5 17 13.5 19" fill="#F0DB3F"></path><rect x="15.5" y="10.5" width="6.5" height="2" rx="1" fill="#FFFFFF"></rect></svg>
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">DOC 01</span>
                        <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">National ID Card (NID)</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-4 py-4 border-b border-light-outline-variant">
                      <span className="w-12 h-12 rounded-md bg-light-primary-soft flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none"><path d="M14 23V12" stroke="#003C92" strokeWidth="2.2" strokeLinecap="round"></path><path d="M14 14C14 9.5 18 6.5 22.5 6.5C22.5 11 18.8 14 14 14Z" fill="#003C92"></path><path d="M14 16.5C14 12.2 10.2 9.2 6 9.2C6 13.5 9.5 16.5 14 16.5Z" fill="#F0DB3F"></path></svg>
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">DOC 02</span>
                        <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Krishi Card (if available)</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-4 py-4 border-b border-light-outline-variant md:border-b-0">
                      <span className="w-12 h-12 rounded-md bg-light-primary-soft flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none"><path d="M6 4H17L22 9V24H6V4Z" fill="#003C92"></path><path d="M17 4V9H22" fill="#F0DB3F"></path><rect x="9.5" y="13" width="9" height="2" rx="1" fill="#FFFFFF"></rect><rect x="9.5" y="17" width="6" height="2" rx="1" fill="#F0DB3F"></rect></svg>
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">DOC 03</span>
                        <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Land Ownership or Lease Papers</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-4 py-4">
                      <span className="w-12 h-12 rounded-md bg-light-primary-soft flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="10" fill="#003C92"></circle><circle cx="14" cy="14" r="5" fill="#F0DB3F"></circle><path d="M12 14L13.5 15.5L16.5 12.5" stroke="#08213E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">DOC 04</span>
                        <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Local Chairman / Union Certificate</span>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="bg-light-surface-container-low border-t border-light-outline-variant px-gutter-lg lg:px-gutter-xl py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">
                    Additional documents may be required depending on each bank&#39;s internal checklist.
                  </p>
                  <a href="#contact-desk" data-design-text-token="label-md" className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap shrink-0">Contact Banking Desk</a>
                </div>
              </div>

              {/* Expatriate Loan */}
              <div role="tabpanel" id="doc-panel-expatriate" aria-labelledby="doc-tab-expatriate" tabIndex={0} hidden={activeDocTab !== "expatriate"} className="doc-panel flex flex-col h-full justify-between">
                <div>
                  <div className="bg-light-surface-container-low px-gutter-lg lg:px-gutter-xl py-5 border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex items-center justify-center shrink-0">
                        <svg className="w-10 h-10" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                          <circle cx="16" cy="16" r="11" fill="#003C92"></circle>
                          <ellipse cx="16" cy="16" rx="5.5" ry="11" stroke="#F0DB3F" strokeWidth="1.6"></ellipse>
                          <line x1="5" y1="16" x2="27" y2="16" stroke="#FFFFFF" strokeWidth="1.5"></line>
                          <circle cx="22.5" cy="9.5" r="3" fill="#F0DB3F"></circle>
                        </svg>
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <h3 data-design-text-token="headline-md" className="font-headline text-headline-md text-light-on-surface">Expatriate Loan</h3>
                        <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Passport, BMET clearance &amp; remittance records</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy text-on-navy">
                      <span className="w-2 h-2 rounded-full bg-gold" aria-hidden="true"></span>
                      <span data-design-text-token="label-sm" className="font-mono text-label-sm">5 Items</span>
                    </span>
                  </div>

                  <ul className="px-gutter-lg lg:px-gutter-xl py-gutter-md grid grid-cols-1 md:grid-cols-2 gap-x-gutter-xl">
                    <li className="flex items-center gap-4 py-4 border-b border-light-outline-variant">
                      <span className="w-12 h-12 rounded-md bg-light-primary-soft flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none"><rect x="6" y="4" width="16" height="20" rx="2.5" fill="#003C92"></rect><circle cx="14" cy="12" r="4" fill="#F0DB3F"></circle><rect x="9.5" y="18.5" width="9" height="2" rx="1" fill="#FFFFFF"></rect></svg>
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">DOC 01</span>
                        <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Valid Passport &amp; Visa Copy</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-4 py-4 border-b border-light-outline-variant">
                      <span className="w-12 h-12 rounded-md bg-light-primary-soft flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none"><rect x="3" y="5" width="22" height="18" rx="3" fill="#003C92"></rect><circle cx="9.5" cy="12.5" r="2.5" fill="#F0DB3F"></circle><rect x="15.5" y="10.5" width="6.5" height="2" rx="1" fill="#FFFFFF"></rect><rect x="15.5" y="14.5" width="4.5" height="2" rx="1" fill="#FFFFFF"></rect></svg>
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">DOC 02</span>
                        <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">BMET Smart Card / Clearance</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-4 py-4 border-b border-light-outline-variant">
                      <span className="w-12 h-12 rounded-md bg-light-primary-soft flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none"><path d="M6 4H17L22 9V24H6V4Z" fill="#003C92"></path><path d="M17 4V9H22" fill="#F0DB3F"></path><rect x="9.5" y="13" width="9" height="2" rx="1" fill="#FFFFFF"></rect><rect x="9.5" y="17" width="6" height="2" rx="1" fill="#F0DB3F"></rect></svg>
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">DOC 03</span>
                        <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Job Contract / Work Permit</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-4 py-4 border-b border-light-outline-variant">
                      <span className="w-12 h-12 rounded-md bg-light-primary-soft flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="10" fill="#003C92"></circle><circle cx="14" cy="14" r="5" fill="#F0DB3F"></circle><path d="M12 14L13.5 15.5L16.5 12.5" stroke="#08213E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">DOC 04</span>
                        <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Applicant &amp; Local Guarantor NID</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-4 py-4">
                      <span className="w-12 h-12 rounded-md bg-light-primary-soft flex items-center justify-center shrink-0" aria-hidden="true">
                        <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none"><rect x="4" y="5" width="20" height="18" rx="2.5" fill="#003C92"></rect><rect x="8" y="14" width="3" height="5" rx="1" fill="#F0DB3F"></rect><rect x="12.5" y="11" width="3" height="8" rx="1" fill="#FFFFFF"></rect><rect x="17" y="9" width="3" height="10" rx="1" fill="#F0DB3F"></rect></svg>
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span data-design-text-token="label-sm" className="font-mono text-label-sm text-light-outline tabular-nums">DOC 05</span>
                        <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Remittance / Bank Account Record</span>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="bg-light-surface-container-low border-t border-light-outline-variant px-gutter-lg lg:px-gutter-xl py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">
                    Additional documents may be required depending on each bank&#39;s internal checklist.
                  </p>
                  <a href="#contact-desk" data-design-text-token="label-md" className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap shrink-0">Contact Banking Desk</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Transparency & Ethics */}
      <section id="transparency" className="bg-light-surface-container-low py-section-sm lg:py-section-lg border-b border-light-outline-variant">
        <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span data-design-text-token="label-md" className="font-label text-label-md uppercase tracking-wider text-light-primary">Transparency &amp; Ethics</span>
            <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              Our Commitment to Safe Banking Support
            </h2>
            <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant text-pretty">
              RMKS operates with strict ethical safeguards to protect every applicant&#39;s rights, privacy, and finances.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant border-l-4 border-l-navy rounded-r-lg p-gutter-lg flex items-start gap-gutter-md shadow-sm">
              <div className="w-14 h-14 rounded-lg bg-light-primary-soft border border-light-outline-variant flex items-center justify-center shrink-0">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 2L4 5.5V11.5C4 16.8 7.4 21.6 12 23C16.6 21.6 20 16.8 20 11.5V5.5L12 2Z" fill="#003C92"></path>
                  <circle cx="12" cy="12" r="4.5" fill="#F0DB3F"></circle>
                  <path d="M10.2 12L11.5 13.3L14.2 10.6" stroke="#08213E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </div>
              <div className="flex flex-col gap-1.5">
                <span data-design-text-token="label-sm" className="font-mono text-label-sm uppercase tracking-wider text-light-primary">Safeguard 01</span>
                <h3 data-design-text-token="headline-sm" className="font-title text-headline-sm text-light-on-surface">No False Approval Guarantees</h3>
                <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  We assist with information and file preparation, but loan approval decisions rest strictly with the respective bank.
                </p>
              </div>
            </article>

            <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant border-l-4 border-l-navy rounded-r-lg p-gutter-lg flex items-start gap-gutter-md shadow-sm">
              <div className="w-14 h-14 rounded-lg bg-light-primary-soft border border-light-outline-variant flex items-center justify-center shrink-0">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" fill="#003C92"></circle>
                  <circle cx="12" cy="12" r="5" fill="#F0DB3F"></circle>
                  <path d="M6.5 6.5L17.5 17.5" stroke="#08213E" strokeWidth="2.2" strokeLinecap="round"></path>
                </svg>
              </div>
              <div className="flex flex-col gap-1.5">
                <span data-design-text-token="label-sm" className="font-mono text-label-sm uppercase tracking-wider text-light-primary">Safeguard 02</span>
                <h3 data-design-text-token="headline-sm" className="font-title text-headline-sm text-light-on-surface">Zero Personal Fees for Approval</h3>
                <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  No RMKS officer is permitted to accept personal money in the name of securing loan approval.
                </p>
              </div>
            </article>

            <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant border-l-4 border-l-navy rounded-r-lg p-gutter-lg flex items-start gap-gutter-md shadow-sm">
              <div className="w-14 h-14 rounded-lg bg-light-primary-soft border border-light-outline-variant flex items-center justify-center shrink-0">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M8 10V7.5C8 5.3 9.8 3.5 12 3.5C14.2 3.5 16 5.3 16 7.5V10" stroke="#003C92" strokeWidth="2.4" strokeLinecap="round"></path>
                  <rect x="5" y="10" width="14" height="10.5" rx="2.5" fill="#003C92"></rect>
                  <circle cx="12" cy="15" r="2.2" fill="#F0DB3F"></circle>
                </svg>
              </div>
              <div className="flex flex-col gap-1.5">
                <span data-design-text-token="label-sm" className="font-mono text-label-sm uppercase tracking-wider text-light-primary">Safeguard 03</span>
                <h3 data-design-text-token="headline-sm" className="font-title text-headline-sm text-light-on-surface">Strict Document Confidentiality</h3>
                <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Your NID, bank statements, and financial records are handled with complete privacy and care.
                </p>
              </div>
            </article>

            <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant border-l-4 border-l-navy rounded-r-lg p-gutter-lg flex items-start gap-gutter-md shadow-sm">
              <div className="w-14 h-14 rounded-lg bg-light-primary-soft border border-light-outline-variant flex items-center justify-center shrink-0">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="5" y="3" width="14" height="18" rx="2" fill="#003C92"></rect>
                  <rect x="8" y="7.5" width="8" height="2" rx="1" fill="#FFFFFF"></rect>
                  <rect x="8" y="11.5" width="5" height="2" rx="1" fill="#FFFFFF"></rect>
                  <circle cx="16.5" cy="16.5" r="4" fill="#F0DB3F"></circle>
                  <path d="M15 16.5L16.1 17.6L18.2 15.5" stroke="#08213E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </div>
              <div className="flex flex-col gap-1.5">
                <span data-design-text-token="label-sm" className="font-mono text-label-sm uppercase tracking-wider text-light-primary">Safeguard 04</span>
                <h3 data-design-text-token="headline-sm" className="font-title text-headline-sm text-light-on-surface">Authentic Information Only</h3>
                <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  We never support forged documents or inaccurate disclosures, ensuring full compliance with banking laws.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Section 6: Bottom CTA Banner */}
      <section id="contact-desk" className="bg-light-surface-container-lowest py-section-sm lg:py-section-lg">
        <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8">
          <div className="bg-navy text-on-navy rounded-xl p-gutter-xl lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center shadow-lg">
            <div className="lg:col-span-8 flex flex-col gap-gutter-md">
              <span data-design-text-token="label-md" className="font-label text-label-md uppercase tracking-wider text-gold">
                RMKS Banking Support Desk
              </span>
              <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-navy text-balance">
                Our commitment in serving humanity: transparency and cooperation in banking services.
              </h2>
              <p data-design-text-token="body-md" className="font-body text-body-md text-navy-muted max-w-prose text-pretty">
                Need help choosing the right bank loan or preparing your application file? Reach out to our trained banking coordinators.
              </p>
              <p data-design-text-token="label-sm" className="font-mono text-label-sm text-navy-muted pt-1">
                Ref: RMKS/BS/2026/001 — Rupali Manab Kalyan Society (RMKS)
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-gutter-md">
              <button id="open-inquiry-btn" type="button" onClick={() => { setIsInquirySubmitted(false); setIsInquiryOpen(true); }} className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-gold text-on-gold hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold transition-opacity duration-state-change">
                <span data-design-text-token="label-lg" className="font-label text-label-lg">Submit an Inquiry</span>
                <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
              </button>

              <a href="tel:01704188000" className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-navy-deep text-on-navy-deep border border-light-outline hover:bg-light-primary transition-colors duration-state-change">
                <Phone className="w-[18px] h-[18px] text-gold" aria-hidden="true" />
                <span data-design-text-token="label-lg" className="font-label text-label-lg tabular-nums">Direct Helpline: 01704188000</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
        {/* Inquiry Modal */}
        <div
          id="inquiry-modal"
          hidden={!isInquiryOpen}
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-title"
          className="fixed inset-0 z-50 bg-navy-deep/75 flex items-center justify-center p-4"
        >
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg max-w-lg w-full p-gutter-xl shadow-xl flex flex-col gap-gutter-md">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-md uppercase tracking-wider text-light-primary">
                  RMKS Banking Desk
                </span>
                <h3
                  id="inquiry-title"
                  className="font-headline text-headline-md text-light-on-surface"
                >
                  Request Loan Guidance
                </h3>
              </div>
              <button
                id="close-inquiry-btn"
                type="button"
                aria-label="Close inquiry modal"
                onClick={() => setIsInquiryOpen(false)}
                className="w-9 h-9 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low cursor-pointer"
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
                <label
                  htmlFor="inq-name"
                  className="font-label text-label-lg text-light-on-surface"
                >
                  Full Name
                </label>
                <input
                  id="inq-name"
                  type="text"
                  required
                  placeholder="Enter your full name"
                  className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="inq-phone"
                  className="font-label text-label-lg text-light-on-surface"
                >
                  Mobile Number
                </label>
                <input
                  id="inq-phone"
                  type="tel"
                  required
                  placeholder="01XXXXXXXXX"
                  className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="inq-category"
                  className="font-label text-label-lg text-light-on-surface"
                >
                  Loan Category
                </label>
                <select
                  id="inq-category"
                  className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-light-on-surface focus:border-light-primary focus:outline-none"
                >
                  <option>Personal &amp; Retail</option>
                  <option>Home &amp; Property</option>
                  <option>Vehicle Finance</option>
                  <option>SME &amp; Business</option>
                  <option>Agriculture &amp; Rural</option>
                  <option>Expatriate &amp; Special</option>
                  <option>Other Banking Services</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
              >
                <span className="font-label text-label-lg">
                  Send Inquiry to Banking Desk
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
                Your inquiry has been noted. Our banking coordinator will reach
                out shortly, or call 01704188000 directly.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer settings={settings} />
    </>
  );
}
