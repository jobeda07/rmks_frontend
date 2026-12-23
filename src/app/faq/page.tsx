import type { Metadata } from "next";
import { Suspense } from "react";
import { FaqClientShell } from "@/components/faq/FaqClientShell";
import { rmksFallbackDataBn } from "@/data/rmks-fallback-bn";
import { getHomePageData } from "@/services/rmks-api";

export const metadata: Metadata = {
  title: "FAQ — RMKS | Rupali Manab Kallyan Society",
  description:
    "Frequently asked questions about RMKS small loans, RMKS + JICA Japanese language training, healthcare camps, and community development programs.",
};

async function FaqContent() {
  const enData = await getHomePageData();

  return (
    <FaqClientShell
      enSettings={enData.settings}
      enNavigation={enData.navigation}
      bnSettings={rmksFallbackDataBn.settings}
      bnNavigation={rmksFallbackDataBn.navigation}
    />
  );
}

export default function FaqPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white text-deep-brand font-headline text-lg">
          Loading RMKS FAQ...
        </div>
      }
    >
      <FaqContent />
    </Suspense>
  );
}
