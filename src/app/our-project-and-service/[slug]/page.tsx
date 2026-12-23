import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProjectDetailsClientShell } from "@/components/projects/ProjectDetailsClientShell";
import {
  PROJECT_DETAILS_MAP,
  PROJECT_DETAIL_SLUGS,
} from "@/data/project-details-data";
import { rmksFallbackDataBn } from "@/data/rmks-fallback-bn";
import { getHomePageData } from "@/services/rmks-api";

export function generateStaticParams() {
  return PROJECT_DETAIL_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECT_DETAILS_MAP[slug];

  if (!project) {
    return {
      title: "Project Not Found — RMKS",
    };
  }

  return {
    title: `${project.titleEn} — RMKS Projects & Services`,
    description: project.subtitleEn,
  };
}

async function ProjectDetailsContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!PROJECT_DETAILS_MAP[slug]) {
    notFound();
  }

  const enData = await getHomePageData();

  return (
    <ProjectDetailsClientShell
      slug={slug}
      enSettings={enData.settings}
      enNavigation={enData.navigation}
      bnSettings={rmksFallbackDataBn.settings}
      bnNavigation={rmksFallbackDataBn.navigation}
    />
  );
}

export default function ProjectDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white text-deep-brand font-headline text-lg">
          Loading Project Details...
        </div>
      }
    >
      <ProjectDetailsContent params={params} />
    </Suspense>
  );
}
