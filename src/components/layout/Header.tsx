"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Check, ChevronDown, Globe, Menu, Search, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { NavItem, SiteSettings } from "@/types/rmks";

interface HeaderProps {
  settings: SiteSettings;
  navigation: NavItem[];
}

export function Header({ settings, navigation }: HeaderProps) {
  const { language, setLanguage } = useLanguage();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const langMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsDrawerOpen(false);
        setIsSearchOpen(false);
        setIsLangOpen(false);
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
    };
  }, []);

  useEffect(() => {
    if (isSearchOpen) {
      searchInputRef.current?.focus();
    }
  }, [isSearchOpen]);

  const closeDrawer = () => setIsDrawerOpen(false);

  const selectLanguage = (next: "EN" | "BN") => {
    setLanguage(next);
    setIsLangOpen(false);
  };

  const filteredNavItems = searchQuery.trim()
    ? navigation.filter((item) =>
        item.label.toLowerCase().includes(searchQuery.trim().toLowerCase())
      )
    : navigation;

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
        <a
          href="#home"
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
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6"
        >
          {navigation.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm font-semibold whitespace-nowrap transition-colors duration-150 ${
                index === 0
                  ? "text-primary-brand hover:text-deep-brand"
                  : "text-heading-text hover:text-primary-brand"
              }`}
            >
              {item.label}
            </a>
          ))}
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
                        <Check className="w-4 h-4 text-primary-brand" aria-hidden="true" />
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
                    ? "সেকশন খুঁজুন (যেমন: প্রকল্প, অংশীদার, সংবাদ, যোগাযোগ)..."
                    : "Search sections (e.g., Projects, Partners, News, Contact)..."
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
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsSearchOpen(false)}
                    className="text-xs font-medium px-3 py-1.5 rounded-full bg-light-background text-heading-text hover:bg-primary-brand hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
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
            {navigation.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeDrawer}
                className={`text-sm font-semibold py-1.5 transition-colors ${
                  index === 0 ? "text-primary-brand" : "text-heading-text hover:text-primary-brand"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
