"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LanguageProvider, useLanguage } from "@/context/LanguageContext";
import {
  boardMembersContentBn,
  boardMembersContentEn,
} from "@/data/board-members-data";
import type { NavItem, SiteSettings } from "@/types/rmks";

interface BoardMembersClientShellProps {
  enSettings: SiteSettings;
  enNavigation: NavItem[];
  bnSettings: SiteSettings;
  bnNavigation: NavItem[];
}

function BoardMembersView({
  enSettings,
  enNavigation,
  bnSettings,
  bnNavigation,
}: BoardMembersClientShellProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";
  const settings = isBn ? bnSettings : enSettings;
  const navigation = isBn ? bnNavigation : enNavigation;
  const content = isBn ? boardMembersContentBn : boardMembersContentEn;

  return (
    <>
      <Header settings={settings} navigation={navigation} />
      <main className="flex-1">
        {/* 1. Governance Hero */}
        <section className="bg-light-background py-14 lg:py-20 border-b border-outline-variant">
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl flex flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-primary-brand">
                {content.hero.eyebrow}
              </span>
              <h1 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-bold text-heading-text tracking-tight">
                {content.hero.title}
              </h1>
              <p className="text-sm sm:text-base text-body-text leading-relaxed">
                {content.hero.description}
              </p>
            </div>

            <Link
              href={content.hero.ctaHref}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-primary-brand text-primary-brand text-sm font-semibold hover:bg-primary-brand hover:text-white transition-colors shrink-0 w-fit"
            >
              <span>{content.hero.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* 2. Board Members 6-Card Grid */}
        <section className="bg-white py-16 lg:py-20 border-b border-outline-variant">
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {content.members.map((member) => (
                <article
                  key={member.id}
                  className="group bg-white border border-outline-variant rounded-2xl overflow-hidden flex flex-col transition-all duration-200 hover:shadow-md hover:border-primary-brand/60"
                >
                  <div className="relative h-72 w-full overflow-hidden bg-light-background">
                    <Image
                      src={member.imageSrc}
                      alt={member.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="p-6 flex flex-col gap-2.5 flex-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary-brand">
                      {member.role}
                    </span>
                    <h2 className="font-headline text-xl font-bold text-heading-text">
                      {member.name}
                    </h2>
                    <p className="text-sm text-body-text leading-relaxed">
                      {member.bio}
                    </p>

                    {member.profileHref && member.profileLabel && (
                      <div className="pt-2 mt-auto">
                        <Link
                          href={member.profileHref}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-brand hover:text-deep-brand transition-colors"
                        >
                          <span>{member.profileLabel}</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Board Governance & Accountability */}
        <section className="bg-light-background py-16 lg:py-20">
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
            <div className="max-w-2xl flex flex-col gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-primary-brand">
                {content.governance.eyebrow}
              </span>
              <h2 className="font-headline text-3xl font-bold text-heading-text text-balance">
                {content.governance.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 border-t border-outline-variant divide-y md:divide-y-0 md:divide-x divide-outline-variant">
              {content.governance.items.map((item, idx) => (
                <div
                  key={item.title}
                  className={`pt-6 md:pt-8 flex flex-col gap-2 ${
                    idx === 0
                      ? "md:pr-8"
                      : idx === 1
                        ? "md:px-8"
                        : "md:pl-8"
                  }`}
                >
                  <h3 className="font-headline text-lg font-bold text-heading-text">
                    {item.title}
                  </h3>
                  <p className="text-sm text-body-text leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer settings={settings} />
    </>
  );
}

export function BoardMembersClientShell(props: BoardMembersClientShellProps) {
  return (
    <LanguageProvider>
      <BoardMembersView {...props} />
    </LanguageProvider>
  );
}
