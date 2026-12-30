"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServiceQuickTabsSection } from "@/components/sections/ServiceQuickTabsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { PartnersSection } from "@/components/sections/PartnersSection";
// import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { OurServicesSection } from "@/components/sections/OurServicesSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { SuccessStoriesSection } from "@/components/sections/SuccessStoriesSection";
import { ImpactSection } from "@/components/sections/ImpactSection";
import { NewsSection } from "@/components/sections/NewsSection";
import { GlobalNetwork } from "@/components/sections/GlobalNetwork";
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
        <ServiceQuickTabsSection />
        <AboutSection data={data.about} />
        <PartnersSection partners={data.partners} />
        {/* <ProjectsSection projects={data.projects} /> */}
        <OurServicesSection />
        <WhyChooseUsSection />
        <SuccessStoriesSection />
        <NewsSection articles={data.news} />
        <ImpactSection metrics={data.impact} />
        <GlobalNetwork />
      </main>
      <Footer settings={data.settings} />
    </>
  );
}
