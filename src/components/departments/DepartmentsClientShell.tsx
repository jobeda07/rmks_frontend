"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/context/LanguageContext";
import {
  departmentsContentBn,
  departmentsContentEn,
} from "@/data/departments-data";
import type { NavItem, SiteSettings } from "@/types/rmks";

interface DepartmentsClientShellProps {
  enSettings: SiteSettings;
  enNavigation: NavItem[];
  bnSettings: SiteSettings;
  bnNavigation: NavItem[];
}

export function DepartmentsClientShell({
  enSettings,
  enNavigation,
  bnSettings,
  bnNavigation,
}: DepartmentsClientShellProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";
  const settings = isBn ? bnSettings : enSettings;
  const navigation = isBn ? bnNavigation : enNavigation;
  const content = isBn ? departmentsContentBn : departmentsContentEn;

  return (
    <>
      <Header settings={settings} navigation={navigation} />

      <main className="flex-1 w-full bg-white">
        {/* 1. Minimal Editorial Hero */}
        <section className="bg-light-background border-b border-outline-variant">
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
            <div className="max-w-2xl flex flex-col gap-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-primary-brand">
                {content.hero.eyebrow}
              </span>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-heading-text leading-[1.15]">
                {content.hero.title}
              </h1>
              <p className="text-sm sm:text-base text-body-text leading-relaxed mt-1">
                {content.hero.description}
              </p>
            </div>
          </div>
        </section>

        {/* 2. Organizational Chart Section */}
        <section className="bg-light-background py-14 lg:py-20 border-b border-outline-variant">
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-10">
            <div className="flex flex-col gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-primary-brand">
                {content.orgChart.eyebrow}
              </span>
              <h2 className="font-headline text-2xl sm:text-3xl font-bold text-heading-text">
                {content.orgChart.title}
              </h2>
            </div>

            {/* Org Chart Tree */}
            <div className="flex flex-col items-center">
              {/* Root Node: Executive Director */}
              <div className="rounded-xl bg-deep-brand text-white px-8 py-4 font-headline text-sm sm:text-base font-bold shadow-sm border border-primary-brand/30 text-center min-w-[230px]">
                {content.orgChart.rootRole}
              </div>

              {/* Center Vertical Stem (Desktop) */}
              <div
                className="hidden lg:block w-px h-7 bg-primary-brand/40"
                aria-hidden="true"
              />

              {/* 7 Department Nodes */}
              <div className="w-full grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 lg:gap-0 mt-6 lg:mt-0">
                {content.departments.map((dept, index) => {
                  const isFirst = index === 0;
                  const isLast = index === content.departments.length - 1;

                  return (
                    <div
                      key={dept.number}
                      className="relative flex flex-col items-stretch lg:px-1.5"
                    >
                      {/* Horizontal & Vertical Tree Connectors (Desktop) */}
                      <div
                        className="hidden lg:block relative h-6 w-full"
                        aria-hidden="true"
                      >
                        <span
                          className={`absolute top-0 h-px bg-primary-brand/40 ${
                            isFirst
                              ? "left-1/2 -right-1.5"
                              : isLast
                                ? "-left-1.5 right-1/2"
                                : "-left-1.5 -right-1.5"
                          }`}
                        />
                        <span className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-primary-brand/40" />
                      </div>

                      <div className="flex-1 rounded-xl bg-white border border-outline-variant p-4 text-center flex flex-col items-center justify-center gap-1.5 shadow-xs hover:border-primary-brand transition-colors min-h-[108px]">
                        <span className="text-[11px] font-bold text-primary-brand tabular-nums">
                          {dept.number}
                        </span>
                        <span className="font-headline text-xs sm:text-sm font-bold text-heading-text leading-snug">
                          {dept.name}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Department Directory List */}
        <section className="bg-white py-14 lg:py-16">
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8">
            <ul className="border-t border-b border-outline-variant divide-y divide-outline-variant">
              {content.departments.map((dept) => (
                <li
                  key={dept.number}
                  className="py-5 sm:py-6 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
                >
                  <div className="md:col-span-5 flex items-baseline gap-4 sm:gap-6">
                    <span className="text-xs font-bold text-primary-brand tabular-nums shrink-0">
                      {dept.number}
                    </span>
                    <h3 className="font-headline text-base sm:text-lg font-bold text-heading-text">
                      {dept.name}
                    </h3>
                  </div>

                  <p className="md:col-span-7 text-xs sm:text-sm text-body-text leading-relaxed pl-8 md:pl-0">
                    {dept.summary}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <Footer settings={settings} />
    </>
  );
}
