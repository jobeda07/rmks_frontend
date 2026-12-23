import type { Metadata } from "next";
import { Suspense } from "react";
import { CareerClientShell } from "@/components/career/CareerClientShell";
import { rmksFallbackDataBn } from "@/data/rmks-fallback-bn";
import { getHomePageData } from "@/services/rmks-api";

export const metadata: Metadata = {
  title: "Career & Open Positions — RMKS | Rupali Manab Kallyan Society",
  description:
    "Explore open career opportunities at RMKS (Rupali Manab Kallyan Society) across microfinance, banking advisory, education, healthcare, legal aid, and youth skills training.",
};

async function CareerContent() {
  const enData = await getHomePageData();

  return (
    <CareerClientShell
      enSettings={enData.settings}
      enNavigation={enData.navigation}
      bnSettings={rmksFallbackDataBn.settings}
      bnNavigation={rmksFallbackDataBn.navigation}
    />
  );
}

export default function CareerPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white text-deep-brand font-headline text-lg">
          Loading RMKS Careers...
        </div>
      }
    >
      <CareerContent />
    </Suspense>
  );
}
