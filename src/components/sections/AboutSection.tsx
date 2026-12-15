import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import type { AboutData } from "@/types/rmks";

interface AboutSectionProps {
  data: AboutData;
}

export function AboutSection({ data }: AboutSectionProps) {
  return (
    <section id="about" className="bg-white py-20 border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <div className="relative h-96 rounded-3xl overflow-hidden border border-outline-variant bg-light-background">
              <Image
                src={data.image.src}
                alt={data.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary-brand">
                {data.eyebrow}
              </span>
              <h2 className="font-headline text-3xl sm:text-4xl font-bold text-heading-text text-balance">
                {data.title}
              </h2>
              <p className="text-base leading-relaxed text-body-text max-w-prose text-pretty">
                {data.description}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div className="p-6 rounded-xl bg-light-background border border-outline-variant flex flex-col gap-2">
                <div className="flex items-center gap-2 text-primary-brand">
                  <Icon name="flag" className="w-5 h-5" />
                  <h3 className="font-headline text-lg font-semibold text-heading-text">
                    {data.mission.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-body-text">
                  {data.mission.description}
                </p>
              </div>

              <div className="p-6 rounded-xl bg-light-background border border-outline-variant flex flex-col gap-2">
                <div className="flex items-center gap-2 text-primary-brand">
                  <Icon name="visibility" className="w-5 h-5" />
                  <h3 className="font-headline text-lg font-semibold text-heading-text">
                    {data.vision.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-body-text">
                  {data.vision.description}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <a
                href={data.ctaHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary-brand text-white text-sm font-semibold transition-colors duration-150 hover:bg-deep-brand"
              >
                <span>{data.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
