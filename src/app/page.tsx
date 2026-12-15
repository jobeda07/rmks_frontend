import { Suspense } from "react";
import { HomeClientShell } from "@/components/HomeClientShell";
import { rmksFallbackDataBn } from "@/data/rmks-fallback-bn";
import { getHomePageData } from "@/services/rmks-api";

async function HomeContent() {
  const enData = await getHomePageData();

  return <HomeClientShell enData={enData} bnData={rmksFallbackDataBn} />;
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white text-deep-brand font-headline text-lg">
          Loading RMKS Portal...
        </div>
      }
    >
      <HomeContent />
    </Suspense>
  );
}
