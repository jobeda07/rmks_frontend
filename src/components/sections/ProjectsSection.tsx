"use client";

import Image from "next/image";
import Link from "next/link";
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

  const bankLoanProject =
    projects.find((p) => p.slug === "bank-loan-support") ?? projects[0];
  const youthProject =
    projects.find((p) => p.slug === "youth-development-training") ??
    projects[1];
  const homepageProjects = [bankLoanProject, youthProject].filter(
    (p): p is ProjectItem => Boolean(p)
  );

  return (
    <section
      id="projects"
      className="bg-white py-16 sm:py-20 border-b border-outline-variant"
    >
      <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <div className="max-w-2xl flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary-brand">
              {isBn ? "কার্যক্রম তালিকা" : "Program Directory"}
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl font-bold text-heading-text text-balance">
              {isBn ? "আমাদের প্রকল্প ও সেবাসমূহ" : "Our Projects & Services"}
            </h2>
            <p className="text-sm sm:text-base text-body-text text-pretty">
              {isBn
                ? "আর্থিক, শিক্ষামূলক, চিকিৎসা, আবাসন ও সমাজকল্যাণমূলক চাহিদা পূরণে আমাদের মূল প্রাতিষ্ঠানিক উদ্যোগসমূহ।"
                : "Core organizational initiatives serving financial, educational, medical, housing, and social welfare needs."}
            </p>
          </div>
        </div>

        {/* Homepage Showcase: 2 Alternating Featured Projects */}
        <div className="flex flex-col gap-6">
          {homepageProjects.map((project, index) => {
            const isReversed = index % 2 === 1;
            const eyebrowTag =
              index === 0
                ? isBn
                  ? "ব্যাংকিং ও অর্থায়ন"
                  : "BANKING & FINANCE"
                : isBn
                  ? "যুব উন্নয়ন ও কর্মসংস্থান"
                  : "YOUTH & EMPLOYMENT";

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
                    {eyebrowTag}
                  </span>

                  <h3 className="font-headline text-2xl sm:text-3xl font-bold text-heading-text leading-snug">
                    {project.title}
                  </h3>

                  <p className="text-sm sm:text-base text-body-text leading-relaxed max-w-xl">
                    {project.description}
                  </p>

                  <div className="pt-1">
                    <Link
                      href="/our-project-and-service"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-brand hover:text-deep-brand transition-colors"
                    >
                      <span>{isBn ? "বিস্তারিত দেখুন" : "View Details"}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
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
