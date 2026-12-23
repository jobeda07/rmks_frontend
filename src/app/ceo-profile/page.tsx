import type { Metadata } from "next";
import { Suspense } from "react";
import { CeoProfileClientShell } from "@/components/ceo/CeoProfileClientShell";
import { rmksFallbackDataBn } from "@/data/rmks-fallback-bn";
import { getHomePageData } from "@/services/rmks-api";

export const metadata: Metadata = {
  title: "CEO Profile — RMKS | Rupali Manab Kallyan Society",
  description:
    "Meet the Chief Executive Officer of RMKS (Rupali Manab Kallyan Society), guiding multi-sector community development, financial inclusion, education, healthcare, and JICA partnerships since 2007.",
};

async function CeoProfileContent() {
  const enData = await getHomePageData();

  return (
    <CeoProfileClientShell
      enSettings={enData.settings}
      enNavigation={enData.navigation}
      bnSettings={rmksFallbackDataBn.settings}
      bnNavigation={rmksFallbackDataBn.navigation}
    />
  );
}

export default function CeoProfilePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white text-deep-brand font-headline text-lg">
          Loading RMKS CEO Profile...
        </div>
      }
    >
      <CeoProfileContent />
    </Suspense>
  );
}
