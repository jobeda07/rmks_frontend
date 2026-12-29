"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { SplitTitle } from "@/components/ui/SplitTitle";
import { useLanguage } from "@/context/LanguageContext";
import type { AboutData } from "@/types/rmks";

interface AboutSectionProps {
  data: AboutData;
}

export function AboutSection({ data }: AboutSectionProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";

  const branchesLabel =
    data.secondaryCtaLabel ?? (isBn ? "আমাদের শাখাসমূহ" : "Our Branches");
  const branchesHref = data.secondaryCtaHref ?? "/branches";

  return (
    <section id="about" className="bg-white py-20 border-b border-outline-variant">
      <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-outline-variant bg-light-background">
              <Image
                src={data.image.src}
                alt={data.image.alt}
                width={1151}
                height={648}
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="w-full h-auto block"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6 lg:items-end lg:text-right">
            <div className="flex flex-col gap-3 lg:items-end">
              <div className="flex flex-col gap-2">
                <h2 className="font-headline text-3xl sm:text-4xl font-bold text-balance">
                  <SplitTitle text={data.eyebrow} />
                </h2>
                <p className="text-base font-normal text-body-text text-pretty">
                  {data.title}
                </p>
              </div>
              <div className="flex flex-col gap-3 max-w-prose">
                {data.description.split("\n\n").map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-sm sm:text-[15px] leading-relaxed text-body-text text-pretty"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center lg:justify-end gap-3 pt-2">
              <Link
                href={data.ctaHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-deep-brand text-white text-sm font-semibold transition-colors duration-150 hover:bg-accent-gold hover:text-deep-brand"
              >
                <span>{data.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href={branchesHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-deep-brand bg-light-background text-deep-brand text-sm font-semibold transition-colors duration-150 hover:bg-accent-gold hover:border-accent-gold hover:text-deep-brand"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>{branchesLabel}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
