"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LanguageProvider, useLanguage } from "@/context/LanguageContext";
import { PROJECT_DETAILS_MAP } from "@/data/project-details-data";
import type { NavItem, SiteSettings } from "@/types/rmks";

interface ProjectDetailsClientShellProps {
  slug: string;
  enSettings: SiteSettings;
  enNavigation: NavItem[];
  bnSettings: SiteSettings;
  bnNavigation: NavItem[];
}

function ProjectDetailsView({
  slug,
  enSettings,
  enNavigation,
  bnSettings,
  bnNavigation,
}: ProjectDetailsClientShellProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";
  const settings = isBn ? bnSettings : enSettings;
  const navigation = isBn ? bnNavigation : enNavigation;

  const project = PROJECT_DETAILS_MAP[slug];

  if (!project) {
    return null;
  }

  const title = isBn ? project.titleBn : project.titleEn;
  const subtitle = isBn ? project.subtitleBn : project.subtitleEn;
  const category = isBn ? project.categoryBn : project.categoryEn;
  const overview = isBn ? project.overviewBn : project.overviewEn;
  const highlights = isBn ? project.highlightsBn : project.highlightsEn;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FC] text-[#00174A]">
      <Header settings={settings} navigation={navigation} />

      <main className="flex-1 py-8 sm:py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8 sm:gap-10">
          {/* Top Breadcrumb & Header */}
          <div className="flex flex-col gap-4">
            <Link
              href="/our-project-and-service"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#004FCF] hover:text-[#00174A] transition-colors w-fit"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{isBn ? "সকল প্রকল্পে ফিরে যান" : "Back to All Projects"}</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1 rounded bg-[#EEF2FF] text-[#004FCF] font-label text-xs font-bold">
                {category}
              </span>

              {project.status === "closed" ? (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded bg-[#EDEDFA] text-[#444651] border border-[#C4C6D3] font-label text-xs font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#444651]" aria-hidden="true" />
                  <span>{isBn ? "সমাপ্ত" : "Closed"}</span>
                </span>
              ) : project.status === "upcoming" ? (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded bg-[#FFEFD4] text-[#261A00] font-label text-xs font-bold">
                  <Clock className="w-3.5 h-3.5 text-[#8A6200]" aria-hidden="true" />
                  <span>{isBn ? "আসন্ন" : "Upcoming"}</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#D8F5E5] text-[#083D22] font-label text-xs font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0F6B3E]" aria-hidden="true" />
                  <span>{isBn ? "চলমান" : "Running"}</span>
                </span>
              )}
            </div>

            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#00174A] leading-tight">
              {title}
            </h1>

            <p className="font-body text-base sm:text-lg text-[#444651] max-w-3xl leading-relaxed">
              {subtitle}
            </p>
          </div>

          {/* Main Project Visual */}
          <figure className="bg-white border border-[#D8DCE8] rounded-xl overflow-hidden shadow-xs">
            <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] bg-[#EEF0FF]">
              <Image
                src={project.heroImage.src}
                alt={isBn ? project.heroImage.altBn : project.heroImage.altEn}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover"
              />
            </div>
            <figcaption className="px-4 sm:px-6 py-3 text-xs sm:text-sm text-[#444651] border-t border-[#ECEFF6] bg-white">
              {isBn ? project.heroImage.captionBn : project.heroImage.captionEn}
            </figcaption>
          </figure>

          {/* Real Work & Field Activities Gallery */}
          <section aria-labelledby="project-work-heading" className="flex flex-col gap-4">
            <h2
              id="project-work-heading"
              className="font-display text-xl sm:text-2xl font-bold text-[#00174A]"
            >
              {isBn ? "প্রকল্পের বাস্তব কার্যক্রম" : "Project Work & Activities"}
            </h2>

            <div
              className={`grid grid-cols-1 gap-4 ${
                project.workPhotos.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"
              }`}
            >
              {project.workPhotos.map((photo, idx) => (
                <figure
                  key={`${photo.src}-${idx}`}
                  className="bg-white border border-[#D8DCE8] rounded-xl overflow-hidden flex flex-col"
                >
                  <div className="relative w-full aspect-[16/10] bg-[#EEF0FF]">
                    <Image
                      src={photo.src}
                      alt={isBn ? photo.altBn : photo.altEn}
                      fill
                      sizes="(max-width: 640px) 100vw, 340px"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="p-3.5 text-xs sm:text-sm font-medium text-[#00174A] leading-snug">
                    {isBn ? photo.captionBn : photo.captionEn}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          {/* Minimal Overview + Summary Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <section className="lg:col-span-7 bg-white border border-[#D8DCE8] rounded-xl p-6 sm:p-7 flex flex-col gap-5">
              <h2 className="font-display text-xl font-bold text-[#00174A]">
                {isBn ? "প্রকল্প সম্পর্কে" : "About This Project"}
              </h2>

              <div className="flex flex-col gap-3.5 font-body text-sm sm:text-base text-[#444651] leading-relaxed">
                {overview.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="pt-2 border-t border-[#ECEFF6] flex flex-col gap-3">
                <h3 className="font-title text-base font-bold text-[#00174A]">
                  {isBn ? "মূল সুবিধাসমূহ" : "Key Highlights"}
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#444651] leading-snug"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#004FCF] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <aside className="lg:col-span-5 bg-white border border-[#D8DCE8] rounded-xl p-6 flex flex-col gap-5">
              <h2 className="font-display text-lg font-bold text-[#00174A]">
                {isBn ? "সংক্ষিপ্ত তথ্য" : "Quick Information"}
              </h2>

              <dl className="flex flex-col gap-3.5 text-sm">
                <div className="flex flex-col gap-0.5 pb-3 border-b border-[#ECEFF6]">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-[#676B7A]">
                    {isBn ? "অবস্থান / আওতা" : "Coverage"}
                  </dt>
                  <dd className="font-medium text-[#00174A]">
                    {isBn ? project.coverageBn : project.coverageEn}
                  </dd>
                </div>

                <div className="flex flex-col gap-0.5 pb-3 border-b border-[#ECEFF6]">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-[#676B7A]">
                    {isBn ? "কারা উপকৃত হন" : "Who It Serves"}
                  </dt>
                  <dd className="font-medium text-[#00174A]">
                    {isBn ? project.beneficiariesBn : project.beneficiariesEn}
                  </dd>
                </div>

                <div className="flex flex-col gap-0.5">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-[#676B7A]">
                    {isBn ? "দায়িত্বপ্রাপ্ত ডেস্ক" : "Support Desk"}
                  </dt>
                  <dd className="font-medium text-[#00174A]">
                    {isBn ? project.deskBn : project.deskEn}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-col gap-2.5 pt-2">
                <Link
                  href="/contact-us"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#00174A] text-white hover:bg-[#002A77] transition-colors font-label text-sm font-bold"
                >
                  <span>{isBn ? "যোগাযোগ ও আবেদন করুন" : "Inquire About This Project"}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <Link
                  href="/our-project-and-service"
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-lg border border-[#C4C6D3] text-[#00174A] hover:bg-[#F3F5FA] transition-colors font-label text-xs font-bold"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isBn ? "অন্যান্য প্রকল্প দেখুন" : "View Other Projects"}</span>
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer settings={settings} />
    </div>
  );
}

export function ProjectDetailsClientShell(props: ProjectDetailsClientShellProps) {
  return (
    <LanguageProvider>
      <ProjectDetailsView {...props} />
    </LanguageProvider>
  );
}
