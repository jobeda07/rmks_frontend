import type { Metadata } from "next";
import { Suspense } from "react";
import { AboutUsClientShell } from "@/components/about/AboutUsClientShell";
import { rmksFallbackDataBn } from "@/data/rmks-fallback-bn";
import { getHomePageData } from "@/services/rmks-api";

export const metadata: Metadata = {
  title: "About Us — RMKS | Rupali Manab Kallyan Society (Since 2007)",
  description:
    "Learn about RMKS (Rupali Manab Kallyan Society), serving Bangladesh since 2007 with all-bank support services, small-to-large loan solutions, education, healthcare, housing, and social welfare.",
};

async function AboutUsContent() {
  const enData = await getHomePageData();

  return (
    <AboutUsClientShell
      enSettings={enData.settings}
      enNavigation={enData.navigation}
      bnSettings={rmksFallbackDataBn.settings}
      bnNavigation={rmksFallbackDataBn.navigation}
    />
  );
}

export default function AboutUsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white text-deep-brand font-headline text-lg">
          Loading RMKS Company Profile...
        </div>
      }
    >
      <AboutUsContent />
    </Suspense>
  );
}
