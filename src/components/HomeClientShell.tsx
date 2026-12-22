"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServiceQuickTabsSection } from "@/components/sections/ServiceQuickTabsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { PartnersSection } from "@/components/sections/PartnersSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SuccessStoriesSection } from "@/components/sections/SuccessStoriesSection";
import { ImpactSection } from "@/components/sections/ImpactSection";
import { NewsSection } from "@/components/sections/NewsSection";
import { GlobalNetwork } from "@/components/sections/GlobalNetwork";
import { CtaContactSection } from "@/components/sections/CtaContactSection";
import { useLanguage } from "@/context/LanguageContext";
import type { HomePageData } from "@/types/rmks";

interface HomeClientShellProps {
  enData: HomePageData;
  bnData: HomePageData;
}

export function HomeClientShell({ enData, bnData }: HomeClientShellProps) {
  const { language } = useLanguage();
  const data = language === "BN" ? bnData : enData;

  return (
    <>
      <Header settings={data.settings} navigation={data.navigation} />
      <main className="flex-1 w-full">
        <HeroSection data={data.hero} />
        <PartnersSection partners={data.partners} />
        <AboutSection data={data.about} />
        <FocusAreasSection items={data.focusAreas} />
        <ProjectsSection projects={data.projects} />
        <WhyRmksSection items={data.whyRmks} />
        <ImpactSection metrics={data.impact} />
        <NewsSection articles={data.news} />
        <GlobalNetwork />
        <CtaContactSection />
      </main>
      <Footer settings={data.settings} />
    </>
  );
}
