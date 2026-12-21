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
                  <img src="/images/finance/hero-slide-1.png" alt="Women microfinance and savings passbook support through RMKS" className="w-full h-full object-cover object-top" />
                  <figcaption className="absolute bottom-2 left-2 right-2 bg-navy/90 text-on-navy px-3 py-2 rounded-lg">
                    <span data-design-text-token="label-sm" className="font-mono text-label-sm text-gold uppercase block">01 · Microfinance</span>
                    <span data-design-text-token="title-md" className="font-title text-title-md text-on-navy">Women Savings Support</span>
                  </figcaption>
                </figure>

                <figure className="rounded-xl overflow-hidden border border-light-outline-variant shadow-md h-48 relative">
                  <img src="/images/news/microfinance-sme-forum.jpg" alt="Small textile and retail entrepreneur supported by SME banking guidance" className="w-full h-full object-cover object-top" />
                  <figcaption className="absolute bottom-2 left-2 right-2 bg-navy/90 text-on-navy px-3 py-2 rounded-lg">
                    <span data-design-text-token="label-sm" className="font-mono text-label-sm text-gold uppercase block">03 · SME &amp; Retail</span>
                    <span data-design-text-token="title-md" className="font-title text-title-md text-on-navy">Enterprise Financing</span>
                  </figcaption>
                </figure>
              </div>

              {/* Sub-column 2 (Staggered Downward: Medium Top + Tall Bottom) */}
              <div className="flex flex-col gap-gutter-md lg:mt-8">
                <figure className="rounded-xl overflow-hidden border border-light-outline-variant shadow-md h-48 relative">
                  <img src="/images/finance/hero-slide-2.png" alt="RMKS field banking officer coordinating transparent group loan disbursement" className="w-full h-full object-cover object-top" />
                  <figcaption className="absolute bottom-2 left-2 right-2 bg-navy/90 text-on-navy px-3 py-2 rounded-lg">
                    <span data-design-text-token="label-sm" className="font-mono text-label-sm text-gold uppercase block">02 · Field Desk</span>
                    <span data-design-text-token="title-md" className="font-title text-title-md text-on-navy">Group Loan Guidance</span>
                  </figcaption>
                </figure>

                <figure className="rounded-xl overflow-hidden border border-light-outline-variant shadow-md h-64 relative">
                  <img src="/images/news/bank-loan-advisory.jpg" alt="Authorized bank officer consulting with enterprise applicants" className="w-full h-full object-cover object-top" />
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
