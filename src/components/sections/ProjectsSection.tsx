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

  return (
    <section
      id="projects"
      className="bg-white py-20 border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary-brand">
              {isBn ? "কার্যক্রম তালিকা" : "Program Directory"}
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl font-bold text-heading-text text-balance">
              {isBn ? "প্রধান প্রকল্প ও সেবাসমূহ" : "Featured Projects & Services"}
            </h2>
            <p className="text-base text-body-text text-pretty">
              {isBn
                ? "আর্থিক, শিক্ষামূলক, চিকিৎসা, আবাসন ও সমাজকল্যাণমূলক চাহিদা পূরণে আমাদের মূল প্রাতিষ্ঠানিক উদ্যোগসমূহ।"
                : "Core organizational initiatives serving financial, educational, medical, housing, and social welfare needs."}
            </p>
          </div>
          <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-light-gold text-on-light-gold text-xs font-semibold shrink-0 w-fit">
            {isBn ? `${projects.length}টি মূল বিভাগ` : `${projects.length} Core Categories`}
          </span>
        </div>

        {/* Varied 12-Column Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          {projects.map((project, index) => {
            const isFeatured = project.featured ?? index < 2;
            return (
              <article
                key={project.id}
                className={`${
                  isFeatured ? "md:col-span-6" : "md:col-span-4"
                } bg-white border border-outline-variant rounded-xl overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 hover:border-primary-brand h-full`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-surface-subtle ${
                    isFeatured ? "h-64" : "h-52"
                  }`}
                >
                  <Image
                    src={project.image.src}
                    alt={project.image.alt}
                    fill
                    sizes={
                      isFeatured
                        ? "(max-width: 768px) 100vw, 50vw"
                        : "(max-width: 768px) 100vw, 33vw"
                    }
                    className="object-cover"
                  />
                </div>

                <div className="p-6 flex flex-col gap-3 flex-1">
                  <header className="flex flex-col gap-1">
                    <h3
                      className={`font-headline font-semibold text-heading-text ${
                        isFeatured ? "text-[22px] leading-7" : "text-lg"
                      }`}
                    >
                      {project.title}
                    </h3>
                    <p
                      className="text-sm text-primary-brand font-medium"
                      style={{ fontFamily: "var(--font-bengali)" }}
                    >
                      {project.bengaliTitle}
                    </p>
                  </header>

                  <p
                    className={`text-body-text ${
                      isFeatured ? "text-base leading-relaxed" : "text-sm leading-relaxed"
                    }`}
                  >
                    {project.description}
                  </p>

                  <footer className="pt-2 mt-auto">
                    <a
                      href={project.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-brand hover:text-deep-brand transition-colors"
                    >
                      <span>{isBn ? "বিস্তারিত দেখুন" : "View Details"}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </footer>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
