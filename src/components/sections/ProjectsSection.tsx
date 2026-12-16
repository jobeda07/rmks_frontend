"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { ProjectItem } from "@/types/rmks";

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";

  if (projects.length === 0) return null;

  const featuredProjects = projects.slice(0, 2);
  const directoryProjects = projects.slice(2);

  return (
    <section
      id="projects"
      className="bg-white py-16 sm:py-20 border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary-brand">
              {isBn ? "কার্যক্রম তালিকা" : "Program Directory"}
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl font-bold text-heading-text text-balance">
              {isBn ? "প্রধান প্রকল্প ও সেবাসমূহ" : "Featured Projects & Services"}
            </h2>
            <p className="text-sm sm:text-base text-body-text text-pretty">
              {isBn
                ? "আর্থিক, শিক্ষামূলক, চিকিৎসা, আবাসন ও সমাজকল্যাণমূলক চাহিদা পূরণে আমাদের মূল প্রাতিষ্ঠানিক উদ্যোগসমূহ।"
                : "Core organizational initiatives serving financial, educational, medical, housing, and social welfare needs."}
            </p>
          </div>
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-light-gold text-on-light-gold border border-accent-gold/60 text-xs font-semibold shrink-0 w-fit">
            {isBn ? `${projects.length}টি মূল বিভাগ` : `${projects.length} Core Categories`}
          </span>
        </div>

        {/* Top 2 Featured Projects: Alternating Full-Width Horizontal Showcase */}
        <div className="flex flex-col gap-6 mb-8">
          {featuredProjects.map((project, index) => {
            const isReversed = index % 2 === 1;
            const serial = String(index + 1).padStart(2, "0");
            const eyebrowTag =
              index === 0
                ? isBn
                  ? `${serial} • আর্থিক ক্ষমতায়ন`
                  : `${serial} • FINANCIAL EMPOWERMENT`
                : isBn
                  ? `${serial} • শিক্ষাপ্রতিষ্ঠান`
                  : `${serial} • ACADEMIC INSTITUTIONS`;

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
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-primary-brand">
                      {eyebrowTag}
                    </span>
                    <span className="text-xs font-semibold text-primary-brand">
                      {project.bengaliTitle}
                    </span>
                  </div>

                  <h3 className="font-headline text-2xl sm:text-3xl font-bold text-heading-text leading-snug">
                    {project.title}
                  </h3>

                  <p className="text-sm sm:text-base text-body-text leading-relaxed max-w-xl">
                    {project.description}
                  </p>

                  <div className="pt-1">
                    <a
                      href={project.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-brand hover:text-deep-brand transition-colors"
                    >
                      <span>{isBn ? "বিস্তারিত দেখুন" : "View Details"}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Remaining Directory Projects: 2-Column Horizontal Compact Cards */}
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
                    <p className="text-xs font-semibold text-primary-brand">
                      {project.bengaliTitle}
                    </p>
                    <h3 className="font-headline text-lg font-bold text-heading-text leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-sm text-body-text leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-2 mt-auto">
                    <a
                      href={project.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-brand hover:text-deep-brand transition-colors"
                    >
                      <span>{isBn ? "বিস্তারিত দেখুন" : "View Details"}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
