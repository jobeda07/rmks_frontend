"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import "./finance-theme.css";

interface LoanPreset {
  id: string;
  amount: number;
  labelEn: string;
  labelBn: string;
}

const LOAN_PRESETS: LoanPreset[] = [
  {
    id: "basic",
    amount: 50000,
    labelEn: "Basic Loan (৳50,000)",
    labelBn: "বেসিক লোন (৳৫০,০০০)",
  },
  {
    id: "sme",
    amount: 250000,
    labelEn: "SME Growth (৳2,50,000)",
    labelBn: "এসএমই গ্রোথ (৳২,৫০,০০০)",
  },
  {
    id: "enterprise",
    amount: 500000,
    labelEn: "Enterprise (৳5,00,000)",
    labelBn: "এন্টারপ্রাইজ (৳৫,০০,০০০)",
  },
];

function formatTaka(value: number, isBn: boolean): string {
  const rounded = Math.round(Number.isFinite(value) ? Math.max(0, value) : 0);
  if (isBn) {
    return `৳${rounded.toLocaleString("bn-BD")}`;
  }
  return `৳${rounded.toLocaleString("en-IN")}`;
}

function formatPercent(value: number, isBn: boolean): string {
  const fixed = value.toFixed(1);
  if (!isBn) return `${fixed}%`;
  const digits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return `${fixed.replace(/\d/g, (d) => digits[Number(d)])}%`;
}

export function LoanEmiCalculatorSection() {
  const { language } = useLanguage();
  const isBn = language === "BN";

  const [loanAmountInput, setLoanAmountInput] = useState<string>("250000");
  const [annualRateInput, setAnnualRateInput] = useState<string>("11");
  const [tenureMonthsInput, setTenureMonthsInput] = useState<string>("24");

  const principal = Math.max(0, Number(loanAmountInput) || 0);
  const annualRate = Math.max(0, Math.min(100, Number(annualRateInput) || 0));
  const months = Math.max(1, Math.min(360, Math.round(Number(tenureMonthsInput) || 1)));

  let monthlyEmi = 0;
  let totalRepayment = 0;
  let totalInterest = 0;

  if (principal > 0 && months > 0) {
    if (annualRate === 0) {
      monthlyEmi = principal / months;
      totalRepayment = principal;
      totalInterest = 0;
    } else {
      const monthlyRate = annualRate / 12 / 100;
      const factor = Math.pow(1 + monthlyRate, months);
      monthlyEmi = (principal * monthlyRate * factor) / (factor - 1);
      totalRepayment = monthlyEmi * months;
      totalInterest = Math.max(0, totalRepayment - principal);
    }
  }

  const principalPct =
    totalRepayment > 0 ? Math.min(100, (principal / totalRepayment) * 100) : 100;
  const interestPct = Math.max(0, 100 - principalPct);

  return (
    <div className="finance-shell font-body antialiased">
      <section
        id="emi-calculator"
        className="scroll-mt-24 bg-light-surface-container-low py-section-sm lg:py-section-lg border-b border-light-outline-variant"
      >
      <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl shadow-sm p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Left 7 Columns: Controls */}
          <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6">
            <div className="flex flex-col gap-2">
              <span
                data-design-text-token="label-md"
                className="font-label text-label-md uppercase tracking-wider text-light-primary"
              >
                {isBn ? "স্বচ্ছ অর্থায়ন টুল" : "Transparent Financing Tool"}
              </span>
              <h2
                data-design-text-token="headline-lg"
                className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance"
              >
                {isBn ? "আরএমকেএস লোন ইএমআই ক্যালকুলেটর" : "RMKS Loan EMI Calculator"}
              </h2>
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-light-on-surface-variant text-pretty"
              >
                {isBn
                  ? "আপনার নিকটস্থ আরএমকেএস শাখায় যাওয়ার আগে বাংলাদেশি টাকায় (৳) মাসিক কিস্তির হিসাব পরিকল্পনা করুন।"
                  : "Plan your monthly installment in Bangladeshi Taka (৳) before visiting your nearest RMKS branch."}
              </p>
            </div>

            {/* Preset Pills */}
            <div
              className="flex flex-wrap items-center gap-2.5"
              role="group"
              aria-label={isBn ? "দ্রুত ঋণের পরিমাণ নির্বাচন" : "Quick loan amount presets"}
            >
              {LOAN_PRESETS.map((preset) => {
                const isActive = principal === preset.amount;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setLoanAmountInput(String(preset.amount))}
                    className={`px-3.5 sm:px-4 py-2 rounded-lg font-label text-label-lg transition-colors duration-state-change cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 ${
                      isActive
                        ? "bg-navy text-on-navy border-navy shadow-xs"
                        : "bg-light-primary-soft text-light-on-surface border-light-outline-variant hover:border-light-primary"
                    }`}
                  >
                    {isBn ? preset.labelBn : preset.labelEn}
                  </button>
                );
              })}
            </div>

            {/* Numeric Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="emi-loan-amount"
                  className="font-label text-label-md text-light-on-surface"
                >
                  {isBn ? "ঋণের পরিমাণ (৳)" : "Loan Amount (৳)"}
                </label>
                <input
                  id="emi-loan-amount"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  step={5000}
                  value={loanAmountInput}
                  onChange={(e) => setLoanAmountInput(e.target.value)}
                  className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="emi-annual-rate"
                  className="font-label text-label-md text-light-on-surface"
                >
                  {isBn ? "বার্ষিক সুদের হার (%)" : "Annual Rate (%)"}
                </label>
                <input
                  id="emi-annual-rate"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  max={100}
                  step={0.5}
                  value={annualRateInput}
                  onChange={(e) => setAnnualRateInput(e.target.value)}
                  className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="emi-tenure-months"
                  className="font-label text-label-md text-light-on-surface"
                >
                  {isBn ? "মেয়াদ (মাস)" : "Tenure (Months)"}
                </label>
                <input
                  id="emi-tenure-months"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={360}
                  step={1}
                  value={tenureMonthsInput}
                  onChange={(e) => setTenureMonthsInput(e.target.value)}
                  className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                />
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Navy Result Card */}
          <div className="lg:col-span-5 bg-navy text-on-navy rounded-xl p-5 sm:p-7 flex flex-col gap-5 shadow-md">
            <div className="flex flex-col gap-1.5">
              <span
                data-design-text-token="label-md"
                className="font-label text-label-md uppercase tracking-wider text-gold"
              >
                {isBn ? "আনুমানিক মাসিক কিস্তি (EMI)" : "Estimated Monthly EMI"}
              </span>
              <div
                aria-live="polite"
                className="font-headline text-3xl sm:text-4xl font-bold text-on-navy tabular-nums tracking-tight"
              >
                {formatTaka(monthlyEmi, isBn)}
              </div>
            </div>

            <div className="h-px bg-light-primary/60" aria-hidden="true" />

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase tracking-wider text-navy-muted">
                  {isBn ? "মোট সুদ / মুনাফা" : "Total Interest"}
                </span>
                <span className="font-headline text-lg sm:text-xl font-bold text-on-navy tabular-nums">
                  {formatTaka(totalInterest, isBn)}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase tracking-wider text-navy-muted">
                  {isBn ? "মোট পরিশোধযোগ্য" : "Total Repayment"}
                </span>
                <span className="font-headline text-lg sm:text-xl font-bold text-on-navy tabular-nums">
                  {formatTaka(totalRepayment, isBn)}
                </span>
              </div>
            </div>

            {/* Principal vs Interest Split Bar */}
            <div className="flex flex-col gap-2 pt-1">
              <div
                className="w-full h-2.5 rounded-full bg-light-primary-container overflow-hidden flex"
                role="img"
                aria-label={
                  isBn
                    ? `মূলধন ${formatPercent(principalPct, true)} এবং সুদ ${formatPercent(interestPct, true)}`
                    : `Principal ${formatPercent(principalPct, false)} and Interest ${formatPercent(interestPct, false)}`
                }
              >
                <div
                  className="h-full bg-gold transition-all duration-300"
                  style={{ width: `${principalPct}%` }}
                />
              </div>
              <div className="flex items-center justify-between gap-2 text-xs font-label">
                <span className="text-gold tabular-nums">
                  {isBn
                    ? `মূলধন: ${formatPercent(principalPct, true)}`
                    : `Principal: ${formatPercent(principalPct, false)}`}
                </span>
                <span className="text-navy-muted tabular-nums">
                  {isBn
                    ? `সুদ: ${formatPercent(interestPct, true)}`
                    : `Interest: ${formatPercent(interestPct, false)}`}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      </section>
    </div>
  );
}
