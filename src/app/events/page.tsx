import type { Metadata } from "next";
import { Suspense } from "react";
import { EventsPageClientShell } from "@/components/events/EventsPageClientShell";
import { rmksFallbackDataBn } from "@/data/rmks-fallback-bn";
import { getHomePageData } from "@/services/rmks-api";

export const metadata: Metadata = {
  title: "Events — RMKS | Rupali Manab Kallyan Society",
  description:
    "Explore upcoming workshops, medical screening camps, seminars, and orientation sessions organized by RMKS.",
};

async function EventsPageContent() {
  const enData = await getHomePageData();

  return (
    <EventsPageClientShell
      enSettings={enData.settings}
      enNavigation={enData.navigation}
      bnSettings={rmksFallbackDataBn.settings}
      bnNavigation={rmksFallbackDataBn.navigation}
    />
  );
}

export default function EventsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white text-deep-brand font-headline text-lg">
          Loading RMKS Events...
        </div>
      }
    >
      <EventsPageContent />
    </Suspense>
  );
}
