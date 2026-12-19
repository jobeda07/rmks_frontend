"use client";

import type { ReactNode } from "react";
import { ScrollToTopButton } from "@/components/ui/ScrollToTopButton";
import { LanguageProvider } from "@/context/LanguageContext";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      {children}
      <ScrollToTopButton />
    </LanguageProvider>
  );
}
