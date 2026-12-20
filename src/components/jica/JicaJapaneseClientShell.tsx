"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import Image from "next/image";
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  ChevronDown,
  Factory,
  HardHat,
  Loader2,
  MessageSquare,
  Package,
  Send,
  Sprout,
  Users,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/context/LanguageContext";
import {
  jicaJapaneseContentBn,
  jicaJapaneseContentEn,
  type JapanJobSector,
  type JicaHighlight,
} from "@/data/jica-japanese-data";
import { submitContactMessage } from "@/services/rmks-api";
import type { NavItem, SiteSettings } from "@/types/rmks";

interface JicaJapaneseClientShellProps {
  enSettings: SiteSettings;
  enNavigation: NavItem[];
  bnSettings: SiteSettings;
  bnNavigation: NavItem[];
}

function HighlightIcon({ icon }: { icon: JicaHighlight["icon"] }) {
  if (icon === "users") {
    return <Users className="w-5 h-5" aria-hidden="true" />;
  }
  if (icon === "voice") {
    return <MessageSquare className="w-5 h-5" aria-hidden="true" />;
  }
  return <BookOpen className="w-5 h-5" aria-hidden="true" />;
}

function SectorIcon({ icon }: { icon: JapanJobSector["icon"] }) {
  switch (icon) {
    case "engineering":
      return <HardHat className="w-5 h-5" aria-hidden="true" />;
    case "factory":
      return <Factory className="w-5 h-5" aria-hidden="true" />;
    case "agriculture":
      return <Sprout className="w-5 h-5" aria-hidden="true" />;
    case "packaging":
      return <Package className="w-5 h-5" aria-hidden="true" />;
    case "construction":
      return <Building2 className="w-5 h-5" aria-hidden="true" />;
  }
}

export function JicaJapaneseClientShell({
  enSettings,
  enNavigation,
  bnSettings,
  bnNavigation,
}: JicaJapaneseClientShellProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";
  const settings = isBn ? bnSettings : enSettings;
  const navigation = isBn ? bnNavigation : enNavigation;
  const content = isBn ? jicaJapaneseContentBn : jicaJapaneseContentEn;

  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [gender, setGender] = useState("Male");
  const [jobIndex, setJobIndex] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");

  const formRef = useRef<HTMLFormElement>(null);
  const announceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const flaggedRef = useRef<WeakSet<HTMLElement>>(new WeakSet());
  const announcedRef = useRef<WeakSet<HTMLElement>>(new WeakSet());

  const activeJobOption =
    content.applicationForm.jobOptions[jobIndex] ??
    content.applicationForm.jobOptions[0];

  useEffect(() => {
    return () => {
      if (announceTimerRef.current) {
        clearTimeout(announceTimerRef.current);
      }
    };
  }, []);

  const linkError = useCallback((el: HTMLElement, shown: boolean) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute("aria-describedby") || "")
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) {
      el.setAttribute("aria-describedby", ids.join(" "));
    } else {
      el.removeAttribute("aria-describedby");
    }
  }, []);

  const announceFieldError = useCallback((el: HTMLElement) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const errorEl = document.getElementById(errorId);
    if (!errorEl) return;
    const labelEl = formRef.current?.querySelector(
      `label[for="${el.id}"]`
    ) as HTMLLabelElement | null;
    const labelText = labelEl?.textContent?.replace(/\*/g, "").trim();
    const errorText = errorEl.textContent?.trim() || "";
    const message = labelText ? `${labelText}: ${errorText}` : errorText;

    if (announceTimerRef.current) {
      clearTimeout(announceTimerRef.current);
    }
    setLiveAnnouncement("");
    announceTimerRef.current = setTimeout(() => {
      setLiveAnnouncement(message);
    }, 500);
  }, []);

  const syncAria = useCallback(
    (el: EventTarget | null, announce = false) => {
      if (!(el instanceof HTMLElement)) return;
      if (!el.matches("input, select, textarea")) return;

      let invalid = false;
      try {
        invalid = el.matches(":user-invalid");
      } catch {
        invalid = !(el as HTMLInputElement).checkValidity();
      }

      if (invalid) {
        if (announce && !announcedRef.current.has(el)) {
          announceFieldError(el);
          announcedRef.current.add(el);
        }
        el.setAttribute("aria-invalid", "true");
        linkError(el, true);
        flaggedRef.current.add(el);
      } else if (
        flaggedRef.current.has(el) ||
        el.getAttribute("aria-invalid") !== "true"
      ) {
        el.setAttribute("aria-invalid", "false");
        linkError(el, false);
        flaggedRef.current.delete(el);
        announcedRef.current.delete(el);
      }
    },
    [announceFieldError, linkError]
  );

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formEl = e.currentTarget;

    if (!formEl.checkValidity()) {
      const fields = Array.from(
        formEl.querySelectorAll<HTMLInputElement | HTMLSelectElement>(
          "input, select"
        )
      );
      const firstInvalid = fields.find((field) => !field.checkValidity());
      if (firstInvalid) {
        firstInvalid.focus();
        fields.forEach((field) => {
          if (!field.checkValidity()) {
            field.setAttribute("aria-invalid", "true");
            linkError(field, true);
            flaggedRef.current.add(field);
          }
        });
        announceFieldError(firstInvalid);
      }
      return;
    }

    setIsSubmitting(true);
    setStatus(null);

    const result = await submitContactMessage({
      name: fullName.trim(),
      phone: mobile.trim(),
      email: "admissions@rmks.org.bd",
      subject: `JICA Japanese Admissions (${gender}) — ${activeJobOption}`,
      message: `Applicant: ${fullName.trim()}\nMobile: ${mobile.trim()}\nGender: ${gender}\nInterested Job: ${activeJobOption}`,
    });

    setIsSubmitting(false);

    if (result.ok) {
      setStatus({ type: "success", text: content.applicationForm.successMessage });
      setFullName("");
      setMobile("");
      setGender("Male");
      setJobIndex(0);
      formEl.querySelectorAll<HTMLElement>("input, select").forEach((el) => {
        el.setAttribute("aria-invalid", "false");
        linkError(el, false);
        flaggedRef.current.delete(el);
        announcedRef.current.delete(el);
      });
    } else {
      setStatus({ type: "error", text: result.message });
    }
  };

  return (
    <>
      <Header settings={settings} navigation={navigation} />

      <main className="flex-1 w-full max-w-7xl mx-auto bg-white">
        {/* 1. Hero Section */}
        <section className="bg-deep-brand text-white border-b border-primary-brand/30">
          <div className="px-6 lg:px-8 py-12 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 flex flex-col gap-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-accent-gold text-on-accent-gold text-xs font-bold tracking-wide">
                    {content.hero.badge}
                  </span>
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-medium text-light-gold">
                    {content.hero.partnershipLabel}
                  </span>
                </div>

                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white text-balance leading-[1.15]">
                  {content.hero.titleLine1}{" "}
                  <span className="text-accent-gold">
                    {content.hero.titleLine2}
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-light-gold leading-relaxed text-pretty max-w-2xl">
                  {content.hero.description}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="#apply"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] rounded-lg bg-primary-brand text-white text-sm font-semibold hover:bg-white hover:text-deep-brand transition-colors"
                  >
                    <span>{content.hero.primaryCta}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#learn-path"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] rounded-lg border border-white/30 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
                  >
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                    <span>{content.hero.secondaryCta}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-4">
                <div className="relative rounded-2xl overflow-hidden border border-white/20 aspect-[4/3] bg-deep-brand/60 shadow-lg">
                  <Image
                    src={content.hero.heroImage.src}
                    alt={content.hero.heroImage.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover"
                    priority
                  />
                </div>

                <div className="rounded-xl bg-white px-4 py-3 flex items-center justify-between gap-4 border border-outline-variant">
                  <Image
                    src={settings.logoUrl}
                    alt={settings.organizationName}
                    width={110}
                    height={32}
                    className="h-7 w-auto object-contain"
                  />
                  <span className="text-xs font-bold text-outline" aria-hidden="true">
                    ×
                  </span>
                  <Image
                    src="/images/partners/jica-logo.png"
                    alt="JICA — Japan International Cooperation Agency Logo"
                    width={110}
                    height={32}
                    className="h-7 w-auto object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Three Inclusive Highlights */}
        <section className="bg-light-background py-12 lg:py-14 border-b border-outline-variant">
          <div className="px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white border border-outline-variant p-6 flex flex-col gap-3 shadow-xs"
              >
                <span className="w-10 h-10 rounded-xl bg-primary-container text-primary-brand flex items-center justify-center">
                  <HighlightIcon icon={item.icon} />
                </span>
                <h2 className="font-headline text-lg font-bold text-heading-text">
                  {item.title}
                </h2>
                <p className="text-sm text-body-text leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Simple 4-Step Learning Path */}
        <section
          id="learn-path"
          className="bg-white py-14 lg:py-16 border-b border-outline-variant scroll-mt-24"
        >
          <div className="px-6 lg:px-8 flex flex-col gap-10">
            <div className="max-w-2xl flex flex-col gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-primary-brand">
                {content.learningPath.eyebrow}
              </span>
              <h2 className="font-headline text-2xl sm:text-3xl font-bold text-heading-text">
                {content.learningPath.title}
              </h2>
              <p className="text-sm sm:text-base text-body-text leading-relaxed">
                {content.learningPath.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {content.learningPath.steps.map((step) => (
                <div
                  key={step.step}
                  className="rounded-2xl border border-outline-variant bg-light-background p-6 flex flex-col gap-3"
                >
                  <span className="w-9 h-9 rounded-full bg-deep-brand text-accent-gold font-display text-sm font-bold flex items-center justify-center tabular-nums">
                    {step.step}
                  </span>
                  <h3 className="font-headline text-lg font-bold text-heading-text">
                    {step.title}
                  </h3>
                  <p className="text-sm text-body-text leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Safe Work Opportunities · SSW / JFT Visa */}
        <section className="bg-light-background py-14 lg:py-16 border-b border-outline-variant">
          <div className="px-6 lg:px-8 flex flex-col gap-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl flex flex-col gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-primary-brand">
                  {content.jobSectors.eyebrow}
                </span>
                <h2 className="font-headline text-2xl sm:text-3xl font-bold text-heading-text">
                  {content.jobSectors.title}
                </h2>
                <p className="text-sm sm:text-base text-body-text leading-relaxed">
                  {content.jobSectors.description}
                </p>
              </div>

              <a
                href="#apply"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-primary-brand text-white text-xs sm:text-sm font-semibold hover:bg-deep-brand transition-colors shrink-0 self-start md:self-auto"
              >
                <span>{content.jobSectors.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {content.jobSectors.items.map((sector) => (
                <div
                  key={sector.title}
                  className="rounded-2xl bg-white border border-outline-variant p-5 flex flex-col gap-3 shadow-xs hover:border-primary-brand/60 transition-colors"
                >
                  <span className="w-10 h-10 rounded-xl bg-primary-container text-primary-brand flex items-center justify-center">
                    <SectorIcon icon={sector.icon} />
                  </span>
                  <h3 className="font-headline text-base font-bold text-heading-text">
                    {sector.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-body-text leading-relaxed">
                    {sector.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Real Stories · Photo Gallery */}
        <section className="bg-white py-14 lg:py-16 border-b border-outline-variant">
          <div className="px-6 lg:px-8 flex flex-col gap-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl flex flex-col gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-primary-brand">
                  {content.gallery.eyebrow}
                </span>
                <h2 className="font-headline text-2xl sm:text-3xl font-bold text-heading-text">
                  {content.gallery.title}
                </h2>
                <p className="text-sm sm:text-base text-body-text leading-relaxed">
                  {content.gallery.description}
                </p>
              </div>

              <a
                href="#apply"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg border border-outline-variant bg-white text-xs sm:text-sm font-semibold text-heading-text hover:border-primary-brand hover:text-primary-brand transition-colors shrink-0 self-start md:self-auto"
              >
                <span>{content.gallery.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {content.gallery.stories.map((story) => (
                <article
                  key={story.title}
                  className="rounded-2xl border border-outline-variant bg-light-background overflow-hidden flex flex-col shadow-xs"
                >
                  <div className="relative h-52 w-full bg-outline-variant/30">
                    <Image
                      src={story.imageSrc}
                      alt={story.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 flex flex-col gap-2 flex-1">
                    <span className="inline-flex w-fit items-center px-2.5 py-1 rounded-full bg-primary-container text-on-primary-container text-[11px] font-semibold">
                      {story.badge}
                    </span>
                    <h3 className="font-headline text-lg font-bold text-heading-text mt-1">
                      {story.title}
                    </h3>
                    <p className="text-sm text-body-text leading-relaxed">
                      {story.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Easy Application Form */}
        <section
          id="apply"
          className="bg-light-background py-14 lg:py-16 scroll-mt-24"
        >
          <div className="px-6 lg:px-8">
            <div className="max-w-3xl mx-auto rounded-2xl bg-white border border-outline-variant p-6 sm:p-10 shadow-xs">
              <div className="flex flex-col gap-1.5 mb-7">
                <span className="text-xs font-bold uppercase tracking-wider text-primary-brand">
                  {content.applicationForm.eyebrow}
                </span>
                <h2
                  id="jica-apply-heading"
                  className="font-headline text-2xl sm:text-3xl font-bold text-heading-text"
                >
                  {content.applicationForm.title}
                </h2>
                <p className="text-sm text-body-text">
                  {content.applicationForm.subtitle}
                </p>
              </div>

              <form
                ref={formRef}
                aria-labelledby="jica-apply-heading"
                onSubmit={handleSubmit}
                onBlur={(e) => syncAria(e.target, true)}
                onChange={(e) => syncAria(e.target, true)}
                onInput={(e) => syncAria(e.target, false)}
                onInvalid={(e) => syncAria(e.target, false)}
                className="flex flex-col gap-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="jica-full-name"
                      className="text-xs font-semibold text-heading-text"
                    >
                      {content.applicationForm.fullNameLabel}{" "}
                      <span className="text-error" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <input
                      id="jica-full-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      enterKeyHint="next"
                      aria-invalid="false"
                      data-error="jica-name-error"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={content.applicationForm.fullNamePlaceholder}
                      className="contact-input w-full min-h-[48px] px-4 py-2.5 rounded-lg border border-outline-variant bg-light-background/50 text-base sm:text-sm text-heading-text placeholder:text-outline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-brand focus-visible:border-primary-brand transition-colors"
                    />
                    <div
                      id="jica-name-error"
                      className="contact-field-error items-center gap-1.5 text-xs text-error"
                    >
                      <AlertCircle
                        className="w-3.5 h-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{content.applicationForm.fullNameError}</span>
                    </div>
                  </div>

                  {/* Mobile Number */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="jica-mobile"
                      className="text-xs font-semibold text-heading-text"
                    >
                      {content.applicationForm.mobileLabel}{" "}
                      <span className="text-error" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <input
                      id="jica-mobile"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      inputMode="tel"
                      enterKeyHint="next"
                      aria-invalid="false"
                      data-error="jica-mobile-error"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder={content.applicationForm.mobilePlaceholder}
                      className="contact-input w-full min-h-[48px] px-4 py-2.5 rounded-lg border border-outline-variant bg-light-background/50 text-base sm:text-sm text-heading-text placeholder:text-outline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-brand focus-visible:border-primary-brand transition-colors"
                    />
                    <div
                      id="jica-mobile-error"
                      className="contact-field-error items-center gap-1.5 text-xs text-error"
                    >
                      <AlertCircle
                        className="w-3.5 h-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{content.applicationForm.mobileError}</span>
                    </div>
                  </div>

                  {/* Gender (Radio Buttons for 2 exclusive options) */}
                  <fieldset className="flex flex-col gap-2">
                    <legend className="text-xs font-semibold text-heading-text mb-1">
                      {content.applicationForm.genderLabel}
                    </legend>
                    <div className="grid grid-cols-2 gap-3">
                      {content.applicationForm.genderOptions.map((opt) => (
                        <label
                          key={opt.value}
                          className={`flex items-center gap-2.5 min-h-[48px] px-4 rounded-lg border text-sm font-medium cursor-pointer transition-colors ${
                            gender === opt.value
                              ? "border-primary-brand bg-primary-container/50 text-deep-brand"
                              : "border-outline-variant bg-light-background/50 text-heading-text hover:border-primary-brand/50"
                          }`}
                        >
                          <input
                            type="radio"
                            name="gender"
                            value={opt.value}
                            checked={gender === opt.value}
                            onChange={(e) => setGender(e.target.value)}
                            className="accent-primary-brand w-4 h-4"
                          />
                          <span>{opt.label}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  {/* Job Interest Select (6 options) */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="jica-job-interest"
                      className="text-xs font-semibold text-heading-text"
                    >
                      {content.applicationForm.jobInterestLabel}
                    </label>
                    <div className="relative">
                      <select
                        id="jica-job-interest"
                        name="jobInterest"
                        aria-invalid="false"
                        value={activeJobOption}
                        onChange={(e) => {
                          const idx =
                            content.applicationForm.jobOptions.indexOf(
                              e.target.value
                            );
                          setJobIndex(idx !== -1 ? idx : 0);
                        }}
                        className="w-full min-h-[48px] appearance-none pl-4 pr-10 py-2.5 rounded-lg border border-outline-variant bg-light-background/50 text-base sm:text-sm text-heading-text focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-brand focus-visible:border-primary-brand transition-colors cursor-pointer"
                      >
                        {content.applicationForm.jobOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className="w-4 h-4 text-body-text pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] rounded-lg bg-primary-brand text-white text-sm font-semibold hover:bg-deep-brand transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2
                          className="w-4 h-4 animate-spin"
                          aria-hidden="true"
                        />
                        <span>{content.applicationForm.submittingLabel}</span>
                      </>
                    ) : (
                      <>
                        <span>{content.applicationForm.submitLabel}</span>
                        <Send className="w-4 h-4" aria-hidden="true" />
                      </>
                    )}
                  </button>

                  <p className="text-xs text-body-text">
                    {content.applicationForm.callbackNote}
                  </p>
                </div>

                {status && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`flex items-start gap-2.5 rounded-lg border px-4 py-3 text-sm ${
                      status.type === "success"
                        ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                        : "border-red-200 bg-red-50 text-error"
                    }`}
                  >
                    {status.type === "success" ? (
                      <CheckCircle2
                        className="w-4 h-4 mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <AlertCircle
                        className="w-4 h-4 mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <span>{status.text}</span>
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <div aria-live="polite" className="visually-hidden">
        {liveAnnouncement}
      </div>

      <Footer settings={settings} />
    </>
  );
}
