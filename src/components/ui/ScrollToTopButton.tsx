"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function ScrollToTopButton() {
  const { language } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 280);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleScrollTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={handleScrollTop}
      aria-label={language === "BN" ? "উপরে যান" : "Scroll to top"}
      className={`fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-white text-heading-text border border-outline-variant shadow-lg flex items-center justify-center transition-all duration-200 hover:bg-primary-brand hover:text-white hover:border-primary-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-brand cursor-pointer ${
        visible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-3 pointer-events-none"
      }`}
    >
      <ArrowUp className="w-5 h-5 stroke-[2]" aria-hidden="true" />
    </button>
  );
}
