import type { Metadata } from "next";
import { Suspense } from "react";
import { NoticesPageClientShell } from "@/components/notices/NoticesPageClientShell";
import { rmksFallbackDataBn } from "@/data/rmks-fallback-bn";
import { getHomePageData } from "@/services/rmks-api";

export const metadata: Metadata = {
  title: "Notices — RMKS | Rupali Manab Kallyan Society",
  description:
    "View official circulars, admission notices, recruitment schedules, and institutional announcements from RMKS.",
};

async function NoticesPageContent() {
  const enData = await getHomePageData();

  return (
    <NoticesPageClientShell
      enSettings={enData.settings}
      enNavigation={enData.navigation}
      bnSettings={rmksFallbackDataBn.settings}
      bnNavigation={rmksFallbackDataBn.navigation}
    />
  );
}

export default function NoticesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white text-deep-brand font-headline text-lg">
          Loading RMKS Notices...
        </div>
      }
    >
      <NoticesPageContent />
    </Suspense>
  );
}
