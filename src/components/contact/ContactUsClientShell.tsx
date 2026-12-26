"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Loader2,
  Mail,
  Map as MapIcon,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/context/LanguageContext";
import {
  contactUsContentBn,
  contactUsContentEn,
} from "@/data/contact-us-data";
import { submitContactMessage } from "@/services/rmks-api";
import type { ContactFormPayload, NavItem, SiteSettings } from "@/types/rmks";

interface ContactUsClientShellProps {
  enSettings: SiteSettings;
  enNavigation: NavItem[];
  bnSettings: SiteSettings;
  bnNavigation: NavItem[];
}

export function ContactUsClientShell({
  enSettings,
  enNavigation,
  bnSettings,
  bnNavigation,
}: ContactUsClientShellProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";
  const settings = isBn ? bnSettings : enSettings;
  const navigation = isBn ? bnNavigation : enNavigation;
  const content = isBn ? contactUsContentBn : contactUsContentEn;

  const [topicIndex, setTopicIndex] = useState(0);
  const [form, setForm] = useState<Omit<ContactFormPayload, "subject">>({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");

  const formRef = useRef<HTMLFormElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const announceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const flaggedRef = useRef<WeakSet<HTMLElement>>(new WeakSet());
  const announcedRef = useRef<WeakSet<HTMLElement>>(new WeakSet());

  const activeSubject = content.form.topics[topicIndex] ?? content.form.topics[0];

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

  const handleDeskSelect = (topicValue: string) => {
    const idx = content.form.topics.indexOf(topicValue);
    if (idx !== -1) {
      setTopicIndex(idx);
    }
    nameInputRef.current?.focus();
    nameInputRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formEl = e.currentTarget;

    if (!formEl.checkValidity()) {
      const fields = Array.from(
        formEl.querySelectorAll<
          HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
        >("input, select, textarea")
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
      ...form,
      subject: activeSubject,
    });
    setIsSubmitting(false);

    if (result.ok) {
      setStatus({ type: "success", text: result.message });
      setTopicIndex(0);
      setForm({
        name: "",
        phone: "",
        email: "",
        message: "",
      });
      // Reset ARIA states after clean submission
      formEl
        .querySelectorAll<HTMLElement>("input, select, textarea")
        .forEach((el) => {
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
        <h1 className="visually-hidden">
          {isBn ? "যোগাযোগ — RMKS" : "Contact Us — RMKS"}
        </h1>

        {/* Main Two-Column Contact Grid */}
        <section className="py-12 lg:py-16">
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              {/* Left Column: Direct Contact Details + Program Support Desks */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                {/* Deep Brand Blue Card */}
                <div className="rounded-2xl bg-deep-brand text-white p-6 sm:p-8 shadow-sm">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-light-gold/80">
                    {content.directContact.eyebrow}
                  </span>
                  <h2 className="font-headline text-2xl font-bold text-white mt-1 mb-6">
                    {content.directContact.title}
                  </h2>

                  <ul className="flex flex-col gap-5">
                    <li className="flex items-start gap-3.5">
                      <span className="w-10 h-10 rounded-full bg-primary-brand flex items-center justify-center shrink-0">
                        <MapPin
                          className="w-4 h-4 text-white"
                          aria-hidden="true"
                        />
                      </span>
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <span className="text-xs font-medium text-light-gold/80">
                          {content.directContact.addressLabel}
                        </span>
                        <span className="text-sm font-medium text-white leading-snug">
                          {settings.contact.address}
                        </span>
                      </div>
                    </li>

                    {settings.contact.corporateAddress && (
                      <li className="flex items-start gap-3.5">
                        <span className="w-10 h-10 rounded-full bg-primary-brand flex items-center justify-center shrink-0">
                          <MapPin
                            className="w-4 h-4 text-white"
                            aria-hidden="true"
                          />
                        </span>
                        <div className="flex flex-col gap-0.5 min-w-0">
                          <span className="text-xs font-medium text-light-gold/80">
                            {content.directContact.corporateAddressLabel}
                          </span>
                          <span className="text-sm font-medium text-white leading-snug">
                            {settings.contact.corporateAddress}
                          </span>
                        </div>
                      </li>
                    )}

                    <li className="flex items-start gap-3.5">
                      <span className="w-10 h-10 rounded-full bg-primary-brand flex items-center justify-center shrink-0">
                        <Phone
                          className="w-4 h-4 text-white"
                          aria-hidden="true"
                        />
                      </span>
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <span className="text-xs font-medium text-light-gold/80">
                          {content.directContact.phoneLabel}
                        </span>
                        <a
                          href={`tel:${settings.contact.phone.replace(/\s+/g, "")}`}
                          className="text-sm font-medium text-white hover:text-accent-gold transition-colors tabular-nums"
                        >
                          {settings.contact.phone}
                        </a>
                      </div>
                    </li>

                    <li className="flex items-start gap-3.5">
                      <span className="w-10 h-10 rounded-full bg-primary-brand flex items-center justify-center shrink-0">
                        <Mail
                          className="w-4 h-4 text-white"
                          aria-hidden="true"
                        />
                      </span>
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <span className="text-xs font-medium text-light-gold/80">
                          {content.directContact.emailLabel}
                        </span>
                        <a
                          href={`mailto:${settings.contact.email}`}
                          className="text-sm font-medium text-white hover:text-accent-gold transition-colors break-all"
                        >
                          {settings.contact.email}
                        </a>
                      </div>
                    </li>

                    <li className="flex items-start gap-3.5">
                      <span className="w-10 h-10 rounded-full bg-primary-brand flex items-center justify-center shrink-0">
                        <Clock
                          className="w-4 h-4 text-white"
                          aria-hidden="true"
                        />
                      </span>
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <span className="text-xs font-medium text-light-gold/80">
                          {content.directContact.hoursLabel}
                        </span>
                        <span className="text-sm font-medium text-white leading-snug">
                          {content.directContact.hoursValue}
                        </span>
                      </div>
                    </li>
                  </ul>
                </div>

                {/* Program Support Desks Card */}
                <div className="rounded-2xl bg-white border border-outline-variant p-6 sm:p-8 shadow-xs">
                  <h2 className="font-headline text-lg font-bold text-heading-text mb-4">
                    {content.supportDesks.title}
                  </h2>

                  <ul className="divide-y divide-outline-variant/60">
                    {content.supportDesks.items.map((desk) => (
                      <li key={desk.id}>
                        <button
                          type="button"
                          onClick={() => handleDeskSelect(desk.topicValue)}
                          className="w-full py-3.5 flex items-center justify-between gap-4 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-primary-brand focus-visible:outline-offset-2 rounded"
                        >
                          <span className="text-sm text-body-text group-hover:text-heading-text transition-colors">
                            {desk.label}
                          </span>
                          <span className="text-xs font-semibold text-primary-brand shrink-0 tabular-nums group-hover:underline">
                            {desk.extension}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column: Write to Us Inquiry Form */}
              <div className="lg:col-span-7">
                <div className="rounded-2xl bg-white border border-outline-variant p-6 sm:p-8 shadow-xs">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-primary-brand">
                    {content.form.eyebrow}
                  </span>
                  <h2
                    id="contact-form-heading"
                    className="font-headline text-2xl font-bold text-heading-text mt-1"
                  >
                    {content.form.title}
                  </h2>
                  <p className="text-sm text-body-text mt-1.5 mb-6">
                    {content.form.subtitle}
                  </p>

                  <form
                    ref={formRef}
                    aria-labelledby="contact-form-heading"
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
                          htmlFor="contact-full-name"
                          className="text-xs font-semibold text-heading-text"
                        >
                          {content.form.fullNameLabel}{" "}
                          <span className="text-error" aria-hidden="true">
                            *
                          </span>
                        </label>
                        <input
                          ref={nameInputRef}
                          id="contact-full-name"
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          enterKeyHint="next"
                          aria-invalid="false"
                          data-error="contact-full-name-error"
                          value={form.name}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              name: e.target.value,
                            }))
                          }
                          placeholder={content.form.fullNamePlaceholder}
                          className="contact-input w-full min-h-[48px] px-4 py-2.5 rounded-lg border border-outline-variant bg-light-background/50 text-base sm:text-sm text-heading-text placeholder:text-outline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-brand focus-visible:border-primary-brand transition-colors"
                        />
                        <div
                          id="contact-full-name-error"
                          className="contact-field-error items-center gap-1.5 text-xs text-error mt-0.5"
                        >
                          <AlertCircle
                            className="w-3.5 h-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{content.form.fullNameError}</span>
                        </div>
                      </div>

                      {/* Phone Number */}
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="contact-phone"
                          className="text-xs font-semibold text-heading-text"
                        >
                          {content.form.phoneLabel}
                        </label>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          inputMode="tel"
                          enterKeyHint="next"
                          aria-invalid="false"
                          value={form.phone}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              phone: e.target.value,
                            }))
                          }
                          placeholder={content.form.phonePlaceholder}
                          className="w-full min-h-[48px] px-4 py-2.5 rounded-lg border border-outline-variant bg-light-background/50 text-base sm:text-sm text-heading-text placeholder:text-outline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-brand focus-visible:border-primary-brand transition-colors"
                        />
                      </div>

                      {/* Email Address */}
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="contact-email"
                          className="text-xs font-semibold text-heading-text"
                        >
                          {content.form.emailLabel}{" "}
                          <span className="text-error" aria-hidden="true">
                            *
                          </span>
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          autoCorrect="off"
                          autoCapitalize="none"
                          spellCheck={false}
                          enterKeyHint="next"
                          aria-invalid="false"
                          data-error="contact-email-error"
                          value={form.email}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              email: e.target.value,
                            }))
                          }
                          placeholder={content.form.emailPlaceholder}
                          className="contact-input w-full min-h-[48px] px-4 py-2.5 rounded-lg border border-outline-variant bg-light-background/50 text-base sm:text-sm text-heading-text placeholder:text-outline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-brand focus-visible:border-primary-brand transition-colors"
                        />
                        <div
                          id="contact-email-error"
                          className="contact-field-error items-center gap-1.5 text-xs text-error mt-0.5"
                        >
                          <AlertCircle
                            className="w-3.5 h-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{content.form.emailError}</span>
                        </div>
                      </div>

                      {/* Program / Inquiry Topic */}
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="contact-topic"
                          className="text-xs font-semibold text-heading-text"
                        >
                          {content.form.topicLabel}
                        </label>
                        <div className="relative">
                          <select
                            id="contact-topic"
                            name="subject"
                            aria-invalid="false"
                            value={activeSubject}
                            onChange={(e) => {
                              const idx = content.form.topics.indexOf(
                                e.target.value
                              );
                              setTopicIndex(idx !== -1 ? idx : 0);
                            }}
                            className="w-full min-h-[48px] appearance-none pl-4 pr-10 py-2.5 rounded-lg border border-outline-variant bg-light-background/50 text-base sm:text-sm text-heading-text focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-brand focus-visible:border-primary-brand transition-colors cursor-pointer"
                          >
                            {content.form.topics.map((topic) => (
                              <option key={topic} value={topic}>
                                {topic}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            className="w-4 h-4 text-body-text pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
                            aria-hidden="true"
                          />
                        </div>
                      </div>

                      {/* Message */}
                      <div className="sm:col-span-2 flex flex-col gap-1.5">
                        <label
                          htmlFor="contact-message"
                          className="text-xs font-semibold text-heading-text"
                        >
                          {content.form.messageLabel}{" "}
                          <span className="text-error" aria-hidden="true">
                            *
                          </span>
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={5}
                          required
                          aria-invalid="false"
                          data-error="contact-message-error"
                          value={form.message}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              message: e.target.value,
                            }))
                          }
                          placeholder={content.form.messagePlaceholder}
                          className="contact-input w-full px-4 py-3 rounded-lg border border-outline-variant bg-light-background/50 text-base sm:text-sm text-heading-text placeholder:text-outline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-brand focus-visible:border-primary-brand transition-colors resize-y"
                        />
                        <div
                          id="contact-message-error"
                          className="contact-field-error items-center gap-1.5 text-xs text-error mt-0.5"
                        >
                          <AlertCircle
                            className="w-3.5 h-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{content.form.messageError}</span>
                        </div>
                      </div>
                    </div>

                    {/* Submit Row */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] rounded-lg bg-primary-brand text-white text-sm font-semibold hover:bg-deep-brand transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-deep-brand focus-visible:outline-offset-2"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2
                              className="w-4 h-4 animate-spin"
                              aria-hidden="true"
                            />
                            <span>{content.form.submittingLabel}</span>
                          </>
                        ) : (
                          <>
                            <span>{content.form.submitLabel}</span>
                            <Send className="w-4 h-4" aria-hidden="true" />
                          </>
                        )}
                      </button>

                      <p className="text-xs text-body-text">
                        {content.form.confidentialNote}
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
            </div>
          </div>
        </section>

        {/* Bottom Head Office & Regional Service Network Banner */}
        <section className="bg-white py-10 lg:py-12 border-t border-outline-variant/60">
          <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8">
            <div className="rounded-2xl border border-outline-variant bg-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xs">
              <div className="flex items-start sm:items-center gap-4">
                <span className="w-11 h-11 rounded-full bg-deep-brand text-accent-gold flex items-center justify-center shrink-0">
                  <MapIcon className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-1">
                  <h2 className="font-headline text-lg font-bold text-heading-text">
                    {content.networkBanner.title}
                  </h2>
                  <p className="text-sm text-body-text leading-relaxed max-w-2xl">
                    {settings.contact.address}{" "}
                    {content.networkBanner.descriptionSuffix}
                  </p>
                </div>
              </div>

              <Link
                href={content.networkBanner.ctaHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg border border-outline-variant bg-white text-sm font-semibold text-heading-text hover:border-primary-brand hover:text-primary-brand transition-colors shrink-0 whitespace-nowrap"
              >
                <span>{content.networkBanner.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Polite live region for field-level validation announcements */}
      <div aria-live="polite" className="visually-hidden">
        {liveAnnouncement}
      </div>

      <Footer settings={settings} />
    </>
  );
}
