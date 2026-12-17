import type { Metadata } from "next";
import { Suspense } from "react";
import { CreativeLearningCenterClientShell } from "@/components/clc/CreativeLearningCenterClientShell";
import { rmksFallbackDataBn } from "@/data/rmks-fallback-bn";
import { getHomePageData } from "@/services/rmks-api";

export const metadata: Metadata = {
  title: "Creative Learning Center & Japan Language Center — RMKS × JICA",
  description:
    "Established in official partnership with JICA, RMKS Creative Learning Center & Japan Language Center trains Bangladeshi youth in certified Japanese language (JLPT N5/N4, JFT-Basic) and practical digital skills.",
};

async function CreativeLearningCenterContent() {
  const enData = await getHomePageData();

  return (
    <CreativeLearningCenterClientShell
      enSettings={enData.settings}
      enNavigation={enData.navigation}
      bnSettings={rmksFallbackDataBn.settings}
      bnNavigation={rmksFallbackDataBn.navigation}
    />
  );
}

export default function CreativeLearningCenterPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white text-deep-brand font-headline text-lg">
          Loading RMKS Creative Learning Center...
        </div>
      }
    >
      <CreativeLearningCenterContent />
    </Suspense>
  );
}
