"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, TrendingUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function OurServicesSection() {
  const { language } = useLanguage();
  const isBn = language === "BN";

  return (
    <section
      id="services"
      className="bg-[#F8FAFC] py-20 lg:py-24 border-b border-outline-variant overflow-hidden"
    >
      <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-14 lg:mb-16">
          <h2 className="font-headline text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-deep-brand text-balance">
            {isBn ? (
              <>
                আমাদের <span className="text-accent-gold">সেবাসমূহ</span>
              </>
            ) : (
              <>
                Our <span className="text-accent-gold">Services</span>
              </>
            )}
          </h2>
          <p className="mt-3.5 text-sm sm:text-base text-slate-600 leading-relaxed text-pretty max-w-xl mx-auto">
            {isBn
              ? "বাংলাদেশের ক্রমবর্ধমান ব্যবসা, শিল্প এবং বৃহৎ পরিসরের ব্যাংক অর্থায়নের জন্য নির্মিত।"
              : "Built for Bangladesh's growing enterprises, industries, and large-scale bank financing."}
          </p>
        </div>

        {/* Two-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Text & CTA */}
          <div className="lg:col-span-6 flex flex-col items-start">
            {/* Brand Badge */}
            <div className="flex items-center gap-3.5 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0A2558] via-[#10387A] to-[#0D6EFD] flex items-center justify-center shrink-0 shadow-[0_8px_20px_rgba(10,37,88,0.22)] ring-1 ring-[#E5B842]/40">
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 28 28"
                  fill="none"
                  aria-hidden="true"
                >
                  {/* Shield / Institutional Frame */}
                  <path
                    d="M14 2.5L23.5 6.2V13.4C23.5 19.1 19.4 23.6 14 25.5C8.6 23.6 4.5 19.1 4.5 13.4V6.2L14 2.5Z"
                    fill="#FFFFFF"
                    fillOpacity="0.1"
                    stroke="#F5C451"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                  {/* Ascending Financial Bars */}
                  <rect x="8.5" y="15.2" width="2.4" height="4.8" rx="1" fill="#FFFFFF" />
                  <rect x="12.8" y="12.6" width="2.4" height="7.4" rx="1" fill="#FFFFFF" />
                  <rect x="17.1" y="9.8" width="2.4" height="10.2" rx="1" fill="#F5C451" />
                  {/* Growth Trend Line */}
                  <path
                    d="M8.5 12.2L13.2 9.4L16.2 10.6L19.6 7.4"
                    stroke="#F5C451"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-headline text-lg sm:text-xl font-bold text-[#0A2558] leading-tight">
                  {isBn ? "আরএমকেএস ফাইন্যান্স" : "RMKS Finance"}
                </span>
                <span className="text-xs font-medium text-slate-500 mt-0.5">
                  {isBn ? "সকল ব্যাংক সহায়তা সেবা" : "All Bank Support Service"}
                </span>
              </div>
            </div>

            {/* Eyebrow */}
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] text-[#0052CC] mb-4">
              {isBn
                ? "কর্পোরেট ও বৃহৎ ব্যাংক লোন"
                : "CORPORATE & BIG BANK LOANS"}
            </span>

            {/* Copy */}
            <div className="space-y-4 text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-xl">
              <p>
                {isBn
                  ? "ব্যাংক লোন অ্যাডভাইজরি হলো আরএমকেএস-এর প্রধান আর্থিক সেবা। বাংলাদেশের সকল শীর্ষস্থানীয় সরকারি ও বেসরকারি ব্যাংকে বৃহৎ কর্পোরেট, শিল্প, বাণিজ্যিক রিয়েল এস্টেট এবং সিন্ডিকেট ব্যাংক ঋণ কাঠামোগতভাবে প্রস্তুত ও অনুমোদনে আমরা বিশেষজ্ঞ।"
                  : "Bank Loan Advisory is RMKS's flagship financial service. We specialize in structuring and securing large-ticket corporate, industrial, commercial real estate, and syndicate bank loans across all leading public and private banks in Bangladesh."}
              </p>
              <p>
                {isBn
                  ? "প্রকল্পের সম্ভাব্যতা যাচাই ও ডকুমেন্টেশন থেকে শুরু করে সরাসরি ব্যাংক সমন্বয় এবং দ্রুত ঋণ বিতরণ পর্যন্ত—আরএমকেএস প্রতিষ্ঠিত ব্যবসা ও বৃহৎ বিনিয়োগকারীদের নির্ভরযোগ্য ও স্বচ্ছভাবে মূলধন পেতে সহায়তা করে।"
                  : "From project feasibility and documentation to direct bank coordination and fast disbursement, RMKS helps established businesses and large investors access high-value capital—reliably and transparently."}
              </p>
            </div>

            {/* CTA */}
            <Link
              href="/finance"
              className="group inline-flex items-center gap-3 mt-7 text-xs font-bold uppercase tracking-wider text-[#0D6EFD] hover:text-[#0052CC] transition-colors"
            >
              <span>{isBn ? "আরও জানুন" : "LEARN MORE"}</span>
              <span className="w-9 h-9 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center text-[#0D6EFD] transition-transform duration-200 group-hover:translate-x-1 group-hover:border-[#0D6EFD]/30">
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>

          {/* Right Column: Circular Image + Decorative Arc + Floating Stat Card */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-[290px] h-[290px] sm:w-[360px] sm:h-[360px] lg:w-[390px] lg:h-[390px]">
              {/* Decorative Bottom-Right Gold Arc */}
              <svg
                className="pointer-events-none absolute -bottom-4 -right-4 w-32 h-32 sm:w-36 sm:h-36 z-0"
                viewBox="0 0 120 120"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M 22 96 A 52 52 0 0 0 106 58"
                  stroke="#E0B94F"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>

              {/* Main Circular Photo */}
              <div className="relative z-10 w-full h-full rounded-full overflow-hidden border-[6px] border-white shadow-[0_18px_45px_rgba(15,23,42,0.14)] bg-slate-200">
                <Image
                  src="/images/finance/big-loan-corporate.jpg"
                  alt={
                    isBn
                      ? "কর্পোরেট ও ব্যাংক লোন পরামর্শ সেবা"
                      : "Corporate and industrial bank loan advisory"
                  }
                  fill
                  sizes="(max-width: 640px) 290px, (max-width: 1024px) 360px, 390px"
                  className="object-cover"
                />
              </div>

              {/* Floating Stat Card (Bottom-Left) */}
              <div className="absolute -bottom-3 -left-3 sm:bottom-2 sm:-left-10 z-20 rounded-2xl bg-white px-5 py-4 shadow-[0_14px_35px_rgba(15,23,42,0.12)] border border-slate-100 min-w-[215px] sm:min-w-[240px]">
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="w-7 h-7 rounded-full bg-[#D4AF37] flex items-center justify-center shrink-0">
                    <TrendingUp className="w-3.5 h-3.5 text-[#0A2558]" />
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    {isBn ? "ব্যাংক লোন সীমা" : "BANK LOAN RANGE"}
                  </span>
                </div>
                <p className="font-headline text-lg sm:text-xl font-bold text-[#0A2558] tabular-nums leading-snug">
                  {isBn ? "৳৫০ লক্ষ – ৳৫০ কোটি+" : "৳50 Lakh – ৳50 Cr+"}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {isBn
                    ? "কর্পোরেট ও শিল্প ঋণ"
                    : "Corporate & industrial loans"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
