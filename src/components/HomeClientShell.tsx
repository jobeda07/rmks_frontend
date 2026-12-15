"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { FocusAreasSection } from "@/components/sections/FocusAreasSection";
import { PartnersSection } from "@/components/sections/PartnersSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { WhyRmksSection } from "@/components/sections/WhyRmksSection";
import { ImpactSection } from "@/components/sections/ImpactSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { NewsSection } from "@/components/sections/NewsSection";
import { GlobalNetwork } from "@/components/sections/GlobalNetwork";
import { CtaContactSection } from "@/components/sections/CtaContactSection";
import { LanguageProvider, useLanguage } from "@/context/LanguageContext";
import type { HomePageData } from "@/types/rmks";

interface HomeClientShellProps {
  enData: HomePageData;
  bnData: HomePageData;
}

function HomeContentView({ enData, bnData }: HomeClientShellProps) {
  const { language } = useLanguage();
  const data = language === "BN" ? bnData : enData;

  return (
    <>
      <Header settings={data.settings} navigation={data.navigation} />
      <main className="flex-1">
        <HeroSection data={data.hero} />
        <AboutSection data={data.about} />
        <FocusAreasSection items={data.focusAreas} />
        <PartnersSection partners={data.partners} />
        <ProjectsSection projects={data.projects} />
        <WhyRmksSection items={data.whyRmks} />
        <ImpactSection metrics={data.impact} />
        <GallerySection data={data.gallery} />
        <NewsSection articles={data.news} />
        <GlobalNetwork />
        <CtaContactSection />
      </main>
      <Footer settings={data.settings} />
    </>
  );
}

export function HomeClientShell({ enData, bnData }: HomeClientShellProps) {
  return (
    <LanguageProvider>
      <HomeContentView enData={enData} bnData={bnData} />
    </LanguageProvider>
  );
}
