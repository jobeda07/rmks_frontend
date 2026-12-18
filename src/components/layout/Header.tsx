"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Globe,
  Menu,
  Search,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { NavItem, SiteSettings } from "@/types/rmks";

interface HeaderProps {
  settings: SiteSettings;
  navigation: NavItem[];
}

export function Header({ settings, navigation }: HeaderProps) {
  const pathname = usePathname();
  const { language, setLanguage } = useLanguage();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [openMobileMegaHref, setOpenMobileMegaHref] = useState<string | null>(
    null
  );
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [openMegaMenuHref, setOpenMegaMenuHref] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const langMenuRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsDrawerOpen(false);
        setIsSearchOpen(false);
        setIsLangOpen(false);
        setOpenMegaMenuHref(null);
      }
    };
    const handleClickOutside = (event: MouseEvent) => {
      if (
        langMenuRef.current &&
        !langMenuRef.current.contains(event.target as Node)
      ) {
        setIsLangOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isSearchOpen) {
      searchInputRef.current?.focus();
    }
  }, [isSearchOpen]);

  const closeDrawer = () => {
    setIsDrawerOpen(false);
    setOpenMobileMegaHref(null);
  };

  const selectLanguage = (next: "EN" | "BN") => {
    setLanguage(next);
    setIsLangOpen(false);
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
      return pathname === "/our-project-and-service";
    }
    if (item.href === "/contact-us") {
      return pathname === "/contact-us";
    }
    if (item.href === "/creative-learning-center") {
      return pathname === "/creative-learning-center";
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

  const filteredNavItems = searchQuery.trim()
    ? navigation.filter((item) =>
        item.label.toLowerCase().includes(searchQuery.trim().toLowerCase())
      )
    : navigation;

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between gap-6 relative">
        <Link
          href="/"
          className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-primary-brand rounded-sm"
          aria-label={`${settings.shortName} Home`}
        >
          <Image
            src={settings.logoUrl}
            alt={settings.organizationName}
            width={190}
            height={48}
            className="h-12 w-auto object-contain"
            priority
          />
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6"
        >
          <ul className="flex items-center gap-6">
            {navigation.map((item, index) => {
              const isActive = isNavItemActive(item, index);
              const isMegaOpen = openMegaMenuHref === item.href;

              if (item.megaMenu) {
                return (
                  <li
                    key={item.href}
                    className="relative"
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
                    <div className="inline-flex items-center gap-1">
                      <Link
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => setOpenMegaMenuHref(null)}
                        className={`inline-flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap py-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-primary-brand rounded-sm ${
                          isActive || isMegaOpen
                            ? "text-primary-brand hover:text-deep-brand"
                            : "text-heading-text hover:text-primary-brand"
                        }`}
                      >
                        <span>{item.label}</span>
                      </Link>
                      <button
                        type="button"
                        aria-label={`Toggle ${item.label} submenu`}
                        aria-expanded={isMegaOpen}
                        aria-controls="company-mega-menu"
                        onClick={() =>
                          setOpenMegaMenuHref((prev) =>
                            prev === item.href ? null : item.href
                          )
                        }
                        className={`p-0.5 rounded-sm transition-colors focus-visible:outline-2 focus-visible:outline-primary-brand ${
                          isActive || isMegaOpen
                            ? "text-primary-brand"
                            : "text-heading-text hover:text-primary-brand"
                        }`}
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
                        className="fixed inset-x-0 top-20 z-50 flex justify-center px-6 pt-3 pointer-events-none"
                      >
                        <div className="w-full max-w-5xl rounded-2xl border border-outline-variant bg-white shadow-xl p-5 pointer-events-auto">
                          {item.megaMenu.items.some((s) => Boolean(s.imageSrc)) ? (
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
                                  .map((subItem) => (
                                    <Link
                                      key={`${subItem.href}-${subItem.label}`}
                                      href={subItem.href}
                                      onClick={() => setOpenMegaMenuHref(null)}
                                      className="group rounded-xl px-3.5 py-3 hover:bg-light-background transition-colors duration-150 flex flex-col justify-center focus-visible:outline-2 focus-visible:outline-primary-brand"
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
                                      <p className="mt-1 text-xs text-body-text leading-snug line-clamp-1">
                                        {subItem.description}
                                      </p>
                                    </Link>
                                  ))}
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
                return (
                  <li
                    key={item.href}
                    className="relative"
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
                    <div className="inline-flex items-center gap-1">
                      <Link
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => setOpenMegaMenuHref(null)}
                        className={`inline-flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap py-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-primary-brand rounded-sm ${
                          isActive || isMegaOpen
                            ? "text-primary-brand hover:text-deep-brand"
                            : "text-heading-text hover:text-primary-brand"
                        }`}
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
                        className={`p-0.5 rounded-sm transition-colors focus-visible:outline-2 focus-visible:outline-primary-brand ${
                          isActive || isMegaOpen
                            ? "text-primary-brand"
                            : "text-heading-text hover:text-primary-brand"
                        }`}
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
                        id={`dropdown-${item.href}`}
                        className="absolute left-0 top-full pt-3 z-50"
                      >
                        <div className="w-52 rounded-xl bg-white border border-outline-variant border-t-[3px] border-t-primary-brand shadow-xl py-2.5 px-2 flex flex-col gap-0.5">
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
                    )}
                  </li>
                );
              }

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`text-sm font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-primary-brand rounded-sm ${
                      isActive
                        ? "text-primary-brand hover:text-deep-brand"
                        : "text-heading-text hover:text-primary-brand"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setIsSearchOpen((prev) => !prev)}
            aria-label={isSearchOpen ? "Close search" : "Open search"}
            aria-expanded={isSearchOpen}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-heading-text hover:text-primary-brand hover:bg-light-background transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-primary-brand"
          >
            <Search className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
          </button>

          <div ref={langMenuRef} className="relative">
            <button
              type="button"
              onClick={() => setIsLangOpen((prev) => !prev)}
              aria-label={`Select language (current: ${language})`}
              aria-expanded={isLangOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-1.5 px-2.5 h-9 rounded-lg text-heading-text hover:text-primary-brand hover:bg-light-background transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-primary-brand"
            >
              <Globe className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
              <span className="text-xs font-bold tracking-wide">{language}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  isLangOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {isLangOpen && (
              <div
                role="menu"
                aria-label="Language options"
                className="absolute right-0 mt-2 w-40 rounded-lg border border-outline-variant bg-white shadow-lg py-1.5 z-50"
              >
                {[
                  { code: "EN" as const, label: "English" },
                  { code: "BN" as const, label: "বাংলা (Bangla)" },
                ].map((option) => {
                  const isActive = language === option.code;
                  return (
                    <button
                      key={option.code}
                      type="button"
                      role="menuitemradio"
                      aria-checked={isActive}
                      onClick={() => selectLanguage(option.code)}
                      className={`w-full flex items-center justify-between px-3.5 py-2 text-sm text-left transition-colors ${
                        isActive
                          ? "bg-light-background text-primary-brand font-semibold"
                          : "text-heading-text hover:bg-light-background"
                      }`}
                    >
                      <span>{option.label}</span>
                      {isActive && (
                        <Check
                          className="w-4 h-4 text-primary-brand"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setIsDrawerOpen((prev) => !prev)}
            aria-label={
              isDrawerOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isDrawerOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-outline-variant bg-white text-heading-text hover:bg-light-background transition-colors"
          >
            {isDrawerOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {isSearchOpen && (
        <div className="border-t border-outline-variant bg-white px-6 lg:px-8 py-4">
          <div className="max-w-7xl mx-auto flex flex-col gap-3">
            <div className="relative flex items-center">
              <Search
                className="w-4 h-4 text-muted-text absolute left-3.5 pointer-events-none"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  language === "BN"
                    ? "সেকশন খুঁজুন (যেমন: কোম্পানি, প্রকল্প, সংবাদ, যোগাযোগ)..."
                    : "Search sections (e.g., Company, Projects, News, Contact)..."
                }
                aria-label="Search site sections"
                className="w-full pl-10 pr-10 py-2.5 text-sm rounded-lg border border-outline-variant bg-light-background text-heading-text placeholder:text-muted-text focus:outline-none focus:border-primary-brand"
              />
              <button
                type="button"
                onClick={() => {
                  setIsSearchOpen(false);
                  setSearchQuery("");
                }}
                aria-label="Close search bar"
                className="absolute right-2.5 p-1 text-muted-text hover:text-heading-text rounded"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {filteredNavItems.length > 0 ? (
                filteredNavItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsSearchOpen(false)}
                    className="text-xs font-medium px-3 py-1.5 rounded-full bg-light-background text-heading-text hover:bg-primary-brand hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                ))
              ) : (
                <span className="text-xs text-muted-text">
                  {language === "BN"
                    ? "কোনো সেকশন পাওয়া যায়নি।"
                    : "No matching sections found."}
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {isDrawerOpen && (
        <div className="lg:hidden border-t border-outline-variant bg-white px-6 py-6">
          <nav
            aria-label="Mobile Navigation"
            className="flex flex-col gap-3"
          >
            {navigation.map((item, index) => {
              const isActive = isNavItemActive(item, index);
              if (item.megaMenu) {
                const isMobileMegaOpen = openMobileMegaHref === item.href;
                return (
                  <div key={item.href} className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={closeDrawer}
                        aria-current={isActive ? "page" : undefined}
                        className={`text-sm font-semibold py-1.5 transition-colors ${
                          isActive
                            ? "text-primary-brand"
                            : "text-heading-text hover:text-primary-brand"
                        }`}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenMobileMegaHref((prev) =>
                            prev === item.href ? null : item.href
                          )
                        }
                        aria-expanded={isMobileMegaOpen}
                        aria-label={`Toggle ${item.label} submenu`}
                        className="p-1.5 rounded-md text-heading-text hover:bg-light-background"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-150 ${
                            isMobileMegaOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                    {isMobileMegaOpen && (
                      <div className="pl-4 border-l-2 border-outline-variant flex flex-col gap-2 pb-1">
                        {item.megaMenu.items.slice(0, 6).map((subItem) => (
                          <Link
                            key={`${subItem.href}-${subItem.label}`}
                            href={subItem.href}
                            onClick={closeDrawer}
                            className="text-sm font-medium text-body-text hover:text-primary-brand py-1"
                          >
                            {subItem.label}
                          </Link>
                        ))}
                        {item.megaMenu.ctaLabel && (
                          <Link
                            href={item.href}
                            onClick={closeDrawer}
                            className="text-xs font-semibold text-primary-brand py-1"
                          >
                            {item.megaMenu.ctaLabel} →
                          </Link>
                        )}
                      </div>
                    )}
                  </div>
                );
              }

              if (item.dropdownItems && item.dropdownItems.length > 0) {
                const isMobileDropdownOpen = openMobileMegaHref === item.href;
                return (
                  <div key={item.href} className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={closeDrawer}
                        aria-current={isActive ? "page" : undefined}
                        className={`text-sm font-semibold py-1.5 transition-colors ${
                          isActive
                            ? "text-primary-brand"
                            : "text-heading-text hover:text-primary-brand"
                        }`}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenMobileMegaHref((prev) =>
                            prev === item.href ? null : item.href
                          )
                        }
                        aria-expanded={isMobileDropdownOpen}
                        aria-label={`Toggle ${item.label} submenu`}
                        className="p-1.5 rounded-md text-heading-text hover:bg-light-background"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-150 ${
                            isMobileDropdownOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                    {isMobileDropdownOpen && (
                      <div className="pl-4 border-l-2 border-outline-variant flex flex-col gap-2 pb-1">
                        {item.dropdownItems.map((subItem) => (
                          <Link
                            key={`${subItem.href}-${subItem.label}`}
                            href={subItem.href}
                            onClick={closeDrawer}
                            className="text-sm font-medium text-body-text hover:text-primary-brand py-1"
                          >
                            {subItem.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeDrawer}
                  aria-current={isActive ? "page" : undefined}
                  className={`text-sm font-semibold py-1.5 transition-colors ${
                    isActive
                      ? "text-primary-brand"
                      : "text-heading-text hover:text-primary-brand"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
