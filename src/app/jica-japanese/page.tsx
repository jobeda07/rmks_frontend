import type { Metadata } from "next";
import { Suspense } from "react";
import { JicaJapaneseClientShell } from "@/components/jica/JicaJapaneseClientShell";
import { rmksFallbackDataBn } from "@/data/rmks-fallback-bn";
import { getHomePageData } from "@/services/rmks-api";

export const metadata: Metadata = {
  title: "JICA Japanese — Learn Japanese & Work in Japan | RMKS & JICA",
  description:
    "Open to both men and women. At the RMKS & JICA Japanese Language Center, learn Japanese step by step from zero, pass JLPT / JFT-Basic tests, and prepare for safe jobs in Japan.",
};

async function JicaJapaneseContent() {
  const enData = await getHomePageData();

  return (
    <JicaJapaneseClientShell
      enSettings={enData.settings}
      enNavigation={enData.navigation}
      bnSettings={rmksFallbackDataBn.settings}
      bnNavigation={rmksFallbackDataBn.navigation}
    />
  );
}

export default function JicaJapanesePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white text-deep-brand font-headline text-lg">
          Loading RMKS &amp; JICA Japanese Language Center...
        </div>
      }
    >
      <JicaJapaneseContent />
    </Suspense>
  );
}
