import type { Metadata } from "next";
import { Suspense } from "react";
import { ProjectsPageClientShell } from "@/components/projects/ProjectsPageClientShell";
import { rmksFallbackDataBn } from "@/data/rmks-fallback-bn";
import { getHomePageData } from "@/services/rmks-api";

export const metadata: Metadata = {
  title: "Our Projects & Services — RMKS | Rupali Manab Kallyan Society",
  description:
    "Explore all RMKS projects and services across microfinance, bank loan support, education, healthcare, real estate, legal aid, and youth employment.",
};

async function ProjectsPageContent() {
  const enData = await getHomePageData();

  return (
    <ProjectsPageClientShell
      enSettings={enData.settings}
      enNavigation={enData.navigation}
      enProjects={enData.projects}
      bnSettings={rmksFallbackDataBn.settings}
      bnNavigation={rmksFallbackDataBn.navigation}
      bnProjects={rmksFallbackDataBn.projects}
    />
  );
}

export default function OurProjectAndServicePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white text-deep-brand font-headline text-lg">
          Loading RMKS Projects &amp; Services...
        </div>
      }
    >
      <ProjectsPageContent />
    </Suspense>
  );
}
