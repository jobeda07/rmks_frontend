import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LoanDetailClientShell } from "@/components/finance/LoanDetailClientShell";
import {
  FINANCE_LOANS_DATA,
  getFinanceLoanBySlug,
} from "@/data/finance-loans-data";
import { rmksFallbackDataBn } from "@/data/rmks-fallback-bn";
import { getHomePageData } from "@/services/rmks-api";

export function generateStaticParams() {
  return FINANCE_LOANS_DATA.map((loan) => ({
    slug: loan.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/finance/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const loan = getFinanceLoanBySlug(slug);
  if (!loan) {
    return {
      title: "Loan Program Not Found — RMKS",
    };
  }

  return {
    title: `${loan.en.title} — RMKS Finance & Banking Support`,
    description: loan.en.tagline,
  };
}

async function LoanDetailContent({ slug }: { slug: string }) {
  const loan = getFinanceLoanBySlug(slug);
  if (!loan) {
    notFound();
  }

  const enData = await getHomePageData();

  return (
    <LoanDetailClientShell
      loan={loan}
      enSettings={enData.settings}
      enNavigation={enData.navigation}
      bnSettings={rmksFallbackDataBn.settings}
      bnNavigation={rmksFallbackDataBn.navigation}
    />
  );
}

export default async function FinanceLoanDetailPage({
  params,
}: PageProps<"/finance/[slug]">) {
  const { slug } = await params;
  const loan = getFinanceLoanBySlug(slug);
  if (!loan) {
    notFound();
  }

  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white text-deep-brand font-headline text-lg">
          Loading Loan Details...
        </div>
      }
    >
      <LoanDetailContent slug={slug} />
    </Suspense>
  );
}
