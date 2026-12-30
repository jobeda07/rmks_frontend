"use client";

import Image from "next/image";
import { TrendingUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { ArrowCtaLink } from "@/components/ui/ArrowCtaLink";

export function OurServicesSection() {
  const { language } = useLanguage();
  const isBn = language === "BN";

  return (
    <section
      id="services"
      className="bg-white pt-16 pb-8 sm:py-20 lg:py-24 overflow-hidden"
    >
      <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8">
        {/* Two-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Eyebrow, Title, Copy & CTA */}
          <div className="lg:col-span-6 flex flex-col items-start">
            {/* Eyebrow */}
            <span className="inline-block text-sm font-semibold text-body-text mb-3">
              {isBn
                ? "কর্পোরেট ও বৃহৎ ব্যাংক লোন"
                : "Corporate & Big Bank Loans"}
            </span>

            {/* Main Heading */}
            <h2 className="font-headline text-2xl sm:text-3xl lg:text-[36px] font-bold tracking-tight text-deep-brand leading-[1.2] text-balance mb-6">
              {isBn ? (
                <>
                  আমাদের সেবায় আপনার জীবন হবে{" "}
                  <span className="text-accent-gold">সহজ ও স্বাচ্ছন্দ্যময়</span>
                </>
              ) : (
                <>
                  We Make Your Life Comfortable{" "}
                  <span className="text-accent-gold">With Our Services</span>
                </>
              )}
            </h2>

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
            <ArrowCtaLink
              href="/finance"
              label={isBn ? "আরও জানুন" : "Learn More"}
              className="mt-7"
            />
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
              <div className="animate-loan-card-float absolute -bottom-3 -left-3 sm:bottom-2 sm:-left-10 z-20 rounded-2xl bg-white px-5 py-4 shadow-[0_14px_35px_rgba(15,23,42,0.12)] border border-slate-100 min-w-[215px] sm:min-w-[240px] transition-shadow duration-300 hover:shadow-[0_18px_42px_rgba(0,42,119,0.18)]">
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="w-7 h-7 rounded-full bg-[#D4AF37] flex items-center justify-center shrink-0">
                    <TrendingUp className="w-3.5 h-3.5 text-[#0A2558]" />
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    {isBn ? "ব্যাংক লোন সীমা" : "BANK LOAN RANGE"}
                  </span>
                </div>
                <p className="font-headline text-lg sm:text-xl font-bold text-[#0A2558] tabular-nums leading-snug">
                  {isBn ? "৳৫০ লক্ষ – ৳৫০০০ কোটি+" : "৳50 Lakh – ৳5000 Cr+"}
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
