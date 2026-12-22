import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { AboutData } from "@/types/rmks";

interface AboutSectionProps {
  data: AboutData;
}

export function AboutSection({ data }: AboutSectionProps) {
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

          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary-brand">
                {data.eyebrow}
              </span>
              <h2 className="font-headline text-3xl sm:text-4xl font-bold text-heading-text text-balance">
                {data.title}
              </h2>
              <div className="flex flex-col gap-3 max-w-prose">
                {data.description.split("\n\n").map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-base leading-relaxed text-body-text text-pretty"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <Link
                href={data.ctaHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary-brand text-white text-sm font-semibold transition-colors duration-150 hover:bg-deep-brand"
              >
                <span>{data.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
