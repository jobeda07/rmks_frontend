import type { Metadata } from "next";
import { Suspense } from "react";
import { GalleryPageClientShell } from "@/components/gallery/GalleryPageClientShell";
import { rmksFallbackDataBn } from "@/data/rmks-fallback-bn";
import { getHomePageData } from "@/services/rmks-api";

export const metadata: Metadata = {
  title: "Photo Gallery — RMKS | Rupali Manab Kallyan Society",
  description:
    "Browse field photography from RMKS campuses, medical outreach camps, vocational workshops, and community programs.",
};

async function GalleryPageContent() {
  const enData = await getHomePageData();

  return (
    <GalleryPageClientShell
      enSettings={enData.settings}
      enNavigation={enData.navigation}
      bnSettings={rmksFallbackDataBn.settings}
      bnNavigation={rmksFallbackDataBn.navigation}
    />
  );
}

export default function GalleryPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white text-deep-brand font-headline text-lg">
          Loading RMKS Gallery...
        </div>
      }
    >
      <GalleryPageContent />
    </Suspense>
  );
}
