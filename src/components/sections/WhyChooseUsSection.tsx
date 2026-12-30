"use client";

import Image from "next/image";
import { Award, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface ReasonItem {
  number: string;
  title: string;
  description: string;
}

export function WhyChooseUsSection() {
  const { language } = useLanguage();
  const isBn = language === "BN";

  const reasons: ReasonItem[] = isBn
    ? [
        {
          number: "১",
          title: "বিশ্বস্ত অল-ব্যাংক ঋণ সহায়তা",
          description:
            "আরএমকেএস ব্যক্তি, এসএমই এবং কর্পোরেট উদ্যোক্তাদের বাংলাদেশের শীর্ষ ব্যাংকগুলোর সাথে সংযুক্ত করে। স্বচ্ছ পরামর্শ, দ্রুত ডকুমেন্টেশন এবং উপযোগী ঋণ সমাধানের মাধ্যমে আমরা অর্থায়ন প্রক্রিয়াকে সহজ করি।",
        },
        {
          number: "২",
          title: "স্বচ্ছ ও মানবকল্যাণমুখী সেবা",
          description:
            "২০০৭ সাল থেকে আমাদের নিবেদিত টিম নৈতিকতা, ন্যায্য পরামর্শ এবং সম্পূর্ণ সহায়তার মাধ্যমে পরিবার, তরুণ ও ব্যবসায়ীদের আত্মবিশ্বাসের সাথে এগিয়ে যেতে সহায়তা করে আসছে।",
        },
      ]
    : [
        {
          number: "1",
          title: "Trusted All-Bank Loan Support",
          description:
            "RMKS connects individuals, SMEs, and enterprises with leading banks across Bangladesh—providing transparent guidance, faster documentation, and tailored financing solutions without unnecessary complexity.",
        },
        {
          number: "2",
          title: "Transparent & Community-First Service",
          description:
            "Since 2007, our dedicated advisory and field teams have prioritized ethical practices, fair guidance, and end-to-end support—empowering families, youth, and businesses with confidence and peace of mind.",
        },
      ];

  return (
    <section
      id="why-choose-us"
      className="bg-white py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Left Column: Eyebrow, Heading & Numbered Reasons */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <span className="inline-block text-sm font-semibold text-body-text mb-3">
              {isBn ? "কেন আমাদের বেছে নেবেন" : "Why Choose Us"}
            </span>

            <h2 className="font-headline text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-deep-brand leading-[1.15] text-balance mb-8 sm:mb-10">
              {isBn ? (
                <>
                  আমরা দিচ্ছি আপনাকে{" "}
                  <span className="text-accent-gold">সেরা সেবা</span>
                </>
              ) : (
                <>
                  We Are Giving You{" "}
                  <span className="text-accent-gold">The Best Services</span>
                </>
              )}
            </h2>

            <div className="w-full flex flex-col">
              {reasons.map((item, idx) => (
                <div
                  key={item.number}
                  className={
                    idx < reasons.length - 1
                      ? "pb-7 mb-7 border-b border-dashed border-slate-200"
                      : ""
                  }
                >
                  <div className="flex items-start gap-4 sm:gap-5">
                    <div className="w-11 h-11 rounded-full border-2 border-primary-brand/80 bg-white text-primary-brand flex items-center justify-center font-headline font-bold text-base shrink-0 shadow-xs mt-0.5">
                      {item.number}
                    </div>
                    <div className="flex flex-col gap-2">
                      <h3 className="font-headline text-lg sm:text-xl font-bold text-deep-brand leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-[15px] text-body-text leading-relaxed text-pretty">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Overlapping Photo Collage + Floating Badges */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto w-full max-w-[540px] pt-4 pb-8 sm:pb-10">
              {/* Background Large Photo (Top-Right) */}
              <div className="animate-why-float-slow relative w-[80%] ml-auto aspect-[4/3.3] rounded-2xl overflow-hidden shadow-[0_18px_45px_rgba(0,42,119,0.12)] bg-slate-200 group">
                <Image
                  src="/images/projects/bank_loan_project.png"
                  alt={
                    isBn
                      ? "আরএমকেএস ব্যাংক ঋণ ও আর্থিক পরামর্শ সেবা"
                      : "RMKS bank loan and financial advisory service"
                  }
                  fill
                  sizes="(max-width: 768px) 80vw, 430px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>

              {/* Floating Experience Card (Top-Left) */}
              <div className="animate-why-float-badge absolute top-10 sm:top-14 left-0 sm:left-3 z-20 bg-white rounded-xl px-4 py-3 sm:px-5 sm:py-3.5 shadow-[0_14px_35px_rgba(0,42,119,0.14)] border border-slate-100 flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full bg-primary-container text-primary-brand flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col">
                  <span className="font-headline text-xl sm:text-2xl font-bold text-deep-brand leading-none">
                    {isBn ? "১৯+" : "19+"}
                  </span>
                  <span className="text-xs font-medium text-body-text mt-1 whitespace-nowrap">
                    {isBn ? "বছরের অভিজ্ঞতা" : "Years of Experience"}
                  </span>
                </div>
              </div>

              {/* Foreground Overlapping Photo (Bottom-Left) */}
              <div className="animate-why-float-alt relative z-10 -mt-24 sm:-mt-32 w-[56%] aspect-[4/3.4] rounded-2xl overflow-hidden ring-[5px] ring-white shadow-[0_20px_50px_rgba(0,42,119,0.16)] bg-slate-200 group">
                <Image
                  src="/images/finance/hero-slide-1.png"
                  alt={
                    isBn
                      ? "আরএমকেএস ক্ষুদ্রঋণ ও সঞ্চয় কার্যক্রম"
                      : "RMKS microfinance and savings support"
                  }
                  fill
                  sizes="(max-width: 768px) 56vw, 300px"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>

              {/* Circular Stamp Seal Badge (Bottom-Center/Right) */}
              <div
                className="absolute bottom-2 sm:bottom-4 left-[42%] sm:left-[44%] z-20 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white shadow-[0_12px_32px_rgba(0,42,119,0.18)] border border-slate-100 flex items-center justify-center"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 120 120"
                  className="animate-why-seal-spin w-full h-full p-1"
                >
                  <defs>
                    <path
                      id="rmks-seal-circle"
                      d="M 60, 60 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
                    />
                  </defs>
                  <text
                    fill="#002a77"
                    fontSize="9.2"
                    fontWeight="700"
                    letterSpacing="2.1"
                  >
                    <textPath href="#rmks-seal-circle" startOffset="0%">
                      RMKS FINANCIAL • EST. 2007 •
                    </textPath>
                  </text>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-deep-brand to-primary-brand flex items-center justify-center shadow-inner ring-2 ring-accent-gold/60">
                    <ShieldCheck
                      className="w-5 h-5 sm:w-6 sm:h-6 text-accent-gold"
                      strokeWidth={2.2}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
