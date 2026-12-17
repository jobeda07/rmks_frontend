import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { JobDetailsClientShell } from "@/components/career/JobDetailsClientShell";
import { careerContentEn } from "@/data/career-data";
import { rmksFallbackDataBn } from "@/data/rmks-fallback-bn";
import { getHomePageData } from "@/services/rmks-api";

export function generateStaticParams() {
  return careerContentEn.jobs.map((job) => ({
    slug: job.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = careerContentEn.jobs.find((j) => j.id === slug);

  if (!job) {
    return {
      title: "Position Not Found — RMKS Careers",
    };
  }

  return {
    title: `${job.title} — RMKS Careers`,
    description: job.summary,
  };
}

async function JobDetailsContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exists = careerContentEn.jobs.some((j) => j.id === slug);

  if (!exists) {
    notFound();
  }

  const enData = await getHomePageData();

  return (
    <JobDetailsClientShell
      slug={slug}
      enSettings={enData.settings}
      enNavigation={enData.navigation}
      bnSettings={rmksFallbackDataBn.settings}
      bnNavigation={rmksFallbackDataBn.navigation}
    />
  );
}

export default function JobDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white text-deep-brand font-headline text-lg">
          Loading Position Details...
        </div>
      }
    >
      <JobDetailsContent params={params} />
    </Suspense>
  );
}
