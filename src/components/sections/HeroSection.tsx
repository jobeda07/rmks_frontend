import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import type { HeroData } from "@/types/rmks";

interface HeroSectionProps {
  data: HeroData;
}

export function HeroSection({ data }: HeroSectionProps) {
  return (
    <section id="home" className="bg-deep-brand text-white border-b-4 border-accent-gold">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div>
              <span
                role="status"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-light-gold text-on-light-gold text-xs font-semibold tracking-wide"
              >
                <span
                  className="w-2 h-2 rounded-full bg-primary-brand"
                  aria-hidden="true"
                />
                <span>{data.badge}</span>
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[52px] lg:leading-[60px] tracking-tight font-bold text-white text-balance">
              {data.titlePrefix}{" "}
              <span className="text-accent-gold">{data.titleHighlight}</span>
            </h1>

            <p className="font-body text-lg leading-7 text-light-gold max-w-prose text-pretty">
              {data.description}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href={data.primaryCtaHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-primary-brand text-white text-sm font-semibold transition-colors duration-150 hover:bg-accent-gold hover:text-on-accent-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-gold"
              >
                <span>{data.primaryCtaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={data.secondaryCtaHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-light-gold bg-deep-brand text-white text-sm font-semibold transition-colors duration-150 hover:bg-primary-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-gold"
              >
                <span>{data.secondaryCtaLabel}</span>
              </a>
            </div>

            {/* Institutional Focus Strip */}
            <div className="pt-4 mt-1 border-t border-primary-brand/60 flex flex-wrap items-center gap-x-6 gap-y-2">
              {data.highlights.map((item) => (
                <div key={item.label} className="flex items-center gap-1.5">
                  <Icon
                    name={item.icon}
                    className="w-4 h-4 text-accent-gold"
                  />
                  <span className="text-xs font-semibold text-white">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: 3-Photo Editorial Bento Mosaic */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-4 items-stretch">
              <div className="col-span-7 relative h-96 rounded-3xl overflow-hidden border-2 border-accent-gold bg-primary-brand">
                <Image
                  src={data.mosaic.main.src}
                  alt={data.mosaic.main.alt}
                  fill
                  sizes="(max-width: 1024px) 60vw, 30vw"
                  className="object-cover"
                  priority
                />
              </div>
              <div className="col-span-5 flex flex-col gap-4">
                <div className="relative h-44 rounded-3xl overflow-hidden border border-primary-brand bg-primary-brand flex-1">
                  <Image
                    src={data.mosaic.topRight.src}
                    alt={data.mosaic.topRight.alt}
                    fill
                    sizes="(max-width: 1024px) 40vw, 20vw"
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="relative h-44 rounded-3xl overflow-hidden border border-primary-brand bg-primary-brand flex-1">
                  <Image
                    src={data.mosaic.bottomRight.src}
                    alt={data.mosaic.bottomRight.alt}
                    fill
                    sizes="(max-width: 1024px) 40vw, 20vw"
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
