"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Building2, Info } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FINANCE_LOAN_MAP } from "@/data/finance-loans-data";

interface LoanDirectoryItem {
  id: string;
  title: string;
  desc: string;
  icon: ReactNode;
}

interface LoanDirectoryCategory {
  id: string;
  title: string;
  subtitle: string;
  items: LoanDirectoryItem[];
}

const LOAN_CATEGORIES: LoanDirectoryCategory[] = [
  {
    id: "corporate",
    title: "Corporate & Business",
    subtitle:
      "Large-scale corporate, industrial, syndicated, and SME financing from BDT 50 Lakh to 100 Crore+.",
    items: [
      {
        id: "corporate-loan",
        title: "Corporate Loan",
        desc: "Large commercial, industrial, project & syndicated financing (BDT 50L – 100Cr+).",
        icon: (
          <svg className="w-11 h-11 shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <rect x="5" y="9" width="14" height="21" rx="2" fill="#003C92" />
            <rect x="19" y="5" width="12" height="25" rx="2" fill="#0D52BD" />
            <rect x="8" y="13" width="3" height="3" rx="0.6" fill="#FFFFFF" />
            <rect x="13" y="13" width="3" height="3" rx="0.6" fill="#FFFFFF" />
            <rect x="8" y="18" width="3" height="3" rx="0.6" fill="#FFFFFF" />
            <rect x="13" y="18" width="3" height="3" rx="0.6" fill="#FFFFFF" />
            <rect x="22" y="9" width="3" height="3" rx="0.6" fill="#F0DB3F" />
            <rect x="26" y="9" width="2.5" height="3" rx="0.6" fill="#F0DB3F" />
            <rect x="22" y="14" width="3" height="3" rx="0.6" fill="#F0DB3F" />
            <rect x="26" y="14" width="2.5" height="3" rx="0.6" fill="#F0DB3F" />
            <rect x="22" y="19" width="3" height="3" rx="0.6" fill="#F0DB3F" />
            <rect x="26" y="19" width="2.5" height="3" rx="0.6" fill="#F0DB3F" />
            <rect x="10" y="24" width="4" height="6" fill="#F0DB3F" />
          </svg>
        ),
      },
      {
        id: "sme-business-loan",
        title: "SME Business Loan",
        desc: "Core financing for small and medium enterprises across sectors.",
        icon: (
          <svg className="w-11 h-11 shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <path d="M5 13L8 7H28L31 13H5Z" fill="#F0DB3F" />
            <rect x="6" y="13" width="24" height="16" rx="2" fill="#003C92" />
            <rect x="15" y="19" width="6" height="10" fill="#F0DB3F" />
            <rect x="9" y="17" width="4" height="4" fill="#FFFFFF" />
            <rect x="23" y="17" width="4" height="4" fill="#FFFFFF" />
          </svg>
        ),
      },
      {
        id: "working-capital-loan",
        title: "Working Capital Loan",
        desc: "Short-term cash flow support for inventory, payroll, and operations.",
        icon: (
          <svg className="w-11 h-11 shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <path
              d="M18 6A12 12 0 0 1 29.5 15"
              stroke="#003C92"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M30 18A12 12 0 0 1 18 30"
              stroke="#F0DB3F"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M18 30A12 12 0 0 1 6.5 21"
              stroke="#003C92"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M6 18A12 12 0 0 1 18 6"
              stroke="#0D52BD"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="18" cy="18" r="5" fill="#F0DB3F" />
          </svg>
        ),
      },
      {
        id: "trade-shop-loan",
        title: "Trade & Shop Loan",
        desc: "Retail, wholesale, and commercial shop expansion funding.",
        icon: (
          <svg className="w-11 h-11 shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <path d="M5 13L8 7H28L31 13H5Z" fill="#0D52BD" />
            <rect x="6" y="13" width="24" height="16" rx="2" fill="#003C92" />
            <rect x="10" y="18" width="7" height="11" fill="#F0DB3F" />
            <rect x="20" y="18" width="6" height="5" rx="1" fill="#FFFFFF" />
          </svg>
        ),
      },
      {
        id: "women-entrepreneur-loan",
        title: "Women Entrepreneur Loan",
        desc: "Special credit lines with favorable terms for women-led businesses.",
        icon: (
          <svg className="w-11 h-11 shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <circle cx="15" cy="11" r="4.5" fill="#003C92" />
            <path d="M6 27C6 21.8 10 18.5 15 18.5C18.5 18.5 21.2 20 22.8 22" fill="#003C92" />
            <path
              d="M25 14L27 19L32 19.5L28 23L29.2 28L25 25.2L20.8 28L22 23L18 19.5L23 19L25 14Z"
              fill="#F0DB3F"
            />
          </svg>
        ),
      },
    ],
  },
  {
    id: "personal",
    title: "Personal & Retail",
    subtitle:
      "Everyday financing solutions for salaried professionals, individuals, and deposit holders.",
    items: [
      {
        id: "personal-loan",
        title: "Personal Loan",
        desc: "Unsecured financing for urgent personal or family needs.",
        icon: (
          <svg className="w-11 h-11 shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <circle cx="15" cy="11" r="5" fill="#003C92" />
            <path d="M5 27C5 21.5 9.5 18 15 18C18.2 18 21 19.2 22.8 21.2" fill="#003C92" />
            <circle cx="25.5" cy="24.5" r="6.5" fill="#F0DB3F" />
            <path
              d="M25.5 20.5V28.5M27.5 22.3C27.5 21.6 26.6 21.2 25.5 21.2C24.4 21.2 23.6 21.7 23.6 22.5C23.6 24.1 27.6 23.6 27.6 25.5C27.6 26.4 26.7 27 25.5 27C24.3 27 23.4 26.4 23.4 25.7"
              stroke="#08213E"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        ),
      },
      {
        id: "salary-loan",
        title: "Salary Loan",
        desc: "Tailored loan facility for regular salaried employees.",
        icon: (
          <svg className="w-11 h-11 shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <path d="M7 9.5L26 6V11H7V9.5Z" fill="#0D52BD" />
            <rect x="5" y="10" width="24" height="19" rx="3.5" fill="#003C92" />
            <rect x="21" y="16" width="10" height="7" rx="3.5" fill="#F0DB3F" />
            <circle cx="24.5" cy="19.5" r="1.5" fill="#08213E" />
          </svg>
        ),
      },
      {
        id: "professional-loan",
        title: "Professional Loan",
        desc: "Dedicated credit support for doctors, engineers, and professionals.",
        icon: (
          <svg className="w-11 h-11 shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <circle cx="15" cy="10.5" r="4.5" fill="#003C92" />
            <path d="M6 27C6 21.8 10 18.5 15 18.5C18.5 18.5 21.5 20 23 22.5" fill="#003C92" />
            <path
              d="M11 20V24C11 25.7 12.3 27 14 27C15.7 27 17 25.7 17 24V20"
              stroke="#FFFFFF"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <circle cx="25.5" cy="24.5" r="6.5" fill="#F0DB3F" />
            <path
              d="M25.5 21.5V27.5M22.5 24.5H28.5"
              stroke="#08213E"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        ),
      },
      {
        id: "medical-loan",
        title: "Medical Loan",
        desc: "Financial assistance for planned or emergency healthcare expenses.",
        icon: (
          <svg className="w-11 h-11 shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <rect x="5" y="7" width="22" height="20" rx="4" fill="#003C92" />
            <rect x="14" y="11.5" width="4" height="11" rx="1" fill="#FFFFFF" />
            <rect x="10.5" y="15" width="11" height="4" rx="1" fill="#FFFFFF" />
            <path
              d="M26 17L32 19.5V24.5C32 28 29.3 31 26 32C22.7 31 20 28 20 24.5V19.5L26 17Z"
              fill="#F0DB3F"
            />
            <path
              d="M23.5 24.5L25.3 26.3L28.8 22.8"
              stroke="#08213E"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ),
      },
      {
        id: "education-loan",
        title: "Education Loan",
        desc: "Support for higher studies, tuition, and academic expenses.",
        icon: (
          <svg className="w-11 h-11 shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <path d="M18 6L4 13L18 20L32 13L18 6Z" fill="#003C92" />
            <path d="M9 16.5V24C9 26.8 13 29 18 29C23 29 27 26.8 27 24V16.5L18 21L9 16.5Z" fill="#0D52BD" />
            <path d="M30 14.5V24" stroke="#F0DB3F" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="30" cy="25.5" r="2.2" fill="#F0DB3F" />
          </svg>
        ),
      },
      {
        id: "consumer-loan",
        title: "Consumer Loan",
        desc: "Financing for household appliances and essential consumer goods.",
        icon: (
          <svg className="w-11 h-11 shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <path
              d="M5 8H9L12 22H27L30 12H11"
              stroke="#003C92"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M11 12H30L27 22H12L11 12Z" fill="#003C92" />
            <rect x="15" y="15" width="10" height="2" rx="1" fill="#FFFFFF" />
            <circle cx="14" cy="27.5" r="3" fill="#F0DB3F" />
            <circle cx="25" cy="27.5" r="3" fill="#F0DB3F" />
          </svg>
        ),
      },
      {
        id: "loan-against-fdr",
        title: "Loan Against FDR",
        desc: "Quick liquidity backed by your Fixed Deposit Receipt.",
        icon: (
          <svg className="w-11 h-11 shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <path d="M15 7H23L21 11H17L15 7Z" fill="#F0DB3F" />
            <path
              d="M13 15C13 12.5 15.5 11 19 11C22.5 11 25 12.5 25 15C25 18.5 26 21 22 22.5H16C12 21 13 18.5 13 15Z"
              fill="#F0DB3F"
            />
            <path
              d="M19 13.5V19.5M20.8 14.8C20.8 14.2 20 13.8 19 13.8C18 13.8 17.3 14.2 17.3 14.9C17.3 16.2 20.8 15.8 20.8 17.3C20.8 18 20 18.5 19 18.5C18 18.5 17.2 18 17.2 17.4"
              stroke="#08213E"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M6 24H15L21 25.5H27C28.1 25.5 29 26.4 29 27.5C29 28.6 28.1 29.5 27 29.5H14L8 27.5H6V24Z"
              fill="#003C92"
            />
          </svg>
        ),
      },
      {
        id: "loan-against-dps",
        title: "Loan Against DPS",
        desc: "Borrow against your active Deposit Pension Scheme savings.",
        icon: (
          <svg className="w-11 h-11 shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <circle cx="20" cy="13" r="7" fill="#F0DB3F" />
            <path
              d="M20 9V17M22 10.8C22 10.1 21.1 9.7 20 9.7C18.9 9.7 18.1 10.2 18.1 11C18.1 12.6 22.1 12.1 22.1 14C22.1 14.9 21.2 15.5 20 15.5C18.8 15.5 17.9 14.9 17.9 14.2"
              stroke="#08213E"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M6 23H15L21 24.5H27C28.1 24.5 29 25.4 29 26.5C29 27.6 28.1 28.5 27 28.5H14L8 26.5H6V23Z"
              fill="#003C92"
            />
          </svg>
        ),
      },
    ],
  },
  {
    id: "home",
    title: "Home & Property",
    subtitle:
      "Long-term financing for purchasing flats, constructing homes, or renovating residential property.",
    items: [
      {
        id: "home-loan",
        title: "Home Loan",
        desc: "Purchase a ready apartment or residential house.",
        icon: (
          <svg className="w-11 h-11 shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <path d="M5 17L18 6L31 17H27V30H9V17H5Z" fill="#003C92" />
            <rect x="15" y="20" width="6" height="10" rx="1" fill="#F0DB3F" />
            <rect x="11" y="14" width="4" height="4" rx="0.5" fill="#FFFFFF" />
            <rect x="21" y="14" width="4" height="4" rx="0.5" fill="#FFFFFF" />
          </svg>
        ),
      },
      {
        id: "apartment-purchase-loan",
        title: "Apartment Purchase Loan",
        desc: "Structured mortgage financing for urban and semi-urban flats.",
        icon: (
          <svg className="w-11 h-11 shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <rect x="7" y="6" width="15" height="25" rx="1.5" fill="#003C92" />
            <rect x="22" y="13" width="8" height="18" rx="1" fill="#0D52BD" />
            <rect x="10" y="9" width="3" height="3" fill="#F0DB3F" />
            <rect x="16" y="9" width="3" height="3" fill="#FFFFFF" />
            <rect x="10" y="15" width="3" height="3" fill="#FFFFFF" />
            <rect x="16" y="15" width="3" height="3" fill="#F0DB3F" />
            <rect x="12.5" y="24" width="4" height="7" fill="#F0DB3F" />
          </svg>
        ),
      },
      {
        id: "home-construction-loan",
        title: "Home Construction Loan",
        desc: "Stage-wise funding for building a home on your own land.",
        icon: (
          <svg className="w-11 h-11 shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <path d="M6 19L16 10L26 19V30H6V19Z" fill="#003C92" />
            <rect x="13" y="21" width="6" height="9" fill="#FFFFFF" />
            <path d="M22 10L27 5L31 9L26 14L22 10Z" fill="#F0DB3F" />
            <path d="M23 13L18 18" stroke="#08213E" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        id: "home-renovation-loan",
        title: "Home Renovation Loan",
        desc: "Upgrade, expand, or repair an existing residential property.",
        icon: (
          <svg className="w-11 h-11 shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <rect x="6" y="6" width="18" height="9" rx="2" fill="#F0DB3F" />
            <path
              d="M24 10.5H28V16L17 19V22"
              stroke="#003C92"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="14" y="22" width="6" height="10" rx="2" fill="#003C92" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "vehicle",
    title: "Vehicle Finance",
    subtitle:
      "Auto loans and commercial transport financing for individuals and fleet operators.",
    items: [
      {
        id: "car-loan",
        title: "Car Loan",
        desc: "Financing for brand-new or reconditioned private cars.",
        icon: (
          <svg className="w-11 h-11 shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <path d="M7 18L10 11H25L29 18H7Z" fill="#0D52BD" />
            <rect x="4" y="17" width="28" height="8" rx="3" fill="#003C92" />
            <circle cx="11" cy="25.5" r="3.5" fill="#F0DB3F" />
            <circle cx="25" cy="25.5" r="3.5" fill="#F0DB3F" />
            <circle cx="11" cy="25.5" r="1.4" fill="#08213E" />
            <circle cx="25" cy="25.5" r="1.4" fill="#08213E" />
          </svg>
        ),
      },
      {
        id: "motorbike-loan",
        title: "Motorbike Loan",
        desc: "Accessible installment support for personal motorcycles.",
        icon: (
          <svg className="w-11 h-11 shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <circle cx="9.5" cy="25" r="4.5" fill="#F0DB3F" />
            <circle cx="26.5" cy="25" r="4.5" fill="#F0DB3F" />
            <path
              d="M9.5 25L15 16H22L26.5 25M19 16L21 11H25"
              stroke="#003C92"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="9.5" cy="25" r="1.8" fill="#08213E" />
            <circle cx="26.5" cy="25" r="1.8" fill="#08213E" />
          </svg>
        ),
      },
      {
        id: "commercial-vehicle-loan",
        title: "Commercial Vehicle Loan",
        desc: "Funding for pickup vans, trucks, microbuses, and transport units.",
        icon: (
          <svg className="w-11 h-11 shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <rect x="4" y="10" width="19" height="14" rx="2" fill="#003C92" />
            <path d="M23 14H29L32 19V24H23V14Z" fill="#0D52BD" />
            <circle cx="10.5" cy="26" r="3.5" fill="#F0DB3F" />
            <circle cx="26.5" cy="26" r="3.5" fill="#F0DB3F" />
            <circle cx="10.5" cy="26" r="1.4" fill="#08213E" />
            <circle cx="26.5" cy="26" r="1.4" fill="#08213E" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "agri",
    title: "Agriculture & Rural",
    subtitle:
      "Targeted financing for farmers, livestock rearers, and rural agribusinesses.",
    items: [
      {
        id: "agriculture-loan",
        title: "Agriculture Loan",
        desc: "Seasonal crop cultivation, seeds, fertilizer, and irrigation funding.",
        icon: (
          <svg className="w-11 h-11 shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <path d="M18 30V14" stroke="#003C92" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M18 19C12 19 8 15 8 10C13 10 17 13.5 18 19Z" fill="#003C92" />
            <path d="M18 16C24 16 28 12 28 7C23 7 19 10.5 18 16Z" fill="#F0DB3F" />
            <rect x="11" y="29" width="14" height="3" rx="1.5" fill="#0D52BD" />
          </svg>
        ),
      },
      {
        id: "dairy-poultry-loan",
        title: "Dairy & Poultry Loan",
        desc: "Capital for dairy farms, cattle rearing, poultry, and fisheries.",
        icon: (
          <svg className="w-11 h-11 shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <path d="M5 17L18 7L31 17V29H5V17Z" fill="#003C92" />
            <rect x="13" y="19" width="10" height="10" rx="1" fill="#F0DB3F" />
            <path d="M13 19L23 29M23 19L13 29" stroke="#08213E" strokeWidth="1.6" />
          </svg>
        ),
      },
      {
        id: "rural-micro-enterprise-loan",
        title: "Rural Micro-Enterprise Loan",
        desc: "Small-scale rural production, handicrafts, and agro-processing.",
        icon: (
          <svg className="w-11 h-11 shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <rect x="7" y="14" width="15" height="9" rx="2" fill="#003C92" />
            <path d="M18 9H24V16H18V9Z" fill="#0D52BD" />
            <circle cx="11.5" cy="24.5" r="5" fill="#F0DB3F" />
            <circle cx="24.5" cy="25.5" r="3.5" fill="#F0DB3F" />
            <circle cx="11.5" cy="24.5" r="1.8" fill="#08213E" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "expatriate",
    title: "Expatriate & Special",
    subtitle:
      "Dedicated financial support for overseas workers, remittance earners, and NRB families.",
    items: [
      {
        id: "probashi-migration-loan",
        title: "Probashi / Migration Loan",
        desc: "Pre-departure financing for overseas employment and visa costs.",
        icon: (
          <svg className="w-11 h-11 shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <path
              d="M6 19L15 17L21 7L24 7L21 17L29 16L31 13L33 13L31 18L33 23L31 23L29 20L21 19L24 29L21 29L15 19L6 17V19Z"
              fill="#003C92"
            />
            <circle cx="27" cy="9" r="3.5" fill="#F0DB3F" />
          </svg>
        ),
      },
      {
        id: "remittance-backed-loan",
        title: "Remittance-Backed Loan",
        desc: "Home or business credit supported by verified remittance inflows.",
        icon: (
          <svg className="w-11 h-11 shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <circle cx="18" cy="18" r="11" stroke="#003C92" strokeWidth="2.2" />
            <ellipse cx="18" cy="18" rx="5" ry="11" stroke="#003C92" strokeWidth="1.8" />
            <path d="M7 18H29" stroke="#003C92" strokeWidth="1.8" />
            <circle cx="26" cy="25" r="6" fill="#F0DB3F" />
            <path
              d="M26 22V28M23.5 25.5L26 28L28.5 25.5"
              stroke="#08213E"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ),
      },
      {
        id: "credit-card-support",
        title: "Credit Card Support",
        desc: "Guidance on selecting and applying for suitable bank credit cards.",
        icon: (
          <svg className="w-11 h-11 shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <rect x="4" y="9" width="28" height="19" rx="3" fill="#003C92" />
            <rect x="4" y="14" width="28" height="4" fill="#08213E" />
            <rect x="8" y="21" width="7" height="4" rx="1" fill="#F0DB3F" />
            <rect x="19" y="22" width="9" height="2" rx="1" fill="#FFFFFF" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "other",
    title: "Other Banking Services",
    subtitle:
      "Essential non-loan banking assistance for individuals, depositors, and organizations.",
    items: [
      {
        id: "bank-account-opening",
        title: "Bank Account Opening Support",
        desc: "Assistance with savings, current, student, and salary accounts.",
        icon: (
          <svg className="w-11 h-11 shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <path d="M5 13L18 6L31 13H5Z" fill="#003C92" />
            <rect x="8" y="15" width="3.5" height="10" fill="#F0DB3F" />
            <rect x="16.25" y="15" width="3.5" height="10" fill="#003C92" />
            <rect x="24.5" y="15" width="3.5" height="10" fill="#F0DB3F" />
            <rect x="5" y="26" width="26" height="3.5" rx="1" fill="#003C92" />
          </svg>
        ),
      },
      {
        id: "fdr-dps-setup",
        title: "FDR / DPS Setup Support",
        desc: "Help comparing term deposit and monthly savings schemes.",
        icon: (
          <svg className="w-11 h-11 shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <rect x="6" y="13" width="24" height="16" rx="4" fill="#003C92" />
            <circle cx="18" cy="10" r="4" fill="#F0DB3F" />
            <rect x="15" y="16" width="6" height="2" rx="1" fill="#FFFFFF" />
            <circle cx="24" cy="20" r="1.5" fill="#F0DB3F" />
          </svg>
        ),
      },
      {
        id: "islamic-banking-finance",
        title: "Islamic Banking Finance Guidance",
        desc: "Shariah-compliant investment and murabaha financing coordination.",
        icon: (
          <svg className="w-11 h-11 shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <path d="M21 7A11 11 0 1 0 29 25.5A9 9 0 1 1 21 7Z" fill="#003C92" />
            <path
              d="M25 11L26.5 14.5L30 15L27.2 17.5L28 21L25 19L22 21L22.8 17.5L20 15L23.5 14.5L25 11Z"
              fill="#F0DB3F"
            />
          </svg>
        ),
      },
    ],
  },
];

const BN_CATEGORIES: Record<
  string,
  {
    title: string;
    subtitle: string;
    items: Record<string, { title: string; desc: string }>;
  }
> = {
  corporate: {
    title: "কর্পোরেট ও ব্যবসা",
    subtitle:
      "৫০ লক্ষ থেকে ১০০ কোটি+ টাকা পর্যন্ত বৃহৎ কর্পোরেট, শিল্প, সিন্ডিকেট ও এসএমই অর্থায়ন।",
    items: {
      "corporate-loan": {
        title: "কর্পোরেট লোন (Corporate Loan)",
        desc: "বৃহৎ শিল্প, বাণিজ্যিক, প্রকল্প ও সিন্ডিকেট ঋণ (৫০ লক্ষ – ১০০ কোটি+ টাকা)।",
      },
      "sme-business-loan": {
        title: "এসএমই ও বিজনেস লোন",
        desc: "ক্ষুদ্র ও মাঝারি উদ্যোগের সম্প্রসারণ ও সরঞ্জামের জন্য মূলধন।",
      },
      "working-capital-loan": {
        title: "ওয়ার্কিং ক্যাপিটাল লোন",
        desc: "দৈনন্দিন ব্যবসায়িক কার্যক্রম, মজুদ ও সরবরাহ শৃঙ্খলের জন্য তারল্য সহায়তা।",
      },
      "trade-shop-loan": {
        title: "ট্রেড ও শপ লোন",
        desc: "খুচরা দোকান, পাইকার এবং স্থানীয় ব্যবসায়ীদের জন্য ঋণ সহায়তা।",
      },
      "women-entrepreneur-loan": {
        title: "নারী উদ্যোক্তা লোন",
        desc: "সহজ শর্তে নারী নেতৃত্বাধীন ব্যবসার জন্য বিশেষায়িত অর্থায়ন।",
      },
    },
  },
  personal: {
    title: "ব্যক্তিগত ও রিটেইল",
    subtitle:
      "চাকরিজীবী, সাধারণ ব্যক্তি এবং আমানতকারীদের জন্য দৈনন্দিন অর্থায়ন সমাধান।",
    items: {
      "personal-loan": {
        title: "পার্সোনাল লোন",
        desc: "জরুরি ব্যক্তিগত বা পারিবারিক প্রয়োজনে জামানতবিহীন অর্থায়ন।",
      },
      "salary-loan": {
        title: "স্যালারি লোন",
        desc: "নিয়মিত বেতনভুক্ত চাকরিজীবীদের জন্য বিশেষ ঋণ সুবিধা।",
      },
      "professional-loan": {
        title: "প্রফেশনাল লোন",
        desc: "চিকিৎসক, প্রকৌশলী ও পেশাজীবীদের জন্য নিবেদিত ঋণ সহায়তা।",
      },
      "medical-loan": {
        title: "মেডিকেল লোন",
        desc: "পরিকল্পিত বা জরুরি চিকিৎসা ব্যয়ের জন্য আর্থিক সহায়তা।",
      },
      "education-loan": {
        title: "এডুকেশন লোন",
        desc: "উচ্চশিক্ষা, টিউশন ফি এবং একাডেমিক খরচের জন্য সহায়তা।",
      },
      "consumer-loan": {
        title: "কনজিউমার লোন",
        desc: "গৃহস্থালি সামগ্রী ও প্রয়োজনীয় ভোগ্যপণ্য কেনার জন্য অর্থায়ন।",
      },
      "loan-against-fdr": {
        title: "এফডিআর-এর বিপরীতে লোন",
        desc: "আপনার ফিক্সড ডিপোজিট রসিদের বিপরীতে দ্রুত নগদ অর্থায়ন।",
      },
      "loan-against-dps": {
        title: "ডিপিএস-এর বিপরীতে লোন",
        desc: "আপনার চলমান ডিপোজিট পেনশন স্কিম সঞ্চয়ের বিপরীতে ঋণ সুবিধা।",
      },
    },
  },
  home: {
    title: "হোম ও প্রপার্টি",
    subtitle:
      "ফ্ল্যাট কেনা, বাড়ি নির্মাণ বা আবাসিক সম্পত্তি সংস্কারের জন্য দীর্ঘমেয়াদী অর্থায়ন।",
    items: {
      "home-loan": {
        title: "হোম লোন",
        desc: "তৈরি অ্যাপার্টমেন্ট বা আবাসিক বাড়ি কেনার জন্য ঋণ।",
      },
      "apartment-purchase-loan": {
        title: "অ্যাপার্টমেন্ট ক্রয় লোন",
        desc: "অনুমোদিত ডেভেলপার প্রকল্প থেকে ফ্ল্যাট কেনার জন্য অর্থায়ন।",
      },
      "home-construction-loan": {
        title: "বাড়ি নির্মাণ লোন",
        desc: "ধাপে ধাপে আপনার নিজস্ব জমিতে আবাসিক ভবন নির্মাণের জন্য অর্থায়ন।",
      },
      "home-renovation-loan": {
        title: "বাড়ি সংস্কার লোন",
        desc: "বিদ্যমান বাড়ি সম্প্রসারণ, মেরামত বা আধুনিকায়নের জন্য সহায়তা।",
      },
    },
  },
  vehicle: {
    title: "যানবাহন অর্থায়ন",
    subtitle:
      "ব্যক্তিগত গাড়ি, মোটরসাইকেল এবং বাণিজ্যিক পরিবহন যানের জন্য সহজ অর্থায়ন।",
    items: {
      "car-loan": {
        title: "কার লোন",
        desc: "নতুন বা রিকন্ডিশন্ড ব্যক্তিগত গাড়ি কেনার জন্য অটো ফাইন্যান্সিং।",
      },
      "motorbike-loan": {
        title: "মোটরবাইক লোন",
        desc: "দৈনন্দিন যাতায়াতের মোটরসাইকেলের জন্য সহজ কিস্তি সুবিধা।",
      },
      "commercial-vehicle-loan": {
        title: "বাণিজ্যিক যানবাহন লোন",
        desc: "পিকআপ, ভ্যান এবং পণ্য পরিবহন বহরের জন্য অর্থায়ন।",
      },
    },
  },
  agri: {
    title: "কৃষি ও গ্রামীণ",
    subtitle:
      "ফসল উৎপাদন, খামার ও গ্রামীণ ক্ষুদ্র উদ্যোগের জন্য মৌসুম-বান্ধব অর্থায়ন।",
    items: {
      "agriculture-loan": {
        title: "কৃষি লোন",
        desc: "ফসল চাষ, বীজ, সার ও সেচ ব্যবস্থার জন্য ঋণ সহায়তা।",
      },
      "dairy-poultry-loan": {
        title: "ডেইরি, পোল্ট্রি ও মৎস্য লোন",
        desc: "গবাদিপশু, হাঁস-মুরগি পালন ও মাছ চাষের জন্য অর্থায়ন।",
      },
      "rural-micro-enterprise-loan": {
        title: "গ্রামীণ ক্ষুদ্র উদ্যোগ লোন",
        desc: "স্থানীয় গ্রামীণ কারিগর, প্রক্রিয়াকরণ ও অকৃষি উদ্যোগের জন্য সহায়তা।",
      },
    },
  },
  expatriate: {
    title: "প্রবাসী ও বিশেষ",
    subtitle:
      "বিদেশগামী কর্মী, প্রবাসী ও তাদের পরিবারের জন্য নিবেদিত ব্যাংকিং সুবিধা।",
    items: {
      "probashi-migration-loan": {
        title: "প্রবাসী / অভিবাসন লোন",
        desc: "বৈধ বিদেশ কর্মসংস্থান ও অভিবাসন ব্যয়ের জন্য ঋণ সহায়তা।",
      },
      "remittance-backed-loan": {
        title: "রেমিট্যান্স-ভিত্তিক লোন",
        desc: "নিয়মিত বৈদেশিক রেমিট্যান্স প্রবাহের বিপরীতে পরিবার ও বিনিয়োগ ঋণ।",
      },
      "credit-card-support": {
        title: "ক্রেডিট কার্ড সহায়তা",
        desc: "আয়ের যোগ্যতা ও নথিপত্রের ভিত্তিতে ব্যাংক ক্রেডিট কার্ড প্রসেসিং সহায়তা।",
      },
    },
  },
  other: {
    title: "অন্যান্য ব্যাংকিং সেবা",
    subtitle:
      "শুরু থেকে প্রাত্যহিক ব্যাংক হিসাব, সঞ্চয় এবং শরীয়াহ-সম্মত অর্থায়ন নির্দেশনা।",
    items: {
      "bank-account-opening": {
        title: "ব্যাংক হিসাব খোলার সহায়তা",
        desc: "ব্যক্তিগত সঞ্চয়, চলতি বা ব্যবসায়ী ব্যাংক হিসাব খোলার নির্দেশনা।",
      },
      "fdr-dps-setup": {
        title: "এফডিআর ও ডিপিএস সেটআপ সহায়তা",
        desc: "মেয়াদী আমানত এবং মাসিক সঞ্চয় স্কিম খোলার জন্য পরামর্শ।",
      },
      "islamic-banking-finance": {
        title: "ইসলামী ব্যাংকিং ও শরীয়াহ ফাইন্যান্স",
        desc: "বাই-মুরাবাহা, হায়ার পারচেজ শিরকাতুল মিল্ক (HPSM) এবং শরীয়াহ-সম্মত সুবিধা।",
      },
    },
  },
};

function toBanglaDigits(value: number | string): string {
  const digits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(value).replace(/\d/g, (d) => digits[Number(d)]);
}

export function LoanDirectorySection() {
  const { language } = useLanguage();
  const isBn = language === "BN";
  const [activeTabId, setActiveTabId] = useState<string>("corporate");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeCategory =
    LOAN_CATEGORIES.find((cat) => cat.id === activeTabId) ?? LOAN_CATEGORIES[0];

  const selectCategory = (catId: string, index: number) => {
    setActiveTabId(catId);
    tabRefs.current[index]?.scrollIntoView({
      block: "nearest",
      inline: "nearest",
    });
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = LOAN_CATEGORIES.length;
    let nextIndex: number | null = null;
    if (e.key === "ArrowRight") nextIndex = (index + 1) % count;
    else if (e.key === "ArrowLeft") nextIndex = (index - 1 + count) % count;
    else if (e.key === "Home") nextIndex = 0;
    else if (e.key === "End") nextIndex = count - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      const nextCat = LOAN_CATEGORIES[nextIndex];
      selectCategory(nextCat.id, nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const activeBn = BN_CATEGORIES[activeCategory.id];
  const activeTitle = isBn && activeBn ? activeBn.title : activeCategory.title;
  const activeSubtitle =
    isBn && activeBn ? activeBn.subtitle : activeCategory.subtitle;

  return (
    <section
      id="loan-directory"
      className="bg-light-surface-container-lowest py-section-sm lg:py-section-lg border-b border-light-outline-variant"
    >
      <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-gutter-lg">
        {/* Section Heading */}
        <div className="flex flex-col gap-2 max-w-2xl">
          <span
            data-design-text-token="label-md"
            className="font-label text-label-md uppercase tracking-wider text-light-primary"
          >
            {isBn ? "লোন ও ব্যাংকিং ডিরেক্টরি" : "Loan & Banking Directory"}
          </span>
          <h2
            data-design-text-token="headline-lg"
            className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance"
          >
            {isBn
              ? "ব্যাংকিং ও লোনের ধরনসমূহ দেখুন"
              : "Explore Banking & Loan Categories"}
          </h2>
          <p
            data-design-text-token="body-md"
            className="font-body text-body-md text-light-on-surface-variant text-pretty"
          >
            {isBn
              ? "সাজানো ও স্পষ্ট ফরম্যাটে উপলব্ধ লোনের ধরন দেখতে নিচে থেকে একটি ক্যাটাগরি নির্বাচন করুন।"
              : "Select a category below to view available loan types in a clear, organized format."}
          </p>
        </div>

        {/* Priority Flagship Highlight: Corporate & Large-Scale Loans */}
        <div className="rounded-2xl bg-light-primary text-white p-6 sm:p-8 border-2 border-gold/60 shadow-lg flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[4px] bg-gold text-navy font-label text-xs font-extrabold uppercase tracking-wider">
                <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
                {isBn ? "কর্পোরেট ও শিল্প অর্থায়ন" : "Corporate & Industrial Finance"}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[4px] bg-white/15 border border-white/25 text-gold font-mono text-xs font-bold">
                {isBn ? "৫০ লক্ষ – ১০০ কোটি+ টাকা" : "BDT 50 Lakh – 100 Crore+"}
              </span>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0 mt-0.5">
                <Building2 className="w-6 h-6 text-gold" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-headline text-xl sm:text-2xl font-bold text-white leading-snug">
                  {isBn
                    ? "কর্পোরেট ও বৃহৎ পরিসরের ব্যাংক ঋণ সহায়তা"
                    : "Corporate & Large-Scale Bank Loan Advisory"}
                </h3>
                <p className="font-body text-sm sm:text-base text-blue-100 mt-1.5 leading-relaxed">
                  {isBn
                    ? "বৃহৎ শিল্প কারখানা, প্রজেক্ট ফাইন্যান্স, সিন্ডিকেট লোন, ওয়ার্কিং ক্যাপিটাল (CC/OD) এবং আমদানি-রপ্তানি ট্রেড ফাইন্যান্স (LC/EDF)-এর জন্য ৫০ লক্ষ থেকে ১০০ কোটি+ টাকা পর্যন্ত পূর্ণাঙ্গ ব্যাংকিং সমন্বয় ও প্রজেক্ট প্রোফাইল প্রস্তুতি।"
                    : "End-to-end banking coordination and Project Profile (PP) structuring for large factories, Term & Project Finance, Syndicated Multi-Bank Loans, Working Capital (CC/OD), and Trade Finance (LC/EDF) from BDT 50 Lakh to 100 Crore+."}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
            <Link
              href="/finance/corporate-loan"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[4px] bg-gold text-navy font-label text-sm font-extrabold shadow-md hover:bg-white transition-colors"
            >
              <span>{isBn ? "কর্পোরেট লোন বিস্তারিত দেখুন" : "Explore Corporate Loan"}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
            <span className="text-xs text-blue-100/90 text-center lg:text-right font-body">
              {isBn
                ? "একক ব্যাংক ও মাল্টি-ব্যাংক সিন্ডিকেশন সহায়তা"
                : "Single-bank & multi-bank syndication support"}
            </span>
          </div>
        </div>

        {/* Pill Tab Strip */}
        <div
          id="directory-tabs"
          data-component-id="tabs-horizontal"
          data-component-type="tabs"
          data-component-variant="horizontal"
          className="flex flex-col gap-gutter-lg"
        >
          <div
            role="tablist"
            aria-label={
              isBn ? "ব্যাংকিং ও লোনের ক্যাটাগরি" : "Banking and loan categories"
            }
            className="flex flex-wrap items-center gap-2 sm:gap-2.5"
          >
            {LOAN_CATEGORIES.map((category, index) => {
              const isSelected = category.id === activeCategory.id;
              const catTitle =
                isBn && BN_CATEGORIES[category.id]
                  ? BN_CATEGORIES[category.id].title
                  : category.title;
              return (
                <button
                  key={category.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`dir-tab-${category.id}`}
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => selectCategory(category.id, index)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`cat-tab relative inline-flex items-center justify-center px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-[4px] border font-label text-sm sm:text-label-lg transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 ${
                    isSelected
                      ? "bg-light-primary text-light-on-primary border-light-primary shadow-sm after:content-[''] after:absolute after:inset-x-4 after:bottom-1 after:border-b-2 after:border-current after:opacity-70"
                      : "bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary hover:text-light-on-surface"
                  }`}
                >
                  {catTitle}
                </button>
              );
            })}
          </div>

          {/* Active Category Panel */}
          <div
            role="tabpanel"
            id={`dir-panel-${activeCategory.id}`}
            aria-labelledby={`dir-tab-${activeCategory.id}`}
            tabIndex={0}
            className="flex flex-col gap-gutter-md focus-visible:outline-none"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 pb-2">
              <div className="min-w-0">
                <h3
                  data-design-text-token="headline-md"
                  className="font-headline text-headline-md text-light-on-surface"
                >
                  {activeTitle}
                </h3>
                <p
                  data-design-text-token="body-md"
                  className="font-body text-body-md text-light-on-surface-variant"
                >
                  {activeSubtitle}
                </p>
              </div>
              <span
                data-component-id="badge-numeric"
                data-component-type="badge"
                data-component-variant="numeric"
                role="status"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-light-surface-container-lowest text-light-primary border border-light-primary font-mono text-label-sm shrink-0"
              >
                {isBn
                  ? `${toBanglaDigits(activeCategory.items.length)}টি সেবা`
                  : `${activeCategory.items.length} Services`}
              </span>
            </div>

            {/* Pictorial Icon-First 4-Column Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-gutter-md items-stretch">
              {activeCategory.items.map((item) => {
                const bnItem = activeBn?.items[item.id];
                const itemTitle = isBn && bnItem ? bnItem.title : item.title;
                const itemDesc = isBn && bnItem ? bnItem.desc : item.desc;
                const detailSlug = FINANCE_LOAN_MAP[item.id] ? item.id : null;
                const cardBody = (
                  <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-3.5 sm:gap-4 shadow-sm hover:border-light-primary transition-colors duration-state-change">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        {item.icon}
                        <h4
                          data-design-text-token="title-md"
                          className="font-title text-title-md text-light-on-surface leading-snug"
                        >
                          {itemTitle}
                        </h4>
                      </div>
                      <span
                        className="w-7 h-7 rounded-full bg-light-primary-soft text-light-primary flex items-center justify-center shrink-0"
                        aria-hidden="true"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                    <p
                      data-design-text-token="body-sm"
                      className="font-body text-body-sm text-light-on-surface-variant"
                    >
                      {itemDesc}
                    </p>
                  </article>
                );

                return detailSlug ? (
                  <Link
                    key={item.id}
                    href={`/finance/${detailSlug}`}
                    className="block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
                  >
                    {cardBody}
                  </Link>
                ) : (
                  <div key={item.id} className="h-full">
                    {cardBody}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Note Footer */}
        <div className="flex items-start gap-2.5 bg-light-surface-container-low border border-light-outline-variant rounded-md p-4">
          <Info
            className="w-5 h-5 text-light-primary shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p
            data-design-text-token="body-sm"
            className="font-body text-body-sm text-light-on-surface-variant"
          >
            {isBn ? (
              <>
                <strong className="text-light-on-surface">বিশেষ দ্রষ্টব্য:</strong>{" "}
                সকল লোন পণ্য প্রতিটি ব্যাংকে উপলব্ধ নয়। চূড়ান্ত যোগ্যতা,
                সুদ/মুনাফার হার, ঋণের সীমা এবং শর্তাবলি প্রতিটি ব্যাংকের নিজস্ব
                নীতিমালা অনুযায়ী নির্ধারিত হয়।
              </>
            ) : (
              <>
                <strong className="text-light-on-surface">Note:</strong> All loan
                products are not available at every bank. Final eligibility,
                interest/profit rates, loan limits, and terms are determined by each
                bank&#39;s own policy.
              </>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
