import type { Metadata } from "next";
import { Suspense } from "react";
import { BranchesClientShell } from "@/components/branches/BranchesClientShell";
import { rmksFallbackDataBn } from "@/data/rmks-fallback-bn";
import { getHomePageData } from "@/services/rmks-api";

export const metadata: Metadata = {
  title: "Branches — RMKS | Rupali Manab Kallyan Society",
  description:
    "Explore RMKS branch locations, regional offices, and local branch teams across Bangladesh. Search by branch name and filter from our nationwide branch directory.",
};

async function BranchesContent() {
  const enData = await getHomePageData();

  return (
    <BranchesClientShell
      enSettings={enData.settings}
      enNavigation={enData.navigation}
      bnSettings={rmksFallbackDataBn.settings}
      bnNavigation={rmksFallbackDataBn.navigation}
    />
  );
}

export default function BranchesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white text-deep-brand font-headline text-lg">
          Loading RMKS Branches...
        </div>
      }
    >
      <BranchesContent />
    </Suspense>
  );
}
