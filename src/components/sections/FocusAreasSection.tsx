"use client";

import {
  Briefcase,
  GraduationCap,
  HandHeart,
  Landmark,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { FocusArea } from "@/types/rmks";

interface FocusAreasSectionProps {
  items: FocusArea[];
}

const FOCUS_ICON_MAP: Record<string, LucideIcon> = {
  account_balance: Landmark,
  school: GraduationCap,
  volunteer_activism: HandHeart,
  work: Briefcase,
};

export function FocusAreasSection({ items }: FocusAreasSectionProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";

  return (
    <section
      id="focus-areas"
      className="relative overflow-hidden bg-gradient-to-b from-light-background via-primary-container/70 to-[#e3e9fa] pt-16 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28 border-b border-outline-variant"
    >
      {/* Atmospheric Backdrop Visuals behind the frosted glass cards */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {/* Fixed/static service hand background for smooth scroll parallax over frosted cards */}
        <div
          className="absolute inset-0 bg-center bg-no-repeat bg-cover md:bg-fixed opacity-80"
          style={{ backgroundImage: "url('/images/service_hand.png')" }}
        />
        {/* Balanced brand-navy opacity wash */}
        <div className="absolute inset-0 bg-[#001e56]/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-light-background/65 via-primary-brand/15 to-[#001a4d]/45" />

        {/* Soft ambient brand & gold radial glows */}
        <div className="absolute -bottom-20 left-1/4 w-96 h-96 rounded-full bg-accent-gold/20 blur-3xl" />
        <div className="absolute top-1/3 right-1/6 w-80 h-80 rounded-full bg-primary-brand/15 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Header */}
        <div className="max-w-2xl mx-auto text-center mb-16 sm:mb-20 lg:mb-24 flex flex-col items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary-brand">
            {isBn ? "মূল স্তম্ভসমূহ" : "Core Pillars"}
          </span>
          <h2 className="font-headline text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-heading-text tracking-tight leading-[1.15] text-balance">
            {isBn ? "আমাদের মূল ফোকাস ক্ষেত্রসমূহ" : "Our Core Focus Areas"}
          </h2>
          <p className="text-sm sm:text-base text-heading-text/75 max-w-lg text-pretty leading-relaxed">
            {isBn
              ? "চারটি মৌলিক স্তম্ভ আমাদের প্রাতিষ্ঠানিক কার্যক্রমকে সমাজের প্রতিটি স্তরে এগিয়ে নিয়ে যায়।"
              : "Four foundational pillars guide our institutional programs across communities."}
          </p>
        </div>

        {/* 4 Executive Frosted Glassmorphic Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {items.map((item) => {
            const IconComponent = FOCUS_ICON_MAP[item.icon] ?? Landmark;
            const isGold = item.accentTone === "gold";

            return (
              <article
                key={item.id}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-b from-[#002263]/85 via-[#001a4d]/82 to-[#001238]/88 backdrop-blur-md border border-white/25 p-6 sm:p-7 sm:min-h-[295px] grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 sm:flex sm:flex-col sm:items-stretch sm:gap-0 text-white shadow-[0_18px_44px_-12px_rgba(0,20,60,0.5)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-accent-gold/60 hover:shadow-[0_24px_52px_-12px_rgba(0,20,60,0.65)]"
              >
                {/* Top specular glass highlight */}
                <span
                  className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent"
                  aria-hidden="true"
                />

                {/* White finance icon badge */}
                <div className="col-start-2 row-start-1 justify-self-end sm:order-1 sm:self-start w-12 h-12 shrink-0 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center text-white shadow-inner backdrop-blur-sm transition-all duration-300 group-hover:scale-105 group-hover:bg-white/22 group-hover:border-white/40">
                  <IconComponent
                    className="w-5 h-5 text-white stroke-[1.85]"
                    aria-hidden="true"
                  />
                </div>

                {/* Title */}
                <h3 className="col-start-1 row-start-1 sm:order-2 sm:mt-auto sm:pt-7 font-headline text-lg sm:text-xl font-semibold text-white leading-snug tracking-tight">
                  {item.title}
                </h3>

                {/* Description & subtle bottom accent bar */}
                <div className="col-span-2 row-start-2 sm:order-3 sm:mt-2.5 flex flex-col gap-2.5">
                  <p className="text-xs sm:text-sm leading-relaxed text-blue-100/85">
                    {item.description}
                  </p>
                  <span
                    className={`mt-2 h-0.5 w-8 rounded-full transition-all duration-300 group-hover:w-14 ${
                      isGold ? "bg-accent-gold/85" : "bg-[#60a5fa]/90"
                    }`}
                    aria-hidden="true"
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
