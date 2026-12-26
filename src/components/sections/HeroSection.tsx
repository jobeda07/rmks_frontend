"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { HeroData } from "@/types/rmks";

interface HeroSectionProps {
  data?: HeroData;
}

interface HeroSlide {
  image: string;
  alt: string;
  href: string;
  en: {
    eyebrow: string;
    title: string;
    accent: string;
    subtitle: string;
    btnText: string;
  };
  bn: {
    eyebrow: string;
    title: string;
    accent: string;
    subtitle: string;
    btnText: string;
  };
}

const HERO_SLIDES: HeroSlide[] = [
  {
    image: "/images/banner/banner_01.svg",
    alt: "RMKS Banner 1 — Finance & All Bank Loan Support",
    href: "/finance",
    en: {
      eyebrow: "RMKS Finance & All Bank Loan Support",
      title: "Corporate, SME &",
      accent: "Personal Bank Loans",
      subtitle:
        "End-to-end advisory and loan processing across all banks in Bangladesh — from personal and home loans to large-scale corporate, SME, and industrial financing.",
      btnText: "Explore Finance",
    },
    bn: {
      eyebrow: "আরএমকেএস ফাইন্যান্স ও অল ব্যাংক ঋণ সহায়তা",
      title: "কর্পোরেট, এসএমই ও",
      accent: "সকল ব্যাংক ঋণ সেবা",
      subtitle:
        "বাংলাদেশের সকল ব্যাংকের মাধ্যমে পার্সোনাল ও হোম লোন থেকে শুরু করে বৃহৎ কর্পোরেট, এসএমই এবং শিল্প অর্থায়নের পূর্ণাঙ্গ পরামর্শ ও প্রসেসিং সহায়তা।",
      btnText: "ফাইন্যান্স সেবা দেখুন",
    },
  },
  {
    image: "/images/banner/banner_02.svg",
    alt: "RMKS Banner 2 — Creative Learning & Japan Language Center",
    href: "/jica-japanese",
    en: {
      eyebrow: "RMKS Youth Development & JICA",
      title: "Practical Skills &",
      accent: "Global Career Pathways",
      subtitle:
        "Empowering Bangladeshi youth with digital literacy, vocational trades, and JICA-backed Japanese language training for employment at home and abroad.",
      btnText: "Explore Youth Programs",
    },
    bn: {
      eyebrow: "আরএমকেএস যুব উন্নয়ন ও জাইকা",
      title: "ব্যবহারিক দক্ষতা ও",
      accent: "বৈশ্বিক কর্মসংস্থানের পথ",
      subtitle:
        "দেশে ও বিদেশে কর্মসংস্থানের জন্য বাংলাদেশের তরুণদের ডিজিটাল দক্ষতা, কারিগরি প্রশিক্ষণ এবং জাইকা-সমর্থিত জাপানি ভাষা শিক্ষা প্রদান।",
      btnText: "যুব কার্যক্রম দেখুন",
    },
  },
  {
    image: "/images/banner/banner_03.svg",
    alt: "RMKS Banner 3 — RMKS Social Welfare & Community Support",
    href: "/about-us",
    en: {
      eyebrow: "RMKS Social Welfare & Healthcare",
      title: "Standing Beside",
      accent: "Communities in Every Need",
      subtitle:
        "Delivering accessible clinical healthcare, emergency relief, legal aid, and community wellness services across Bangladesh with dignity and warmth.",
      btnText: "Explore Social Welfare",
    },
    bn: {
      eyebrow: "আরএমকেএস সমাজকল্যাণ ও স্বাস্থ্যসেবা",
      title: "প্রতিটি প্রয়োজনে",
      accent: "মানুষের পাশে আরএমকেএস",
      subtitle:
        "সম্মান ও আন্তরিকতার সাথে বাংলাদেশ জুড়ে সহজলভ্য স্বাস্থ্যসেবা, জরুরি ত্রাণ, আইনি সহায়তা এবং সামাজিক কল্যাণমূলক সেবা প্রদান।",
      btnText: "আমাদের সম্পর্কে জানুন",
    },
  },
];

export function HeroSection({}: HeroSectionProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const totalSlides = HERO_SLIDES.length;

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % totalSlides);
    }, 3000);
    return () => clearInterval(timer);
  }, [isPaused, totalSlides]);

  const goTo = (index: number) => {
    setCurrent((index + totalSlides) % totalSlides);
  };

  const handleTouchStart = (e: TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) {
      setIsPaused(false);
      return;
    }
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 40) {
      goTo(diff > 0 ? current + 1 : current - 1);
    }
    touchStartX.current = null;
    setIsPaused(false);
  };

  const activeSlide = HERO_SLIDES[current];
  const copy = isBn ? activeSlide.bn : activeSlide.en;

  return (
    <section
      id="home"
      aria-roledescription="carousel"
      aria-label={isBn ? "হিরো ব্যানার স্লাইডার" : "Hero Banner Slider"}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setIsPaused(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setIsPaused(false);
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={() => {
        touchStartX.current = null;
        setIsPaused(false);
      }}
      className="relative w-full min-h-[400px] md:min-h-[500px] overflow-hidden bg-deep-brand flex items-center border-b-4 border-accent-gold"
    >
      {/* Background Banner Images */}
      {HERO_SLIDES.map((slide, idx) => {
        const isActive = idx === current;
        return (
          <div
            key={slide.image}
            aria-hidden={!isActive}
            className={`absolute inset-0 w-full h-full transition-opacity duration-500 ease-out ${
              isActive
                ? "opacity-100 z-0"
                : "opacity-0 pointer-events-none z-0"
            }`}
          >
            <Image
              src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${slide.image}`}
              alt={slide.alt}
              fill
              unoptimized
              priority={idx === 0}
              className="object-cover object-center"
            />
          </div>
        );
      })}

      {/* Left-to-Right Deep Navy Scrim (completely clear on the right) */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, rgba(0, 42, 119, 1) 0%, rgba(0, 42, 119, 0.6) 40%, rgba(0, 42, 119, 0) 68%)",
        }}
        aria-hidden="true"
      />

      {/* Left Edge Arrow */}
      <button
        type="button"
        onClick={() => goTo(current - 1)}
        aria-label={isBn ? "আগের স্লাইড" : "Previous slide"}
        className="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 md:w-11 md:h-11 rounded-full border border-white/30 bg-deep-brand/70 text-white flex items-center justify-center hover:bg-primary-brand transition-colors duration-150 cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" aria-hidden="true" />
      </button>

      {/* Right Edge Arrow */}
      <button
        type="button"
        onClick={() => goTo(current + 1)}
        aria-label={isBn ? "পরের স্লাইড" : "Next slide"}
        className="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 md:w-11 md:h-11 rounded-full border border-white/30 bg-deep-brand/70 text-white flex items-center justify-center hover:bg-primary-brand transition-colors duration-150 cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" aria-hidden="true" />
      </button>

      {/* Slide Content (padded away from left/right arrows & bottom overlap) */}
      <div className="relative z-10 max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-14 sm:px-16 md:px-20 pt-10 pb-18 md:pt-14 md:pb-24 w-full">
        <div className="max-w-xl flex flex-col gap-2.5 md:gap-4">
          <div className="flex items-center gap-2">
            <span
              className="w-8 md:w-10 h-0.5 bg-accent-gold shrink-0"
              aria-hidden="true"
            />
            <span className="font-label text-xs font-semibold uppercase tracking-wider text-light-gold">
              {copy.eyebrow}
            </span>
          </div>

          <h1 className="font-display text-[32px] leading-[40px] md:text-[36px] md:leading-[44px] tracking-[-0.5px] font-bold text-white text-balance">
            {copy.title}{" "}
            <span className="text-accent-gold">{copy.accent}</span>
          </h1>

          <p className="font-body text-sm md:text-base leading-relaxed text-light-gold text-pretty max-w-prose">
            {copy.subtitle}
          </p>

          <div className="pt-1 md:pt-2">
            <Link
              href={activeSlide.href}
              className="inline-flex items-center justify-center gap-2 px-4 md:px-6 py-2.5 md:py-3 rounded bg-accent-gold text-on-accent-gold font-label text-sm font-semibold hover:bg-light-gold transition-colors duration-150"
            >
              <span>{copy.btnText}</span>
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Center Dots */}
      <div className="absolute bottom-14 md:bottom-24 left-0 right-0 z-20 flex justify-center">
        <div
          className="flex items-center gap-2"
          role="tablist"
          aria-label={isBn ? "ব্যানার স্লাইডসমূহ" : "Hero slides"}
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === current;
            return (
              <button
                key={slide.image}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Slide ${idx + 1}`}
                onClick={() => goTo(idx)}
                className={`h-2 rounded-full transition-all duration-150 cursor-pointer ${
                  isActive
                    ? "w-8 bg-accent-gold"
                    : "w-2.5 bg-white/40 hover:bg-white/70"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
