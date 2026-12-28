"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Building2,
  Calculator,
  CheckCircle2,
  Clock,
  FileText,
  HelpCircle,
  Info,
  Layers,
  PhoneCall,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LoanEmiCalculatorSection } from "@/components/finance/LoanEmiCalculatorSection";
import { SplitTitle } from "@/components/ui/SplitTitle";
import { useLanguage } from "@/context/LanguageContext";
import {
  FINANCE_LOANS_DATA,
  getFinanceLoanBySlug,
  type FinanceLoanRecord,
} from "@/data/finance-loans-data";
import type { NavItem, SiteSettings } from "@/types/rmks";

interface LoanDetailClientShellProps {
  loan: FinanceLoanRecord;
  enSettings: SiteSettings;
  enNavigation: NavItem[];
  bnSettings: SiteSettings;
  bnNavigation: NavItem[];
}

export function LoanDetailClientShell({
  loan,
  enSettings,
  enNavigation,
  bnSettings,
  bnNavigation,
}: LoanDetailClientShellProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";

  const settings = isBn ? bnSettings : enSettings;
  const navigation = isBn ? bnNavigation : enNavigation;
  const detail = isBn ? loan.bn : loan.en;

  const relatedLoans = loan.relatedSlugs
    .map((slug) => getFinanceLoanBySlug(slug))
    .filter((item): item is FinanceLoanRecord => Boolean(item));

  const otherLoans =
    relatedLoans.length > 0
      ? relatedLoans
      : FINANCE_LOANS_DATA.filter((item) => item.slug !== loan.slug).slice(
          0,
          3
        );

  return (
    <div className="min-h-screen flex flex-col bg-white text-heading-text">
      <Header settings={settings} navigation={navigation} />

      <main className="flex-1">
        {/* Hero & Breadcrumb Banner */}
        <section className="bg-gradient-to-br from-deep-brand via-[#033999] to-primary-brand text-white border-b-4 border-accent-gold">
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-blue-100 mb-6"
            >
              <Link
                href="/"
                className="hover:text-accent-gold transition-colors"
              >
                {isBn ? "হোম" : "Home"}
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                href="/finance"
                className="hover:text-accent-gold transition-colors"
              >
                {isBn ? "ফাইন্যান্স ও লোন" : "Finance"}
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-accent-gold font-semibold">
                {detail.title}
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-accent-gold font-label text-xs font-bold uppercase tracking-wider">
                    <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                    {detail.category}
                  </span>
                  {loan.slug === "corporate-loan" && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-gold text-deep-brand font-label text-xs font-extrabold uppercase tracking-wider shadow-sm">
                      <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      {isBn
                        ? "বৃহৎ কর্পোরেট ও সিন্ডিকেট ঋণ · ৫০ লক্ষ – ১০০ কোটি+"
                        : "Large-Scale & Syndicated · BDT 50L – 100Cr+"}
                    </span>
                  )}
                </div>

                <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-tight mt-4 text-white">
                  <SplitTitle
                    text={detail.title}
                    firstClassName="text-white"
                    secondClassName="text-accent-gold"
                  />
                </h1>

                <p className="font-body text-base sm:text-lg text-blue-50/95 leading-relaxed mt-3.5 max-w-2xl">
                  {detail.tagline}
                </p>

                <p className="font-body text-sm text-blue-100/90 leading-relaxed mt-2.5 max-w-2xl">
                  {detail.summary}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/contact-us"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-accent-gold text-deep-brand font-label text-sm font-bold shadow-md hover:bg-light-gold transition-colors"
                  >
                    <PhoneCall className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {isBn
                        ? "আবেদন / পরামর্শ নিন"
                        : "Request Consultation"}
                    </span>
                  </Link>
                  <a
                    href="#emi-calculator"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white/15 border border-white/30 text-white font-label text-sm font-semibold hover:bg-white/25 transition-colors"
                  >
                    <Calculator className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {isBn ? "ইএমআই ক্যালকুলেটর" : "EMI Calculator"}
                    </span>
                  </a>
                </div>
              </div>

              {/* Right Quick Summary Highlights */}
              <div className="lg:col-span-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 p-4">
                  <div className="flex items-center gap-2 text-accent-gold text-xs font-semibold">
                    <Wallet className="w-4 h-4" aria-hidden="true" />
                    <span>{isBn ? "ঋণের সীমা" : "Loan Range"}</span>
                  </div>
                  <p className="mt-1.5 text-sm font-bold text-white tabular-nums">
                    {detail.keyHighlights.amountRange}
                  </p>
                </div>

                <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 p-4">
                  <div className="flex items-center gap-2 text-accent-gold text-xs font-semibold">
                    <Clock className="w-4 h-4" aria-hidden="true" />
                    <span>{isBn ? "পরিশোধ মেয়াদ" : "Tenure"}</span>
                  </div>
                  <p className="mt-1.5 text-sm font-bold text-white tabular-nums">
                    {detail.keyHighlights.tenure}
                  </p>
                </div>

                <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 p-4">
                  <div className="flex items-center gap-2 text-accent-gold text-xs font-semibold">
                    <Layers className="w-4 h-4" aria-hidden="true" />
                    <span>{isBn ? "প্রসেসিং সময়" : "Processing"}</span>
                  </div>
                  <p className="mt-1.5 text-sm font-bold text-white tabular-nums">
                    {detail.keyHighlights.processingTime}
                  </p>
                </div>

                <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 p-4">
                  <div className="flex items-center gap-2 text-accent-gold text-xs font-semibold">
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    <span>{isBn ? "জামানত" : "Security"}</span>
                  </div>
                  <p className="mt-1.5 text-sm font-bold text-white">
                    {detail.keyHighlights.collateral}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Detailed Content Body */}
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Left 8 Columns: Extensive Details */}
              <div className="lg:col-span-8 flex flex-col gap-10">
                {/* Comprehensive Overview */}
                <article className="rounded-2xl border border-outline-variant bg-light-background/50 p-6 sm:p-8">
                  <span className="font-label text-xs font-bold uppercase tracking-wider text-primary-brand">
                    {isBn ? "বিস্তারিত বিবরণ" : "COMPREHENSIVE OVERVIEW"}
                  </span>
                  <h2 className="font-headline text-2xl sm:text-3xl font-bold text-deep-brand mt-1.5">
                    {isBn
                      ? `${detail.title} সম্পর্কে বিস্তারিত জানুন`
                      : `Understanding ${detail.title} with RMKS`}
                  </h2>
                  <div className="mt-5 flex flex-col gap-4 text-body-text text-sm sm:text-base leading-relaxed">
                    {detail.overviewParagraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                </article>

                {/* Features & Eligibility Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Key Features */}
                  <div className="rounded-2xl border border-outline-variant bg-white p-6 shadow-sm">
                    <div className="flex items-center gap-2.5 mb-4">
                      <span className="w-9 h-9 rounded-lg bg-primary-brand/10 text-primary-brand flex items-center justify-center">
                        <BadgeCheck className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <h3 className="font-headline text-lg font-bold text-deep-brand">
                        {isBn
                          ? "মূল বৈশিষ্ট্য ও সুবিধাসমূহ"
                          : "Key Features & Benefits"}
                      </h3>
                    </div>
                    <ul className="flex flex-col gap-3">
                      {detail.features.map((feat, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-body-text leading-relaxed"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-primary-brand shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Eligibility Criteria */}
                  <div className="rounded-2xl border border-outline-variant bg-white p-6 shadow-sm">
                    <div className="flex items-center gap-2.5 mb-4">
                      <span className="w-9 h-9 rounded-lg bg-deep-brand/10 text-deep-brand flex items-center justify-center">
                        <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <h3 className="font-headline text-lg font-bold text-deep-brand">
                        {isBn ? "আবেদনের যোগ্যতা" : "Eligibility Criteria"}
                      </h3>
                    </div>
                    <ul className="flex flex-col gap-3">
                      {detail.eligibility.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-body-text leading-relaxed"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-deep-brand shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Required Documents Checklist */}
                <div className="rounded-2xl border border-outline-variant bg-white p-6 sm:p-8 shadow-sm">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="w-10 h-10 rounded-xl bg-accent-gold/20 text-deep-brand flex items-center justify-center">
                      <FileText className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-headline text-xl font-bold text-deep-brand">
                        {isBn
                          ? "প্রয়োজনীয় কাগজপত্রের তালিকা"
                          : "Required Documents Checklist"}
                      </h3>
                      <p className="text-xs sm:text-sm text-body-text mt-0.5">
                        {isBn
                          ? "দ্রুত প্রসেসিংয়ের জন্য নিচের কাগজপত্রগুলো প্রস্তুত রাখুন"
                          : "Keep these records ready for faster RMKS file verification and bank submission"}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {detail.documents.map((doc, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3 rounded-xl border border-outline-variant/70 bg-light-background/60 p-3.5 text-sm text-heading-text leading-snug"
                      >
                        <span className="w-6 h-6 rounded-full bg-primary-brand text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                          {idx + 1}
                        </span>
                        <span>{doc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 4-Step Application Process */}
                <div className="rounded-2xl border border-outline-variant bg-light-background p-6 sm:p-8">
                  <span className="font-label text-xs font-bold uppercase tracking-wider text-primary-brand">
                    {isBn ? "ধাপে ধাপে প্রক্রিয়া" : "HOW IT WORKS"}
                  </span>
                  <h3 className="font-headline text-xl sm:text-2xl font-bold text-deep-brand mt-1">
                    {isBn
                      ? "RMKS-এর মাধ্যমে ঋণ সমন্বয় প্রক্রিয়া"
                      : "Step-by-Step RMKS Coordination Process"}
                  </h3>
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {detail.processSteps.map((step) => (
                      <div
                        key={step.step}
                        className="rounded-xl bg-white border border-outline-variant p-5 flex flex-col gap-2"
                      >
                        <span className="font-numeric text-xs font-bold px-2.5 py-1 rounded-md bg-primary-brand/10 text-primary-brand w-fit">
                          {isBn ? `ধাপ ${step.step}` : `STEP ${step.step}`}
                        </span>
                        <h4 className="font-headline text-base font-bold text-deep-brand">
                          {step.title}
                        </h4>
                        <p className="text-sm text-body-text leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* FAQs */}
                {detail.faqs.length > 0 && (
                  <div className="rounded-2xl border border-outline-variant bg-white p-6 sm:p-8 shadow-sm">
                    <div className="flex items-center gap-2.5 mb-5">
                      <HelpCircle
                        className="w-5 h-5 text-primary-brand"
                        aria-hidden="true"
                      />
                      <h3 className="font-headline text-xl font-bold text-deep-brand">
                        {isBn
                          ? "সচরাচর জিজ্ঞাসিত প্রশ্ন (FAQ)"
                          : "Frequently Asked Questions"}
                      </h3>
                    </div>
                    <div className="flex flex-col divide-y divide-outline-variant">
                      {detail.faqs.map((faq, idx) => (
                        <div key={idx} className="py-4 first:pt-0 last:pb-0">
                          <h4 className="font-headline text-base font-bold text-heading-text">
                            {faq.question}
                          </h4>
                          <p className="mt-1.5 text-sm text-body-text leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Important Policy Note */}
                <div className="flex items-start gap-3 rounded-xl border border-primary-brand/25 bg-primary-brand/5 p-5">
                  <Info
                    className="w-5 h-5 text-primary-brand shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-xs sm:text-sm text-deep-brand leading-relaxed">
                    <strong>
                      {isBn ? "গুরুত্বপূর্ণ তথ্য: " : "Important Note: "}
                    </strong>
                    {detail.importantNote}
                  </p>
                </div>
              </div>

              {/* Right 4 Columns: Sidebar CTA, All Loans & Back Link */}
              <aside className="lg:col-span-4 flex flex-col gap-6">
                {/* Direct Advisory Card */}
                <div className="rounded-2xl bg-deep-brand text-white p-6 shadow-md">
                  <span className="text-xs font-bold uppercase tracking-wider text-accent-gold">
                    {isBn ? "RMKS ব্যাংকিং ডেস্ক" : "RMKS BANKING DESK"}
                  </span>
                  <h3 className="font-headline text-xl font-bold mt-2">
                    {isBn
                      ? "এই ঋণের জন্য সহায়তা চান?"
                      : "Need Help With This Loan?"}
                  </h3>
                  <p className="mt-2.5 text-sm text-blue-100 leading-relaxed">
                    {isBn
                      ? "আমাদের ব্যাংকিং সমন্বয়কারী দল আপনার কাগজপত্র যাচাই করে উপযুক্ত ব্যাংকের সাথে সংযোগ স্থাপনে সহায়তা করবে।"
                      : "Our banking coordination team reviews your eligibility and helps prepare your complete bank submission file."}
                  </p>
                  <div className="mt-5 flex flex-col gap-2.5">
                    <Link
                      href="/contact-us"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-accent-gold text-deep-brand font-label text-sm font-bold hover:bg-light-gold transition-colors"
                    >
                      <span>
                        {isBn ? "এখনই যোগাযোগ করুন" : "Contact RMKS Advisor"}
                      </span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/finance"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-white/10 text-white font-label text-sm font-semibold hover:bg-white/20 transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {isBn ? "সব ঋণ দেখুন" : "Back to All Finance"}
                      </span>
                    </Link>
                  </div>
                </div>

                {/* Related Loans */}
                <div className="rounded-2xl border border-outline-variant bg-white p-6 shadow-sm">
                  <h3 className="font-headline text-lg font-bold text-deep-brand mb-4">
                    {isBn ? "সম্পর্কিত অন্যান্য ঋণ" : "Related Loan Programs"}
                  </h3>
                  <div className="flex flex-col gap-3">
                    {otherLoans.map((rel) => {
                      const relDetail = isBn ? rel.bn : rel.en;
                      return (
                        <Link
                          key={rel.slug}
                          href={`/finance/${rel.slug}`}
                          className="group rounded-xl border border-outline-variant p-3.5 hover:border-primary-brand hover:bg-light-background transition-all flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-heading-text group-hover:text-primary-brand transition-colors truncate">
                              {relDetail.title}
                            </p>
                            <p className="text-xs text-body-text truncate mt-0.5">
                              {relDetail.keyHighlights.amountRange}
                            </p>
                          </div>
                          <ArrowRight
                            className="w-4 h-4 text-primary-brand shrink-0 group-hover:translate-x-0.5 transition-transform"
                            aria-hidden="true"
                          />
                        </Link>
                      );
                    })}
                  </div>
                </div>

                {/* Quick All Loans List */}
                <div className="rounded-2xl border border-outline-variant bg-light-background p-6">
                  <h3 className="font-headline text-base font-bold text-deep-brand mb-3">
                    {isBn ? "সকল লোন ক্যাটাগরি" : "Browse All Loan Details"}
                  </h3>
                  <ul className="flex flex-col gap-1.5">
                    {FINANCE_LOANS_DATA.map((item) => {
                      const itemDetail = isBn ? item.bn : item.en;
                      const isCurrent = item.slug === loan.slug;
                      return (
                        <li key={item.slug}>
                          <Link
                            href={`/finance/${item.slug}`}
                            className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                              isCurrent
                                ? "bg-primary-brand text-white font-semibold"
                                : "text-body-text hover:bg-white hover:text-primary-brand"
                            }`}
                          >
                            {itemDetail.title}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <LoanEmiCalculatorSection />
      </main>

      <Footer settings={settings} />
    </div>
  );
}
