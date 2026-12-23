import type { Metadata } from "next";
import { Suspense } from "react";
import { BoardMembersClientShell } from "@/components/board/BoardMembersClientShell";
import { rmksFallbackDataBn } from "@/data/rmks-fallback-bn";
import { getHomePageData } from "@/services/rmks-api";

export const metadata: Metadata = {
  title: "Board Members — RMKS | Rupali Manab Kallyan Society",
  description:
    "Meet the governing Board of Directors providing strategic oversight and fiduciary accountability at RMKS (Rupali Manab Kallyan Society) since 2007.",
};

async function BoardMembersContent() {
  const enData = await getHomePageData();

  return (
    <BoardMembersClientShell
      enSettings={enData.settings}
      enNavigation={enData.navigation}
      bnSettings={rmksFallbackDataBn.settings}
      bnNavigation={rmksFallbackDataBn.navigation}
    />
  );
}

export default function BoardMembersPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white text-deep-brand font-headline text-lg">
          Loading Board of Directors...
        </div>
      }
    >
      <BoardMembersContent />
    </Suspense>
  );
}
