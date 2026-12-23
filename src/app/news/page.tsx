import type { Metadata } from "next";
import { Suspense } from "react";
import { NewsPageClientShell } from "@/components/news/NewsPageClientShell";
import { rmksFallbackDataBn } from "@/data/rmks-fallback-bn";
import { getHomePageData } from "@/services/rmks-api";

export const metadata: Metadata = {
  title: "News, Events, Notices & Gallery — RMKS | Rupali Manab Kallyan Society",
  description:
    "Explore the latest news articles, upcoming community events, official notices, and photo gallery from RMKS (Rupali Manab Kallyan Society).",
};

async function NewsPageContent() {
  const enData = await getHomePageData();

  return (
    <NewsPageClientShell
      enSettings={enData.settings}
      enNavigation={enData.navigation}
      bnSettings={rmksFallbackDataBn.settings}
      bnNavigation={rmksFallbackDataBn.navigation}
    />
  );
}

export default function NewsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white text-deep-brand font-headline text-lg">
          Loading RMKS News &amp; Events...
        </div>
      }
    >
      <NewsPageContent />
    </Suspense>
  );
}
