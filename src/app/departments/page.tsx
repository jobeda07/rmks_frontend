import type { Metadata } from "next";
import { Suspense } from "react";
import { DepartmentsClientShell } from "@/components/departments/DepartmentsClientShell";
import { rmksFallbackDataBn } from "@/data/rmks-fallback-bn";
import { getHomePageData } from "@/services/rmks-api";

export const metadata: Metadata = {
  title: "Departments — RMKS | Rupali Manab Kallyan Society",
  description:
    "Explore RMKS's seven operational departments under the Executive Director: Administration, HR, Finance & Accounts, Project Management, Training & Education, Marketing, and IT.",
};

async function DepartmentsContent() {
  const enData = await getHomePageData();

  return (
    <DepartmentsClientShell
      enSettings={enData.settings}
      enNavigation={enData.navigation}
      bnSettings={rmksFallbackDataBn.settings}
      bnNavigation={rmksFallbackDataBn.navigation}
    />
  );
}

export default function DepartmentsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white text-deep-brand font-headline text-lg">
          Loading RMKS Departments...
        </div>
      }
    >
      <DepartmentsContent />
    </Suspense>
  );
}
