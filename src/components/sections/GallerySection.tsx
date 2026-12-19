import Image from "next/image";
import type { GalleryData } from "@/types/rmks";

interface GallerySectionProps {
  data: GalleryData;
}

export function GallerySection({ data }: GallerySectionProps) {
  return (
    <section
      id="gallery"
      className="bg-white py-20 border-b border-outline-variant"
    >
      <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mb-8 flex flex-col gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary-brand">
            {data.eyebrow}
          </span>
          <h2 className="font-headline text-3xl sm:text-4xl font-bold text-heading-text">
            {data.title}
          </h2>
          <p className="text-base text-body-text">{data.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-6 relative h-80 rounded-xl overflow-hidden border border-outline-variant bg-light-background">
            <Image
              src={data.featured.src}
              alt={data.featured.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="md:col-span-6 grid grid-cols-2 gap-6">
            {data.grid.map((item, idx) => (
              <div
                key={`${item.alt}-${idx}`}
                className="relative h-36 rounded-xl overflow-hidden border border-outline-variant bg-light-background"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
