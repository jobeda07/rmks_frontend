"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Loader2, Send } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { submitContactMessage } from "@/services/rmks-api";
import type { ContactFormPayload } from "@/types/rmks";

const INITIAL_FORM: ContactFormPayload = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

export function CtaContactSection() {
  const { language } = useLanguage();
  const isBn = language === "BN";
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<ContactFormPayload>(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    const result = await submitContactMessage(form);
    setIsSubmitting(false);

    if (result.ok) {
      setStatus({ type: "success", text: result.message });
      setForm(INITIAL_FORM);
    } else {
      setStatus({ type: "error", text: result.message });
    }
  };

  return (
    <section id="contact" className="bg-white py-20">
      <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8">
        <div className="rounded-3xl bg-light-background border border-outline-variant p-8 md:p-12 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex flex-col gap-2 max-w-2xl">
              <h2 className="font-headline text-3xl sm:text-4xl font-bold text-heading-text text-balance">
                {isBn
                  ? "একসাথে আমরা গড়তে পারি একটি সুন্দর আগামী।"
                  : "Together, We Can Build a Better Tomorrow."}
              </h2>
              <p className="text-base text-body-text">
                {isBn
                  ? "RMKS-এর সাথে অংশীদার হোন অথবা আমাদের কমিউনিটি কার্যক্রম ও সেবাসমূহ সম্পর্কে জানতে যোগাযোগ করুন।"
                  : "Partner with RMKS or reach out to learn more about our community programs and services."}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowForm((prev) => !prev)}
              aria-expanded={showForm}
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg bg-primary-brand text-white text-sm font-semibold whitespace-nowrap transition-colors duration-150 hover:bg-deep-brand shrink-0 cursor-pointer"
            >
              <span>
                {showForm
                  ? isBn
                    ? "যোগাযোগ ফর্ম লুকান"
                    : "Hide Contact Form"
                  : isBn
                    ? "যোগাযোগ করুন"
                    : "Get In Touch"}
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {showForm && (
            <form
              onSubmit={handleSubmit}
              className="pt-6 border-t border-outline-variant grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-name"
                  className="text-sm font-semibold text-heading-text"
                >
                  {isBn ? "পূর্ণ নাম *" : "Full Name *"}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder={isBn ? "আপনার নাম লিখুন" : "Enter your name"}
                  className="px-4 py-2.5 rounded-lg border border-outline-variant bg-white text-sm text-heading-text focus:outline-none focus:border-primary-brand"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-email"
                  className="text-sm font-semibold text-heading-text"
                >
                  {isBn ? "ইমেইল ঠিকানা *" : "Email Address *"}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="you@example.com"
                  className="px-4 py-2.5 rounded-lg border border-outline-variant bg-white text-sm text-heading-text focus:outline-none focus:border-primary-brand"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-phone"
                  className="text-sm font-semibold text-heading-text"
                >
                  {isBn ? "ফোন নম্বর" : "Phone Number"}
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  placeholder="+880 1XXX-XXXXXX"
                  className="px-4 py-2.5 rounded-lg border border-outline-variant bg-white text-sm text-heading-text focus:outline-none focus:border-primary-brand"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-subject"
                  className="text-sm font-semibold text-heading-text"
                >
                  {isBn ? "বিষয় *" : "Subject *"}
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, subject: e.target.value }))
                  }
                  placeholder={
                    isBn
                      ? "কার্যক্রম সংক্রান্ত তথ্য বা অংশীদারিত্ব"
                      : "Program inquiry or partnership"
                  }
                  className="px-4 py-2.5 rounded-lg border border-outline-variant bg-white text-sm text-heading-text focus:outline-none focus:border-primary-brand"
                />
              </div>

              <div className="md:col-span-2 flex flex-col gap-1.5">
                <label
                  htmlFor="contact-message"
                  className="text-sm font-semibold text-heading-text"
                >
                  {isBn ? "বার্তা *" : "Message *"}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder={
                    isBn ? "আপনার বার্তা লিখুন..." : "Write your message here..."
                  }
                  className="px-4 py-2.5 rounded-lg border border-outline-variant bg-white text-sm text-heading-text focus:outline-none focus:border-primary-brand"
                />
              </div>

              {status && (
                <div
                  role="status"
                  className={`md:col-span-2 flex items-center gap-2 p-3 rounded-lg text-sm font-medium ${
                    status.type === "success"
                      ? "bg-primary-container text-on-primary-container"
                      : "bg-red-50 text-error"
                  }`}
                >
                  {status.type === "success" && (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  )}
                  <span>{status.text}</span>
                </div>
              )}

              <div className="md:col-span-2 flex justify-end">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary-brand text-white text-sm font-semibold hover:bg-deep-brand transition-colors disabled:opacity-60 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{isBn ? "পাঠানো হচ্ছে..." : "Sending..."}</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>{isBn ? "বার্তা পাঠান" : "Send Message"}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
