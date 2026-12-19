"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import type { HeroData } from "@/types/rmks";

interface HeroSectionProps {
  data?: HeroData;
}

const BANNER_SLIDES = [
  {
    src: "/images/banner/banner_01.png",
    alt: "RMKS Banner 1 — Rupali Manab Kalyan Society",
  },
  {
    src: "/images/banner/banner_02.png",
    alt: "RMKS Banner 2 — Creative Learning & Japan Language Center",
  },
  {
    src: "/images/banner/banner_03.png",
    alt: "RMKS Banner 3 — RMKS Social Welfare & Community Support",
  },
];

export function HeroSection({}: HeroSectionProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const totalSlides = BANNER_SLIDES.length;

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % totalSlides);
    }, 4500);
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
      className="relative w-full bg-deep-brand border-b-4 border-accent-gold overflow-hidden"
    >
      {/* Exact 1280x580 aspect ratio on all screens so banner text/images never crop */}
      <div className="relative w-full aspect-[1280/580] overflow-hidden">
        {BANNER_SLIDES.map((slide, idx) => {
          const isActive = idx === current;
          return (
            <div
              key={slide.src}
              aria-hidden={!isActive}
              className={`absolute inset-0 w-full h-full transition-opacity duration-500 ease-out ${
                isActive
                  ? "opacity-100 z-10"
                  : "opacity-0 pointer-events-none z-0"
              }`}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                width={1280}
                height={580}
                unoptimized
                priority={idx === 0}
                className="w-full h-full object-contain object-center"
              />
            </div>
          );
        })}

        {/* Centered clickable dots inside the bottom of the slider (no arrows, no bar) */}
        <div
          className="absolute bottom-2.5 sm:bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2"
          role="tablist"
          aria-label={isBn ? "ব্যানার স্লাইডসমূহ" : "Banner slides"}
        >
          {BANNER_SLIDES.map((slide, idx) => {
            const isActive = idx === current;
            return (
              <button
                key={slide.src}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Banner ${idx + 1}`}
                onClick={() => goTo(idx)}
                className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "w-7 sm:w-8 bg-accent-gold shadow-sm"
                    : "w-2 sm:w-2.5 bg-white/55 hover:bg-white/90"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
