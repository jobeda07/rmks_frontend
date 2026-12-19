"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LanguageProvider, useLanguage } from "@/context/LanguageContext";
import type { NavItem, ProjectItem, SiteSettings } from "@/types/rmks";

interface ProjectsPageClientShellProps {
  enSettings: SiteSettings;
  enNavigation: NavItem[];
  enProjects: ProjectItem[];
  bnSettings: SiteSettings;
  bnNavigation: NavItem[];
  bnProjects: ProjectItem[];
}

function ProjectsDirectoryView({
  enSettings,
  enNavigation,
  enProjects,
  bnSettings,
  bnNavigation,
  bnProjects,
}: ProjectsPageClientShellProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";
  const settings = isBn ? bnSettings : enSettings;
  const navigation = isBn ? bnNavigation : enNavigation;
  const projects = isBn ? bnProjects : enProjects;

  const featuredProjects = projects.slice(0, 2);
  const directoryProjects = projects.slice(2);

  return (
    <>
      <Header settings={settings} navigation={navigation} />
      <main className="flex-1 w-full bg-white">
        {/* Page Banner */}
        <section className="bg-light-background border-b border-outline-variant py-14 sm:py-16">
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-brand hover:text-deep-brand transition-colors mb-4"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isBn ? "হোমে ফিরে যান" : "Back to Home"}</span>
            </Link>

            <div className="max-w-2xl flex flex-col gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary-brand">
                {isBn ? "কার্যক্রম তালিকা" : "Program Directory"}
              </span>
              <h1 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-bold text-heading-text text-balance">
                {isBn ? "আমাদের প্রকল্প ও সেবাসমূহ" : "Our Projects & Services"}
              </h1>
              <p className="text-sm sm:text-base text-body-text text-pretty leading-relaxed">
                {isBn
                  ? "আর্থিক অন্তর্ভুক্তি, ব্যাংক লোন সহায়তা, শিক্ষা, চিকিৎসা, আবাসন, আইন সহায়তা ও যুব উন্নয়নে RMKS-এর সকল প্রাতিষ্ঠানিক উদ্যোগ।"
                  : "Explore all RMKS initiatives spanning financial inclusion, bank loan support, education, healthcare, housing, legal aid, and youth empowerment."}
              </p>
            </div>
          </div>
        </section>

        {/* All Projects & Services Directory */}
        <section className="py-14 sm:py-16">
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Top 2 Alternating Featured Cards */}
            <div className="flex flex-col gap-6 mb-8">
              {featuredProjects.map((project, index) => {
                const isReversed = index % 2 === 1;

                return (
                  <article
                    key={project.id}
                    className="group bg-white border border-outline-variant rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch transition-shadow duration-200 hover:shadow-md hover:border-primary-brand/60"
                  >
                    <div
                      className={`relative lg:col-span-5 h-60 sm:h-72 lg:h-auto lg:min-h-[280px] w-full overflow-hidden bg-surface-subtle ${
                        isReversed ? "lg:order-last" : ""
                      }`}
                    >
                      <Image
                        src={project.image.src}
                        alt={project.image.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center gap-3.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-primary-brand">
                        {isBn ? "প্রধান উদ্যোগ" : "FEATURED INITIATIVE"}
                      </span>

                      <h2 className="font-headline text-2xl sm:text-3xl font-bold text-heading-text leading-snug">
                        {project.title}
                      </h2>

                      <p className="text-sm sm:text-base text-body-text leading-relaxed max-w-xl">
                        {project.description}
                      </p>

                      <div className="pt-1">
                        <Link
                          href="/contact-us"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-brand hover:text-deep-brand transition-colors"
                        >
                          <span>{isBn ? "যোগাযোগ করুন" : "Inquire Now"}</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Remaining Directory Projects */}
            {directoryProjects.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                {directoryProjects.map((project) => (
                  <article
                    key={project.id}
                    className="group bg-white border border-outline-variant rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-stretch gap-5 transition-shadow duration-200 hover:shadow-md hover:border-primary-brand/60 h-full"
                  >
                    <div className="relative w-full sm:w-40 md:w-44 h-44 sm:h-auto sm:min-h-[148px] rounded-xl overflow-hidden bg-surface-subtle shrink-0">
                      <Image
                        src={project.image.src}
                        alt={project.image.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, 176px"
                        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="flex flex-col justify-between gap-2 flex-1 py-0.5">
                      <div className="flex flex-col gap-1.5">
                        <h2 className="font-headline text-lg font-bold text-heading-text leading-snug">
                          {project.title}
                        </h2>
                        <p className="text-sm text-body-text leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      <div className="pt-2 mt-auto">
                        <Link
                          href="/contact-us"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-brand hover:text-deep-brand transition-colors"
                        >
                          <span>{isBn ? "যোগাযোগ করুন" : "Inquire Now"}</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer settings={settings} />
    </>
  );
}

export function ProjectsPageClientShell(props: ProjectsPageClientShellProps) {
  return (
    <LanguageProvider>
      <ProjectsDirectoryView {...props} />
    </LanguageProvider>
  );
}
