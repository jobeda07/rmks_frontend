import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactUsClientShell } from "@/components/contact/ContactUsClientShell";
import { rmksFallbackDataBn } from "@/data/rmks-fallback-bn";
import { getHomePageData } from "@/services/rmks-api";

export const metadata: Metadata = {
  title: "Contact Us — RMKS | Rupali Manab Kallyan Society",
  description:
    "Contact RMKS (Rupali Manab Kallyan Society) head office and program coordination desks for microfinance, education admissions, healthcare, real estate, and legal aid inquiries.",
};

async function ContactUsContent() {
  const enData = await getHomePageData();

  return (
    <ContactUsClientShell
      enSettings={enData.settings}
      enNavigation={enData.navigation}
      bnSettings={rmksFallbackDataBn.settings}
      bnNavigation={rmksFallbackDataBn.navigation}
    />
  );
}

export default function ContactUsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white text-deep-brand font-headline text-lg">
          Loading RMKS Contact Desk...
        </div>
      }
    >
      <ContactUsContent />
    </Suspense>
  );
}
