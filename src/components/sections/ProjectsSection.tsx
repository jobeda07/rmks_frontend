"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, GraduationCap, Landmark, Wallet } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { ProjectItem } from "@/types/rmks";

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";

  if (projects.length === 0) return null;

  const bankLoanProject =
    projects.find((p) => p.slug === "bank-loan-support") ?? projects[0];
  const youthProject =
    projects.find((p) => p.slug === "youth-development-training") ??
    projects[1];
  const microfinanceProject =
    projects.find((p) => p.slug === "microfinance-savings") ?? projects[2];

  return (
    <section
      id="projects"
      className="bg-surface-subtle py-16 sm:py-20 border-b border-outline-variant"
    >
      <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.14em] text-primary-brand mb-2">
            {isBn ? "কার্যক্রমে আরএমকেএস প্রকল্পসমূহ" : "RMKS PROJECTS IN ACTION"}
          </span>
          <h2 className="font-headline text-3xl sm:text-4xl font-bold text-heading-text text-balance leading-tight">
            {isBn ? "আমাদের প্রকল্প ও সেবাসমূহ" : "Our Projects & Services"}
          </h2>
        </div>

        {/* Asymmetric Bento Grid: Left Featured Card + Right 2 Stacked Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Column: Bank Loan Support & Processing */}
          {bankLoanProject && (
            <Link
              href="/our-project-and-service"
              className="lg:col-span-6 group rounded-2xl overflow-hidden bg-[#041d56] border border-deep-brand/20 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-brand"
            >
              <div className="relative w-full h-60 sm:h-72 lg:h-[300px] xl:h-[320px] overflow-hidden bg-white shrink-0">
                <Image
                  src={bankLoanProject.image.src}
                  alt={bankLoanProject.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between gap-5 text-white">
                <div>
                  <div className="inline-flex items-center gap-2 text-accent-gold">
                    <Landmark className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="text-[11px] font-bold uppercase tracking-wider">
                      {isBn ? "ব্যাংকিং ও অর্থায়ন" : "BANKING & FINANCE"}
                    </span>
                  </div>

                  <h3 className="font-headline text-2xl sm:text-[26px] font-bold text-white leading-snug mt-2.5">
                    {bankLoanProject.title}
                  </h3>

                  <p className="text-sm sm:text-[15px] text-blue-100/85 leading-relaxed mt-2.5">
                    {bankLoanProject.description}
                  </p>
                </div>

                <div className="pt-1">
                  <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-accent-gold text-heading-text text-xs font-bold tracking-wide">
                    {isBn
                      ? "প্রাতিষ্ঠানিক ঋণ সহায়তা"
                      : "Institutional Loan Advisory"}
                  </span>
                </div>
              </div>
            </Link>
          )}

          {/* Right Column: Top (Youth Development) + Bottom (Microfinance) */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            {/* Right Top: Youth Development Training & Employment */}
            {youthProject && (
              <Link
                href="/our-project-and-service"
                className="group flex-1 bg-white rounded-2xl overflow-hidden border border-outline-variant shadow-sm hover:shadow-md hover:border-primary-brand/50 transition-all duration-300 grid grid-cols-1 sm:grid-cols-12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-brand"
              >
                <div className="sm:col-span-5 relative h-52 sm:h-auto sm:min-h-[210px] overflow-hidden bg-surface-subtle">
                  <Image
                    src={youthProject.image.src}
                    alt={youthProject.image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 42vw, 22vw"
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </div>

                <div className="sm:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-primary-brand">
                      <GraduationCap
                        className="w-4 h-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-[11px] font-bold uppercase tracking-wider">
                        {isBn
                          ? "যুব উন্নয়ন ও কর্মসংস্থান"
                          : "YOUTH & EMPLOYMENT"}
                      </span>
                    </div>

                    <h3 className="font-headline text-lg sm:text-xl font-bold text-heading-text leading-snug mt-1.5">
                      {youthProject.title}
                    </h3>

                    <p className="text-sm text-body-text leading-relaxed mt-1.5">
                      {youthProject.description}
                    </p>
                  </div>

                  <div className="text-xs font-bold text-emerald-700">
                    {isBn
                      ? "দক্ষতা প্রশিক্ষণ ও কর্মসংস্থান সহায়তা"
                      : "Skill Training & Job Placement"}
                  </div>
                </div>
              </Link>
            )}

            {/* Right Bottom: Microfinance & Savings Activities */}
            {microfinanceProject && (
              <Link
                href="/our-project-and-service"
                className="group flex-1 bg-white rounded-2xl overflow-hidden border border-outline-variant shadow-sm hover:shadow-md hover:border-primary-brand/50 transition-all duration-300 grid grid-cols-1 sm:grid-cols-12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-brand"
              >
                <div className="sm:col-span-5 relative h-52 sm:h-auto sm:min-h-[210px] overflow-hidden bg-surface-subtle">
                  <Image
                    src={microfinanceProject.image.src}
                    alt={microfinanceProject.image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 42vw, 22vw"
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </div>

                <div className="sm:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-primary-brand">
                      <Wallet
                        className="w-4 h-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-[11px] font-bold uppercase tracking-wider">
                        {isBn ? "ক্ষুদ্রঋণ ও সঞ্চয়" : "FINANCE & SAVINGS"}
                      </span>
                    </div>

                    <h3 className="font-headline text-lg sm:text-xl font-bold text-heading-text leading-snug mt-1.5">
                      {microfinanceProject.title}
                    </h3>

                    <p className="text-sm text-body-text leading-relaxed mt-1.5">
                      {microfinanceProject.description}
                    </p>
                  </div>

                  <div className="text-xs font-bold text-heading-text">
                    {isBn
                      ? "কমিউনিটি সঞ্চয় ও ক্ষুদ্রঋণ কার্যক্রম"
                      : "Community Micro-Credit & Savings"}
                  </div>
                </div>
              </Link>
            )}
          </div>
        </div>

        {/* View All Button */}
        <div className="mt-10 flex justify-center">
          <Link
            href="/our-project-and-service"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-primary-brand text-white text-sm font-semibold transition-colors duration-150 hover:bg-deep-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-brand"
          >
            <span>{isBn ? "সব প্রকল্প ও সেবাসমূহ দেখুন" : "View All"}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
