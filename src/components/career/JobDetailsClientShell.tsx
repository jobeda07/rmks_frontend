"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  Send,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SplitTitle } from "@/components/ui/SplitTitle";
import { useLanguage } from "@/context/LanguageContext";
import { careerContentBn, careerContentEn } from "@/data/career-data";
import { submitContactMessage } from "@/services/rmks-api";
import type { NavItem, SiteSettings } from "@/types/rmks";

interface JobDetailsClientShellProps {
  slug: string;
  enSettings: SiteSettings;
  enNavigation: NavItem[];
  bnSettings: SiteSettings;
  bnNavigation: NavItem[];
}

export function JobDetailsClientShell({
  slug,
  enSettings,
  enNavigation,
  bnSettings,
  bnNavigation,
}: JobDetailsClientShellProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";
  const settings = isBn ? bnSettings : enSettings;
  const navigation = isBn ? bnNavigation : enNavigation;
  const content = isBn ? careerContentBn : careerContentEn;
  const labels = content.detailsPage;

  const job = useMemo(
    () => content.jobs.find((j) => j.id === slug) ?? content.jobs[0],
    [content.jobs, slug]
  );

  const relatedJobs = useMemo(
    () => content.jobs.filter((j) => j.id !== job.id).slice(0, 2),
    [content.jobs, job.id]
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [cvLink, setCvLink] = useState("");
  const [coverNote, setCoverNote] = useState("");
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
        formEl.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
          "input, textarea"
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

    const combinedMessage = cvLink.trim()
      ? `CV/Resume URL: ${cvLink.trim()}\n\n${coverNote.trim()}`
      : coverNote.trim();

    const result = await submitContactMessage({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      subject: `Job Application: ${job.title}`,
      message: combinedMessage,
    });

    setIsSubmitting(false);

    if (result.ok) {
      setStatus({ type: "success", text: result.message });
      setName("");
      setEmail("");
      setPhone("");
      setCvLink("");
      setCoverNote("");
      formEl.querySelectorAll<HTMLElement>("input, textarea").forEach((el) => {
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

      <main className="flex-1 w-full bg-light-background">
        {/* 1. Breadcrumb & Job Header */}
        <section className="bg-white border-b border-outline-variant">
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8 py-10 lg:py-14 flex flex-col gap-5">
            <Link
              href="/career"
              className="inline-flex w-fit items-center gap-2 text-xs font-semibold text-primary-brand hover:text-deep-brand transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{labels.backLabel}</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary-container text-on-primary-container text-xs font-semibold">
                {job.categoryLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-background border border-outline-variant text-xs font-medium text-heading-text">
                <Clock className="w-3.5 h-3.5 text-primary-brand" aria-hidden="true" />
                {job.employmentType}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-gold text-on-light-gold text-xs font-semibold">
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                {job.deadline}
              </span>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-balance leading-[1.16] max-w-4xl">
              <SplitTitle text={job.title} />
            </h1>

            <p className="text-base text-body-text leading-relaxed max-w-3xl">
              {job.summary}
            </p>
          </div>
        </section>

        {/* 2. Two-Column Job Description & Application Form */}
        <section className="py-12 lg:py-16">
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              {/* Left Column: Detailed Role Breakdown */}
              <div className="lg:col-span-7 flex flex-col gap-6">
                <div className="rounded-2xl bg-white border border-outline-variant p-6 sm:p-8 shadow-xs flex flex-col gap-8">
                  {/* Role Overview */}
                  <div className="flex flex-col gap-3">
                    <h2 className="font-headline text-xl font-bold text-heading-text">
                      {labels.overviewTitle}
                    </h2>
                    <p className="text-sm sm:text-base text-body-text leading-relaxed">
                      {job.summary}
                    </p>
                  </div>

                  {/* Responsibilities */}
                  <div className="pt-6 border-t border-outline-variant/60 flex flex-col gap-3.5">
                    <h2 className="font-headline text-xl font-bold text-heading-text">
                      {content.dialog.responsibilitiesTitle}
                    </h2>
                    <ul className="flex flex-col gap-3">
                      {job.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm sm:text-base text-body-text leading-relaxed"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-primary-brand shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Qualifications & Experience */}
                  <div className="pt-6 border-t border-outline-variant/60 flex flex-col gap-3.5">
                    <h2 className="font-headline text-xl font-bold text-heading-text">
                      {content.dialog.requirementsTitle}
                    </h2>
                    <ul className="flex flex-col gap-3">
                      {job.requirements.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm sm:text-base text-body-text leading-relaxed"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-accent-gold shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Benefits */}
                  <div className="pt-6 border-t border-outline-variant/60 flex flex-col gap-3.5">
                    <h2 className="font-headline text-xl font-bold text-heading-text">
                      {labels.benefitsTitle}
                    </h2>
                    <ul className="flex flex-col gap-3">
                      {labels.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-3 text-sm sm:text-base text-body-text leading-relaxed"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-deep-brand shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Right Column: Position Summary + Direct Application Form */}
              <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-24">
                {/* Summary Card */}
                <div className="rounded-2xl bg-deep-brand text-white p-6 sm:p-7 shadow-sm">
                  <h2 className="font-headline text-lg font-bold text-white mb-5">
                    {labels.summaryCardTitle}
                  </h2>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 text-sm">
                    <div className="flex items-center justify-between gap-4 pb-3 border-b border-primary-brand/40">
                      <dt className="text-light-gold/80">{labels.categoryLabel}</dt>
                      <dd className="font-semibold text-white text-right">
                        {job.categoryLabel}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 pb-3 border-b border-primary-brand/40">
                      <dt className="text-light-gold/80">{labels.typeLabel}</dt>
                      <dd className="font-semibold text-white text-right">
                        {job.employmentType}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 pb-3 border-b border-primary-brand/40">
                      <dt className="text-light-gold/80">{labels.locationLabel}</dt>
                      <dd className="font-semibold text-white text-right">
                        {job.locationLabel}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 pb-3 border-b border-primary-brand/40">
                      <dt className="text-light-gold/80">{labels.experienceLabel}</dt>
                      <dd className="font-semibold text-white text-right">
                        {job.experienceLabel}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-light-gold/80">{labels.deadlineLabel}</dt>
                      <dd className="font-semibold text-accent-gold text-right">
                        {job.deadline}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Direct Application Form */}
                <div className="rounded-2xl bg-white border border-outline-variant p-6 sm:p-7 shadow-xs">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-primary-brand">
                    {labels.applyFormEyebrow}
                  </span>
                  <h2
                    id="job-apply-heading"
                    className="font-headline text-xl font-bold text-heading-text mt-1"
                  >
                    {labels.applyFormTitle}
                  </h2>
                  <p className="text-xs sm:text-sm text-body-text mt-1 mb-5">
                    {labels.applyFormSubtitle}
                  </p>

                  <form
                    ref={formRef}
                    aria-labelledby="job-apply-heading"
                    onSubmit={handleSubmit}
                    onBlur={(e) => syncAria(e.target, true)}
                    onChange={(e) => syncAria(e.target, true)}
                    onInput={(e) => syncAria(e.target, false)}
                    onInvalid={(e) => syncAria(e.target, false)}
                    className="flex flex-col gap-4"
                  >
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="apply-name"
                        className="text-xs font-semibold text-heading-text"
                      >
                        {labels.nameLabel}{" "}
                        <span className="text-error" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <input
                        id="apply-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        enterKeyHint="next"
                        aria-invalid="false"
                        data-error="apply-name-error"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={labels.namePlaceholder}
                        className="contact-input w-full min-h-[48px] px-4 py-2.5 rounded-lg border border-outline-variant bg-light-background/50 text-base sm:text-sm text-heading-text placeholder:text-outline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-brand focus-visible:border-primary-brand transition-colors"
                      />
                      <div
                        id="apply-name-error"
                        className="contact-field-error items-center gap-1.5 text-xs text-error"
                      >
                        <AlertCircle
                          className="w-3.5 h-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{labels.nameError}</span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="apply-email"
                        className="text-xs font-semibold text-heading-text"
                      >
                        {labels.emailLabel}{" "}
                        <span className="text-error" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <input
                        id="apply-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        enterKeyHint="next"
                        aria-invalid="false"
                        data-error="apply-email-error"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={labels.emailPlaceholder}
                        className="contact-input w-full min-h-[48px] px-4 py-2.5 rounded-lg border border-outline-variant bg-light-background/50 text-base sm:text-sm text-heading-text placeholder:text-outline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-brand focus-visible:border-primary-brand transition-colors"
                      />
                      <div
                        id="apply-email-error"
                        className="contact-field-error items-center gap-1.5 text-xs text-error"
                      >
                        <AlertCircle
                          className="w-3.5 h-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{labels.emailError}</span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="apply-phone"
                        className="text-xs font-semibold text-heading-text"
                      >
                        {labels.phoneLabel}
                      </label>
                      <input
                        id="apply-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        inputMode="tel"
                        enterKeyHint="next"
                        aria-invalid="false"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={labels.phonePlaceholder}
                        className="w-full min-h-[48px] px-4 py-2.5 rounded-lg border border-outline-variant bg-light-background/50 text-base sm:text-sm text-heading-text placeholder:text-outline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-brand focus-visible:border-primary-brand transition-colors"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="apply-cv"
                        className="text-xs font-semibold text-heading-text"
                      >
                        {labels.cvLinkLabel}
                      </label>
                      <input
                        id="apply-cv"
                        name="cvLink"
                        type="url"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        enterKeyHint="next"
                        aria-invalid="false"
                        value={cvLink}
                        onChange={(e) => setCvLink(e.target.value)}
                        placeholder={labels.cvLinkPlaceholder}
                        className="w-full min-h-[48px] px-4 py-2.5 rounded-lg border border-outline-variant bg-light-background/50 text-base sm:text-sm text-heading-text placeholder:text-outline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-brand focus-visible:border-primary-brand transition-colors"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="apply-note"
                        className="text-xs font-semibold text-heading-text"
                      >
                        {labels.coverNoteLabel}{" "}
                        <span className="text-error" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <textarea
                        id="apply-note"
                        name="message"
                        rows={4}
                        required
                        aria-invalid="false"
                        data-error="apply-note-error"
                        value={coverNote}
                        onChange={(e) => setCoverNote(e.target.value)}
                        placeholder={labels.coverNotePlaceholder}
                        className="contact-input w-full px-4 py-3 rounded-lg border border-outline-variant bg-light-background/50 text-base sm:text-sm text-heading-text placeholder:text-outline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-brand focus-visible:border-primary-brand transition-colors resize-y"
                      />
                      <div
                        id="apply-note-error"
                        className="contact-field-error items-center gap-1.5 text-xs text-error"
                      >
                        <AlertCircle
                          className="w-3.5 h-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{labels.coverNoteError}</span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="mt-1 w-full inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] rounded-lg bg-primary-brand text-white text-sm font-semibold hover:bg-deep-brand transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2
                            className="w-4 h-4 animate-spin"
                            aria-hidden="true"
                          />
                          <span>{labels.submittingLabel}</span>
                        </>
                      ) : (
                        <>
                          <span>{labels.submitLabel}</span>
                          <Send className="w-4 h-4" aria-hidden="true" />
                        </>
                      )}
                    </button>

                    {status && (
                      <div
                        role="status"
                        aria-live="polite"
                        className={`flex items-start gap-2.5 rounded-lg border px-4 py-3 text-xs sm:text-sm ${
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
            </div>
          </div>
        </section>

        {/* 3. Other Open Positions */}
        <section className="bg-white py-12 lg:py-14 border-t border-outline-variant">
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-6">
            <h2 className="font-headline text-2xl font-bold text-heading-text">
              {labels.relatedTitle}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedJobs.map((rel) => (
                <article
                  key={rel.id}
                  className="rounded-2xl border border-outline-variant bg-light-background p-6 flex flex-col justify-between gap-4 hover:border-primary-brand/60 transition-colors"
                >
                  <div className="flex flex-col gap-2">
                    <span className="inline-flex w-fit items-center px-3 py-1 rounded-full bg-primary-container text-on-primary-container text-xs font-semibold">
                      {rel.categoryLabel}
                    </span>
                    <h3 className="font-headline text-lg font-bold text-heading-text">
                      {rel.title}
                    </h3>
                    <p className="text-sm text-body-text leading-relaxed">
                      {rel.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-outline-variant/60 flex items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-body-text">
                      <span className="inline-flex items-center gap-1">
                        <MapPin
                          className="w-3.5 h-3.5 text-primary-brand"
                          aria-hidden="true"
                        />
                        {rel.locationLabel}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Briefcase
                          className="w-3.5 h-3.5 text-primary-brand"
                          aria-hidden="true"
                        />
                        {rel.experienceLabel}
                      </span>
                    </div>

                    <Link
                      href={`/career/${rel.id}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-brand hover:text-deep-brand shrink-0"
                    >
                      <span>{labels.relatedViewLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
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
