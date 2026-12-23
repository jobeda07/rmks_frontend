"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  Megaphone,
  Menu,
  Minus,
  Plus,
  X,
} from "lucide-react";
import { ProjectMenuIcon } from "@/components/layout/ProjectMenuIcon";
import { useLanguage } from "@/context/LanguageContext";
import {
  newsPageContentBn,
  newsPageContentEn,
} from "@/data/news-page-data";
import type { NavItem, SiteSettings } from "@/types/rmks";

interface HeaderProps {
  settings: SiteSettings;
  navigation: NavItem[];
}

function UkFlagIcon({ className = "w-4 h-3" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 30 20"
      className={`${className} rounded-[2px] shrink-0`}
      aria-hidden="true"
    >
      <rect width="30" height="20" fill="#012169" />
      <path d="M0,0 L30,20 M30,0 L0,20" stroke="#FFFFFF" strokeWidth="4" />
      <path d="M0,0 L30,20 M30,0 L0,20" stroke="#C8102E" strokeWidth="2.2" />
      <path d="M15,0 V20 M0,10 H30" stroke="#FFFFFF" strokeWidth="6" />
      <path d="M15,0 V20 M0,10 H30" stroke="#C8102E" strokeWidth="3.6" />
    </svg>
  );
}

function BdFlagIcon({ className = "w-4 h-3" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 30 20"
      className={`${className} rounded-[2px] shrink-0`}
      aria-hidden="true"
    >
      <rect width="30" height="20" fill="#006A4E" />
      <circle cx="13.5" cy="10" r="5.5" fill="#F42A41" />
    </svg>
  );
}

export function Header({ settings, navigation }: HeaderProps) {
  const pathname = usePathname();
  const { language, setLanguage } = useLanguage();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [openMobileMegaHref, setOpenMobileMegaHref] = useState<string | null>(
    null
  );
  const [openMegaMenuHref, setOpenMegaMenuHref] = useState<string | null>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const notices = useMemo(() => {
    return language === "BN"
      ? newsPageContentBn.noticesSection.items
      : newsPageContentEn.noticesSection.items;
  }, [language]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsDrawerOpen(false);
        setOpenMegaMenuHref(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isDrawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isDrawerOpen]);

  const closeDrawer = () => {
    setIsDrawerOpen(false);
    setOpenMobileMegaHref(null);
  };

  const handleMegaMenuEnter = (href: string, pointerType: string) => {
    if (
      pointerType === "touch" ||
      (typeof window !== "undefined" &&
        !window.matchMedia("(hover: hover)").matches)
    ) {
      return;
    }
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpenMegaMenuHref(href);
  };

  const handleMegaMenuLeave = (pointerType: string) => {
    if (pointerType === "touch") {
      return;
    }
    closeTimeoutRef.current = setTimeout(() => {
      setOpenMegaMenuHref(null);
    }, 120);
  };

  const isNavItemActive = (item: NavItem, index: number) => {
    if (item.href === "/about-us") {
      return (
        pathname === "/about-us" ||
        pathname === "/ceo-profile" ||
        pathname === "/board-members" ||
        pathname.startsWith("/career") ||
        pathname === "/departments"
      );
    }
    if (item.href === "/our-project-and-service") {
      return (
        pathname === "/our-project-and-service" ||
        pathname.startsWith("/our-project-and-service/")
      );
    }
    if (item.href === "/contact-us") {
      return pathname === "/contact-us";
    }
    if (item.href === "/jica-japanese") {
      return pathname === "/jica-japanese";
    }
    if (item.href === "/finance") {
      return pathname === "/finance" || pathname.startsWith("/finance/");
    }
    if (item.href === "/news") {
      return (
        pathname === "/news" ||
        pathname === "/events" ||
        pathname === "/notices" ||
        pathname === "/gallery"
      );
    }
    return pathname === "/" && index === 0;
  };

  const orgTitle =
    language === "BN"
      ? "রূপালী মানব কল্যাণ সোসাইটি ফাইন্যান্স"
      : "RUPALI MANAB KALLYAN SOCIETY FINANCE";
  const orgTagline =
    language === "BN"
      ? "অল ব্যাংক সাপোর্ট সার্ভিস বাংলাদেশ"
      : "All Bank Support Service Bangladesh";

  return (
    <header className="sticky top-0 z-40 w-full shadow-xs">
      {/* Row 1: Top Navy Brand Bar */}
      <div className="bg-deep-brand text-white">
        <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-2.5 sm:gap-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 sm:gap-3 min-w-0 focus-visible:outline-2 focus-visible:outline-accent-gold rounded-lg"
            aria-label={`${settings.shortName} Home`}
          >
            <span className="bg-white rounded-lg px-2 py-1 sm:px-2.5 sm:py-1.5 shadow-xs shrink-0 flex items-center justify-center">
              <Image
                src={settings.logoUrl}
                alt={settings.organizationName}
                width={150}
                height={40}
                className="h-7 sm:h-9 w-auto object-contain"
                priority
              />
            </span>
            <span className="hidden sm:flex min-w-0 flex-col">
              <span className="font-headline text-base md:text-[17px] font-bold tracking-wide text-white leading-tight truncate">
                {orgTitle}
              </span>
              <span className="text-xs text-blue-100/85 leading-tight truncate mt-0.5">
                {orgTagline}
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* Social Icons (Desktop) */}
            <div className="hidden md:flex items-center gap-1.5 mr-1">
              <a
                href="#contact"
                aria-label="RMKS YouTube"
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 fill-current"
                  aria-hidden="true"
                >
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                </svg>
              </a>
              <a
                href={settings.socialLinks?.facebook || "#contact"}
                aria-label="RMKS Facebook"
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 fill-current"
                  aria-hidden="true"
                >
                  <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.2-1.5 1.5-1.5h1.7V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2V11H7.6v3h2.7v8h3.2z" />
                </svg>
              </a>
              <a
                href={settings.socialLinks?.linkedin || "#contact"}
                aria-label="RMKS LinkedIn"
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 fill-current"
                  aria-hidden="true"
                >
                  <path d="M6.9 8.5H3.6V19h3.3V8.5zM5.2 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM20.4 13c0-3-1.6-4.7-4-4.7-1.8 0-2.7 1-3.1 1.7V8.5H10V19h3.3v-5.5c0-1.5.3-2.9 2.1-2.9s1.8 1.7 1.8 3V19h3.3V13z" />
                </svg>
              </a>
              <a
                href="#contact"
                aria-label="RMKS Instagram"
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 fill-current"
                  aria-hidden="true"
                >
                  <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4H7.8zm9.6 1.5a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
                </svg>
              </a>
            </div>

            {/* Career Button */}
            <Link
              href="/career"
              className="hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-lg border border-white/25 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors"
            >
              {language === "BN" ? "ক্যারিয়ার" : "Career"}
            </Link>

            {/* Dual-Flag Language Toggle */}
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center rounded-md border border-white/25 bg-[#0a2f6c]/80 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setLanguage("EN")}
                aria-label="Switch to English"
                aria-pressed={language === "EN"}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs leading-none transition-colors cursor-pointer ${
                  language === "EN"
                    ? "bg-accent-gold text-on-accent-gold font-bold"
                    : "text-white/90 hover:text-white hover:bg-white/10 font-medium"
                }`}
              >
                <UkFlagIcon className="w-4 h-3" />
                <span>EN</span>
              </button>
              <button
                type="button"
                onClick={() => setLanguage("BN")}
                aria-label="বাংলা ভাষায় পরিবর্তন করুন"
                aria-pressed={language === "BN"}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs leading-none transition-colors cursor-pointer ${
                  language === "BN"
                    ? "bg-accent-gold text-on-accent-gold font-bold"
                    : "text-white/90 hover:text-white hover:bg-white/10 font-medium"
                }`}
              >
                <BdFlagIcon className="w-4 h-3" />
                <span>বাং</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Continuous Right-to-Left Notice Ticker */}
      {notices.length > 0 && (
        <div className="bg-[#FAF0D7] border-b border-amber-200/80">
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
              <Link
                href="/notices"
                className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1 rounded-md bg-accent-gold hover:bg-[#d8b14e] text-deep-brand text-[10px] sm:text-[11px] font-extrabold tracking-wider uppercase shrink-0 shadow-2xs transition-colors"
              >
                <Megaphone
                  className="w-3.5 h-3.5 stroke-[2.25] shrink-0"
                  aria-hidden="true"
                />
                <span>{language === "BN" ? "নোটিশ" : "NOTICE"}</span>
              </Link>

              <div className="min-w-0 flex-1 overflow-hidden notice-marquee-container">
                <div className="notice-marquee-track">
                  {[0, 1].map((copyIndex) => (
                    <div
                      key={`${language}-notice-track-${copyIndex}`}
                      aria-hidden={copyIndex === 1}
                      className="flex items-center shrink-0 gap-6 pr-6"
                    >
                      {notices.map((notice) => (
                        <Link
                          key={`${copyIndex}-${notice.id}`}
                          href="/notices"
                          tabIndex={copyIndex === 1 ? -1 : undefined}
                          className="inline-flex items-center gap-2.5 text-xs sm:text-[13px] font-medium text-heading-text hover:text-primary-brand whitespace-nowrap transition-colors"
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-accent-gold shrink-0"
                            aria-hidden="true"
                          />
                          <span>{notice.title}</span>
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-2.5 shrink-0">
              <span
                className="h-4 w-px bg-amber-300/80"
                aria-hidden="true"
              />

              <Link
                href="/notices"
                className="inline-flex items-center gap-1 text-xs font-bold text-deep-brand hover:text-primary-brand whitespace-nowrap transition-colors"
              >
                <span>
                  {language === "BN" ? "সকল নোটিশ" : "All Notices"}
                </span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Row 3 (Mobile): Menu Bar below Notice */}
      <div className="xl:hidden bg-deep-brand border-b border-white/15">
        <div className="px-3 sm:px-6 py-1.5 flex items-center justify-between gap-3">
          <Link
            href="/"
            className="sm:hidden min-w-0 flex flex-col focus-visible:outline-2 focus-visible:outline-accent-gold rounded-md"
            aria-label={`${settings.shortName} Home`}
          >
            <span className="font-headline text-xs font-bold tracking-wide text-white leading-tight truncate">
              {orgTitle}
            </span>
            <span className="text-[10px] text-blue-100/85 leading-tight truncate mt-0.5">
              {orgTagline}
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setIsDrawerOpen((prev) => !prev)}
            aria-label={
              isDrawerOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isDrawerOpen}
            className="ml-auto inline-flex items-center justify-center w-9 h-9 shrink-0 rounded-lg text-white hover:bg-white/15 transition-colors cursor-pointer"
          >
            {isDrawerOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Row 3: White Navigation Bar (Desktop) */}
      <div className="hidden xl:block bg-white border-b border-outline-variant relative">
        <nav
          aria-label="Primary Navigation"
          className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <ul className="flex items-stretch gap-1">
            {navigation.map((item, index) => {
              const isActive = isNavItemActive(item, index);
              const isMegaOpen = openMegaMenuHref === item.href;

              if (item.megaMenu) {
                return (
                  <li
                    key={item.href}
                    className="flex items-stretch"
                    onPointerEnter={(e) =>
                      handleMegaMenuEnter(item.href, e.pointerType)
                    }
                    onPointerLeave={(e) => handleMegaMenuLeave(e.pointerType)}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                        setOpenMegaMenuHref(null);
                      }
                    }}
                  >
                    <div
                      className={`inline-flex items-center transition-colors duration-150 ${
                        isActive
                          ? "bg-deep-brand text-accent-gold"
                          : isMegaOpen
                          ? "bg-light-background text-primary-brand"
                          : "text-heading-text hover:text-primary-brand hover:bg-light-background/70"
                      }`}
                    >
                      <Link
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => setOpenMegaMenuHref(null)}
                        className="inline-flex items-center text-xs font-bold tracking-wider uppercase whitespace-nowrap pl-4 pr-1 py-3.5 focus-visible:outline-2 focus-visible:outline-primary-brand"
                      >
                        <span>{item.label}</span>
                      </Link>
                      <button
                        type="button"
                        aria-label={`Toggle ${item.label} submenu`}
                        aria-expanded={isMegaOpen}
                        aria-controls={`mega-menu-${item.href}`}
                        onClick={() =>
                          setOpenMegaMenuHref((prev) =>
                            prev === item.href ? null : item.href
                          )
                        }
                        className="pr-3 pl-0.5 py-3.5 focus-visible:outline-2 focus-visible:outline-primary-brand cursor-pointer"
                      >
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-150 ${
                            isMegaOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {isMegaOpen && (
                      <div
                        id={`mega-menu-${item.href}`}
                        className="absolute inset-x-0 top-full z-50 flex justify-center px-6 pt-2 pointer-events-none"
                      >
                        <div className="w-full max-w-5xl rounded-2xl border border-outline-variant bg-white shadow-xl p-5 pointer-events-auto">
                          {item.megaMenu.items.some((s) =>
                            Boolean(s.imageSrc)
                          ) ? (
                            <div className="grid grid-cols-12 gap-5 items-stretch">
                              {/* Left Intro */}
                              <div className="col-span-3 rounded-xl bg-light-background p-5 flex flex-col justify-between border border-outline-variant/60">
                                <div>
                                  <h2 className="font-headline text-lg font-bold text-heading-text">
                                    {item.megaMenu.title}
                                  </h2>
                                  <p className="mt-2 text-xs leading-relaxed text-body-text">
                                    {item.megaMenu.description}
                                  </p>
                                </div>
                                <Link
                                  href={item.href}
                                  onClick={() => setOpenMegaMenuHref(null)}
                                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary-brand hover:text-deep-brand transition-colors"
                                >
                                  <span>
                                    {item.megaMenu.ctaLabel ||
                                      (language === "BN"
                                        ? "আরও জানুন"
                                        : "Learn More")}
                                  </span>
                                  <ArrowRight
                                    className="w-3.5 h-3.5"
                                    aria-hidden="true"
                                  />
                                </Link>
                              </div>

                              {/* Right: Clean borderless list of max 6 projects */}
                              <div className="col-span-9 grid grid-cols-2 gap-x-4 gap-y-1 content-center py-1">
                                {item.megaMenu.items
                                  .slice(0, 6)
                                  .map((subItem) =>
                                    subItem.disabled ? (
                                      <div
                                        key={`${subItem.href}-${subItem.label}`}
                                        aria-disabled="true"
                                        className="rounded-xl px-3.5 py-3 bg-light-background/50 opacity-60 cursor-not-allowed select-none flex items-center gap-3"
                                      >
                                        <span className="w-10 h-10 rounded-xl bg-light-background border border-outline-variant/60 text-body-text flex items-center justify-center shrink-0">
                                          <ProjectMenuIcon
                                            label={subItem.label}
                                            className="w-5 h-5"
                                          />
                                        </span>
                                        <div className="min-w-0 flex-1">
                                          <div className="flex items-center justify-between gap-2">
                                            <span className="text-sm font-semibold text-body-text truncate">
                                              {subItem.label}
                                            </span>
                                            <span className="px-2 py-0.5 rounded bg-[#FFEFD4] text-[#261A00] text-[10px] font-bold shrink-0">
                                              {language === "BN"
                                                ? "আসন্ন"
                                                : "Upcoming"}
                                            </span>
                                          </div>
                                          <p className="mt-0.5 text-xs text-body-text/80 leading-snug line-clamp-1">
                                            {subItem.description}
                                          </p>
                                        </div>
                                      </div>
                                    ) : (
                                      <Link
                                        key={`${subItem.href}-${subItem.label}`}
                                        href={subItem.href}
                                        onClick={() => setOpenMegaMenuHref(null)}
                                        className="group rounded-xl px-3.5 py-3 hover:bg-light-background transition-colors duration-150 flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-primary-brand"
                                      >
                                        <span className="w-10 h-10 rounded-xl bg-light-background border border-outline-variant/60 text-deep-brand group-hover:bg-deep-brand group-hover:text-white group-hover:border-deep-brand transition-colors duration-150 flex items-center justify-center shrink-0">
                                          <ProjectMenuIcon
                                            label={subItem.label}
                                            className="w-5 h-5"
                                          />
                                        </span>
                                        <div className="min-w-0 flex-1">
                                          <div className="flex items-center justify-between gap-2">
                                            <span className="text-sm font-semibold text-heading-text group-hover:text-primary-brand transition-colors truncate">
                                              {subItem.label}
                                            </span>
                                            <ArrowRight
                                              className="w-3.5 h-3.5 text-primary-brand opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 shrink-0"
                                              aria-hidden="true"
                                            />
                                          </div>
                                          <p className="mt-0.5 text-xs text-body-text leading-snug line-clamp-1">
                                            {subItem.description}
                                          </p>
                                        </div>
                                      </Link>
                                    )
                                  )}
                              </div>
                            </div>
                          ) : (
                            <div className="grid grid-cols-12 gap-5 items-stretch">
                              {/* Left Column: Company Intro */}
                              <div className="col-span-3 rounded-xl bg-light-background p-5 flex flex-col justify-between border border-outline-variant/60">
                                <div>
                                  <h2 className="font-headline text-lg font-bold text-heading-text">
                                    {item.megaMenu.title}
                                  </h2>
                                  <p className="mt-2 text-xs leading-relaxed text-body-text">
                                    {item.megaMenu.description}
                                  </p>
                                </div>
                                <Link
                                  href={item.href}
                                  onClick={() => setOpenMegaMenuHref(null)}
                                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary-brand hover:text-deep-brand transition-colors"
                                >
                                  <span>
                                    {language === "BN"
                                      ? "বিস্তারিত দেখুন"
                                      : "Explore overview"}
                                  </span>
                                  <ArrowRight
                                    className="w-3.5 h-3.5"
                                    aria-hidden="true"
                                  />
                                </Link>
                              </div>

                              {/* Middle Columns: 2-Column Subpage Cards */}
                              <div className="col-span-6 grid grid-cols-2 gap-2.5 content-start">
                                {item.megaMenu.items.map((subItem) => (
                                  <Link
                                    key={`${subItem.href}-${subItem.label}`}
                                    href={subItem.href}
                                    onClick={() => setOpenMegaMenuHref(null)}
                                    className="group rounded-xl border border-outline-variant bg-white px-4 py-3 hover:border-primary-brand hover:bg-light-background/70 transition-all duration-150 flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-primary-brand"
                                  >
                                    <div className="flex items-center justify-between gap-2">
                                      <span className="text-sm font-semibold text-heading-text group-hover:text-primary-brand transition-colors">
                                        {subItem.label}
                                      </span>
                                      <ArrowRight
                                        className="w-3.5 h-3.5 text-primary-brand opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 shrink-0"
                                        aria-hidden="true"
                                      />
                                    </div>
                                    <p className="mt-1 text-xs text-body-text leading-snug line-clamp-2">
                                      {subItem.description}
                                    </p>
                                  </Link>
                                ))}
                              </div>

                              {/* Right Column: Featured Visual Highlight Card */}
                              <div className="col-span-3 flex flex-col">
                                <Link
                                  href={item.megaMenu.featured.href}
                                  onClick={() => setOpenMegaMenuHref(null)}
                                  className="group flex flex-col h-full rounded-xl focus-visible:outline-2 focus-visible:outline-primary-brand"
                                >
                                  <div className="relative h-36 w-full rounded-xl overflow-hidden bg-deep-brand border border-outline-variant">
                                    <Image
                                      src={item.megaMenu.featured.imageSrc}
                                      alt={item.megaMenu.featured.imageAlt}
                                      fill
                                      sizes="(max-width: 1280px) 240px, 280px"
                                      className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-300"
                                    />
                                    <div
                                      className="absolute inset-0 bg-gradient-to-t from-deep-brand/90 via-deep-brand/35 to-transparent"
                                      aria-hidden="true"
                                    />
                                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-deep-brand text-[11px] font-bold tracking-wide uppercase">
                                      {item.megaMenu.featured.badge}
                                    </span>
                                    <span className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white text-heading-text flex items-center justify-center shadow-sm group-hover:bg-primary-brand group-hover:text-white transition-colors">
                                      <ArrowUpRight
                                        className="w-4 h-4"
                                        aria-hidden="true"
                                      />
                                    </span>
                                  </div>
                                  <p className="mt-2.5 text-xs font-semibold text-heading-text group-hover:text-primary-brand leading-snug transition-colors">
                                    {item.megaMenu.featured.title}
                                  </p>
                                </Link>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </li>
                );
              }

              if (item.dropdownItems && item.dropdownItems.length > 0) {
                const hasDescriptions = item.dropdownItems.some((s) =>
                  Boolean(s.description)
                );
                return (
                  <li
                    key={item.href}
                    className={
                      hasDescriptions
                        ? "flex items-stretch"
                        : "relative flex items-stretch"
                    }
                    onPointerEnter={(e) =>
                      handleMegaMenuEnter(item.href, e.pointerType)
                    }
                    onPointerLeave={(e) => handleMegaMenuLeave(e.pointerType)}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                        setOpenMegaMenuHref(null);
                      }
                    }}
                  >
                    <div
                      className={`inline-flex items-center transition-colors duration-150 ${
                        isActive
                          ? "bg-deep-brand text-accent-gold"
                          : isMegaOpen
                          ? "bg-light-background text-primary-brand"
                          : "text-heading-text hover:text-primary-brand hover:bg-light-background/70"
                      }`}
                    >
                      <Link
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => setOpenMegaMenuHref(null)}
                        className="inline-flex items-center text-xs font-bold tracking-wider uppercase whitespace-nowrap pl-4 pr-1 py-3.5 focus-visible:outline-2 focus-visible:outline-primary-brand"
                      >
                        <span>{item.label}</span>
                      </Link>
                      <button
                        type="button"
                        aria-label={`Toggle ${item.label} submenu`}
                        aria-expanded={isMegaOpen}
                        aria-controls={`dropdown-${item.href}`}
                        onClick={() =>
                          setOpenMegaMenuHref((prev) =>
                            prev === item.href ? null : item.href
                          )
                        }
                        className="pr-3 pl-0.5 py-3.5 focus-visible:outline-2 focus-visible:outline-primary-brand cursor-pointer"
                      >
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-150 ${
                            isMegaOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {isMegaOpen &&
                      (hasDescriptions ? (
                        <div
                          id={`dropdown-${item.href}`}
                          className="absolute inset-x-0 top-full z-50 flex justify-center px-6 pt-2 pointer-events-none"
                        >
                          <div className="w-full max-w-5xl rounded-2xl border border-outline-variant border-t-[3px] border-t-primary-brand bg-white shadow-xl p-5 pointer-events-auto">
                            <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-1">
                              {item.dropdownItems.map((subItem) => (
                                <Link
                                  key={`${subItem.href}-${subItem.label}`}
                                  href={subItem.href}
                                  onClick={() => setOpenMegaMenuHref(null)}
                                  className="group rounded-xl px-4 py-3 hover:bg-light-background transition-colors duration-150 flex items-center justify-between gap-3 focus-visible:outline-2 focus-visible:outline-primary-brand"
                                >
                                  <div className="min-w-0 flex-1">
                                    <span className="block text-sm font-semibold text-heading-text group-hover:text-primary-brand transition-colors">
                                      {subItem.label}
                                    </span>
                                    {subItem.description && (
                                      <span className="mt-0.5 block text-xs text-body-text leading-snug">
                                        {subItem.description}
                                      </span>
                                    )}
                                  </div>
                                  <ArrowRight
                                    className="w-3.5 h-3.5 text-primary-brand opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 shrink-0"
                                    aria-hidden="true"
                                  />
                                </Link>
                              ))}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div
                          id={`dropdown-${item.href}`}
                          className="absolute left-0 top-full pt-2 z-50"
                        >
                          <div className="min-w-56 w-max max-w-xs max-h-[75vh] overflow-y-auto rounded-xl bg-white border border-outline-variant border-t-[3px] border-t-primary-brand shadow-xl py-2.5 px-2 flex flex-col gap-0.5">
                            {item.dropdownItems.map((subItem) => (
                              <Link
                                key={`${subItem.href}-${subItem.label}`}
                                href={subItem.href}
                                onClick={() => setOpenMegaMenuHref(null)}
                                className="px-3.5 py-2.5 rounded-lg text-sm font-semibold text-heading-text hover:text-primary-brand hover:bg-light-background/80 transition-colors focus-visible:outline-2 focus-visible:outline-primary-brand"
                              >
                                {subItem.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                  </li>
                );
              }

              return (
                <li key={item.href} className="flex items-stretch">
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`inline-flex items-center px-4 py-3.5 text-xs font-bold tracking-wider uppercase whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-primary-brand ${
                      isActive
                        ? "bg-deep-brand text-accent-gold"
                        : "text-heading-text hover:text-primary-brand hover:bg-light-background/70"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Mobile Navigation Left Sidebar */}
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-50 xl:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Sidebar"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
            onClick={closeDrawer}
            aria-hidden="true"
          />

          {/* Left Sidebar Panel */}
          <aside className="relative z-10 w-72 sm:w-80 max-w-[85vw] h-full flex flex-col bg-deep-brand shadow-2xl">
            {/* Top White Logo Header */}
            <div className="relative bg-white px-5 py-4 border-b border-outline-variant flex items-center justify-between shrink-0">
              <Link
                href="/"
                onClick={closeDrawer}
                className="flex items-center shrink-0"
                aria-label={`${settings.shortName} Home`}
              >
                <Image
                  src={settings.logoUrl}
                  alt={settings.organizationName}
                  width={170}
                  height={44}
                  className="h-10 w-auto object-contain"
                />
              </Link>

              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close navigation menu"
                className="w-8 h-8 rounded-full border-2 border-deep-brand bg-white text-deep-brand flex items-center justify-center shadow-sm hover:bg-light-background transition-colors cursor-pointer"
              >
                <X className="w-4 h-4 stroke-[2.25]" aria-hidden="true" />
              </button>
            </div>

            {/* Navy Scrollable Menu List */}
            <nav
              aria-label="Mobile Navigation"
              className="flex-1 overflow-y-auto py-3 px-2"
            >
              <ul className="flex flex-col divide-y divide-white/10">
                {navigation.map((item, index) => {
                  const isActive = isNavItemActive(item, index);
                  const subItems = item.megaMenu
                    ? item.megaMenu.items.slice(0, 10)
                    : item.dropdownItems ?? [];
                  const hasSubmenu = subItems.length > 0;
                  const isSubmenuOpen = openMobileMegaHref === item.href;

                  return (
                    <li key={item.href} className="flex flex-col">
                      <div className="flex items-center justify-between px-3 py-3">
                        <Link
                          href={item.href}
                          onClick={closeDrawer}
                          aria-current={isActive ? "page" : undefined}
                          className={`inline-flex items-center gap-2.5 text-sm font-semibold transition-colors flex-1 ${
                            isActive
                              ? "text-accent-gold"
                              : "text-white hover:text-light-gold"
                          }`}
                        >
                          <ChevronRight
                            className="w-4 h-4 text-white/75 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item.label}</span>
                        </Link>

                        {hasSubmenu && (
                          <button
                            type="button"
                            onClick={() =>
                              setOpenMobileMegaHref((prev) =>
                                prev === item.href ? null : item.href
                              )
                            }
                            aria-expanded={isSubmenuOpen}
                            aria-label={`Toggle ${item.label} submenu`}
                            className="w-6 h-6 rounded-full bg-white text-deep-brand flex items-center justify-center shrink-0 hover:bg-light-gold transition-colors cursor-pointer"
                          >
                            {isSubmenuOpen ? (
                              <Minus
                                className="w-3.5 h-3.5 stroke-[2.5]"
                                aria-hidden="true"
                              />
                            ) : (
                              <Plus
                                className="w-3.5 h-3.5 stroke-[2.5]"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        )}
                      </div>

                      {hasSubmenu && isSubmenuOpen && (
                        <div className="mx-3 mb-3 pl-3 pr-2 border-l-2 border-accent-gold bg-[#001d54]/65 rounded-r-lg py-2 flex flex-col gap-1">
                          {subItems.map((subItem) => {
                            const isProjectMenu = Boolean(
                              item.megaMenu?.items.some((s) =>
                                Boolean(s.imageSrc)
                              )
                            );
                            if (subItem.disabled) {
                              return (
                                <div
                                  key={`${subItem.href}-${subItem.label}`}
                                  aria-disabled="true"
                                  className="flex items-center justify-between gap-2 text-xs sm:text-sm font-medium text-blue-100/50 py-1.5 px-2 rounded cursor-not-allowed select-none"
                                >
                                  <span className="flex items-center gap-2.5 min-w-0">
                                    {isProjectMenu && (
                                      <span className="w-7 h-7 rounded-md bg-white/5 border border-white/10 text-blue-100/50 flex items-center justify-center shrink-0">
                                        <ProjectMenuIcon
                                          label={subItem.label}
                                          className="w-4 h-4"
                                        />
                                      </span>
                                    )}
                                    <span className="leading-snug truncate">
                                      {subItem.label}
                                    </span>
                                  </span>
                                  <span className="px-1.5 py-0.5 rounded bg-[#FFEFD4]/90 text-[#261A00] text-[10px] font-bold shrink-0">
                                    {language === "BN" ? "আসন্ন" : "Upcoming"}
                                  </span>
                                </div>
                              );
                            }

                            return (
                              <Link
                                key={`${subItem.href}-${subItem.label}`}
                                href={subItem.href}
                                onClick={closeDrawer}
                                className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-blue-100 hover:text-accent-gold py-1.5 px-2 rounded transition-colors"
                              >
                                {isProjectMenu && (
                                  <span className="w-7 h-7 rounded-md bg-white/10 border border-white/15 text-white flex items-center justify-center shrink-0">
                                    <ProjectMenuIcon
                                      label={subItem.label}
                                      className="w-4 h-4"
                                    />
                                  </span>
                                )}
                                <span className="leading-snug">
                                  {subItem.label}
                                </span>
                              </Link>
                            );
                          })}
                          {item.megaMenu?.ctaLabel && (
                            <Link
                              href={item.href}
                              onClick={closeDrawer}
                              className="text-xs font-semibold text-accent-gold hover:underline py-1.5 px-2"
                            >
                              {item.megaMenu.ctaLabel} →
                            </Link>
                          )}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Bottom Social Icons & Career in Mobile Sidebar */}
            <div className="border-t border-white/15 px-4 py-4 shrink-0 bg-[#001d54]/45 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <a
                  href="#contact"
                  onClick={closeDrawer}
                  aria-label="RMKS YouTube"
                  className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4 fill-current"
                    aria-hidden="true"
                  >
                    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                  </svg>
                </a>
                <a
                  href={settings.socialLinks?.facebook || "#contact"}
                  onClick={closeDrawer}
                  aria-label="RMKS Facebook"
                  className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4 fill-current"
                    aria-hidden="true"
                  >
                    <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.2-1.5 1.5-1.5h1.7V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2V11H7.6v3h2.7v8h3.2z" />
                  </svg>
                </a>
                <a
                  href={settings.socialLinks?.linkedin || "#contact"}
                  onClick={closeDrawer}
                  aria-label="RMKS LinkedIn"
                  className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4 fill-current"
                    aria-hidden="true"
                  >
                    <path d="M6.9 8.5H3.6V19h3.3V8.5zM5.2 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM20.4 13c0-3-1.6-4.7-4-4.7-1.8 0-2.7 1-3.1 1.7V8.5H10V19h3.3v-5.5c0-1.5.3-2.9 2.1-2.9s1.8 1.7 1.8 3V19h3.3V13z" />
                  </svg>
                </a>
                <a
                  href="#contact"
                  onClick={closeDrawer}
                  aria-label="RMKS Instagram"
                  className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4 fill-current"
                    aria-hidden="true"
                  >
                    <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4H7.8zm9.6 1.5a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
                  </svg>
                </a>
              </div>

              <Link
                href="/career"
                onClick={closeDrawer}
                className="inline-flex items-center px-3 py-1.5 rounded-lg border border-white/25 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors shrink-0"
              >
                {language === "BN" ? "ক্যারিয়ার" : "Career"}
              </Link>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}
