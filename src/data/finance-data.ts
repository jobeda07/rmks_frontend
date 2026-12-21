export interface FinanceLoanItem {
  name: string;
  tag?: string;
  description: string;
}

export interface FinanceLoanCategory {
  id: string;
  label: string;
  summary: string;
  items: FinanceLoanItem[];
}

export interface FinanceDocumentGroup {
  id: string;
  label: string;
  documents: string[];
  note: string;
}

export interface FinanceStep {
  number: string;
  title: string;
  description: string;
}

export interface FinancePromiseItem {
  title: string;
  description: string;
}

export interface FinancePageContent {
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    highlights: string[];
    primaryCtaLabel: string;
    primaryCtaHref: string;
    phoneLabel: string;
    phoneNumber: string;
  };
  stepsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: FinanceStep[];
  };
  loansSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    disclaimer: string;
    categories: FinanceLoanCategory[];
  };
  documentsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    groups: FinanceDocumentGroup[];
  };
  trustSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FinancePromiseItem[];
  };
  ctaSection: {
    eyebrow: string;
    quote: string;
    description: string;
    reference: string;
    ctaLabel: string;
    ctaHref: string;
    phoneLabel: string;
    phoneNumber: string;
  };
}

export const financeContentEn: FinancePageContent = {
  hero: {
    eyebrow: "All Bank Support Service",
    title: "Banking & Loan Support Services",
    description:
      "Clear guidance on bank loans and financial services for individuals, salaried employees, entrepreneurs, farmers, and expatriates — from eligibility checks to document preparation.",
    highlights: [
      "Right Loan Matching",
      "Document Preparation",
      "Transparent Bank Coordination",
    ],
    primaryCtaLabel: "Contact Banking Desk",
    primaryCtaHref: "/contact-us",
    phoneLabel: "Call Support",
    phoneNumber: "01704188000",
  },
  stepsSection: {
    eyebrow: "How It Works",
    title: "Simple 4-Step Loan Guidance",
    subtitle:
      "We simplify the bank application journey so you know what fits your needs before visiting a branch.",
    steps: [
      {
        number: "01",
        title: "Assess Your Need",
        description:
          "Share your loan purpose, income profile, and repayment capacity with our banking desk.",
      },
      {
        number: "02",
        title: "Match the Right Bank",
        description:
          "We help you understand suitable loan products across different banks based on your eligibility.",
      },
      {
        number: "03",
        title: "Prepare Your File",
        description:
          "Organize NID, income proof, bank statements, and property or business papers accurately.",
      },
      {
        number: "04",
        title: "Coordinate & Follow Up",
        description:
          "With your consent, we coordinate with authorized bank officers and follow up on your file.",
      },
    ],
  },
  loansSection: {
    eyebrow: "Loan & Banking Directory",
    title: "Explore Banking & Loan Categories",
    subtitle:
      "Select a category below to view available loan types in a clear, organized format.",
    disclaimer:
      "Note: All loan products are not available at every bank. Final eligibility, interest/profit rates, loan limits, and terms are determined by each bank's own policy.",
    categories: [
      {
        id: "personal",
        label: "Personal & Retail",
        summary:
          "Everyday financing solutions for salaried professionals, individuals, and deposit holders.",
        items: [
          {
            name: "Personal Loan",
            description: "Unsecured financing for urgent personal or family needs.",
          },
          {
            name: "Salary Loan",
            description: "Tailored loan facility for regular salaried employees.",
          },
          {
            name: "Professional Loan",
            description: "Dedicated credit support for doctors, engineers, and professionals.",
          },
          {
            name: "Medical Loan",
            description: "Financial assistance for planned or emergency healthcare expenses.",
          },
          {
            name: "Education Loan",
            description: "Support for higher studies, tuition, and academic expenses.",
          },
          {
            name: "Consumer Loan",
            description: "Financing for household appliances and essential consumer goods.",
          },
          {
            name: "Loan Against FDR",
            description: "Quick liquidity backed by your Fixed Deposit Receipt.",
          },
          {
            name: "Loan Against DPS",
            description: "Borrow against your active Deposit Pension Scheme savings.",
          },
        ],
      },
      {
        id: "home",
        label: "Home & Property",
        summary:
          "Long-term property financing for building, buying, or renovating your home or commercial space.",
        items: [
          {
            name: "Home Loan",
            description: "Financing for constructing a residential house on your land.",
          },
          {
            name: "Flat Purchase Loan",
            description: "Support for buying a ready or under-construction apartment.",
          },
          {
            name: "Home Renovation Loan",
            description: "Funds for repairing, extending, or upgrading an existing home.",
          },
          {
            name: "Land Purchase Loan",
            description: "Credit support for acquiring residential or development land.",
          },
          {
            name: "Commercial Building Loan",
            description: "Financing for constructing or purchasing commercial property.",
          },
        ],
      },
      {
        id: "vehicle",
        label: "Vehicle Finance",
        summary:
          "Structured auto and transport financing for personal mobility and commercial fleets.",
        items: [
          {
            name: "Car Loan",
            description: "Financing for purchasing a new or reconditioned private car.",
          },
          {
            name: "Motorcycle Loan",
            description: "Accessible installment support for two-wheelers.",
          },
          {
            name: "Commercial Vehicle Loan",
            description: "Loans for trucks, pickups, and business transport vehicles.",
          },
          {
            name: "Transport Finance",
            description: "Sector-specific financing for fleet and transport operators.",
          },
        ],
      },
      {
        id: "sme",
        label: "SME & Business",
        summary:
          "Growth capital, working capital, and enterprise loans for new and established businesses.",
        items: [
          {
            name: "SME Loan",
            description: "Financing tailored for small and medium enterprises.",
          },
          {
            name: "CMSME Loan",
            description: "Support for cottage, micro, small, and medium entrepreneurs.",
          },
          {
            name: "Small Business Loan",
            description: "Accessible credit for shopkeepers and local traders.",
          },
          {
            name: "Startup Loan",
            description: "Initial capital guidance for new entrepreneurs and ventures.",
          },
          {
            name: "Working Capital Loan",
            description: "Short-term funds to manage inventory and daily operations.",
          },
          {
            name: "Term Loan",
            description: "Fixed-tenure financing for business expansion and machinery.",
          },
          {
            name: "Women Entrepreneur Loan",
            description: "Dedicated credit facilities empowering women-led businesses.",
          },
          {
            name: "Industrial Loan",
            description: "Large-scale project and manufacturing sector financing.",
          },
          {
            name: "Commercial Loan",
            description: "General credit lines for established commercial enterprises.",
          },
        ],
      },
      {
        id: "agriculture",
        label: "Agriculture & Rural",
        summary:
          "Seasonal and project-based financing for farmers, livestock, fisheries, and agri-machinery.",
        items: [
          {
            name: "Agriculture Loan",
            description: "Crop cultivation and seasonal farming support.",
          },
          {
            name: "Fisheries Loan",
            description: "Capital for fish farming, hatcheries, and aquaculture.",
          },
          {
            name: "Dairy Farm Loan",
            description: "Financing for dairy cattle and milk production farms.",
          },
          {
            name: "Poultry Loan",
            description: "Support for layer, broiler, and poultry farm operations.",
          },
          {
            name: "Livestock Loan",
            description: "Credit for cattle rearing and livestock development.",
          },
          {
            name: "Agricultural Machinery Loan",
            description: "Financing for tractors, harvesters, and modern farm tools.",
          },
        ],
      },
      {
        id: "expatriate",
        label: "Expatriate & Special",
        summary:
          "Dedicated financial services for overseas workers, NRBs, green projects, and trade.",
        items: [
          {
            name: "Expatriate Loan",
            description: "Financial support tailored for Bangladeshi expatriates.",
          },
          {
            name: "Foreign Employment Loan",
            description: "Pre-departure financing for verified overseas job seekers.",
          },
          {
            name: "NRB Home Loan",
            description: "Home construction and flat loans for Non-Resident Bangladeshis.",
          },
          {
            name: "Green Finance",
            description: "Eco-friendly, solar, and sustainable project financing.",
          },
          {
            name: "Export Finance",
            description: "Pre-shipment and post-shipment credit for exporters.",
          },
          {
            name: "Import Finance",
            description: "Financing solutions for raw material and goods importation.",
          },
        ],
      },
      {
        id: "other",
        label: "Other Banking Services",
        summary:
          "Non-loan and trade banking instruments to support daily cashflow and commercial transactions.",
        items: [
          {
            name: "Credit Card",
            description: "Revolving credit facility for retail and travel payments.",
          },
          {
            name: "Overdraft (OD)",
            description: "Flexible credit limit linked to your current business account.",
          },
          {
            name: "Secured Overdraft (SOD)",
            description: "Overdraft facility backed by deposits or approved collateral.",
          },
          {
            name: "Letter of Credit (LC)",
            description: "Bank payment assurance for domestic and international trade.",
          },
          {
            name: "Bank Guarantee",
            description: "Performance and bid guarantees for contracts and tenders.",
          },
          {
            name: "Trade Finance",
            description: "End-to-end import and export financing facilities.",
          },
        ],
      },
    ],
  },
  documentsSection: {
    eyebrow: "Document Checklist",
    title: "Basic Documents You Will Need",
    subtitle:
      "Select a loan type to see the standard documents required before submitting an application.",
    groups: [
      {
        id: "personal",
        label: "Personal & Salary Loan",
        documents: [
          "National ID Card (NID)",
          "Passport-size photographs",
          "Employment ID Card",
          "Salary Certificate & recent pay slips",
          "6–12 months Bank Statement (per bank requirement)",
          "Proof of current address",
        ],
        note: "Additional documents may be required depending on each bank's internal checklist.",
      },
      {
        id: "home",
        label: "Home Loan",
        documents: [
          "National ID Card (NID)",
          "Proof of income",
          "Bank Statement",
          "Land Deed (Dalil)",
          "Khatian & Mutation (Namjari) papers",
          "Land Development Tax receipt",
          "Approved building plan & related property documents",
        ],
        note: "Property valuation and legal vetting depend on the financing bank's requirements.",
      },
      {
        id: "sme",
        label: "SME & Business Loan",
        documents: [
          "National ID Card (NID)",
          "Valid Trade License",
          "Proof of business address",
          "Business Bank Statement",
          "Business income & expense records",
          "TIN Certificate & VAT/BIN (where applicable)",
          "Collateral documents (as required)",
        ],
        note: "Banks may request financial statements or stock reports for higher loan limits.",
      },
      {
        id: "car",
        label: "Car Loan",
        documents: [
          "National ID Card (NID)",
          "Proof of income",
          "Bank Statement",
          "Vehicle quotation from seller/showroom",
          "Other supporting documents requested by the bank",
        ],
        note: "Vehicle registration and comprehensive insurance terms apply per bank policy.",
      },
      {
        id: "agriculture",
        label: "Agriculture Loan",
        documents: [
          "National ID Card (NID)",
          "Farming or agro-project details",
          "Proof of land or cultivation activity",
          "Income information",
          "Bank Statement",
        ],
        note: "Seasonal crop or farm verification may be conducted by the lending bank.",
      },
      {
        id: "expatriate",
        label: "Expatriate Loan",
        documents: [
          "National ID Card (NID)",
          "Valid Passport",
          "Proof of overseas employment",
          "Remittance records",
          "Bank Statement",
        ],
        note: "A local co-applicant or nominee may be required by the respective bank.",
      },
    ],
  },
  trustSection: {
    eyebrow: "Transparency & Ethics",
    title: "Our Commitment to Safe Banking Support",
    subtitle:
      "RMKS operates with strict ethical safeguards to protect every applicant's rights, privacy, and finances.",
    items: [
      {
        title: "No False Approval Guarantees",
        description:
          "We assist with information and file preparation, but loan approval decisions rest strictly with the respective bank.",
      },
      {
        title: "Zero Personal Fees for Approval",
        description:
          "No RMKS officer is permitted to accept personal money in the name of securing loan approval.",
      },
      {
        title: "Strict Document Confidentiality",
        description:
          "Your NID, bank statements, and financial records are handled with complete privacy and care.",
      },
      {
        title: "Authentic Information Only",
        description:
          "We never support forged documents or inaccurate disclosures, ensuring full compliance with banking laws.",
      },
    ],
  },
  ctaSection: {
    eyebrow: "RMKS Banking Support Desk",
    quote:
      "Our commitment in serving humanity: transparency and cooperation in banking services.",
    description:
      "Need help choosing the right bank loan or preparing your application file? Reach out to our trained banking coordinators.",
    reference: "Ref: RMKS/BS/2026/001 — Rupali Human Welfare Society (RMKS)",
    ctaLabel: "Submit an Inquiry",
    ctaHref: "/contact-us",
    phoneLabel: "Direct Helpline",
    phoneNumber: "01704188000",
  },
};

export const financeContentBn: FinancePageContent = {
  hero: {
    eyebrow: "All Bank Support Service",
    title: "ব্যাংকিং ও ঋণ সহায়তা সেবা",
    description:
      "সাধারণ মানুষ, চাকরিজীবী, ব্যবসায়ী, নতুন উদ্যোক্তা, কৃষক ও প্রবাসীদের জন্য বিভিন্ন ব্যাংকের ঋণসেবা সম্পর্কে সঠিক তথ্য, প্রাথমিক যোগ্যতা যাচাই এবং কাগজপত্র প্রস্তুতে পেশাদার সহযোগিতা।",
    highlights: [
      "সঠিক ঋণ পণ্য নির্বাচন",
      "কাগজপত্র ও ফাইল প্রস্তুতি",
      "স্বচ্ছ ব্যাংকিং সমন্বয়",
    ],
    primaryCtaLabel: "ব্যাংকিং ডেস্কে যোগাযোগ করুন",
    primaryCtaHref: "/contact-us",
    phoneLabel: "সরাসরি কল করুন",
    phoneNumber: "01704188000",
  },
  stepsSection: {
    eyebrow: "কার্যপদ্ধতি",
    title: "সহজ ৪টি ধাপে ঋণ সহায়তা",
    subtitle:
      "ব্যাংকে আবেদন করার আগে আপনার প্রয়োজন ও যোগ্যতা অনুযায়ী পুরো প্রক্রিয়াটি সহজভাবে সাজিয়ে দিই।",
    steps: [
      {
        number: "০১",
        title: "প্রয়োজন ও সক্ষমতা যাচাই",
        description:
          "আপনার ঋণের উদ্দেশ্য, আয়ের উৎস ও আর্থিক সক্ষমতা সম্পর্কে প্রাথমিক আলোচনা।",
      },
      {
        number: "০২",
        title: "উপযুক্ত ব্যাংক ও ঋণ নির্বাচন",
        description:
          "আপনার প্রোফাইল অনুযায়ী বিভিন্ন ব্যাংকের উপযুক্ত ঋণসেবা সম্পর্কে স্পষ্ট ধারণা প্রদান।",
      },
      {
        number: "০৩",
        title: "কাগজপত্র ও ফাইল প্রস্তুত",
        description:
          "জাতীয় পরিচয়পত্র, আয়ের প্রমাণ, ব্যাংক স্টেটমেন্ট ও প্রয়োজনীয় নথি সঠিকভাবে গুছিয়ে নেওয়া।",
      },
      {
        number: "০৪",
        title: "ব্যাংকের সাথে সমন্বয় ও ফলোআপ",
        description:
          "আপনার অনুমতি নিয়ে সংশ্লিষ্ট ব্যাংকের অনুমোদিত কর্মকর্তার সাথে আবেদন ও ফলোআপে সহযোগিতা।",
      },
    ],
  },
  loansSection: {
    eyebrow: "ব্যাংকিং ঋণসেবার তালিকা",
    title: "বিভিন্ন ক্যাটাগরির ঋণ ও আর্থিক সেবা",
    subtitle:
      "তালিকা অগোছালো না রেখে সহজে দেখার জন্য নিচের যেকোনো ক্যাটাগরি নির্বাচন করুন।",
    disclaimer:
      "বিশেষ দ্রষ্টব্য: সব ব্যাংকে সব ঋণসেবা পাওয়া যায় না। ব্যাংকের নিজস্ব নীতিমালা, যোগ্যতা, সুদ বা মুনাফার হার, ঋণের পরিমাণ ও শর্ত অনুযায়ী সুবিধা নির্ধারিত হবে।",
    categories: [
      {
        id: "personal",
        label: "ব্যক্তিগত ও রিটেইল",
        summary:
          "চাকরিজীবী, পেশাজীবী এবং ব্যক্তিগত প্রয়োজনে সহজ ব্যাংকিং ঋণ ও সঞ্চয়ভিত্তিক সুবিধা।",
        items: [
          {
            name: "Personal Loan — ব্যক্তিগত ঋণ",
            description: "ব্যক্তিগত বা পারিবারিক জরুরি প্রয়োজনে জামানতবিহীন ঋণ।",
          },
          {
            name: "Salary Loan — বেতনভিত্তিক ঋণ",
            description: "নিয়মিত বেতনভুক্ত চাকরিজীবীদের জন্য বিশেষ ঋণ সুবিধা।",
          },
          {
            name: "Professional Loan — পেশাজীবী ঋণ",
            description: "চিকিৎসক, প্রকৌশলী ও স্বীকৃত পেশাজীবীদের জন্য ঋণ।",
          },
          {
            name: "Medical Loan — চিকিৎসা ঋণ",
            description: "চিকিৎসা ও স্বাস্থ্যসেবা ব্যয়ের জন্য আর্থিক সহায়তা।",
          },
          {
            name: "Education Loan — শিক্ষা ঋণ",
            description: "উচ্চশিক্ষা ও টিউশন ফির জন্য শিক্ষা সহায়তা ঋণ।",
          },
          {
            name: "Consumer Loan — ভোগ্যপণ্য ঋণ",
            description: "প্রয়োজনীয় গৃহস্থালি ও ভোগ্যপণ্য কেনার জন্য ঋণ।",
          },
          {
            name: "Loan Against FDR — এফডিআরের বিপরীতে ঋণ",
            description: "জমাকৃত এফডিআরের বিপরীতে দ্রুত নগদ ঋণ সুবিধা।",
          },
          {
            name: "Loan Against DPS — ডিপিএসের বিপরীতে ঋণ",
            description: "সক্রিয় ডিপিএস সঞ্চয়ের বিপরীতে ঋণ গ্রহণের সুযোগ।",
          },
        ],
      },
      {
        id: "home",
        label: "বাড়ি ও সম্পত্তি",
        summary:
          "বাড়ি নির্মাণ, ফ্ল্যাট ক্রয়, সংস্কার এবং জমি বা বাণিজ্যিক ভবনের জন্য দীর্ঘমেয়াদি ঋণ।",
        items: [
          {
            name: "Home Loan — বাড়ি নির্মাণ ঋণ",
            description: "নিজস্ব জমিতে আবাসিক বাড়ি নির্মাণের জন্য ঋণ।",
          },
          {
            name: "Flat Purchase Loan — ফ্ল্যাট কেনার ঋণ",
            description: "প্রস্তুত বা নির্মাণাধীন ফ্ল্যাট ক্রয়ের জন্য আর্থিক সহায়তা।",
          },
          {
            name: "Home Renovation Loan — বাড়ি সংস্কার ঋণ",
            description: "বিদ্যমান বাড়ি মেরামত বা সম্প্রসারণের জন্য ঋণ।",
          },
          {
            name: "Land Purchase Loan — জমি কেনার ঋণ",
            description: "আবাসিক বা উন্নয়নযোগ্য জমি কেনার জন্য ব্যাংক ঋণ।",
          },
          {
            name: "Commercial Building Loan — বাণিজ্যিক ভবন ঋণ",
            description: "বাণিজ্যিক ভবন নির্মাণ বা ক্রয়ের জন্য অর্থায়ন।",
          },
        ],
      },
      {
        id: "vehicle",
        label: "যানবাহন ঋণ",
        summary:
          "ব্যক্তিগত গাড়ি, মোটরসাইকেল এবং বাণিজ্যিক পরিবহন খাতের জন্য অর্থায়ন সুবিধা।",
        items: [
          {
            name: "Car Loan — গাড়ি কেনার ঋণ",
            description: "নতুন বা রিকন্ডিশন্ড ব্যক্তিগত গাড়ি কেনার ঋণ।",
          },
          {
            name: "Motorcycle Loan — মোটরসাইকেল ঋণ",
            description: "সহজ কিস্তিতে মোটরসাইকেল ক্রয়ের জন্য ঋণ সুবিধা।",
          },
          {
            name: "Commercial Vehicle Loan — বাণিজ্যিক যানবাহন ঋণ",
            description: "ব্যবসায়িক পিকআপ, ট্রাক বা পরিবহন গাড়ির ঋণ।",
          },
          {
            name: "Transport Finance — পরিবহন খাতের অর্থায়ন",
            description: "পরিবহন ব্যবসা ও ফ্লিট পরিচালনার জন্য অর্থায়ন।",
          },
        ],
      },
      {
        id: "sme",
        label: "SME ও ব্যবসা",
        summary:
          "নতুন উদ্যোক্তা, নারী উদ্যোক্তা এবং ক্ষুদ্র ও মাঝারি ব্যবসার প্রসারের জন্য মূলধন সহায়তা।",
        items: [
          {
            name: "SME Loan — ক্ষুদ্র ও মাঝারি ব্যবসায়িক ঋণ",
            description: "ক্ষুদ্র ও মাঝারি প্রতিষ্ঠানের ব্যবসার উন্নয়নে ঋণ।",
          },
          {
            name: "CMSME Loan — কুটির, ক্ষুদ্র ও মাঝারি উদ্যোক্তা ঋণ",
            description: "কুটির ও ক্ষুদ্র উদ্যোক্তাদের জন্য বিশেষ ঋণ সুবিধা।",
          },
          {
            name: "Small Business Loan — ক্ষুদ্র ব্যবসায়িক ঋণ",
            description: "দোকানদার ও স্থানীয় ক্ষুদ্র ব্যবসায়ীদের জন্য ঋণ।",
          },
          {
            name: "Startup Loan — নতুন উদ্যোক্তা ঋণ",
            description: "নতুন ব্যবসায়িক উদ্যোগ শুরু করার জন্য প্রাথমিক মূলধন।",
          },
          {
            name: "Working Capital Loan — চলতি মূলধন ঋণ",
            description: "দৈনন্দিন ব্যবসা ও মালামাল পরিচালনায় চলতি মূলধন।",
          },
          {
            name: "Term Loan — মেয়াদি ব্যবসায়িক ঋণ",
            description: "যন্ত্রপাতি ক্রয় ও ব্যবসা সম্প্রসারণে দীর্ঘমেয়াদি ঋণ।",
          },
          {
            name: "Women Entrepreneur Loan — নারী উদ্যোক্তা ঋণ",
            description: "নারী উদ্যোক্তাদের স্বনির্ভরতার জন্য বিশেষ ঋণ সুবিধা।",
          },
          {
            name: "Industrial Loan — শিল্প ঋণ",
            description: "উৎপাদনমুখী শিল্প ও কারখানা স্থাপনে অর্থায়ন।",
          },
          {
            name: "Commercial Loan — বাণিজ্যিক ঋণ",
            description: "প্রতিষ্ঠিত বাণিজ্যিক প্রতিষ্ঠানের জন্য ঋণ সুবিধা।",
          },
        ],
      },
      {
        id: "agriculture",
        label: "কৃষি ও গ্রামীণ",
        summary:
          "ফসল উৎপাদন, মৎস্য চাষ, পোলট্রি, দুগ্ধ খামার ও আধুনিক কৃষি যন্ত্রপাতির জন্য ঋণ।",
        items: [
          {
            name: "Agriculture Loan — কৃষি ঋণ",
            description: "মৌসুমি ফসল উৎপাদন ও কৃষি কাজের জন্য ঋণ।",
          },
          {
            name: "Fisheries Loan — মৎস্য চাষ ঋণ",
            description: "মাছ চাষ, হ্যাচারি ও মৎস্য খামার পরিচালনার ঋণ।",
          },
          {
            name: "Dairy Farm Loan — দুগ্ধ খামার ঋণ",
            description: "দুগ্ধ খামার স্থাপন ও গবাদিপশু পালনের জন্য অর্থায়ন।",
          },
          {
            name: "Poultry Loan — পোলট্রি ঋণ",
            description: "হাঁস-মুরগি ও পোলট্রি খামার ব্যবস্থাপনায় ঋণ সহায়তা।",
          },
          {
            name: "Livestock Loan — গবাদিপশু পালন ঋণ",
            description: "গবাদিপশু মোটাতাজাকরণ ও খামার সম্প্রসারণ ঋণ।",
          },
          {
            name: "Agricultural Machinery Loan — কৃষি যন্ত্রপাতি ঋণ",
            description: "ট্রাক্টর, হারভেস্টার ও আধুনিক কৃষি যন্ত্র ক্রয়ের ঋণ।",
          },
        ],
      },
      {
        id: "expatriate",
        label: "প্রবাসী ও বিশেষ",
        summary:
          "প্রবাসী কর্মী, বিদেশে কর্মসংস্থান, পরিবেশবান্ধব প্রকল্প এবং আমদানি-রপ্তানি অর্থায়ন।",
        items: [
          {
            name: "Expatriate Loan — প্রবাসী ঋণ",
            description: "বিদেশে কর্মরত প্রবাসীদের জন্য বিশেষ আর্থিক সহায়তা।",
          },
          {
            name: "Foreign Employment Loan — বিদেশে কর্মসংস্থান ঋণ",
            description: "বৈধভাবে বিদেশে যাওয়ার অভিবাসন ব্যয়ের জন্য ঋণ।",
          },
          {
            name: "NRB Home Loan — প্রবাসীদের বাড়ি নির্মাণ ঋণ",
            description: "প্রবাসীদের দেশে বাড়ি বা ফ্ল্যাট নির্মাণে ঋণ সুবিধা।",
          },
          {
            name: "Green Finance — পরিবেশবান্ধব প্রকল্প অর্থায়ন",
            description: "সৌরশক্তি ও পরিবেশবান্ধব প্রকল্পের জন্য অর্থায়ন।",
          },
          {
            name: "Export Finance — রপ্তানি অর্থায়ন",
            description: "রপ্তানিকারক প্রতিষ্ঠানের জন্য শিপমেন্ট পূর্ব ও পরবর্তী ঋণ।",
          },
          {
            name: "Import Finance — আমদানি অর্থায়ন",
            description: "কাঁচামাল ও পণ্য আমদানির জন্য ব্যাংকিং অর্থায়ন।",
          },
        ],
      },
      {
        id: "other",
        label: "অন্যান্য ব্যাংকিং সেবা",
        summary:
          "ব্যবসা ও দৈনন্দিন লেনদেনের জন্য কার্ড, ওভারড্রাফট এবং বাণিজ্যিক ব্যাংকিং সুবিধা।",
        items: [
          {
            name: "Credit Card — ক্রেডিট কার্ড",
            description: "নগদবিহীন কেনাকাটা ও ভ্রমণ সুবিধার জন্য ক্রেডিট কার্ড।",
          },
          {
            name: "Overdraft (OD) — চলতি হিসাবে ঋণসীমা",
            description: "ব্যবসায়িক চলতি হিসাবে প্রয়োজন অনুযায়ী ঋণসীমা সুবিধা।",
          },
          {
            name: "Secured Overdraft (SOD) — জামানতভিত্তিক ঋণসীমা",
            description: "স্থায়ী আমানত বা জামানতের বিপরীতে ওভারড্রাফট সুবিধা।",
          },
          {
            name: "Letter of Credit (LC) — ঋণপত্র",
            description: "আমদানি-রপ্তানি বাণিজ্যে ব্যাংকের পেমেন্ট নিশ্চয়তা।",
          },
          {
            name: "Bank Guarantee — ব্যাংক গ্যারান্টি",
            description: "দরপত্র ও চুক্তি বাস্তবায়নের জন্য ব্যাংক গ্যারান্টি।",
          },
          {
            name: "Trade Finance — আমদানি-রপ্তানি অর্থায়ন",
            description: "আন্তর্জাতিক বাণিজ্যের সম্পূর্ণ অর্থায়ন ও ডকুমেন্টেশন সেবা।",
          },
        ],
      },
    ],
  },
  documentsSection: {
    eyebrow: "প্রাথমিক কাগজপত্রের তালিকা",
    title: "আবেদনের জন্য প্রয়োজনীয় কাগজপত্র",
    subtitle:
      "আপনি যে ঋণটি নিতে আগ্রহী তা নির্বাচন করে প্রাথমিক কাগজপত্রের তালিকা দেখে নিন।",
    groups: [
      {
        id: "personal",
        label: "Personal & Salary Loan",
        documents: [
          "জাতীয় পরিচয়পত্র (NID)",
          "পাসপোর্ট সাইজ ছবি",
          "চাকরির পরিচয়পত্র",
          "বেতন সনদ ও বেতন স্লিপ",
          "৬–১২ মাসের ব্যাংক স্টেটমেন্ট (ব্যাংকের চাহিদা অনুযায়ী)",
          "ঠিকানার প্রমাণ",
        ],
        note: "প্রতিটি ব্যাংকের নিজস্ব চেকলিস্ট অনুযায়ী অতিরিক্ত কাগজপত্র লাগতে পারে।",
      },
      {
        id: "home",
        label: "Home Loan",
        documents: [
          "জাতীয় পরিচয়পত্র (NID)",
          "আয়ের প্রমাণ",
          "ব্যাংক স্টেটমেন্ট",
          "জমির দলিল",
          "খতিয়ান ও নামজারি",
          "ভূমি উন্নয়ন করের রসিদ",
          "অনুমোদিত নকশা ও অন্যান্য সম্পত্তির কাগজপত্র",
        ],
        note: "জমির মূল্যায়ন ও আইনগত যাচাই সংশ্লিষ্ট ব্যাংকের নীতিমালা অনুযায়ী সম্পন্ন হয়।",
      },
      {
        id: "sme",
        label: "SME & Business Loan",
        documents: [
          "জাতীয় পরিচয়পত্র (NID)",
          "ট্রেড লাইসেন্স",
          "ব্যবসার ঠিকানার প্রমাণ",
          "ব্যাংক স্টেটমেন্ট",
          "ব্যবসার আয়-ব্যয়ের হিসাব",
          "TIN ও প্রযোজ্য ক্ষেত্রে VAT/BIN",
          "প্রয়োজন অনুযায়ী জামানতের কাগজপত্র",
        ],
        note: "বড় অঙ্কের ঋণের ক্ষেত্রে ব্যাংক অতিরিক্ত আর্থিক বিবরণী চাইতে পারে।",
      },
      {
        id: "car",
        label: "Car Loan",
        documents: [
          "জাতীয় পরিচয়পত্র (NID)",
          "আয়ের প্রমাণ",
          "ব্যাংক স্টেটমেন্ট",
          "গাড়ির কোটেশন",
          "প্রয়োজনীয় অন্যান্য কাগজপত্র",
        ],
        note: "গাড়ির রেজিস্ট্রেশন ও ইন্স্যুরেন্স সংক্রান্ত শর্ত ব্যাংকের নিয়ম অনুযায়ী প্রযোজ্য।",
      },
      {
        id: "agriculture",
        label: "Agriculture Loan",
        documents: [
          "জাতীয় পরিচয়পত্র (NID)",
          "কৃষি বা খামারের তথ্য",
          "জমি বা চাষাবাদের প্রমাণ",
          "আয়ের তথ্য",
          "ব্যাংক স্টেটমেন্ট",
        ],
        note: "সংশ্লিষ্ট ব্যাংক মাঠ পর্যায়ে খামার বা চাষাবাদ যাচাই করতে পারে।",
      },
      {
        id: "expatriate",
        label: "Expatriate Loan",
        documents: [
          "জাতীয় পরিচয়পত্র (NID)",
          "পাসপোর্ট",
          "বিদেশে চাকরির প্রমাণ",
          "রেমিট্যান্সের তথ্য",
          "ব্যাংক স্টেটমেন্ট",
        ],
        note: "প্রযোজ্য ক্ষেত্রে দেশে অবস্থানরত একজন জামিনদার বা নমিনি প্রয়োজন হতে পারে।",
      },
    ],
  },
  trustSection: {
    eyebrow: "আর্থিক স্বচ্ছতা ও সতর্কতা",
    title: "স্বচ্ছ ও নিরাপদ সেবার নিশ্চয়তা",
    subtitle:
      "গ্রাহকের স্বার্থ ও তথ্যের নিরাপত্তা রক্ষায় রূপালী মানব কল্যাণ সোসাইটি (RMKS) কঠোর নীতিমালা অনুসরণ করে।",
    items: [
      {
        title: "ঋণ অনুমোদনের মিথ্যা নিশ্চয়তা নয়",
        description:
          "আমরা আবেদন প্রস্তুত ও সমন্বয়ে সহায়তা করি; ঋণ অনুমোদনের চূড়ান্ত সিদ্ধান্ত সম্পূর্ণভাবে সংশ্লিষ্ট ব্যাংকের।",
      },
      {
        title: "অনুমোদনের নামে ব্যক্তিগত অর্থ গ্রহণ নিষিদ্ধ",
        description:
          "ঋণ অনুমোদনের নামে কোনো কর্মকর্তা ব্যক্তিগতভাবে কোনো অর্থ গ্রহণ করতে পারবেন না।",
      },
      {
        title: "তথ্যের সর্বোচ্চ গোপনীয়তা",
        description:
          "গ্রাহকের জাতীয় পরিচয়পত্র, ব্যাংক স্টেটমেন্ট ও ব্যক্তিগত কাগজপত্র সম্পূর্ণ গোপন ও সুরক্ষিত রাখা হয়।",
      },
      {
        title: "সঠিক ও বৈধ কাগজপত্র",
        description:
          "ভুয়া কাগজপত্র বা ভুল তথ্য ছাড়াই ব্যাংকের অনুমোদিত নীতিমালা ও প্রচলিত আইন মেনে আবেদন পরিচালনা করা হয়।",
      },
    ],
  },
  ctaSection: {
    eyebrow: "RMKS ব্যাংকিং সাপোর্ট ডেস্ক",
    quote: "“মানবসেবায় আমাদের অঙ্গীকার, ব্যাংকিং সেবায় স্বচ্ছতা ও সহযোগিতা।”",
    description:
      "আপনার প্রয়োজনীয় ঋণ সম্পর্কে জানতে বা আবেদন ফাইল প্রস্তুত করতে আমাদের প্রশিক্ষিত ব্যাংকিং কো-অর্ডিনেটরদের সাথে যোগাযোগ করুন।",
    reference: "স্মারক নং: RMKS/BS/2026/001 — রূপালী মানব কল্যাণ সোসাইটি (RMKS)",
    ctaLabel: "তথ্য ও সহায়তার জন্য আবেদন করুন",
    ctaHref: "/contact-us",
    phoneLabel: "সরাসরি হেল্পলাইন",
    phoneNumber: "01704188000",
  },
};
