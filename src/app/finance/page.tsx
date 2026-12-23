import type { Metadata } from "next";
import { Suspense } from "react";
import { FinanceClientShell } from "@/components/finance/FinanceClientShell";
import { rmksFallbackDataBn } from "@/data/rmks-fallback-bn";
import { getHomePageData } from "@/services/rmks-api";

export const metadata: Metadata = {
  title: "Finance & Bank Support Service — RMKS | Rupali Manab Kallyan Society",
  description:
    "All Bank Support Service by RMKS: explore Personal, Home, Vehicle, SME, Agriculture, Expatriate loans, required document checklists, and transparent banking coordination.",
};

async function FinanceContent() {
  const enData = await getHomePageData();

  return (
    <FinanceClientShell
      enSettings={enData.settings}
      enNavigation={enData.navigation}
      bnSettings={rmksFallbackDataBn.settings}
      bnNavigation={rmksFallbackDataBn.navigation}
    />
  );
}

export default function FinancePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white text-deep-brand font-headline text-lg">
          Loading RMKS Banking & Finance Support...
        </div>
      }
    >
      <FinanceContent />
    </Suspense>
  );
}
