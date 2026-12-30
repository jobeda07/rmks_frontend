export interface LoanFaqItem {
  question: string;
  answer: string;
}

export interface LoanStepItem {
  step: string;
  title: string;
  description: string;
}

export interface LoanLocalizedDetail {
  title: string;
  category: string;
  tagline: string;
  summary: string;
  overviewParagraphs: string[];
  keyHighlights: {
    amountRange: string;
    tenure: string;
    processingTime: string;
    collateral: string;
  };
  features: string[];
  eligibility: string[];
  documents: string[];
  processSteps: LoanStepItem[];
  faqs: LoanFaqItem[];
  importantNote: string;
}

export interface FinanceLoanRecord {
  slug: string;
  iconKey: string;
  relatedSlugs: string[];
  en: LoanLocalizedDetail;
  bn: LoanLocalizedDetail;
}

export const FINANCE_LOANS_DATA: FinanceLoanRecord[] = [
  {
    slug: "corporate-loan",
    iconKey: "corporate-loan",
    relatedSlugs: [
      "sme-business-loan",
      "working-capital-loan",
      "commercial-vehicle-loan",
    ],
    en: {
      title: "Corporate Loan",
      category: "Corporate & Large-Scale Finance",
      tagline:
        "High-value commercial, industrial, project, and syndicated financing—from BDT 50 Lakh to BDT 100 Crore+—coordinated across Bangladesh's leading banks.",
      summary:
        "Dedicated advisory, Project Profile (PP) structuring, and multi-bank coordination for large enterprises, factories, exporters, and corporate groups.",
      overviewParagraphs: [
        "Large-scale businesses, manufacturing plants, infrastructure contractors, and corporate groups require substantial capital to fund factory expansion, heavy machinery imports, commercial real estate, and high-volume supply chains. Through RMKS (Rupali Manab Kallyan Society), corporate borrowers gain structured access to big-ticket bank financing—ranging from BDT 50 Lakh up to BDT 100 Crore and beyond through single-bank or syndicated multi-bank facilities.",
        "Our Corporate Finance Advisory Desk works closely with company directors, CFOs, and finance teams to prepare bank-grade Project Profiles (PP), 3-to-5 year financial projections, cash-flow sensitivity models, and audited statement alignments. By packaging your corporate file to meet strict credit committee and Bangladesh Bank compliance standards, we significantly reduce back-and-forth delays during institutional appraisal.",
        "Whether your enterprise needs a long-term Industrial Term Loan, Working Capital / Cash Credit (CC) & Overdraft (OD) limit, Import-Export Trade Finance (LC, LTR, EDF, UPAS), or Bank Guarantee facilities, RMKS coordinates end-to-end across multiple public, private, and Islamic commercial banks to secure competitive terms matched to your scale.",
      ],
      keyHighlights: {
        amountRange: "BDT 50 Lakh – BDT 100 Crore+",
        tenure: "1 – 12 Years (Facility Dependent)",
        processingTime: "45 – 65 Working Days",
        collateral: "Project Assets, Mortgage, LC / Corporate Guarantee",
      },
      features: [
        "Large-ticket financing from BDT 50 Lakh up to BDT 100 Crore+ (including syndicated multi-bank arrangements for mega projects).",
        "Full suite of corporate facilities: Term Loan, Project Finance, CC/OD Working Capital, LC/LTR/EDF Trade Finance, and Bank Guarantees.",
        "Dedicated preparation of bankable Project Profiles (PP), feasibility reports, and cash-flow projections.",
        "Direct coordination with Corporate Banking Divisions across leading commercial banks and NBFIs.",
        "Tailored grace periods and structured repayment schedules aligned with project commissioning and revenue cycles.",
      ],
      eligibility: [
        "Registered Private Limited, Public Limited, Partnership, or large-scale Proprietorship enterprise in Bangladesh.",
        "Minimum 2–3 years of established commercial operations with verifiable turnover and audited financials.",
        "Valid Trade License, RJSC Incorporation / MOA & AOA (for Limited companies), e-TIN, and BIN / VAT registration.",
        "Clean CIB standing for the borrowing entity and all sponsor directors/shareholders.",
        "Viable project economics, collateral/asset coverage, or confirmed export/supply contracts.",
      ],
      documents: [
        "Certificate of Incorporation, Memorandum & Articles of Association (MOA/AOA), and Form XII (for Limited companies).",
        "Board Resolution authorizing the loan facility and designated signatories.",
        "Updated Trade License, e-TIN, VAT/BIN Certificate, and IRC/ERC (if involved in import/export).",
        "Last 3 years Audited Financial Statements and latest 12–24 months company bank statements.",
        "Comprehensive Project Profile (PP), machinery quotations / proforma invoices, and land/building valuation papers.",
        "NID, TIN, and net-worth statements of all sponsor directors/partners and collateral title deeds (CS/SA/RS/BS, Mutation, DCR).",
      ],
      processSteps: [
        {
          step: "01",
          title: "Corporate Requirement & Scale Assessment",
          description:
            "Review your capital expenditure, working capital, or trade finance target (BDT 50 Lakh to 100 Crore+) with our senior corporate advisors.",
        },
        {
          step: "02",
          title: "Project Profile & Financial Structuring",
          description:
            "RMKS prepares or refines your bankable Project Profile, cash-flow forecasts, ratio analysis, and complete legal/collateral dossier.",
        },
        {
          step: "03",
          title: "Multi-Bank Pitch & Credit Committee Appraisal",
          description:
            "Your file is presented to suitable Corporate Banking divisions (or syndicated bank panels) for CIB verification, valuation, and credit appraisal.",
        },
        {
          step: "04",
          title: "Sanction Execution & Facility Disbursement",
          description:
            "Upon sanction letter issuance, RMKS assists with charge creation (RJSC), mortgage documentation, and phased or lump-sum disbursement.",
        },
      ],
      faqs: [
        {
          question: "How large a loan can be arranged under Corporate Loan support?",
          answer:
            "We support large facilities starting from BDT 50 Lakh up to BDT 100 Crore and above. For mega industrial or infrastructure requirements exceeding a single bank's exposure limit, we coordinate multi-bank syndication.",
        },
        {
          question: "What types of corporate credit facilities are covered?",
          answer:
            "Term Loans, Industrial Project Finance, Syndicated Loans, Working Capital (CC/OD), Trade Finance (LC, LTR, EDF, UPAS), and Bank Guarantees / Performance Bonds.",
        },
        {
          question: "Does RMKS help prepare the Project Profile (PP) and financial projections?",
          answer:
            "Yes. Our corporate advisory team assists in structuring bank-ready Project Profiles, cash-flow models, and compliance checklists before submission.",
        },
      ],
      importantNote:
        "Sanctioned limits, interest/profit rates, syndication structure, and collateral margins are subject to partner bank Credit Committee and Bangladesh Bank regulations.",
    },
    bn: {
      title: "কর্পোরেট ঋণ (Corporate Loan)",
      category: "কর্পোরেট ও বৃহৎ পরিসরের অর্থায়ন",
      tagline:
        "বৃহৎ শিল্প, বাণিজ্যিক, প্রকল্প ও সিন্ডিকেট অর্থায়ন—৫০ লক্ষ থেকে ১০০ কোটি+ টাকা পর্যন্ত—দেশের শীর্ষস্থানীয় ব্যাংকসমূহের সমন্বয়ে।",
      summary:
        "বৃহৎ শিল্পপ্রতিষ্ঠান, কারখানা, রপ্তানিকারক ও কর্পোরেট গ্রুপের জন্য বিশেষায়িত পরামর্শ, প্রজেক্ট প্রোফাইল (PP) তৈরি এবং মাল্টি-ব্যাংক সমন্বয় সেবা।",
      overviewParagraphs: [
        "বৃহৎ ব্যবসায়িক প্রতিষ্ঠান, উৎপাদনমুখী কারখানা, অবকাঠামো ঠিকাদার এবং কর্পোরেট গ্রুপের নতুন প্রকল্প স্থাপন, ভারী যন্ত্রপাতি আমদানি, বাণিজ্যিক সম্প্রসারণ ও বৃহৎ সরবরাহ চেইন পরিচালনার জন্য বড় অঙ্কের মূলধন প্রয়োজন হয়। RMKS (রূপালী মানব কল্যাণ সোসাইটি)-এর মাধ্যমে কর্পোরেট গ্রাহকরা ৫০ লক্ষ টাকা থেকে শুরু করে ১০০ কোটি টাকা ও তদূর্ধ্ব বৃহৎ অঙ্কের ব্যাংক ঋণ ও সিন্ডিকেট অর্থায়নের সুশৃঙ্খল সহায়তা পেয়ে থাকেন।",
        "আমাদের কর্পোরেট ফাইন্যান্স অ্যাডভাইজরি ডেস্ক কোম্পানির পরিচালক, সিএফও ও ফাইন্যান্স টিমের সাথে সরাসরি কাজ করে ব্যাংক-মানসম্মত প্রজেক্ট প্রোফাইল (PP), ৩ থেকে ৫ বছরের আর্থিক প্রক্ষেপণ, ক্যাশ-ফ্লো মডেল এবং নিরীক্ষিত হিসাব বিবরণী গুছিয়ে দেয়। ব্যাংকের ক্রেডিট কমিটি ও বাংলাদেশ ব্যাংকের নীতিমালার সাথে সামঞ্জস্য রেখে ফাইল প্রস্তুত করায় অনুমোদন প্রক্রিয়া অনেক দ্রুত ও নির্ভুল হয়।",
        "আপনার প্রতিষ্ঠানের দীর্ঘমেয়াদী ইন্ডাস্ট্রিয়াল টার্ম লোন, ওয়ার্কিং ক্যাপিটাল / সিসি (CC) ও ওডি (OD) লিমিট, আমদানি-রপ্তানি ট্রেড ফাইন্যান্স (LC, LTR, EDF, UPAS) কিংবা ব্যাংক গ্যারান্টি—যেকোনো বৃহৎ সুবিধার জন্য RMKS সরকারি, বেসরকারি ও ইসলামী ব্যাংকসমূহের কর্পোরেট বিভাগের সাথে পূর্ণাঙ্গ সমন্বয় করে থাকে।",
      ],
      keyHighlights: {
        amountRange: "৫০ লক্ষ – ১০০ কোটি+ টাকা",
        tenure: "১ – ১২ বছর (সুবিধাভেদে)",
        processingTime: "৪৫ – ৬৫ কার্যদিবস",
        collateral: "প্রকল্প সম্পদ, মর্টগেজ, এলসি / কর্পোরেট গ্যারান্টি",
      },
      features: [
        "৫০ লক্ষ থেকে ১০০ কোটি+ টাকা পর্যন্ত বৃহৎ অঙ্কের ঋণ (মেগা প্রকল্পের জন্য মাল্টি-ব্যাংক সিন্ডিকেট ঋণসহ)।",
        "সকল কর্পোরেট সুবিধা: টার্ম লোন, প্রজেক্ট ফাইন্যান্স, সিসি/ওডি ওয়ার্কিং ক্যাপিটাল, এলসি/এলটিআর/ইডিএফ ট্রেড ফাইন্যান্স ও ব্যাংক গ্যারান্টি।",
        "ব্যাংকযোগ্য প্রজেক্ট প্রোফাইল (PP), ফিজিবিলিটি রিপোর্ট ও ক্যাশ-ফ্লো প্রক্ষেপণ প্রস্তুতে বিশেষজ্ঞ সহায়তা।",
        "শীর্ষস্থানীয় বাণিজ্যিক ব্যাংক ও এনবিএফআই-এর কর্পোরেট ব্যাংকিং ডিভিশনের সাথে সরাসরি সমন্বয়।",
        "প্রকল্প বাস্তবায়ন ও আয় চক্রের সাথে সামঞ্জস্যপূর্ণ গ্রেস পিরিয়ড এবং কিস্তি পরিশোধ কাঠামো।",
      ],
      eligibility: [
        "বাংলাদেশে নিবন্ধিত প্রাইভেট লিমিটেড, পাবলিক লিমিটেড, পার্টনারশিপ বা বৃহৎ একক মালিকানাধীন প্রতিষ্ঠান।",
        "ন্যূনতম ২–৩ বছরের সচল বাণিজ্যিক কার্যক্রম, যাচাইযোগ্য টার্নওভার ও নিরীক্ষিত আর্থিক বিবরণী।",
        "হালনাগাদ ট্রেড লাইসেন্স, RJSC নিবন্ধন / MOA ও AOA (লিমিটেড কোম্পানির জন্য), ই-টিন এবং ভ্যাট/বিআইএন সনদ।",
        "ঋণগ্রহীতা প্রতিষ্ঠান এবং সকল পরিচালক/অংশীদারের পরিচ্ছন্ন সিআইবি (CIB) রেকর্ড।",
        "বাস্তবসম্মত প্রকল্প সম্ভাবনা, পর্যাপ্ত জামানত/সম্পদ কাভারেজ অথবা নিশ্চিত রপ্তানি/সরবরাহ চুক্তি।",
      ],
      documents: [
        "সার্টিফিকেট অব ইনকর্পোরেশন, মেমোরেন্ডাম ও আর্টিকেলস অব অ্যাসোসিয়েশন (MOA/AOA) এবং ফর্ম-১২ (লিমিটেড কোম্পানির ক্ষেত্রে)।",
        "ঋণ সুবিধা গ্রহণ ও অনুমোদিত স্বাক্ষরকারী নির্ধারণের বোর্ড রেজোলিউশন।",
        "হালনাগাদ ট্রেড লাইসেন্স, ই-টিন, ভ্যাট/বিআইএন সনদ এবং আমদানি-রপ্তানি সনদ (IRC/ERC, প্রযোজ্য ক্ষেত্রে)।",
        "বিগত ৩ বছরের নিরীক্ষিত আর্থিক বিবরণী (Audited Financial Statements) এবং ১২–২৪ মাসের ব্যাংক স্টেটমেন্ট।",
        "পূর্ণাঙ্গ প্রজেক্ট প্রোফাইল (PP), যন্ত্রপাতির প্রফর্মা ইনভয়েস/কোটেশন এবং জমি/ভবনের মূল্যায়ন নথি।",
        "সকল পরিচালক/অংশীদারের এনআইডি, টিন, নেট-ওয়ার্থ স্টেটমেন্ট এবং জামানতের দলিলপত্র (সিএস/এসএ/আরএস/বিএস, নামজারি ও ডিসিআর)।",
      ],
      processSteps: [
        {
          step: "০১",
          title: "কর্পোরেট চাহিদা ও পরিসর মূল্যায়ন",
          description:
            "আপনার মূলধনী ব্যয়, ওয়ার্কিং ক্যাপিটাল বা ট্রেড ফাইন্যান্সের লক্ষ্য (৫০ লক্ষ থেকে ১০০ কোটি+ টাকা) আমাদের সিনিয়র কর্পোরেট উপদেষ্টাদের সাথে পর্যালোচনা করুন।",
        },
        {
          step: "০২",
          title: "প্রজেক্ট প্রোফাইল ও আর্থিক কাঠামো তৈরি",
          description:
            "RMKS আপনার ব্যাংকযোগ্য প্রজেক্ট প্রোফাইল, ক্যাশ-ফ্লো প্রক্ষেপণ, রেশিও বিশ্লেষণ এবং পূর্ণাঙ্গ আইনি ও জামানত ফাইল প্রস্তুত করে।",
        },
        {
          step: "০৩",
          title: "মাল্টি-ব্যাংক উপস্থাপন ও ক্রেডিট মূল্যায়ন",
          description:
            "উপযুক্ত কর্পোরেট ব্যাংকিং ডিভিশনে (বা সিন্ডিকেট প্যানেলে) ফাইল জমা দিয়ে সিআইবি যাচাই, সম্পদ মূল্যায়ন ও ক্রেডিট অ্যাপ্রাইজাল সমন্বয় করা হয়।",
        },
        {
          step: "০৪",
          title: "মঞ্জুরিপত্র ও ঋণ বিতরণ",
          description:
            "ঋণ অনুমোদনের পর RJSC চার্জ ক্রিয়েশন, মর্টগেজ নিবন্ধন এবং ধাপে ধাপে বা এককালীন ঋণ বিতরণে RMKS পূর্ণ সহায়তা করে।",
        },
      ],
      faqs: [
        {
          question: "কর্পোরেট ঋণের আওতায় সর্বোচ্চ কত বড় অঙ্কের ঋণ পাওয়া যায়?",
          answer:
            "আমরা ৫০ লক্ষ টাকা থেকে শুরু করে ১০০ কোটি টাকা এবং তারও বেশি অঙ্কের বৃহৎ ঋণ প্রক্রিয়ায় সহায়তা করি। কোনো একক ব্যাংকের সীমা অতিক্রম করলে মাল্টি-ব্যাংক সিন্ডিকেশনের মাধ্যমে সমন্বয় করা হয়।",
        },
        {
          question: "কোন কোন কর্পোরেট ব্যাংকিং সুবিধা এর অন্তর্ভুক্ত?",
          answer:
            "টার্ম লোন, ইন্ডাস্ট্রিয়াল প্রজেক্ট ফাইন্যান্স, সিন্ডিকেট লোন, ওয়ার্কিং ক্যাপিটাল (CC/OD), ট্রেড ফাইন্যান্স (LC, LTR, EDF, UPAS) এবং ব্যাংক গ্যারান্টি।",
        },
        {
          question: "RMKS কি প্রজেক্ট প্রোফাইল (PP) ও আর্থিক প্রক্ষেপণ তৈরিতে সহায়তা করে?",
          answer:
            "হ্যাঁ, আমাদের কর্পোরেট অ্যাডভাইজরি টিম ব্যাংকে জমা দেওয়ার আগে পূর্ণাঙ্গ প্রজেক্ট প্রোফাইল, ক্যাশ-ফ্লো মডেল ও কমপ্লায়েন্স নথি গুছিয়ে দেয়।",
        },
      ],
      importantNote:
        "চূড়ান্ত ঋণের সীমা, সুদ/মুনাফার হার, সিন্ডিকেশন কাঠামো ও জামানতের মার্জিন অংশীদার ব্যাংকের ক্রেডিট কমিটি এবং বাংলাদেশ ব্যাংকের নীতিমালা অনুযায়ী নির্ধারিত হয়।",
    },
  },
  {
    slug: "personal-loan",
    iconKey: "personal-loan",
    relatedSlugs: ["salary-loan", "professional-loan", "medical-loan"],
    en: {
      title: "Personal Loan",
      category: "Personal & Retail Finance",
      tagline:
        "Flexible, unsecured financing coordinated through partner banks for urgent family, lifestyle, and planned personal commitments.",
      summary:
        "Access structured personal credit without pledging property collateral, guided step-by-step by RMKS banking advisors.",
      overviewParagraphs: [
        "A Personal Loan is designed to help salaried professionals, regular income earners, and creditworthy individuals meet important financial commitments without liquidating long-term savings or investments. Whether you are managing family events, home furnishing, educational fees, travel, or unexpected household expenses, a structured personal loan provides predictable monthly installments over an agreed tenure.",
        "Through RMKS (Rupali Manab Kallyan Society), applicants receive end-to-end documentation review, eligibility pre-screening, and institutional coordination across leading commercial banks in Bangladesh. Instead of navigating complex branch requirements alone, our advisory team helps you match your income profile with partner bank policies to improve approval readiness.",
        "Repayment follows an equal monthly installment (EMI) schedule, allowing borrowers to plan their household cash flow with clarity. Depending on your employer category, net monthly income, and existing credit obligations, partner banks determine the sanctioned limit, profit or interest rate, and tenure.",
      ],
      keyHighlights: {
        amountRange: "BDT 50,000 – BDT 20,00,000",
        tenure: "12 – 60 Months",
        processingTime: "45 – 65 Working Days",
        collateral: "Unsecured (Guarantor may apply)",
      },
      features: [
        "No mortgage or fixed asset collateral required for eligible applicants.",
        "Predictable monthly EMI repayment structure with fixed or bank-scheduled rates.",
        "Option for early partial settlement or full closure as per partner bank terms.",
        "Dedicated RMKS file preparation to minimize missing-document delays.",
        "Suitable for family obligations, emergencies, debt consolidation, and personal milestones.",
      ],
      eligibility: [
        "Bangladeshi citizen aged between 22 and 60 years at loan maturity.",
        "Minimum 1–2 years of continuous employment or established professional income.",
        "Verifiable monthly income deposited through bank payroll or regular bank statements.",
        "Clean CIB (Credit Information Bureau) record with no overdue defaults.",
        "Valid National ID (NID) and verifiable residential address.",
      ],
      documents: [
        "Photocopy of applicant's and guarantor's valid NID / Passport.",
        "2 recent passport-size color photographs (attested where required).",
        "Latest 6–12 months personal bank statements showing salary or income credits.",
        "Salary certificate / Letter of Introduction (LOI) and recent 3 months pay slips.",
        "Latest utility bill copy (electricity, gas, or water) for address verification.",
        "e-TIN certificate and latest income tax return acknowledgement (if applicable).",
      ],
      processSteps: [
        {
          step: "01",
          title: "Initial Eligibility Assessment",
          description:
            "Discuss your income, existing EMIs, and funding target with an RMKS advisor to estimate a realistic loan limit.",
        },
        {
          step: "02",
          title: "Document Verification & File Packaging",
          description:
            "Our team reviews your bank statements, salary certificate, and NID records to ensure full compliance with bank checklists.",
        },
        {
          step: "03",
          title: "Bank Submission & CIB / CPV Coordination",
          description:
            "Your application is routed to a suitable partner bank for Credit Information Bureau (CIB) screening and Contact Point Verification (CPV).",
        },
        {
          step: "04",
          title: "Sanction Letter & Disbursement",
          description:
            "Upon final approval, you review and sign the bank sanction terms, and funds are credited directly to your bank account.",
        },
      ],
      faqs: [
        {
          question: "Do I need property collateral for a Personal Loan?",
          answer:
            "No. Personal loans are generally unsecured, though banks typically require a personal guarantor and clean CIB history.",
        },
        {
          question: "How is my maximum loan amount calculated?",
          answer:
            "Partner banks calculate your Debt Burden Ratio (DBR) based on your net monthly income minus existing loan/credit card obligations.",
        },
        {
          question: "Can RMKS guarantee loan approval?",
          answer:
            "RMKS provides transparent documentation and banking coordination support; final credit approval, rate, and limit rest solely with the lending bank.",
        },
      ],
      importantNote:
        "Interest/profit rates, processing fees, and maximum limits vary by partner bank policy, employer category, and CIB standing.",
    },
    bn: {
      title: "ব্যক্তিগত ঋণ (Personal Loan)",
      category: "ব্যক্তিগত ও রিটেইল ফাইন্যান্স",
      tagline:
        "জরুরি পারিবারিক প্রয়োজন, জীবনযাত্রা ও পরিকল্পিত ব্যক্তিগত খরচের জন্য অংশীদার ব্যাংকের মাধ্যমে সহজলভ্য জামানতবিহীন অর্থায়ন।",
      summary:
        "সম্পত্তি জামানত ছাড়াই নিয়মিত আয়ের ভিত্তিতে সুশৃঙ্খল মাসিক কিস্তিতে ব্যক্তিগত ঋণ পেতে RMKS-এর পূর্ণাঙ্গ পরামর্শ ও ডকুমেন্টেশন সহায়তা নিন।",
      overviewParagraphs: [
        "পারিবারিক অনুষ্ঠান, জরুরি চিকিৎসা, শিক্ষার খরচ, আসবাবপত্র ক্রয় বা ব্যক্তিগত বড় কোনো পরিকল্পনা বাস্তবায়নের জন্য দীর্ঘমেয়াদী সঞ্চয় না ভেঙে ব্যক্তিগত ঋণ একটি কার্যকর সমাধান। নির্দিষ্ট মেয়াদে সমান মাসিক কিস্তিতে (EMI) পরিশোধযোগ্য হওয়ায় আপনার মাসিক বাজেট পরিকল্পনা সহজ থাকে।",
        "RMKS (রূপালী মানব কল্যাণ সোসাইটি)-এর মাধ্যমে আবেদনকারীরা বাংলাদেশের শীর্ষস্থানীয় বাণিজ্যিক ব্যাংকগুলোর নীতিমালা অনুযায়ী প্রাথমিক যোগ্যতা যাচাই, কাগজপত্র প্রস্তুত এবং ব্যাংক সমন্বয় সহায়তা পেয়ে থাকেন। একা একা বিভিন্ন শাখায় ঘুরে সময় নষ্ট না করে, আপনার আয় ও পেশার সাথে সামঞ্জস্যপূর্ণ ব্যাংক বেছে নিতে আমাদের টিম সহায়তা করে।",
        "আবেদনকারীর নিট মাসিক আয়, চাকরির মেয়াদ, বিদ্যমান ঋণের কিস্তি এবং সিআইবি (CIB) রিপোর্টের ওপর ভিত্তি করে সংশ্লিষ্ট ব্যাংক চূড়ান্ত ঋণের পরিমাণ, মুনাফার হার এবং পরিশোধের মেয়াদ নির্ধারণ করে।",
      ],
      keyHighlights: {
        amountRange: "৫০,০০০ – ২০,০০,০০০ টাকা",
        tenure: "১২ – ৬০ মাস",
        processingTime: "৪৫ – ৬৫ কর্মদিবস",
        collateral: "জামানতবিহীন (গ্যারান্টার প্রযোজ্য হতে পারে)",
      },
      features: [
        "যোগ্য আবেদনকারীদের জন্য কোনো জমি বা স্থাবর সম্পত্তি বন্ধক রাখার প্রয়োজন নেই।",
        "নির্ধারিত মেয়াদে সমান মাসিক কিস্তিতে (EMI) সহজ পরিশোধ সুবিধা।",
        "ব্যাংকের নীতিমালা অনুযায়ী আংশিক বা পূর্ণ আগাম ঋণ পরিশোধের সুযোগ।",
        "কাগজপত্রের ত্রুটি এড়াতে RMKS টিমের নিবিড় ফাইল যাচাই ও প্রস্তুতি সহায়তা।",
        "জরুরি পারিবারিক প্রয়োজন, ভ্রমণ, বা অন্যান্য ব্যক্তিগত খরচে ব্যবহারযোগ্য।",
      ],
      eligibility: [
        "বাংলাদেশের নাগরিক এবং ঋণ পরিশোধের শেষ পর্যায়ে বয়স ২২ থেকে ৬০ বছরের মধ্যে।",
        "ন্যূনতম ১–২ বছরের নিরবচ্ছিন্ন চাকরি বা প্রতিষ্ঠিত পেশাগত আয়ের প্রমাণ।",
        "ব্যাংক অ্যাকাউন্টের মাধ্যমে নিয়মিত বেতন বা আয় গ্রহণের প্রমাণপত্র।",
        "পরিচ্ছন্ন সিআইবি (CIB) রেকর্ড এবং কোনো বকেয়া ঋণখেলাপি না থাকা।",
        "বৈধ জাতীয় পরিচয়পত্র (NID) এবং যাচাইযোগ্য বর্তমান ও স্থায়ী ঠিকানা।",
      ],
      documents: [
        "আবেদনকারী ও গ্যারান্টারের বৈধ জাতীয় পরিচয়পত্র (NID) / পাসপোর্টের কপি।",
        "সাম্প্রতিক ২ কপি পাসপোর্ট সাইজের রঙিন ছবি।",
        "বেতন বা আয়ের প্রমাণস্বরূপ সর্বশেষ ৬–১২ মাসের ব্যক্তিগত ব্যাংক স্টেটমেন্ট।",
        "চাকরি সংক্রান্ত প্রত্যয়নপত্র (Salary Certificate / LOI) এবং সর্বশেষ ৩ মাসের পে-স্লিপ।",
        "বর্তমান ঠিকানা যাচাইয়ের জন্য সর্বশেষ ইউটিলিটি বিলের (বিদ্যুৎ/গ্যাস/পানি) কপি।",
        "ই-টিন (e-TIN) সার্টিফিকেট এবং সর্বশেষ আয়কর রিটার্ন জমার প্রমাণ (প্রযোজ্য ক্ষেত্রে)।",
      ],
      processSteps: [
        {
          step: "০১",
          title: "প্রাথমিক যোগ্যতা যাচাই",
          description:
            "আপনার মাসিক আয়, চলমান কিস্তি ও প্রয়োজনীয় টাকার পরিমাণ নিয়ে RMKS উপদেষ্টার সাথে আলোচনা করুন।",
        },
        {
          step: "০২",
          title: "কাগজপত্র যাচাই ও ফাইল প্রস্তুতি",
          description:
            "ব্যাংকের চেকলিস্ট অনুযায়ী আপনার স্টেটমেন্ট, স্যালারি সার্টিফিকেট ও অন্যান্য তথ্য নির্ভুলভাবে সাজানো হয়।",
        },
        {
          step: "০৩",
          title: "ব্যাংকে দাখিল ও CIB/CPV যাচাই",
          description:
            "উপযুক্ত অংশীদার ব্যাংকে ফাইল জমা দেওয়ার পর সিআইবি রিপোর্ট ও ঠিকানা যাচাই প্রক্রিয়া সম্পন্ন হয়।",
        },
        {
          step: "০৪",
          title: "অনুমোদন ও অর্থ ছাড়",
          description:
            "ব্যাংক থেকে চূড়ান্ত মঞ্জুরিপত্র (Sanction Letter) ইস্যু হলে স্বাক্ষরের পর সরাসরি আপনার অ্যাকাউন্টে অর্থ জমা হয়।",
        },
      ],
      faqs: [
        {
          question: "ব্যক্তিগত ঋণের জন্য কি জমি বা ফ্ল্যাট বন্ধক রাখতে হয়?",
          answer:
            "না, ব্যক্তিগত ঋণ সাধারণত জামানতবিহীন হয়; তবে ব্যাংক সাধারণত একজন গ্রহণযোগ্য গ্যারান্টার এবং ভালো সিআইবি রিপোর্ট চায়।",
        },
        {
          question: "সর্বোচ্চ কত টাকা ঋণ পাওয়া যেতে পারে?",
          answer:
            "আপনার নিট মাসিক আয় এবং বর্তমান ঋণের কিস্তি (DBR) হিসাব করে ব্যাংক সর্বোচ্চ ঋণের সীমা নির্ধারণ করে।",
        },
        {
          question: "RMKS কি ঋণ অনুমোদনের নিশ্চয়তা দেয়?",
          answer:
            "RMKS ডকুমেন্টেশন ও ব্যাংক সমন্বয় সহায়তা প্রদান করে; চূড়ান্ত অনুমোদন ও শর্তাবলি সম্পূর্ণভাবে সংশ্লিষ্ট ব্যাংকের নীতিমালার ওপর নির্ভরশীল।",
        },
      ],
      importantNote:
        "মুনাফা/সুদের হার, প্রসেসিং ফি এবং সর্বোচ্চ ঋণসীমা অংশীদার ব্যাংকের নীতিমালা, প্রতিষ্ঠানের ধরন ও সিআইবি রেকর্ডের ওপর ভিত্তি করে পরিবর্তিত হতে পারে।",
    },
  },
  {
    slug: "sme-business-loan",
    iconKey: "sme-business-loan",
    relatedSlugs: ["working-capital-loan", "women-entrepreneur-loan", "personal-loan"],
    en: {
      title: "SME Business Loan",
      category: "SME & Commercial Finance",
      tagline:
        "Growth capital for trading houses, workshops, distributors, and service enterprises across Bangladesh.",
      summary:
        "Scale inventory, upgrade machinery, or expand commercial operations with structured SME credit facilitated by RMKS.",
      overviewParagraphs: [
        "Small and Medium Enterprises (SMEs) form the backbone of Bangladesh's local economy, yet many profitable businesses face bottlenecks when trying to prepare bank-grade financial files. Our SME Business Loan support bridges that gap by helping entrepreneurs organize cash-flow records, trade licenses, and turnover statements into a clear credit proposal.",
        "Whether you operate a retail showroom, wholesale distributorship, light manufacturing unit, IT agency, or logistics service, partner banks offer both term loans for fixed asset expansion and revolving facilities for day-to-day operations. RMKS advisors help assess whether collateral-backed or partially collateral-free SME schemes fit your business profile.",
        "With structured repayment tenures and competitive SME banking slabs, business owners can invest in bulk inventory, equipment upgrades, or additional branches without straining daily working liquidity.",
      ],
      keyHighlights: {
        amountRange: "BDT 2,00,000 – BDT 1,00,00,000+",
        tenure: "12 – 60 Months",
        processingTime: "45 – 65 Working Days",
        collateral: "Collateral-free up to bank limit / Mortgage for higher limits",
      },
      features: [
        "Dedicated advisory for preparing cash-flow summaries and business turnover profiles.",
        "Flexible term loan or overdraft/CC structure depending on business cycle.",
        "Supports inventory expansion, machinery purchase, showroom renovation, and supply contracts.",
        "Access to specialized Bangladesh Bank refinance / SME schemes through partner banks.",
        "Transparent coordination during physical business premise and stock verification.",
      ],
      eligibility: [
        "Active proprietorship, partnership, or private limited business operating for at least 1–2 years.",
        "Valid and up-to-date Trade License and relevant regulatory registrations.",
        "Regular business banking transactions reflected in corporate or proprietor bank statements.",
        "Satisfactory CIB status of the business and all proprietors/directors.",
        "Age of primary entrepreneur between 21 and 65 years.",
      ],
      documents: [
        "Valid Trade License (last 2–3 years renewal history preferred).",
        "National ID (NID) and photographs of proprietor / partners / directors.",
        "Last 12 months business bank statements across all active accounts.",
        "Sales, purchase, and stock ledger summary (or audited financials for limited companies).",
        "Shop/office rental deed or ownership document and latest utility bill.",
        "e-TIN, BIN/VAT registration (if applicable), and partnership deed / MOA & AOA.",
      ],
      processSteps: [
        {
          step: "01",
          title: "Business & Turnover Review",
          description:
            "RMKS reviews your monthly sales, profit margins, and bank turnover to identify the strongest SME loan product.",
        },
        {
          step: "02",
          title: "Financial Profile & File Structuring",
          description:
            "We help organize your trade documents, cash-flow summary, and guarantor/collateral papers into a bank-ready dossier.",
        },
        {
          step: "03",
          title: "Bank Appraisal & Site Visit",
          description:
            "Partner bank credit officers conduct business premise inspection, stock verification, and CIB clearance.",
        },
        {
          step: "04",
          title: "Credit Approval & Facility Activation",
          description:
            "After sanction acceptance and charge documentation, funds or credit limits are activated for your business.",
        },
      ],
      faqs: [
        {
          question: "Can a small business get an SME loan without land mortgage?",
          answer:
            "Yes, several banks offer collateral-free SME loans up to specified limits based on strong bank turnover, trade history, and personal guarantees.",
        },
        {
          question: "How old must my business be to qualify?",
          answer:
            "Most partner banks require at least 12 to 24 months of continuous operation with verifiable trade licenses and bank transactions.",
        },
        {
          question: "What can SME loan funds be used for?",
          answer:
            "Funds can be used for purchasing inventory, upgrading machinery, expanding business premises, or fulfilling large buyer orders.",
        },
      ],
      importantNote:
        "SME loan limits, collateral thresholds, and interest rates depend on annual turnover, business sector, and partner bank credit appraisal.",
    },
    bn: {
      title: "এসএমই ও ব্যবসা ঋণ (SME Business Loan)",
      category: "এসএমই ও বাণিজ্যিক অর্থায়ন",
      tagline:
        "সারা বাংলাদেশের ট্রেডিং প্রতিষ্ঠান, কারখানা, ডিস্ট্রিবিউটর এবং সেবা খাতের উদ্যোক্তাদের ব্যবসা সম্প্রসারণের মূলধন।",
      summary:
        "RMKS-এর সহায়তায় ব্যবসার লেনদেন ও কাগজপত্র গুছিয়ে ব্যাংকের মাধ্যমে সহজ শর্তে এসএমই ঋণ নিয়ে আপনার ব্যবসা বড় করুন।",
      overviewParagraphs: [
        "বাংলাদেশের অর্থনীতির মূল চালিকাশক্তি হলো ক্ষুদ্র ও মাঝারি শিল্প (SME)। তবে অনেক লাভজনক ব্যবসা প্রতিষ্ঠানও কেবল ব্যাংক উপযোগী আর্থিক বিবরণী ও ডকুমেন্টেশন সাজাতে না পারায় সময়মতো ঋণ সুবিধা পায় না। RMKS-এর এসএমই ঋণ সহায়তা সেবা উদ্যোক্তাদের ট্রেড লাইসেন্স, ব্যাংক লেনদেন এবং আয়-ব্যয়ের হিসাব সুবিন্যস্ত করে ব্যাংক-বান্ধব প্রোপোজাল তৈরিতে সাহায্য করে।",
        "আপনার ব্যবসা খুচরা বা পাইকারি দোকান, ডিস্ট্রিবিউশন, ক্ষুদ্র উৎপাদন কারখানা, আইটি ফার্ম কিংবা সরবরাহকারী প্রতিষ্ঠান যাই হোক না কেন—স্থায়ী সম্পদ ক্রয়ের জন্য টার্ম লোন অথবা দৈনন্দিন ব্যবসার জন্য ওয়ার্কিং ক্যাপিটাল সুবিধা পেতে আমাদের টিম উপযুক্ত ব্যাংকের সাথে সমন্বয় করে দেয়।",
        "সহজ পরিশোধের মেয়াদ এবং বাংলাদেশ ব্যাংকের নির্দেশিত এসএমই স্কিমের আওতায় উদ্যোক্তারা নতুন পণ্য মজুত, আধুনিক যন্ত্রপাতি ক্রয় বা নতুন শাখা চালু করতে পারেন।",
      ],
      keyHighlights: {
        amountRange: "২,০০,০০০ – ১,০০,০০,০০০+ টাকা",
        tenure: "১২ – ৬০ মাস",
        processingTime: "৪৫ – ৬৫ কর্মদিবস",
        collateral: "সীমা সাপেক্ষে জামানতবিহীন / বড় ঋণে সম্পত্তি বন্ধক",
      },
      features: [
        "ব্যবসার নগদ প্রবাহ (Cash Flow) ও টার্নওভার প্রোফাইল তৈরিতে বিশেষজ্ঞ সহায়তা।",
        "ব্যবসার ধরন অনুযায়ী টার্ম লোন বা সিসি/ওডি (CC/OD) সুবিধার সমন্বয়।",
        "পণ্য মজুত, মেশিনারিজ ক্রয়, শোরুম সংস্কার ও বড় অর্ডার সম্পাদনে অর্থায়ন।",
        "অংশীদার ব্যাংকের মাধ্যমে বাংলাদেশ ব্যাংকের বিশেষ পুনঃঅর্থায়ন স্কিমের সুযোগ।",
        "ব্যাংকের ফিল্ড ভিজিট ও স্টক যাচাই প্রক্রিয়ায় স্বচ্ছ সমন্বয়।",
      ],
      eligibility: [
        "ন্যূনতম ১–২ বছর ধরে চলমান একক মালিকানা, অংশীদারি বা প্রাইভেট লিমিটেড ব্যবসা।",
        "হালনাগাদ বৈধ ট্রেড লাইসেন্স এবং প্রয়োজনীয় ব্যবসায়িক নিবন্ধন।",
        "ব্যবসায়িক ব্যাংক অ্যাকাউন্টে নিয়মিত লেনদেনের স্পষ্ট রেকর্ড।",
        "প্রতিষ্ঠান ও মালিক/পরিচালকদের পরিচ্ছন্ন সিআইবি (CIB) রিপোর্ট।",
        "মূল উদ্যোক্তার বয়স ২১ থেকে ৬৫ বছরের মধ্যে।",
      ],
      documents: [
        "বৈধ ট্রেড লাইসেন্স (সর্বশেষ ২–৩ বছরের নবায়ন কপি থাকলে ভালো)।",
        "মালিক/অংশীদার/পরিচালকদের জাতীয় পরিচয়পত্র (NID) ও ছবি।",
        "সর্বশেষ ১২ মাসের ব্যবসায়িক ব্যাংক স্টেটমেন্ট।",
        "দৈনিক/মাসিক ক্রয়-বিক্রয় ও মজুদের হিসাব (লিমিটেড কোম্পানির ক্ষেত্রে অডিট রিপোর্ট)।",
        "দোকান বা অফিসের ভাড়ার চুক্তিপত্র বা মালিকানার দলিল এবং ইউটিলিটি বিল।",
        "ই-টিন, ভ্যাট/বিন নিবন্ধন (প্রযোজ্য ক্ষেত্রে) এবং পার্টনারশিপ ডিড / মেমোরেন্ডাম।",
      ],
      processSteps: [
        {
          step: "০১",
          title: "ব্যবসা ও টার্নওভার পর্যালোচনা",
          description:
            "আপনার মাসিক বিক্রি, মুনাফা ও ব্যাংক লেনদেন বিশ্লেষণ করে উপযুক্ত এসএমই ঋণ নির্বাচন করা হয়।",
        },
        {
          step: "০২",
          title: "আর্থিক প্রোফাইল ও ফাইল প্রস্তুত",
          description:
            "ট্রেড ডকুমেন্ট, ক্যাশ-ফ্লো সারসংক্ষেপ ও গ্যারান্টারের কাগজপত্র ব্যাংকের মানদণ্ডে সাজানো হয়।",
        },
        {
          step: "০৩",
          title: "ব্যাংক মূল্যায়ন ও সরেজমিন পরিদর্শন",
          description:
            "ব্যাংকের ক্রেডিট অফিসার ব্যবসা প্রতিষ্ঠান পরিদর্শন, মজুত যাচাই এবং সিআইবি ক্লিয়ারেন্স সম্পন্ন করেন।",
        },
        {
          step: "০৪",
          title: "ঋণ মঞ্জুরি ও সুবিধা চালু",
          description:
            "চূড়ান্ত অনুমোদন ও চুক্তি স্বাক্ষরের পর আপনার ব্যবসায়িক অ্যাকাউন্টে অর্থ বা ক্রেডিট লিমিট চালু হয়।",
        },
      ],
      faqs: [
        {
          question: "জমি বা ফ্ল্যাট বন্ধক ছাড়া কি এসএমই লোন পাওয়া যায়?",
          answer:
            "হ্যাঁ, ভালো ব্যাংক লেনদেন ও ব্যবসায়িক অভিজ্ঞতা থাকলে নির্দিষ্ট সীমা পর্যন্ত জামানতবিহীন এসএমই ঋণ পাওয়া যায়।",
        },
        {
          question: "ঋণের জন্য ব্যবসা কত দিনের পুরোনো হতে হয়?",
          answer:
            "সাধারণত অংশীদার ব্যাংকগুলো ন্যূনতম ১ থেকে ২ বছরের চলমান ব্যবসায়িক অভিজ্ঞতা প্রত্যাশা করে।",
        },
        {
          question: "এসএমই ঋণের টাকা কী কী কাজে ব্যবহার করা যাবে?",
          answer:
            "মালামাল ক্রয়, যন্ত্রপাতি স্থাপন, দোকান/কারখানা সম্প্রসারণ এবং চলতি মূলধন হিসেবে ব্যবহার করা যাবে।",
        },
      ],
      importantNote:
        "এসএমই ঋণের পরিমাণ, জামানতের শর্ত এবং সুদের হার ব্যবসার বার্ষিক টার্নওভার ও সংশ্লিষ্ট ব্যাংকের নীতিমালার ওপর নির্ভর করে।",
    },
  },
  {
    slug: "home-loan",
    iconKey: "home-loan",
    relatedSlugs: ["personal-loan", "sme-business-loan", "car-loan"],
    en: {
      title: "Home & Property Loan",
      category: "Home & Property Finance",
      tagline:
        "Long-term housing finance for purchasing ready apartments, building residential homes, or renovating family properties.",
      summary:
        "Turn long-term homeownership into reality with structured 5 to 25-year housing finance coordinated through RMKS.",
      overviewParagraphs: [
        "Purchasing a flat or constructing a family home is one of the most significant financial milestones for any household in Bangladesh. Because housing finance involves substantial loan amounts, legal title vetting, RAJUK/municipal plan verification, and property valuation, thorough preparation is essential before approaching a bank.",
        "RMKS assists homebuyers and landowners in organizing both personal income files and property legal chains—such as Bia deeds, CS/SA/RS/BS khatian records, mutation, and developer allotment agreements—so partner banks can complete legal and technical assessments smoothly.",
        "With tenures extending up to 20–25 years, borrowers benefit from manageable monthly installments while building lasting residential equity for their families.",
      ],
      keyHighlights: {
        amountRange: "BDT 5,00,000 – BDT 2,00,00,000",
        tenure: "5 – 25 Years",
        processingTime: "45 – 65 Working Days",
        collateral: "Registered Mortgage of Financed Property",
      },
      features: [
        "Covers ready apartment purchase, under-construction flats, home building, and renovation.",
        "Long repayment horizon up to 25 years for lower monthly EMI burden.",
        "Joint application option with spouse, parents, or earning siblings to boost eligibility.",
        "Guided coordination for legal vetting and independent property valuation.",
        "Flexible equity contribution structure aligned with Bangladesh Bank housing guidelines.",
      ],
      eligibility: [
        "Bangladeshi resident or eligible Non-Resident Bangladeshi (NRB) aged 23–65 years.",
        "Stable salaried employment, business ownership, or verified rental/remittance income.",
        "Clear, dispute-free property title and approved building plan.",
        "Ability to fund the required down payment / personal equity portion.",
        "Clean CIB record for all primary and joint applicants.",
      ],
      documents: [
        "NID, photographs, and e-TIN / tax return of applicant(s).",
        "Income proof: 12 months bank statements, salary certificates, or business trade documents.",
        "Registered Title Deed, Bia Deeds, CS/SA/RS/BS Khatian, and Mutation (Namjari) & DCR.",
        "Up-to-date Land Development Tax (Khajna) receipt and Non-Encumbrance Certificate (NEC).",
        "RAJUK / CDA / City Corporation / Pourashava approved building plan.",
        "Developer agreement, allotment letter, and payment schedule (for apartment purchase).",
      ],
      processSteps: [
        {
          step: "01",
          title: "Affordability & Equity Planning",
          description:
            "We evaluate your combined household income and down-payment readiness against partner bank loan-to-value ratios.",
        },
        {
          step: "02",
          title: "Income & Property Legal Check",
          description:
            "RMKS organizes your chain deeds, khatian, mutation, and income papers prior to formal bank submission.",
        },
        {
          step: "03",
          title: "Legal Vetting & Technical Valuation",
          description:
            "Bank-empanelled lawyers verify title clarity while surveyors assess the property's market and forced-sale value.",
        },
        {
          step: "04",
          title: "Mortgage Registration & Disbursement",
          description:
            "Upon sanction and registered mortgage completion, funds are disbursed to the seller, developer, or construction schedule.",
        },
      ],
      faqs: [
        {
          question: "How much of the apartment price can a bank finance?",
          answer:
            "Generally, banks finance up to 70% of the registered property value, subject to Bangladesh Bank caps and borrower income eligibility.",
        },
        {
          question: "Can NRBs apply for a Home Loan?",
          answer:
            "Yes, many partner banks provide home loans for Non-Resident Bangladeshis with verified overseas income and a local Power of Attorney/guarantor.",
        },
        {
          question: "Can I include my spouse's income?",
          answer:
            "Yes, joint applications with a spouse or immediate earning family member can significantly increase your approved loan limit.",
        },
      ],
      importantNote:
        "Home loan disbursement is subject to satisfactory legal title clearance, technical valuation, and partner bank credit approval.",
    },
    bn: {
      title: "গৃহ ও সম্পত্তি ঋণ (Home Loan)",
      category: "গৃহ ও আবাসন অর্থায়ন",
      tagline:
        "রেডি ফ্ল্যাট ক্রয়, নিজস্ব জমিতে বাড়ি নির্মাণ অথবা বিদ্যমান বাড়ি সংস্কারের জন্য দীর্ঘমেয়াদী আবাসন ঋণ সুবিধা।",
      summary:
        "৫ থেকে ২৫ বছর পর্যন্ত দীর্ঘ মেয়াদে সহজ কিস্তিতে আপনার স্বপ্নের বাড়ি বা ফ্ল্যাট গড়তে RMKS-এর পূর্ণাঙ্গ ব্যাংকিং সমন্বয় সেবা নিন।",
      overviewParagraphs: [
        "নিজস্ব একটি ফ্ল্যাট বা বাড়ি কেনা প্রতিটি পরিবারের জীবনের অন্যতম বড় স্বপ্ন। তবে আবাসন ঋণের ক্ষেত্রে আয়ের কাগজপত্রের পাশাপাশি জমির দলিল, খতিয়ান, নামজারি, রাজউক বা পৌরসভার অনুমোদিত নকশা এবং ডেভেলপারের কাগজপত্র সঠিকভাবে উপস্থাপন করা অত্যন্ত গুরুত্বপূর্ণ।",
        "RMKS গ্রাহকদের ব্যক্তিগত আয়ের ফাইল এবং সম্পত্তির আইনি দলিলপত্র (মূল দলিল, বায়া দলিল, খতিয়ান, খাজনা ও এনইসি) গুছিয়ে নিতে সাহায্য করে, যাতে অংশীদার ব্যাংকের লিগ্যাল ভেটিং এবং প্রপার্টি ভ্যালুয়েশন প্রক্রিয়া দ্রুত ও নির্বিঘ্ন হয়।",
        "২০ থেকে ২৫ বছর পর্যন্ত দীর্ঘ মেয়াদের সুযোগ থাকায় মাসিক কিস্তির চাপ অনেক কম থাকে এবং পরিবার সুরক্ষিত আবাসন নিশ্চিত করতে পারে।",
      ],
      keyHighlights: {
        amountRange: "৫,০০,০০০ – ২,০০,০০,০০০ টাকা",
        tenure: "৫ – ২৫ বছর",
        processingTime: "৪৫ – ৬৫ কর্মদিবস",
        collateral: "অর্থায়নকৃত সম্পত্তির রেজিস্টার্ড মর্টগেজ",
      },
      features: [
        "রেডি ফ্ল্যাট, নির্মাণাধীন অ্যাপার্টমেন্ট, বাড়ি নির্মাণ এবং সংস্কারের জন্য প্রযোজ্য।",
        "সর্বোচ্চ ২৫ বছর পর্যন্ত দীর্ঘ মেয়াদের কারণে সাশ্রয়ী মাসিক কিস্তি।",
        "স্বামী/স্ত্রী বা উপার্জনক্ষম পরিবারের সদস্যের সাথে যৌথ আবেদনের সুযোগ।",
        "আইনি যাচাই (Legal Vetting) ও প্রপার্টি ভ্যালুয়েশন প্রক্রিয়ায় নিবিড় সহায়তা।",
        "বাংলাদেশ ব্যাংকের নির্দেশনা অনুযায়ী স্বচ্ছ ডাউন পেমেন্ট ও ইক্যুইটি কাঠামো।",
      ],
      eligibility: [
        "২৩ থেকে ৬৫ বছর বয়সী বাংলাদেশি নাগরিক বা যোগ্য প্রবাসী বাংলাদেশি (NRB)।",
        "নিয়মিত বেতনভুক্ত চাকরি, প্রতিষ্ঠিত ব্যবসা বা যাচাইযোগ্য ভাড়া/রেমিট্যান্স আয়।",
        "বিতর্কমুক্ত পরিচ্ছন্ন মালিকানা দলিল এবং অনুমোদিত বিল্ডিং প্ল্যান।",
        "নির্ধারিত ডাউন পেমেন্ট বা নিজস্ব অংশ পরিশোধের সক্ষমতা।",
        "সকল আবেদনকারীর পরিচ্ছন্ন সিআইবি (CIB) রেকর্ড।",
      ],
      documents: [
        "আবেদনকারীর জাতীয় পরিচয়পত্র (NID), ছবি ও ই-টিন/আয়কর রিটার্ন।",
        "আয়ের প্রমাণ: ১২ মাসের ব্যাংক স্টেটমেন্ট, স্যালারি সার্টিফিকেট বা ব্যবসার কাগজপত্র।",
        "মূল দলিল, বায়া দলিল, সিএস/এসএ/আরএস/বিএস খতিয়ান ও নামজারি (Mutation) ও ডিসিআর।",
        "হালনাগাদ ভূমি উন্নয়ন কর (খাজনা) রশিদ এবং নির্দায় সনদপত্র (NEC)।",
        "রাজউক/সিডিএ/সিটি কর্পোরেশন/পৌরসভা কর্তৃক অনুমোদিত নকশা।",
        "ফ্ল্যাট ক্রয়ের ক্ষেত্রে ডেভেলপার চুক্তিপত্র, অ্যালটমেন্ট লেটার ও পেমেন্ট শিডিউল।",
      ],
      processSteps: [
        {
          step: "০১",
          title: "আর্থিক সক্ষমতা ও ইক্যুইটি পরিকল্পনা",
          description:
            "আপনার পারিবারিক আয় ও ডাউন পেমেন্টের সামর্থ্য অনুযায়ী কাঙ্ক্ষিত ঋণের পরিমাণ নির্ধারণ করা হয়।",
        },
        {
          step: "০২",
          title: "আয় ও সম্পত্তির কাগজপত্র যাচাই",
          description:
            "ব্যাংকে জমার আগে চেইন দলিল, খতিয়ান, নামজারি ও আয়ের প্রমাণপত্র সুশৃঙ্খলভাবে সাজানো হয়।",
        },
        {
          step: "০৩",
          title: "লিগ্যাল ভেটিং ও ভ্যালুয়েশন",
          description:
            "ব্যাংকের প্যানেল আইনজীবী দলিল যাচাই করেন এবং সার্ভেয়ার সম্পত্তির বাজারমূল্য নিরূপণ করেন।",
        },
        {
          step: "০৪",
          title: "মর্টগেজ রেজিস্ট্রেশন ও অর্থ ছাড়",
          description:
            "মঞ্জুরিপত্র ও রেজিস্টার্ড মর্টগেজ সম্পন্ন হওয়ার পর বিক্রেতা, ডেভেলপার বা নির্মাণ ধাপ অনুযায়ী অর্থ ছাড় হয়।",
        },
      ],
      faqs: [
        {
          question: "ফ্ল্যাট মূল্যের কত শতাংশ পর্যন্ত ব্যাংক ঋণ দেয়?",
          answer:
            "সাধারণত সম্পত্তির নিবন্ধিত মূল্যের সর্বোচ্চ ৭০% পর্যন্ত ব্যাংক অর্থায়ন করে, যা আপনার আয়ের ওপর নির্ভরশীল।",
        },
        {
          question: "প্রবাসীরা কি হোম লোনের জন্য আবেদন করতে পারেন?",
          answer:
            "হ্যাঁ, বৈধ প্রবাসী আয় এবং বাংলাদেশে মনোনীত পাওয়ার অব অ্যাটর্নি থাকলে অনেক ব্যাংক প্রবাসী হোম লোন দেয়।",
        },
        {
          question: "স্বামী-স্ত্রীর আয় কি একসাথে দেখানো যায়?",
          answer:
            "হ্যাঁ, যৌথ আবেদনের মাধ্যমে দুজনের আয় যুক্ত করলে ঋণের পরিমাণ উল্লেখযোগ্যভাবে বাড়ানো যায়।",
        },
      ],
      importantNote:
        "হোম লোন ছাড়করণ সম্পূর্ণভাবে আইনি দলিল যাচাই, সম্পত্তি মূল্যায়ন এবং সংশ্লিষ্ট ব্যাংকের চূড়ান্ত অনুমোদনের ওপর নির্ভরশীল।",
    },
  },
  {
    slug: "agriculture-loan",
    iconKey: "agriculture-loan",
    relatedSlugs: ["sme-business-loan", "working-capital-loan", "women-entrepreneur-loan"],
    en: {
      title: "Agriculture & Dairy Loan",
      category: "Agriculture & Rural Finance",
      tagline:
        "Low-cost seasonal and farm-expansion financing for crop cultivation, dairy, poultry, fisheries, and agro-machinery.",
      summary:
        "Empowering farmers and rural agro-entrepreneurs with accessible agricultural credit aligned with harvest and farm cycles.",
      overviewParagraphs: [
        "Agriculture, livestock, dairy, and fisheries remain vital pillars of rural livelihoods and national food security in Bangladesh. However, farmers and agro-entrepreneurs often struggle to access formal institutional credit at the right planting or stocking season, forcing reliance on expensive informal lending.",
        "RMKS facilitates structured Agriculture & Dairy Loans through partner banks and specialized rural credit programs. Our field coordinators assist farmers, poultry producers, cattle fatteners, and fish-pond operators in preparing land/lease records, farm budgets, and union parishad verifications.",
        "Repayment schedules are aligned with crop harvest cycles or farm production timelines, and eligible borrowers can benefit from concessional agricultural profit/interest slabs mandated under national agri-credit policies.",
      ],
      keyHighlights: {
        amountRange: "BDT 25,000 – BDT 25,00,000",
        tenure: "6 – 36 Months (Seasonal / Installment)",
        processingTime: "45 – 65 Working Days",
        collateral: "Crop / Livestock Hypothecation or Land Docs",
      },
      features: [
        "Supports seasonal crops, dairy cows, beef fattening, poultry, and commercial fisheries.",
        "Covers agro-machinery (power tillers, harvesters, irrigation pumps) and cold storage.",
        "Concessional interest slabs available under government-backed agricultural credit programs.",
        "Repayment structured around harvest or production cash-flow cycles.",
        "On-ground guidance from RMKS rural and microfinance coordinators.",
      ],
      eligibility: [
        "Active farmer, sharecropper, or commercial livestock/fisheries entrepreneur.",
        "Bangladeshi citizen aged 18–65 years residing near the farming unit.",
        "Ownership or valid lease agreement for agricultural land, pond, or farm shed.",
        "Satisfactory track record in local farming or prior microfinance/bank repayments.",
      ],
      documents: [
        "Valid National ID (NID) and 2 passport-size photographs.",
        "Agricultural land ownership khatian/deed or registered lease agreement.",
        "Krishi Card (if available) or local Union Parishad / Livestock Officer certification.",
        "Simple farm budget / cost estimate for seeds, feed, fingerlings, or cattle.",
        "Bank account statement or local guarantor NID copy.",
      ],
      processSteps: [
        {
          step: "01",
          title: "Farm Activity & Season Review",
          description:
            "RMKS assesses your crop, dairy, or fisheries plan and aligns the credit request with your production calendar.",
        },
        {
          step: "02",
          title: "Land & Local Verification",
          description:
            "We help gather land/lease papers, Krishi Card, and local certifications required by agricultural lending desks.",
        },
        {
          step: "03",
          title: "Field Inspection & Appraisal",
          description:
            "A credit officer visits the farm or pond site to verify capacity and infrastructure.",
        },
        {
          step: "04",
          title: "Disbursement Before Season Start",
          description:
            "Approved funds are released directly to your account so you can purchase inputs on time.",
        },
      ],
      faqs: [
        {
          question: "Can tenant or lease farmers apply for an Agriculture Loan?",
          answer:
            "Yes, sharecroppers and leaseholders with valid written lease agreements and local verification are eligible under agricultural credit programs.",
        },
        {
          question: "Does this cover dairy and poultry farms?",
          answer:
            "Yes, commercial and small-scale dairy, cattle fattening, poultry, and fish farming are all eligible.",
        },
        {
          question: "How is repayment scheduled?",
          answer:
            "Depending on the activity, repayment can be monthly (for dairy/poultry) or seasonal/bullet at harvest (for crops).",
        },
      ],
      importantNote:
        "Agricultural loan rates and maximum collateral-free thresholds follow Bangladesh Bank agricultural credit circulars and partner bank policies.",
    },
    bn: {
      title: "কৃষি ও খামার ঋণ (Agriculture & Dairy Loan)",
      category: "কৃষি ও গ্রামীণ অর্থায়ন",
      tagline:
        "ফসল চাষ, ডেইরি, পোল্ট্রি, মৎস্য চাষ এবং কৃষি যন্ত্রপাতি ক্রয়ের জন্য স্বল্প সুদে মৌসুমি ও খামার উন্নয়ন ঋণ।",
      summary:
        "কৃষক ও গ্রামীণ কৃষি-উদ্যোক্তাদের ফসল বা খামারের উৎপাদন চক্রের সাথে সামঞ্জস্যপূর্ণ সহজ শর্তে কৃষি ঋণ পেতে RMKS সহায়তা করে।",
      overviewParagraphs: [
        "বাংলাদেশের গ্রামীণ অর্থনীতি ও খাদ্য নিরাপত্তার মূল ভিত্তি হলো কৃষি, পশুপালন, দুগ্ধ খামার ও মৎস্য চাষ। তবে সময়মতো প্রাতিষ্ঠানিক ঋণ না পাওয়ায় অনেক কৃষক ও খামারি চড়া সুদে অনানুষ্ঠানিক ঋণের ওপর নির্ভর করতে বাধ্য হন।",
        "RMKS অংশীদার ব্যাংক এবং বিশেষায়িত গ্রামীণ অর্থায়ন কর্মসূচির মাধ্যমে কৃষক, পোল্ট্রি ও ডেইরি খামারি এবং মৎস্য চাষিদের জন্য কৃষি ঋণ সমন্বয় করে থাকে। আমাদের মাঠ পর্যায়ের কর্মীরা জমির কাগজ বা লিজ চুক্তি, খামারের বাজেট এবং স্থানীয় প্রত্যয়নপত্র প্রস্তুত করতে সাহায্য করেন।",
        "ফসল কাটার মৌসুম বা খামারের আয় চক্র অনুযায়ী কিস্তি নির্ধারিত হয় এবং সরকারি নীতিমালা অনুযায়ী স্বল্প মুনাফার হারে ঋণ পাওয়ার সুযোগ থাকে।",
      ],
      keyHighlights: {
        amountRange: "২৫,০০০ – ২৫,০০,০০০ টাকা",
        tenure: "৬ – ৩৬ মাস (মৌসুমি / কিস্তি)",
        processingTime: "৪৫ – ৬৫ কর্মদিবস",
        collateral: "ফসল/খামার হাইপোথিকেশন বা জমির কাগজ",
      },
      features: [
        "মৌসুমি ফসল, গরু মোটাতাজাকরণ, ডেইরি, পোল্ট্রি ও বাণিজ্যিক মৎস্য চাষে প্রযোজ্য।",
        "পাওয়ার টিলার, হারভেস্টার, সেচ পাম্প ও কৃষি যন্ত্রপাতি ক্রয়ের সুযোগ।",
        "সরকারি কৃষি ঋণ নীতিমালার আওতায় স্বল্প সুদের হারের সুবিধা।",
        "ফসল উত্তোলন বা উৎপাদনের সাথে মিল রেখে নমনীয় পরিশোধ সূচি।",
        "মাঠ পর্যায়ে RMKS সমন্বয়কদের সরাসরি দিকনির্দেশনা।",
      ],
      eligibility: [
        "১৮ থেকে ৬৫ বছর বয়সী সক্রিয় কৃষক, বর্গাচাষি বা খামার উদ্যোক্তা।",
        "চাষের জমি, পুকুর বা খামারের নিজস্ব মালিকানা অথবা বৈধ লিজ চুক্তি।",
        "কৃষি বা খামার পরিচালনায় বাস্তব অভিজ্ঞতা এবং পূর্ববর্তী ভালো লেনদেন রেকর্ড।",
      ],
      documents: [
        "বৈধ জাতীয় পরিচয়পত্র (NID) এবং ২ কপি পাসপোর্ট সাইজ ছবি।",
        "জমির খতিয়ান/দলিল অথবা নিবন্ধিত লিজ চুক্তিপত্র।",
        "কৃষি কার্ড (থাকলে) বা ইউনিয়ন পরিষদ / প্রাণিসম্পদ কর্মকর্তার প্রত্যয়ন।",
        "বীজ, সার, পোনা বা পশুখাদ্য ক্রয়ের সংক্ষিপ্ত ব্যয় পরিকল্পনা।",
        "ব্যাংক অ্যাকাউন্ট নম্বর ও স্থানীয় গ্যারান্টারের NID কপি।",
      ],
      processSteps: [
        {
          step: "০১",
          title: "কৃষি কার্যক্রম ও মৌসুম পর্যালোচনা",
          description:
            "আপনার ফসল বা খামারের পরিকল্পনা অনুযায়ী প্রয়োজনীয় ঋণের পরিমাণ ও সময় নির্ধারণ করা হয়।",
        },
        {
          step: "০২",
          title: "জমি ও স্থানীয় কাগজপত্র সংগ্রহ",
          description:
            "জমির মালিকানা/লিজ কাগজ, কৃষি কার্ড ও স্থানীয় প্রত্যয়নপত্র গুছিয়ে নেওয়া হয়।",
        },
        {
          step: "০৩",
          title: "সরেজমিন খামার পরিদর্শন",
          description:
            "ব্যাংকের কর্মকর্তা খামার বা জমি পরিদর্শন করে সক্ষমতা যাচাই করেন।",
        },
        {
          step: "০৪",
          title: "সময়মতো অর্থ ছাড়",
          description:
            "অনুমোদনের পর চাষ বা খামারের মৌসুম শুরুর আগেই অ্যাকাউন্টে অর্থ ছাড় করা হয়।",
        },
      ],
      faqs: [
        {
          question: "বর্গাচাষি বা লিজ নেওয়া জমিতে কি কৃষি ঋণ পাওয়া যায়?",
          answer:
            "হ্যাঁ, বৈধ লিজ চুক্তিপত্র ও স্থানীয় যাচাই থাকলে বর্গাচাষি ও লিজগ্রহীতারাও কৃষি ঋণের আবেদন করতে পারেন।",
        },
        {
          question: "ডেইরি বা মুরগির খামারের জন্য কি এই ঋণ নেওয়া যাবে?",
          answer:
            "হ্যাঁ, গরু মোটাতাজাকরণ, দুগ্ধ খামার, পোল্ট্রি ও মাছ চাষের জন্য এই ঋণ প্রযোজ্য।",
        },
        {
          question: "কিস্তি পরিশোধের নিয়ম কী?",
          answer:
            "ডেইরি/পোল্ট্রির ক্ষেত্রে মাসিক কিস্তি এবং ফসলের ক্ষেত্রে ফসল কাটার পর এককালীন বা মৌসুমি কিস্তিতে পরিশোধ করা যায়।",
        },
      ],
      importantNote:
        "কৃষি ঋণের সুদের হার ও জামানতবিহীন সীমা বাংলাদেশ ব্যাংকের কৃষি ঋণ নীতিমালা এবং অংশীদার ব্যাংকের শর্ত অনুযায়ী নির্ধারিত হয়।",
    },
  },
  {
    slug: "education-loan",
    iconKey: "education-loan",
    relatedSlugs: ["personal-loan", "medical-loan", "probashi-migration-loan"],
    en: {
      title: "Education Loan",
      category: "Personal & Academic Finance",
      tagline:
        "Academic financing for university tuition, professional degrees, technical diplomas, and overseas study expenses.",
      summary:
        "Invest in higher education at home or abroad without interrupting your academic journey due to upfront tuition costs.",
      overviewParagraphs: [
        "Quality higher education, professional certifications, and international university degrees open transformative career pathways, yet lump-sum semester fees, admission deposits, and living expenses can place heavy pressure on families.",
        "Through RMKS Education Loan coordination, students and their guardians (parents or earning sponsors) can access structured educational financing from partner banks in Bangladesh. Coverage can include tuition fees, laboratory/examination charges, study materials, and travel or accommodation costs for approved domestic and foreign institutions.",
        "Our advisors help families organize admission offer letters, fee schedules, and sponsor income documents so student financing is processed ahead of strict university payment deadlines.",
      ],
      keyHighlights: {
        amountRange: "BDT 1,00,000 – BDT 50,00,000",
        tenure: "12 – 72 Months",
        processingTime: "45 – 65 Working Days",
        collateral: "Guardian Guarantee / Collateral for Higher Limits",
      },
      features: [
        "Covers undergraduate, postgraduate, MBA, medical, engineering, and vocational diplomas.",
        "Applicable for recognized universities in Bangladesh as well as accredited foreign universities.",
        "Direct tuition disbursement option to the educational institution or student account.",
        "Grace period / interest-only servicing options during study tenure (bank-specific).",
        "Fast-track document review aligned with university admission deadlines.",
      ],
      eligibility: [
        "Confirmed admission or enrollment in a recognized domestic or international institution.",
        "Bangladeshi student with an earning parent, spouse, or legal guardian as co-applicant/guarantor.",
        "Sponsor/guardian must demonstrate stable salaried, business, or rental income.",
        "Clean CIB history for the guardian/co-applicant.",
      ],
      documents: [
        "University Admission Offer Letter / Enrollment Confirmation & official Fee Schedule.",
        "Academic transcripts and certificates of the student (SSC, HSC, Bachelor's, etc.).",
        "Student and guardian NID, Passport (for abroad study), and photographs.",
        "Guardian's income proof: 12 months bank statements, salary certificate, or trade license.",
        "Property or FDR/DPS security papers (if required for higher loan amounts).",
      ],
      processSteps: [
        {
          step: "01",
          title: "Fee & Sponsor Assessment",
          description:
            "Review your university fee structure and guardian's income profile with an RMKS education finance advisor.",
        },
        {
          step: "02",
          title: "Admission & Financial File Prep",
          description:
            "Compile offer letters, academic transcripts, and sponsor income statements into a complete bank dossier.",
        },
        {
          step: "03",
          title: "Bank Verification & Appraisal",
          description:
            "Partner bank verifies institution accreditation, guardian income, and CIB clearance.",
        },
        {
          step: "04",
          title: "Sanction & Tuition Release",
          description:
            "Upon approval, funds are released per semester or fee schedule—supporting local or TT/student file remittance abroad.",
        },
      ],
      faqs: [
        {
          question: "Can I get an Education Loan for studying abroad?",
          answer:
            "Yes, partner banks finance accredited overseas universities and can also assist with opening a Student File for foreign tuition remittance.",
        },
        {
          question: "Who needs to sign as co-applicant?",
          answer:
            "An earning parent, spouse, or close guardian with verifiable income must act as co-applicant and guarantor.",
        },
        {
          question: "Does it cover living expenses as well as tuition?",
          answer:
            "Depending on the bank's policy and sanctioned limit, approved living and travel expenses can be included alongside tuition.",
        },
      ],
      importantNote:
        "Loan limits, moratorium (grace) periods, and collateral requirements depend on the destination university and partner bank policy.",
    },
    bn: {
      title: "শিক্ষা ঋণ (Education Loan)",
      category: "ব্যক্তিগত ও উচ্চশিক্ষা অর্থায়ন",
      tagline:
        "দেশ ও বিদেশে বিশ্ববিদ্যালয়ের টিউশন ফি, প্রফেশনাল ডিগ্রি এবং কারিগরি ডিপ্লোমা পড়াশোনার জন্য শিক্ষা অর্থায়ন।",
      summary:
        "টিউশন ফি বা ভর্তি খরচের চাপে পড়াশোনা থামিয়ে না রেখে RMKS-এর ব্যাংকিং সহায়তায় সহজ শর্তে শিক্ষা ঋণ নিন।",
      overviewParagraphs: [
        "দেশ বা বিদেশে মানসম্মত উচ্চশিক্ষা ও পেশাদার ডিগ্রি অর্জনের মাধ্যমে উজ্জ্বল ক্যারিয়ার গড়া সম্ভব, কিন্তু এককালীন সেমিস্টার ফি, ভর্তি জামানত এবং আবাসন খরচ অনেক পরিবারের জন্য বড় চাপ হয়ে দাঁড়ায়।",
        "RMKS-এর শিক্ষা ঋণ সহায়তা সেবার মাধ্যমে শিক্ষার্থী ও তাদের অভিভাবকরা বাংলাদেশের অংশীদার ব্যাংক থেকে পরিকল্পিত শিক্ষা ঋণ নিতে পারেন। স্বীকৃত দেশি ও বিদেশি বিশ্ববিদ্যালয়ের টিউশন ফি, ল্যাব/পরীক্ষা ফি এবং প্রযোজ্য ক্ষেত্রে আবাসন ও যাতায়াত খরচ এই ঋণের আওতায় আসে।",
        "ভর্তির অফার লেটার, ফি শিডিউল এবং অভিভাবকের আয়ের কাগজপত্র দ্রুত সাজিয়ে দিতে আমাদের উপদেষ্টারা সহায়তা করেন, যাতে বিশ্ববিদ্যালয়ের ডেডলাইনের আগেই অর্থায়ন নিশ্চিত হয়।",
      ],
      keyHighlights: {
        amountRange: "১,০০,০০০ – ৫০,০০,০০০ টাকা",
        tenure: "১২ – ৭২ মাস",
        processingTime: "৪৫ – ৬৫ কর্মদিবস",
        collateral: "অভিভাবকের গ্যারান্টি / বড় ঋণে জামানত",
      },
      features: [
        "স্নাতক, স্নাতকোত্তর, এমবিএ, মেডিকেল, ইঞ্জিনিয়ারিং এবং কারিগরি ডিপ্লোমার জন্য প্রযোজ্য।",
        "দেশের স্বীকৃত বিশ্ববিদ্যালয় এবং বিদেশের অনুমোদিত বিশ্ববিদ্যালয়ে ভর্তির ক্ষেত্রে কার্যকর।",
        "সরাসরি বিশ্ববিদ্যালয় বা শিক্ষার্থীর অ্যাকাউন্টে সেমিস্টার অনুযায়ী অর্থ প্রদানের সুবিধা।",
        "ব্যাংক ভেদে পড়াশোনা চলাকালীন কিস্তিতে শিথিলতা (Grace Period) পাওয়ার সুযোগ।",
        "ভর্তির সময়সীমা মাথায় রেখে দ্রুত ফাইল প্রসেসিং সহায়তা।",
      ],
      eligibility: [
        "দেশি বা বিদেশি স্বীকৃত শিক্ষাপ্রতিষ্ঠানে চূড়ান্ত ভর্তি বা অফার লেটার প্রাপ্তি।",
        "শিক্ষার্থীর সহ-আবেদনকারী/গ্যারান্টার হিসেবে নিয়মিত আয়কারী অভিভাবক (মা-বাবা বা স্বামী/স্ত্রী)।",
        "অভিভাবকের স্থায়ী চাকরি, ব্যবসা বা ভাড়া থেকে নিয়মিত আয়ের প্রমাণ।",
        "অভিভাবকের পরিচ্ছন্ন সিআইবি (CIB) রেকর্ড।",
      ],
      documents: [
        "বিশ্ববিদ্যালয়ের অফার লেটার (Offer Letter) এবং অফিসিয়াল টিউশন ফি শিডিউল।",
        "শিক্ষার্থীর এসএসসি, এইচএসসি ও পূর্ববর্তী সকল একাডেমিক সনদ ও নম্বরপত্র।",
        "শিক্ষার্থী ও অভিভাবকের NID, পাসপোর্ট (বিদেশ যাত্রার ক্ষেত্রে) ও ছবি।",
        "অভিভাবকের ১২ মাসের ব্যাংক স্টেটমেন্ট, স্যালারি সার্টিফিকেট বা ট্রেড লাইসেন্স।",
        "বড় ঋণের ক্ষেত্রে সম্পত্তি বা এফডিআর/ডিপিএস জামানতের কাগজপত্র (প্রযোজ্য হলে)।",
      ],
      processSteps: [
        {
          step: "০১",
          title: "ফি ও অভিভাবকের আয় পর্যালোচনা",
          description:
            "বিশ্ববিদ্যালয়ের খরচ এবং অভিভাবকের আয়ের সামর্থ্য যাচাই করে উপযুক্ত শিক্ষা ঋণ নির্ধারণ করা হয়।",
        },
        {
          step: "০২",
          title: "একাডেমিক ও আর্থিক ফাইল প্রস্তুতি",
          description:
            "অফার লেটার, একাডেমিক সনদ ও স্পন্সরের ব্যাংক স্টেটমেন্ট নিয়ে পূর্ণাঙ্গ ফাইল সাজানো হয়।",
        },
        {
          step: "০৩",
          title: "ব্যাংক যাচাই ও মূল্যায়ন",
          description:
            "ব্যাংক শিক্ষাপ্রতিষ্ঠানের স্বীকৃতি, অভিভাবকের আয় ও সিআইবি রিপোর্ট যাচাই করে।",
        },
        {
          step: "০৪",
          title: "মঞ্জুরি ও টিউশন ফি প্রদান",
          description:
            "অনুমোদনের পর সেমিস্টার অনুযায়ী অর্থ ছাড় বা বিদেশে টিউশন রেমিট্যান্স (Student File) সুবিধা দেওয়া হয়।",
        },
      ],
      faqs: [
        {
          question: "বিদেশে পড়াশোনার জন্য কি শিক্ষা ঋণ পাওয়া যায়?",
          answer:
            "হ্যাঁ, স্বীকৃত বিদেশি বিশ্ববিদ্যালয়ে ভর্তির ক্ষেত্রে ব্যাংক শিক্ষা ঋণ এবং স্টুডেন্ট ফাইল খোলার সুবিধা দেয়।",
        },
        {
          question: "সহ-আবেদনকারী হিসেবে কার থাকা প্রয়োজন?",
          answer:
            "নিয়মিত আয়কারী পিতা-মাতা, স্বামী/স্ত্রী বা আইনগত অভিভাবককে সহ-আবেদনকারী ও গ্যারান্টার হতে হয়।",
        },
        {
          question: "থাকা-খাওয়ার খরচও কি এই ঋণের আওতায় আসে?",
          answer:
            "ব্যাংকের নীতিমালা ও অনুমোদিত সীমার মধ্যে থাকলে টিউশন ফির পাশাপাশি আবাসন ও যাতায়াত খরচও অন্তর্ভুক্ত হতে পারে।",
        },
      ],
      importantNote:
        "শিক্ষা ঋণের সীমা, গ্রেস পিরিয়ড এবং জামানতের শর্তাবলি শিক্ষাপ্রতিষ্ঠান ও অংশীদার ব্যাংকের নীতিমালা অনুযায়ী নির্ধারিত হয়।",
    },
  },
  {
    slug: "women-entrepreneur-loan",
    iconKey: "women-entrepreneur-loan",
    relatedSlugs: ["sme-business-loan", "working-capital-loan", "agriculture-loan"],
    en: {
      title: "Women Entrepreneur Loan",
      category: "SME & Empowerment Finance",
      tagline:
        "Preferential low-rate business financing designed exclusively to empower women-led enterprises in Bangladesh.",
      summary:
        "Grow boutiques, online shops, handicrafts, salons, catering, or SMEs with special women entrepreneur credit facilities.",
      overviewParagraphs: [
        "Women entrepreneurs across urban and rural Bangladesh are driving remarkable growth in fashion boutiques, e-commerce, food processing, handicrafts, beauty care, tailoring, and retail trade. To accelerate women's economic leadership, Bangladesh Bank and commercial banks offer dedicated refinance schemes with significantly lower profit/interest rates for women-owned businesses.",
        "RMKS has worked closely with women-led households and micro-entrepreneurs since 2007. Our dedicated advisors guide female business owners through trade license setup, bank account structuring, and credit application preparation—often enabling collateral-free financing up to bank-defined thresholds.",
        "Whether you are scaling an established showroom or formalizing a thriving home-based business, RMKS connects you with women-friendly SME banking desks for respectful, transparent processing.",
      ],
      keyHighlights: {
        amountRange: "BDT 50,000 – BDT 50,00,000",
        tenure: "12 – 60 Months",
        processingTime: "45 – 65 Working Days",
        collateral: "Collateral-free up to eligible SME limit",
      },
      features: [
        "Access to preferential low-interest women entrepreneur banking schemes.",
        "Collateral-free options available with personal guarantee for eligible limits.",
        "Supports boutiques, e-commerce (F-commerce), parlors, handicrafts, catering, and trading.",
        "Hands-on RMKS advisory for business formalization and cash-flow documentation.",
        "Flexible installment plans tailored to monthly business revenue.",
      ],
      eligibility: [
        "Woman entrepreneur aged 18–60 years owning at least 51% share of the business.",
        "Business operating continuously for at least 1 year (6–12 months for micro schemes).",
        "Valid Trade License issued in the woman entrepreneur's name.",
        "Active bank account with verifiable business deposits and clean CIB status.",
      ],
      documents: [
        "Applicant's NID, 2 passport-size photos, and guarantor's NID (usually spouse/family member).",
        "Valid Trade License in the woman entrepreneur's name.",
        "Last 6–12 months business/personal bank statements.",
        "Shop/studio rental agreement or home-based business verification.",
        "Sales records, invoices, or online page/order summaries.",
      ],
      processSteps: [
        {
          step: "01",
          title: "Enterprise Profile Consultation",
          description:
            "Meet with an RMKS advisor to review your business revenue, trade license status, and growth goals.",
        },
        {
          step: "02",
          title: "Documentation & Scheme Matching",
          description:
            "We match your business with specialized women-entrepreneur refinance windows and organize all required papers.",
        },
        {
          step: "03",
          title: "Bank Verification & Interaction",
          description:
            "Bank SME officers verify your shop, workshop, or online operations and complete CIB checks.",
        },
        {
          step: "04",
          title: "Sanction & Business Capital Release",
          description:
            "Approved capital is credited directly to your business bank account so you can scale operations.",
        },
      ],
      faqs: [
        {
          question: "Can home-based or online (F-commerce) women entrepreneurs apply?",
          answer:
            "Yes, provided you hold a valid Trade License and maintain verifiable bank transactions from your business sales.",
        },
        {
          question: "Are interest rates lower for Women Entrepreneur Loans?",
          answer:
            "Yes, under Bangladesh Bank's SME Women Entrepreneur guidelines, partner banks offer subsidized/preferential interest rates.",
        },
        {
          question: "Is collateral mandatory?",
          answer:
            "No, many banks offer collateral-free financing up to designated limits against a personal guarantee.",
        },
      ],
      importantNote:
        "Preferential women entrepreneur rates depend on Bangladesh Bank refinance availability and partner bank SME eligibility criteria.",
    },
    bn: {
      title: "নারী উদ্যোক্তা ঋণ (Women Entrepreneur Loan)",
      category: "এসএমই ও নারীর অর্থনৈতিক ক্ষমতায়ন",
      tagline:
        "বাংলাদেশের নারী পরিচালিত ব্যবসা, বুটিক, অনলাইন শপ, হস্তশিল্প ও ক্ষুদ্র শিল্পের জন্য বিশেষ স্বল্প সুদে ব্যবসা ঋণ।",
      summary:
        "বিশেষ সুবিধাপ্রাপ্ত নারী উদ্যোক্তা স্কিমের আওতায় কম মুনাফার হারে এবং সহজ শর্তে আপনার ব্যবসা বড় করতে RMKS-এর সহায়তা নিন।",
      overviewParagraphs: [
        "শহর ও গ্রাম জুড়ে বাংলাদেশের নারী উদ্যোক্তারা আজ ফ্যাশন বুটিক, অনলাইন ব্যবসা (ই-কমার্স/এফ-কমার্স), বিউটি পার্লার, ক্যাটারিং, হস্তশিল্প এবং খুচরা বাণিজ্যে অসাধারণ অবদান রাখছেন। নারীর অর্থনৈতিক ক্ষমতায়ন ত্বরান্বিত করতে বাংলাদেশ ব্যাংক ও বাণিজ্যিক ব্যাংকগুলো নারী উদ্যোক্তাদের জন্য বিশেষ স্বল্প সুদে ঋণ স্কিম পরিচালনা করে।",
        "২০০৭ সাল থেকে RMKS নারী ও পরিবারভিত্তিক উদ্যোক্তাদের সাথে নিবিড়ভাবে কাজ করে আসছে। ট্রেড লাইসেন্স প্রস্তুত, ব্যাংক অ্যাকাউন্ট পরিচালনা এবং ব্যবসার হিসাব গুছিয়ে ব্যাংকের সামনে উপস্থাপনে আমাদের টিম নারী উদ্যোক্তাদের সরাসরি সহায়তা করে—যাতে নির্দিষ্ট সীমা পর্যন্ত জামানত ছাড়াই ঋণ পাওয়া সহজ হয়।",
        "আপনার ব্যবসা শোরুমভিত্তিক হোক বা ঘরে বসে অনলাইনে পরিচালিত হোক, RMKS আপনাকে নারী-বান্ধব ব্যাংকিং ডেস্কের সাথে সংযুক্ত করে দেয়।",
      ],
      keyHighlights: {
        amountRange: "৫০,০০০ – ৫০,০০,০০০ টাকা",
        tenure: "১২ – ৬০ মাস",
        processingTime: "৪৫ – ৬৫ কর্মদিবস",
        collateral: "নির্ধারিত সীমা পর্যন্ত জামানতবিহীন",
      },
      features: [
        "নারী উদ্যোক্তাদের জন্য বিশেষ স্বল্প সুদ/মুনাফার হারের সুবিধা।",
        "ব্যক্তিগত গ্যারান্টির বিপরীতে নির্দিষ্ট সীমা পর্যন্ত জামানতবিহীন ঋণের সুযোগ।",
        "বুটিক, পার্লার, অনলাইন শপ, হস্তশিল্প, খাদ্য প্রক্রিয়াজাতকরণ ও ট্রেডিংয়ে প্রযোজ্য।",
        "ব্যবসায়িক ডকুমেন্টেশন ও ক্যাশ-ফ্লো প্রোফাইল তৈরিতে RMKS-এর পূর্ণাঙ্গ দিকনির্দেশনা।",
        "মাসিক আয়ের সাথে সামঞ্জস্যপূর্ণ সহজ কিস্তি সুবিধা।",
      ],
      eligibility: [
        "১৮ থেকে ৬০ বছর বয়সী নারী উদ্যোক্তা, যাঁর ব্যবসায় ন্যূনতম ৫১% মালিকানা রয়েছে।",
        "অন্তত ১ বছর ধরে চলমান ব্যবসা (ক্ষুদ্র স্কিমের ক্ষেত্রে ৬–১২ মাস)।",
        "নারী উদ্যোক্তার নিজ নামে বৈধ ট্রেড লাইসেন্স।",
        "সক্রিয় ব্যাংক অ্যাকাউন্টে নিয়মিত ব্যবসায়িক লেনদেন এবং পরিচ্ছন্ন সিআইবি।",
      ],
      documents: [
        "উদ্যোক্তার জাতীয় পরিচয়পত্র (NID), ২ কপি ছবি ও গ্যারান্টারের NID।",
        "নারী উদ্যোক্তার নামে হালনাগাদ ট্রেড লাইসেন্স।",
        "সর্বশেষ ৬–১২ মাসের ব্যবসায়িক বা ব্যক্তিগত ব্যাংক স্টেটমেন্ট।",
        "দোকান/স্টুডিওর ভাড়ার চুক্তিপত্র বা গৃহভিত্তিক ব্যবসার প্রমাণপত্র।",
        "বিক্রয় খাতা, ইনভয়েস বা অনলাইন অর্ডারের সারসংক্ষেপ।",
      ],
      processSteps: [
        {
          step: "০১",
          title: "উদ্যোক্তা প্রোফাইল আলোচনা",
          description:
            "আপনার ব্যবসার আয়, ট্রেড লাইসেন্স ও ভবিষ্যৎ পরিকল্পনা নিয়ে RMKS উপদেষ্টার সাথে কথা বলুন।",
        },
        {
          step: "০২",
          title: "স্কিম নির্বাচন ও ফাইল প্রস্তুতি",
          description:
            "নারী উদ্যোক্তাদের জন্য বিশেষ ব্যাংক স্কিম অনুযায়ী সকল কাগজপত্র নির্ভুলভাবে সাজানো হয়।",
        },
        {
          step: "০৩",
          title: "ব্যাংক পরিদর্শন ও যাচাই",
          description:
            "ব্যাংকের এসএমই কর্মকর্তা আপনার দোকান, ওয়ার্কশপ বা অনলাইন কার্যক্রম ও সিআইবি যাচাই করেন।",
        },
        {
          step: "০৪",
          title: "অনুমোদন ও মূলধন ছাড়",
          description:
            "ঋণ অনুমোদনের পর সরাসরি আপনার ব্যবসায়িক অ্যাকাউন্টে অর্থ জমা হয়।",
        },
      ],
      faqs: [
        {
          question: "ঘরে বসে অনলাইন (F-commerce) ব্যবসার জন্য কি লোন পাওয়া যায়?",
          answer:
            "হ্যাঁ, বৈধ ট্রেড লাইসেন্স এবং ব্যাংক অ্যাকাউন্টে বিক্রির লেনদেন থাকলে অনলাইন নারী উদ্যোক্তারাও আবেদন করতে পারেন।",
        },
        {
          question: "নারী উদ্যোক্তা ঋণে কি সুদের হার কম থাকে?",
          answer:
            "হ্যাঁ, বাংলাদেশ ব্যাংকের নির্দেশনা অনুযায়ী নারী উদ্যোক্তারা ভর্তুকিযুক্ত স্বল্প সুদের হারে ঋণ সুবিধা পান।",
        },
        {
          question: "জামানত দেওয়া কি বাধ্যতামূলক?",
          answer:
            "না, নির্দিষ্ট সীমা পর্যন্ত ব্যক্তিগত গ্যারান্টির মাধ্যমে জামানতবিহীন ঋণ পাওয়া সম্ভব।",
        },
      ],
      importantNote:
        "স্বল্প সুদের হার বাংলাদেশ ব্যাংকের পুনঃঅর্থায়ন তহবিলের প্রাপ্যতা এবং অংশীদার ব্যাংকের এসএমই নীতিমালার ওপর নির্ভর করে।",
    },
  },
  {
    slug: "car-loan",
    iconKey: "car-loan",
    relatedSlugs: ["personal-loan", "home-loan", "sme-business-loan"],
    en: {
      title: "Vehicle & Car Loan",
      category: "Vehicle & Auto Finance",
      tagline:
        "Auto financing for brand-new, reconditioned, or pre-owned family cars, motorcycles, and commercial transport.",
      summary:
        "Drive home your personal or business vehicle with fast auto-loan coordination and clear dealer quotation support.",
      overviewParagraphs: [
        "Owning a reliable personal car or commercial vehicle enhances family mobility and business productivity across Bangladesh. Whether you are purchasing a reconditioned Japanese sedan, a brand-new SUV, a commuter motorcycle, or a commercial pickup/microbus, partner banks offer structured auto-finance packages tailored to your monthly income.",
        "RMKS simplifies the coordination between you, the automobile showroom or seller, and the lending bank. Our team helps review vehicle quotations, BRTA registration status, and comprehensive insurance requirements while preparing your income and CIB documentation.",
        "With flexible down-payment options and repayment tenures up to 5–6 years, borrowers can enjoy predictable monthly EMIs while preserving liquid cash for family or business priorities.",
      ],
      keyHighlights: {
        amountRange: "BDT 1,50,000 – BDT 60,00,000",
        tenure: "12 – 72 Months",
        processingTime: "45 – 65 Working Days",
        collateral: "Hypothecation of Financed Vehicle",
      },
      features: [
        "Covers brand-new, reconditioned, and eligible pre-owned vehicles from registered dealers.",
        "Finances up to 50%–70% of vehicle price depending on Bangladesh Bank auto-loan rules.",
        "Seamless coordination with BRTA joint-registration / hypothecation formalities.",
        "Available for salaried executives, professionals, and SME business owners.",
        "Comprehensive motor insurance guidance included in the financing checklist.",
      ],
      eligibility: [
        "Bangladeshi citizen aged 22–65 years with regular verifiable income.",
        "Minimum 1–2 years of employment or established business operations.",
        "Ability to pay the mandatory equity/down-payment directly to the dealer.",
        "Clean CIB record and valid NID/TIN.",
      ],
      documents: [
        "Applicant's NID, photographs, and e-TIN / latest tax return.",
        "Last 6–12 months bank statements and salary certificate or business trade license.",
        "Formal Vehicle Quotation / Proforma Invoice from an authorized showroom.",
        "BRTA Blue Book / registration & tax token copy (for pre-owned vehicles).",
        "Utility bill copy for current residence verification.",
      ],
      processSteps: [
        {
          step: "01",
          title: "Vehicle Quotation & Budget Check",
          description:
            "Bring your showroom quotation so RMKS can calculate your eligible loan-to-value ratio and monthly EMI.",
        },
        {
          step: "02",
          title: "Income & Dealer File Assembly",
          description:
            "We package your income records, quotation, and KYC papers for swift bank review.",
        },
        {
          step: "03",
          title: "Bank Appraisal & Approval",
          description:
            "The bank verifies your income, CIB status, and vehicle valuation before issuing a Pay Order commitment.",
        },
        {
          step: "04",
          title: "Down Payment, BRTA & Delivery",
          description:
            "You pay your equity share, the bank issues the Pay Order to the dealer, and you take delivery after BRTA hypothecation.",
        },
      ],
      faqs: [
        {
          question: "Can I finance a reconditioned or used car?",
          answer:
            "Yes, partner banks finance both brand-new and reconditioned cars, as well as eligible pre-owned vehicles within age limits.",
        },
        {
          question: "What percentage of the car price do I have to pay upfront?",
          answer:
            "Typically borrowers fund 30% to 50% as down payment depending on current Bangladesh Bank auto-loan LTV guidelines.",
        },
        {
          question: "Is comprehensive insurance mandatory?",
          answer:
            "Yes, partner banks require comprehensive motor insurance covering the vehicle during the loan tenure.",
        },
      ],
      importantNote:
        "Auto loan LTV ratios, vehicle age limits, and interest rates are governed by Bangladesh Bank directives and partner bank policies.",
    },
    bn: {
      title: "গাড়ি ও যানবাহন ঋণ (Vehicle & Car Loan)",
      category: "অটো ও যানবাহন অর্থায়ন",
      tagline:
        "ব্র্যান্ড-নিউ, রিকন্ডিশন্ড বা ব্যবহৃত প্রাইভেট কার, মোটরসাইকেল এবং বাণিজ্যিক গাড়ি ক্রয়ের জন্য অটো ফাইন্যান্স।",
      summary:
        "শ্যোরুম কোটেশন ও বিআরটিএ (BRTA) কাগজপত্র সমন্বয়ের মাধ্যমে দ্রুত ও সহজ কিস্তিতে গাড়ি কিনতে RMKS-এর সহায়তা নিন।",
      overviewParagraphs: [
        "পরিবারের যাতায়াত সুবিধা বা ব্যবসার গতি বাড়াতে একটি নির্ভরযোগ্য গাড়ি বা বাণিজ্যিক যানবাহন অত্যন্ত প্রয়োজনীয়। তবে গাড়ি কেনার ক্ষেত্রে একবারে পুরো টাকা পরিশোধ না করে ব্যাংক ঋণের মাধ্যমে সহজ মাসিক কিস্তিতে গাড়ি কেনা অনেক বেশি সাশ্রয়ী।",
        "RMKS গ্রাহক, গাড়ির শোরুম এবং অংশীদার ব্যাংকের মধ্যে সেতুবন্ধন হিসেবে কাজ করে। শোরুমের প্রফর্মা ইনভয়েস, বিআরটিএ কাগজপত্র, ইন্স্যুরেন্স এবং আপনার আয়ের ফাইল একসাথে গুছিয়ে দেওয়ায় ঋণ অনুমোদন প্রক্রিয়া অনেক দ্রুত হয়।",
        "৫ থেকে ৬ বছর পর্যন্ত কিস্তির মেয়াদ থাকায় চাকরিজীবী, পেশাজীবী ও ব্যবসায়ীরা নিজস্ব সঞ্চয় অক্ষুণ্ণ রেখেই গাড়ির মালিক হতে পারেন।",
      ],
      keyHighlights: {
        amountRange: "১,৫০,০০০ – ৬০,০০,০০০ টাকা",
        tenure: "১২ – ৭২ মাস",
        processingTime: "৪৫ – ৬৫ কর্মদিবস",
        collateral: "ক্রয়কৃত গাড়ির হাইপোথিকেশন",
      },
      features: [
        "ব্র্যান্ড-নিউ, রিকন্ডিশন্ড ও নির্দিষ্ট বয়সসীমার ব্যবহৃত গাড়ির জন্য প্রযোজ্য।",
        "বাংলাদেশ ব্যাংকের নিয়ম অনুযায়ী গাড়ির মূল্যের ৫০%–৭০% পর্যন্ত ব্যাংক অর্থায়ন।",
        "বিআরটিএ (BRTA) যৌথ নিবন্ধন ও হাইপোথিকেশন প্রক্রিয়ায় সহায়তা।",
        "চাকরিজীবী, ডাক্তার/ইঞ্জিনিয়ার এবং ব্যবসায়ীদের জন্য উপযোগী।",
        "কম্প্রিহেনসিভ মোটর ইন্স্যুরেন্স প্রক্রিয়ায় সঠিক দিকনির্দেশনা।",
      ],
      eligibility: [
        "২২ থেকে ৬৫ বছর বয়সী বাংলাদেশি নাগরিক ও নিয়মিত আয়কারী।",
        "কমপক্ষে ১–২ বছরের চাকরি বা প্রতিষ্ঠিত ব্যবসার প্রমাণ।",
        "নির্ধারিত ডাউন পেমেন্ট শোরুমে পরিশোধের সক্ষমতা।",
        "পরিচ্ছন্ন সিআইবি (CIB) রেকর্ড এবং বৈধ NID ও ই-টিন।",
      ],
      documents: [
        "আবেদনকারীর NID, ছবি এবং ই-টিন / সর্বশেষ আয়কর রিটার্ন।",
        "সর্বশেষ ৬–১২ মাসের ব্যাংক স্টেটমেন্ট, স্যালারি সার্টিফিকেট বা ট্রেড লাইসেন্স।",
        "অনুমোদিত শোরুম থেকে গাড়ির প্রফর্মা ইনভয়েস / কোটেশন।",
        "ব্যবহৃত গাড়ির ক্ষেত্রে বিআরটিএ ব্লু-বুক, ফিটনেস ও ট্যাক্স টোকেনের কপি।",
        "বর্তমান ঠিকানার ইউটিলিটি বিলের কপি।",
      ],
      processSteps: [
        {
          step: "০১",
          title: "গাড়ির কোটেশন ও বাজেট যাচাই",
          description:
            "শোরুমের কোটেশন অনুযায়ী ব্যাংক থেকে কত টাকা ঋণ পাওয়া যাবে এবং মাসিক কিস্তি কত হবে তা হিসাব করা হয়।",
        },
        {
          step: "০২",
          title: "আয় ও ডিলার ফাইল প্রস্তুতি",
          description:
            "আপনার আয়ের প্রমাণপত্র, কোটেশন ও কেওয়াইসি কাগজপত্র ব্যাংকের জন্য প্রস্তুত করা হয়।",
        },
        {
          step: "০৩",
          title: "ব্যাংক যাচাই ও অনুমোদন",
          description:
            "ব্যাংক আপনার আয়, সিআইবি ও গাড়ির মূল্য যাচাই করে পে-অর্ডার অনুমোদন করে।",
        },
        {
          step: "০৪",
          title: "ডাউন পেমেন্ট, বিআরটিএ ও ডেলিভারি",
          description:
            "আপনার অংশ পরিশোধের পর ব্যাংক শোরুমে পে-অর্ডার দেয় এবং বিআরটিএ নিবন্ধন শেষে গাড়ি ডেলিভারি হয়।",
        },
      ],
      faqs: [
        {
          question: "রিকন্ডিশন্ড বা ব্যবহৃত গাড়ির জন্য কি ঋণ পাওয়া যায়?",
          answer:
            "হ্যাঁ, নতুন ও রিকন্ডিশন্ড গাড়ির পাশাপাশি নির্দিষ্ট বয়সসীমার মধ্যে থাকা ব্যবহৃত গাড়ির জন্যও ব্যাংক ঋণ দেয়।",
        },
        {
          question: "ডাউন পেমেন্ট হিসেবে কত শতাংশ টাকা দিতে হয়?",
          answer:
            "বাংলাদেশ ব্যাংকের নীতিমালা অনুযায়ী সাধারণত গাড়ির দামের ৩০% থেকে ৫০% ডাউন পেমেন্ট দিতে হয়।",
        },
        {
          question: "গাড়ির ইন্স্যুরেন্স কি বাধ্যতামূলক?",
          answer:
            "হ্যাঁ, ঋণ চলাকালীন সময়ে গাড়ির কম্প্রিহেনসিভ ইন্স্যুরেন্স করা বাধ্যতামূলক।",
        },
      ],
      importantNote:
        "অটো লোনের এলটিভি (LTV) অনুপাত, গাড়ির বয়সসীমা ও সুদের হার বাংলাদেশ ব্যাংক ও সংশ্লিষ্ট ব্যাংকের নীতিমালা অনুযায়ী নির্ধারিত হয়।",
    },
  },
  {
    slug: "probashi-migration-loan",
    iconKey: "probashi-migration-loan",
    relatedSlugs: ["remittance-backed-loan", "personal-loan", "home-loan"],
    en: {
      title: "Probashi / Migration Loan",
      category: "Expatriate & Migration Finance",
      tagline:
        "Affordable overseas employment financing for verified workers holding valid work visas and BMET clearance.",
      summary:
        "Cover visa processing, airfare, and legal migration expenses without falling into high-interest informal debt.",
      overviewParagraphs: [
        "Hundreds of thousands of Bangladeshi workers travel abroad each year for employment across the Middle East, Europe, Japan, and Southeast Asia. Unfortunately, many aspiring migrants sell family land or borrow from informal lenders at exorbitant rates to pay visa and travel costs.",
        "Through RMKS Probashi & Migration Loan support, verified outbound workers can access formal, regulated migration financing from specialized and commercial banks. These facilities help cover BMET-approved agency fees, medical tests, air tickets, and initial settlement costs at fair, transparent profit rates.",
        "Once employed abroad, borrowers repay the loan comfortably from monthly inward remittance sent through official banking channels—protecting family assets back home.",
      ],
      keyHighlights: {
        amountRange: "BDT 50,000 – BDT 5,00,000",
        tenure: "12 – 36 Months",
        processingTime: "45 – 65 Working Days",
        collateral: "Guarantor / Collateral-free up to bank cap",
      },
      features: [
        "Protects families from selling land or taking high-interest informal loans.",
        "Supports BMET-cleared work visas, including JICA/Japan, Middle East, and Europe placements.",
        "Easy monthly repayment through official inward remittance channels.",
        "Fast processing aligned with flight dates and visa expiry timelines.",
        "Guided support for local guarantor and family verification.",
      ],
      eligibility: [
        "Bangladeshi citizen aged 18–45 years holding a valid overseas employment visa.",
        "BMET smart card / emigration clearance or verified recruitment demand letter.",
        "Creditworthy local family guarantor (parent, spouse, or sibling) residing in Bangladesh.",
        "Valid passport and medical fitness clearance.",
      ],
      documents: [
        "Applicant's valid Passport, NID, and Visa copy.",
        "BMET Smart Card / Manpower Clearance and overseas job contract / demand letter.",
        "Air ticket itinerary and recruiting agency payment receipt (where applicable).",
        "Local guarantor's NID, 2 photos, income proof, and utility bill.",
        "Bank account details for remittance repayment.",
      ],
      processSteps: [
        {
          step: "01",
          title: "Visa & BMET Verification",
          description:
            "RMKS checks your valid visa, job contract, and BMET clearance status to confirm migration loan eligibility.",
        },
        {
          step: "02",
          title: "Guarantor & File Preparation",
          description:
            "We organize your passport, visa, agency receipts, and local family guarantor documents.",
        },
        {
          step: "03",
          title: "Urgent Bank Appraisal",
          description:
            "Partner bank conducts expedited verification considering your scheduled departure date.",
        },
        {
          step: "04",
          title: "Disbursement & Remittance Setup",
          description:
            "Funds are disbursed for migration expenses, and an official remittance repayment account is linked.",
        },
      ],
      faqs: [
        {
          question: "Can JICA or Japan-bound trainees/workers apply?",
          answer:
            "Yes, outbound workers with verified Japan/TIT/SSW or other country work visas and BMET clearance can apply.",
        },
        {
          question: "Is a local guarantor required?",
          answer:
            "Yes, an earning or asset-holding family guarantor in Bangladesh is typically required.",
        },
        {
          question: "How is the loan repaid from abroad?",
          answer:
            "Monthly installments are deposited via legal banking remittance channels into the linked loan account.",
        },
      ],
      importantNote:
        "Migration loans require authentic BMET clearance and verifiable employment visas; RMKS strictly supports legal migration pathways.",
    },
    bn: {
      title: "প্রবাসী ও অভিবাসন ঋণ (Probashi Loan)",
      category: "প্রবাসী ও অভিবাসন অর্থায়ন",
      tagline:
        "বৈধ ওয়ার্ক ভিসা ও বিএমইটি (BMET) ছাড়পত্রপ্রাপ্ত বিদেশগামী কর্মীদের জন্য স্বল্প সুদে নিরাপদ অভিবাসন ঋণ।",
      summary:
        "চড়া সুদে ধার বা জমি বিক্রি না করে বৈধ ব্যাংকিং চ্যানেলে ভিসা ও বিমান টিকিটের খরচ মেটাতে RMKS-এর সহায়তা নিন।",
      overviewParagraphs: [
        "প্রতি বছর লাখ লাখ বাংলাদেশি কর্মী মধ্যপ্রাচ্য, ইউরোপ, জাপান ও দক্ষিণ-পূর্ব এশিয়ার বিভিন্ন দেশে কর্মসংস্থানের উদ্দেশ্যে যাত্রা করেন। কিন্তু ভিসা প্রসেসিং, মেডিকেল ও বিমান টিকিটের খরচ মেটাতে গিয়ে অনেকেই পৈতৃক জমি বিক্রি করেন বা চড়া সুদে মহাজনি ঋণের ফাঁদে পড়েন।",
        "RMKS-এর প্রবাসী ও অভিবাসন ঋণ সহায়তার মাধ্যমে বৈধ ভিসা ও বিএমইটি (BMET) স্মার্ট কার্ডধারী কর্মীরা বিশেষায়িত ও বাণিজ্যিক ব্যাংক থেকে স্বল্প সুদে অভিবাসন ঋণ নিতে পারেন।",
        "বিদেশে কর্মসংস্থান শুরু করার পর বৈধ ব্যাংকিং চ্যানেলে প্রেরিত রেমিট্যান্সের মাধ্যমেই মাসিক কিস্তি সহজে পরিশোধ করা যায়, ফলে পরিবারের সম্পদ সুরক্ষিত থাকে।",
      ],
      keyHighlights: {
        amountRange: "৫০,০০০ – ৫,০০,০০০ টাকা",
        tenure: "১২ – ৩৬ মাস",
        processingTime: "৪৫ – ৬৫ কর্মদিবস",
        collateral: "গ্যারান্টার / নির্ধারিত সীমায় জামানতবিহীন",
      },
      features: [
        "জমি বিক্রি বা চড়া সুদের অনানুষ্ঠানিক ঋণ থেকে পরিবারকে সুরক্ষা।",
        "জাপান (JICA/SSW), মধ্যপ্রাচ্য ও ইউরোপসহ বৈধ ওয়ার্ক ভিসায় প্রযোজ্য।",
        "বৈধ রেমিট্যান্স চ্যানেলে সহজ মাসিক কিস্তি পরিশোধের সুবিধা।",
        "ফ্লাইটের তারিখ বিবেচনায় দ্রুত ফাইল প্রসেসিং সহায়তা।",
        "দেশে থাকা গ্যারান্টার ও পারিবারিক যাচাই প্রক্রিয়ায় পূর্ণাঙ্গ দিকনির্দেশনা।",
      ],
      eligibility: [
        "১৮ থেকে ৪৫ বছর বয়সী বৈধ বিদেশি কর্মসংস্থান ভিসাপ্রাপ্ত বাংলাদেশি নাগরিক।",
        "বিএমইটি (BMET) স্মার্ট কার্ড / বহির্গমন ছাড়পত্র এবং চাকরির চুক্তিপত্র।",
        "বাংলাদেশে বসবাসরত গ্রহণযোগ্য পারিবারিক গ্যারান্টার (মা-বাবা, স্ত্রী বা ভাই-বোন)।",
        "বৈধ পাসপোর্ট এবং মেডিকেল ফিটনেস সনদ।",
      ],
      documents: [
        "আবেদনকারীর বৈধ পাসপোর্ট, NID এবং ভিসার কপি।",
        "বিএমইটি স্মার্ট কার্ড / ম্যানপাওয়ার ক্লিয়ারেন্স ও চাকরির চুক্তিপত্র।",
        "বিমান টিকিটের বুকিং ও রিক্রুটিং এজেন্সির রশিদ (প্রযোজ্য ক্ষেত্রে)।",
        "স্থানীয় গ্যারান্টারের NID, ২ কপি ছবি, আয়ের প্রমাণ ও ইউটিলিটি বিল।",
        "রেমিট্যান্স পরিশোধের জন্য ব্যাংক অ্যাকাউন্ট তথ্য।",
      ],
      processSteps: [
        {
          step: "০১",
          title: "ভিসা ও বিএমইটি যাচাই",
          description:
            "আপনার ভিসা, চাকরির চুক্তি ও বিএমইটি ক্লিয়ারেন্স যাচাই করে অভিবাসন ঋণের যোগ্যতা নিশ্চিত করা হয়।",
        },
        {
          step: "০২",
          title: "গ্যারান্টার ও ফাইল প্রস্তুতি",
          description:
            "পাসপোর্ট, ভিসা ও দেশে থাকা গ্যারান্টারের কাগজপত্র ব্যাংকের নিয়ম অনুযায়ী সাজানো হয়।",
        },
        {
          step: "০৩",
          title: "দ্রুত ব্যাংক মূল্যায়ন",
          description:
            "ফ্লাইটের সময়সূচি বিবেচনা করে ব্যাংক দ্রুত যাচাই প্রক্রিয়া সম্পন্ন করে।",
        },
        {
          step: "০৪",
          title: "অর্থ ছাড় ও রেমিট্যান্স সংযোগ",
          description:
            "অনুমোদনের পর অভিবাসন খরচের অর্থ ছাড় করা হয় এবং রেমিট্যান্স অ্যাকাউন্ট যুক্ত করা হয়।",
        },
      ],
      faqs: [
        {
          question: "জাপান বা JICA প্রশিক্ষণপ্রাপ্ত কর্মীরা কি আবেদন করতে পারবেন?",
          answer:
            "হ্যাঁ, বৈধ ভিসা ও বিএমইটি ছাড়পত্র থাকলে জাপানসহ যেকোনো স্বীকৃত দেশের কর্মীরা আবেদন করতে পারেন।",
        },
        {
          question: "দেশে গ্যারান্টার থাকা কি বাধ্যতামূলক?",
          answer:
            "হ্যাঁ, বাংলাদেশে বসবাসরত একজন পরিবারের সদস্য বা গ্রহণযোগ্য গ্যারান্টার থাকা প্রয়োজন।",
        },
        {
          question: "বিদেশ থেকে কিস্তি কীভাবে পরিশোধ করবো?",
          answer:
            "বৈধ ব্যাংকিং চ্যানেল বা মানি ট্রান্সফারের মাধ্যমে সরাসরি আপনার লিংকড লোন অ্যাকাউন্টে কিস্তি পাঠানো যায়।",
        },
      ],
      importantNote:
        "অভিবাসন ঋণের জন্য অবশ্যই বৈধ বিএমইটি ছাড়পত্র ও যাচাইযোগ্য ওয়ার্ক ভিসা থাকতে হবে; RMKS শুধুমাত্র বৈধ অভিবাসন প্রক্রিয়ায় সহায়তা করে।",
    },
  },
  {
    slug: "medical-loan",
    iconKey: "medical-loan",
    relatedSlugs: ["personal-loan", "salary-loan", "education-loan"],
    en: {
      title: "Medical & Healthcare Loan",
      category: "Personal & Healthcare Finance",
      tagline:
        "Priority financial support for surgeries, critical care, diagnostic treatments, and hospital bills.",
      summary:
        "Ensure timely, quality medical treatment for yourself or loved ones without waiting to liquidate long-term assets.",
      overviewParagraphs: [
        "Medical emergencies and planned surgeries—such as cardiac care, orthopedic procedures, maternity, oncology, or overseas treatment—often require immediate hospital deposits that exceed monthly household cash reserves.",
        "RMKS prioritizes Medical & Healthcare Loan files to help salaried employees, professionals, and business owners secure rapid bank liquidity. By organizing hospital cost estimates alongside your income and KYC records, our team minimizes back-and-forth delays during sensitive family moments.",
        "Funds are disbursed directly to your bank account and repaid in manageable monthly installments over 1 to 5 years.",
      ],
      keyHighlights: {
        amountRange: "BDT 50,000 – BDT 15,00,000",
        tenure: "12 – 60 Months",
        processingTime: "45 – 65 Working Days (Priority)",
        collateral: "Unsecured (Guarantor may apply)",
      },
      features: [
        "Priority file review for urgent hospital admission or surgical schedules.",
        "Covers domestic private hospitals as well as overseas medical travel.",
        "No property mortgage required for eligible salaried and business applicants.",
        "Flexible repayment tenure from 12 to 60 months.",
        "Compassionate, end-to-end documentation support by RMKS advisors.",
      ],
      eligibility: [
        "Bangladeshi citizen aged 22–60 years with verifiable monthly income.",
        "Salaried employee, self-employed professional, or established business owner.",
        "Valid medical estimate or doctor's prescription/hospital admission letter.",
        "Clean CIB record.",
      ],
      documents: [
        "Applicant's NID, 2 photographs, and guarantor's NID.",
        "Hospital treatment estimate, doctor's prescription, or diagnostic report.",
        "Last 6–12 months bank statements and salary certificate / trade license.",
        "Latest utility bill for residence verification.",
      ],
      processSteps: [
        {
          step: "01",
          title: "Priority Need Assessment",
          description:
            "Share your hospital cost estimate and income profile with RMKS for fast-track eligibility matching.",
        },
        {
          step: "02",
          title: "Rapid File Preparation",
          description:
            "We assemble medical estimates, bank statements, and KYC records immediately.",
        },
        {
          step: "03",
          title: "Expedited Bank Review",
          description:
            "Submitted on priority to partner banks for CIB and income verification.",
        },
        {
          step: "04",
          title: "Direct Account Disbursement",
          description:
            "Approved funds are transferred directly to your bank account for immediate hospital settlement.",
        },
      ],
      faqs: [
        {
          question: "How quickly can a Medical Loan be processed?",
          answer:
            "With complete income and hospital documents, partner banks typically process priority medical files within 45–65 working days.",
        },
        {
          question: "Can I apply for a family member's treatment?",
          answer:
            "Yes, you can borrow based on your own income to fund treatment for parents, spouse, children, or siblings.",
        },
      ],
      importantNote:
        "Processing speed depends on completeness of income/CIB records and partner bank credit policies.",
    },
    bn: {
      title: "চিকিৎসা ও স্বাস্থ্য ঋণ (Medical Loan)",
      category: "ব্যক্তিগত ও স্বাস্থ্যসেবা অর্থায়ন",
      tagline:
        "অপারেশন, জরুরি চিকিৎসা, ডায়াগনস্টিক এবং হাসপাতালের বিল পরিশোধের জন্য অগ্রাধিকারভিত্তিক ঋণ সহায়তা।",
      summary:
        "জরুরি মুহূর্তে সম্পদ বিক্রি না করে দ্রুত ও সহজ কিস্তিতে নিজের বা পরিবারের সুচিকিৎসা নিশ্চিত করতে RMKS-এর সহায়তা নিন।",
      overviewParagraphs: [
        "হৃদরোগ, অর্থোপেডিক সার্জারি, ক্যান্সার চিকিৎসা বা জরুরি হাসপাতালের ভর্তি ও অপারেশনের জন্য অনেক সময় তাৎক্ষণিক বড় অঙ্কের টাকার প্রয়োজন হয়, যা সঞ্চয়ে নাও থাকতে পারে।",
        "RMKS চিকিৎসা ঋণের আবেদনগুলোকে সর্বোচ্চ অগ্রাধিকার দিয়ে প্রসেস করতে সহায়তা করে। হাসপাতালের সম্ভাব্য খরচের বিবরণী ও আপনার আয়ের কাগজপত্র দ্রুত সাজিয়ে দেওয়ার মাধ্যমে আমরা ব্যাংকের অনুমোদন প্রক্রিয়া সহজ করে দিই।",
        "অনুমোদিত অর্থ সরাসরি আপনার অ্যাকাউন্টে জমা হয় এবং ১ থেকে ৫ বছরের সহজ মাসিক কিস্তিতে পরিশোধ করা যায়।",
      ],
      keyHighlights: {
        amountRange: "৫০,০০০ – ১৫,০০,০০০ টাকা",
        tenure: "১২ – ৬০ মাস",
        processingTime: "৪৫ – ৬৫ কর্মদিবস (অগ্রাধিকার)",
        collateral: "জামানতবিহীন",
      },
      features: [
        "জরুরি সার্জারি বা হাসপাতাল ভর্তির ক্ষেত্রে অগ্রাধিকারভিত্তিক ফাইল প্রসেসিং।",
        "দেশের বেসরকারি হাসপাতাল এবং বিদেশে চিকিৎসার খরচের জন্য প্রযোজ্য।",
        "যোগ্য আবেদনকারীর জন্য কোনো স্থাবর সম্পত্তি বন্ধকের প্রয়োজন নেই।",
        "১২ থেকে ৬০ মাস পর্যন্ত সহজ মাসিক কিস্তির সুবিধা।",
      ],
      eligibility: [
        "২২ থেকে ৬০ বছর বয়সী নিয়মিত আয়কারী বাংলাদেশি নাগরিক।",
        "চাকরিজীবী, পেশাজীবী অথবা প্রতিষ্ঠিত ব্যবসায়ী।",
        "হাসপাতালের খরচের এস্টিমেট বা চিকিৎসকের ব্যবস্থাপত্র।",
        "পরিচ্ছন্ন সিআইবি (CIB) রেকর্ড।",
      ],
      documents: [
        "আবেদনকারীর NID, ২ কপি ছবি ও গ্যারান্টারের NID।",
        "হাসপাতালের খরচের এস্টিমেট, ডাক্তারের প্রেসক্রিপশন বা রিপোর্ট।",
        "সর্বশেষ ৬–১২ মাসের ব্যাংক স্টেটমেন্ট এবং স্যালারি সার্টিফিকেট / ট্রেড লাইসেন্স।",
        "বর্তমান ঠিকানার ইউটিলিটি বিল।",
      ],
      processSteps: [
        {
          step: "০১",
          title: "অগ্রাধিকারভিত্তিক মূল্যায়ন",
          description:
            "হাসপাতালের খরচ ও আপনার আয়ের তথ্য দিয়ে দ্রুত যোগ্যতা যাচাই করা হয়।",
        },
        {
          step: "০২",
          title: "দ্রুত ফাইল প্রস্তুতি",
          description:
            "চিকিৎসার কাগজপত্র ও ব্যাংক স্টেটমেন্ট তাৎক্ষণিকভাবে গুছিয়ে নেওয়া হয়।",
        },
        {
          step: "০৩",
          title: "ব্যাংকের জরুরি যাচাই",
          description:
            "অগ্রাধিকার ভিত্তিতে ব্যাংকে জমা দিয়ে সিআইবি ও আয় যাচাই সম্পন্ন করা হয়।",
        },
        {
          step: "০৪",
          title: "সরাসরি অর্থ ছাড়",
          description:
            "অনুমোদনের পর সরাসরি আপনার অ্যাকাউন্টে টাকা জমা হয়।",
        },
      ],
      faqs: [
        {
          question: "চিকিৎসা ঋণ পেতে কত সময় লাগে?",
          answer:
            "সকল কাগজপত্র সঠিক থাকলে সাধারণত ৪৫ থেকে ৬৫ কর্মদিবসের মধ্যে প্রসেসিং সম্পন্ন হয়।",
        },
        {
          question: "পরিবারের সদস্যের চিকিৎসার জন্য কি আবেদন করা যাবে?",
          answer:
            "হ্যাঁ, মা-বাবা, স্ত্রী বা সন্তানের চিকিৎসার জন্য আপনার আয়ের ভিত্তিতে ঋণ নেওয়া যাবে।",
        },
      ],
      importantNote:
        "প্রসেসিং সময় আবেদনকারীর কাগজপত্রের পূর্ণতা ও ব্যাংকের নীতিমালার ওপর নির্ভরশীল।",
    },
  },
  {
    slug: "working-capital-loan",
    iconKey: "working-capital-loan",
    relatedSlugs: ["sme-business-loan", "women-entrepreneur-loan", "agriculture-loan"],
    en: {
      title: "Working Capital Loan",
      category: "SME & Commercial Finance",
      tagline:
        "Revolving Cash Credit (CC), Overdraft (OD), and short-term liquidity to keep daily business operations running smoothly.",
      summary:
        "Bridge supplier payments, seasonal stock buildup, and receivable cycles without disrupting business cash flow.",
      overviewParagraphs: [
        "Even profitable businesses face timing gaps between paying suppliers upfront and collecting receivables from buyers 30 to 90 days later. A Working Capital Loan—structured as Cash Credit (CC), Overdraft (OD), or short-term revolving facility—gives enterprises an on-demand credit limit so operations never stall.",
        "Unlike a standard term loan where interest accrues on the full sanctioned amount from day one, revolving working capital facilities allow businesses to pay interest only on the amount actually utilized and for the exact number of days used.",
        "RMKS helps wholesalers, manufacturers, contractors, and importers organize stock statements, receivable ledgers, and bank turnover summaries to secure optimal working capital limits.",
      ],
      keyHighlights: {
        amountRange: "BDT 3,00,000 – BDT 2,00,00,000+",
        tenure: "12 Months (Annually Renewable)",
        processingTime: "45 – 65 Working Days",
        collateral: "Stock Hypothecation / Property Mortgage",
      },
      features: [
        "Pay profit/interest only on the utilized portion of your sanctioned limit.",
        "Annual renewal facility tailored to growing business turnover.",
        "Ideal for seasonal inventory stocking, raw material purchase, and payroll continuity.",
        "Supports CC (Hypo), Secured Overdraft (SOD), and Trade Finance extensions.",
      ],
      eligibility: [
        "Established trading, manufacturing, or service enterprise with 2+ years operational history.",
        "Consistent annual turnover routed through commercial bank accounts.",
        "Valid Trade License, TIN, VAT/BIN (where applicable), and clean CIB.",
      ],
      documents: [
        "Updated Trade License, TIN, VAT/BIN, and ownership/incorporation papers.",
        "12–24 months business bank statements showing healthy credit turnover.",
        "Inventory/stock statement, receivables list, and financial statements.",
        "Collateral property deeds or FDR/deposit documents (if applicable).",
      ],
      processSteps: [
        {
          step: "01",
          title: "Cash-Cycle Assessment",
          description:
            "Determine the ideal CC or OD limit based on your monthly inventory and receivable cycle.",
        },
        {
          step: "02",
          title: "Stock & Turnover Dossier",
          description:
            "RMKS prepares your stock summary, buyer/supplier profile, and collateral chain papers.",
        },
        {
          step: "03",
          title: "Bank Inspection & Valuation",
          description:
            "Credit officers inspect warehouse/shop stock and verify security valuation.",
        },
        {
          step: "04",
          title: "Limit Activation",
          description:
            "Draw and repay flexibly within your sanctioned working capital limit throughout the year.",
        },
      ],
      faqs: [
        {
          question: "How is Working Capital different from a regular Term Loan?",
          answer:
            "A term loan is repaid in fixed monthly EMIs, whereas a working capital CC/OD limit lets you withdraw and deposit repeatedly as business cash flows in and out.",
        },
        {
          question: "Can the limit be increased next year?",
          answer:
            "Yes, upon annual renewal, limits can be enhanced if your business turnover and repayment conduct are strong.",
        },
      ],
      importantNote:
        "Working capital limits require periodic stock reporting and annual renewal per lending bank terms.",
    },
    bn: {
      title: "চলতি মূলধন ঋণ (Working Capital Loan)",
      category: "এসএমই ও বাণিজ্যিক অর্থায়ন",
      tagline:
        "দৈনন্দিন ব্যবসার নগদ প্রবাহ সচল রাখতে রিভলভিং সিসি (CC), ওভারড্রাফট (OD) এবং স্বল্পমেয়াদী মূলধন সুবিধা।",
      summary:
        "কাঁচামাল ক্রয়, মৌসুমি পণ্য মজুত এবং সরবরাহকারীর বিল পরিশোধ নির্বিঘ্ন রাখতে RMKS-এর সহায়তায় ওয়ার্কিং ক্যাপিটাল লিমিট চালু করুন।",
      overviewParagraphs: [
        "লাভজনক ব্যবসাতেও অনেক সময় সরবরাহকারীকে নগদে টাকা পরিশোধ করা এবং ক্রেতার কাছ থেকে বকেয়া আদায়ের মধ্যে ৩০ থেকে ৯০ দিনের ব্যবধান থাকে। এই সময় ব্যবসার গতি সচল রাখতে চলতি মূলধন ঋণ (CC/OD) অত্যন্ত কার্যকর।",
        "সাধারণ টার্ম লোনের মতো পুরো টাকার ওপর সুদ না দিয়ে রিভলভিং ওয়ার্কিং ক্যাপিটাল সুবিধায় আপনি কেবল যতটুকু টাকা যত দিন ব্যবহার করবেন, ঠিক ততটুকুর ওপরই সুদ দিতে হয়।",
        "RMKS পাইকার, উৎপাদনকারী, ঠিকাদার ও আমদানিকারকদের স্টক বিবরণী, বকেয়া হিসাব এবং ব্যাংক টার্নওভার সাজিয়ে উপযুক্ত চলতি মূলধন সীমা পেতে সহায়তা করে।",
      ],
      keyHighlights: {
        amountRange: "৩,০০,০০০ – ২,০০,০০,০০০+ টাকা",
        tenure: "১২ মাস (বাৎসরিক নবায়নযোগ্য)",
        processingTime: "৪৫ – ৬৫ কর্মদিবস",
        collateral: "পণ্য মজুত হাইপোথিকেশন / সম্পত্তি বন্ধক",
      },
      features: [
        "কেবল ব্যবহৃত অর্থের ওপর নির্ধারিত দিনের জন্য সুদ প্রযোজ্য।",
        "ব্যবসার টার্নওভার বৃদ্ধির সাথে সাথে প্রতি বছর নবায়ন ও সীমা বাড়ানোর সুযোগ।",
        "মৌসুমি স্টক, কাঁচামাল ক্রয় ও বেতন-ভাতা পরিশোধে তাৎক্ষণিক তারল্য সহায়তা।",
      ],
      eligibility: [
        "ন্যূনতম ২ বছর ধরে চলমান প্রতিষ্ঠিত ব্যবসা প্রতিষ্ঠান।",
        "ব্যাংক অ্যাকাউন্টে নিয়মিত ও শক্তিশালী ব্যবসায়িক লেনদেন।",
        "বৈধ ট্রেড লাইসেন্স, ই-টিন, ভ্যাট/বিন এবং পরিচ্ছন্ন সিআইবি।",
      ],
      documents: [
        "হালনাগাদ ট্রেড লাইসেন্স, ই-টিন, ভ্যাট ও মালিকানার কাগজপত্র।",
        "১২–২৪ মাসের ব্যবসায়িক ব্যাংক স্টেটমেন্ট।",
        "পণ্য মজুত (Stock) বিবরণী, প্রাপ্য হিসাব ও আর্থিক প্রতিবেদন।",
        "জামানতের জমির দলিল বা এফডিআর কাগজপত্র (প্রযোজ্য ক্ষেত্রে)।",
      ],
      processSteps: [
        {
          step: "০১",
          title: "ক্যাশ-সাইকেল পর্যালোচনা",
          description:
            "মাসিক পণ্য মজুত ও বকেয়া আদায়ের চক্র অনুযায়ী প্রয়োজনীয় CC/OD সীমা নির্ধারণ করা হয়।",
        },
        {
          step: "০২",
          title: "স্টক ও টার্নওভার ফাইল প্রস্তুতি",
          description:
            "মজুতের হিসাব ও জামানতের কাগজপত্র ব্যাংকের মানদণ্ডে সাজানো হয়।",
        },
        {
          step: "০৩",
          title: "ব্যাংক পরিদর্শন ও মূল্যায়ন",
          description:
            "ব্যাংকের কর্মকর্তা গুদাম/দোকানের মজুত ও জামানত যাচাই করেন।",
        },
        {
          step: "০৪",
          title: "লিমিট চালু",
          description:
            "সারা বছর ব্যবসার প্রয়োজন অনুযায়ী টাকা উত্তোলন ও জমা করার সুবিধা চালু হয়।",
        },
      ],
      faqs: [
        {
          question: "ওয়ার্কিং ক্যাপিটাল ও টার্ম লোনের মধ্যে পার্থক্য কী?",
          answer:
            "টার্ম লোনে প্রতি মাসে নির্দিষ্ট কিস্তি দিতে হয়, আর ওয়ার্কিং ক্যাপিটাল (CC/OD) লিমিটে ব্যবসার প্রয়োজন অনুযায়ী বারবার টাকা তোলা ও জমা দেওয়া যায়।",
        },
        {
          question: "পরের বছর কি ঋণের সীমা বাড়ানো যায়?",
          answer:
            "হ্যাঁ, ব্যবসার টার্নওভার ভালো থাকলে বাৎসরিক নবায়নের সময় লিমিট বাড়ানো সম্ভব।",
        },
      ],
      importantNote:
        "চলতি মূলধন সীমার জন্য নিয়মিত স্টক রিপোর্ট প্রদান এবং বাৎসরিক নবায়ন প্রক্রিয়া অনুসরণ করতে হয়।",
    },
  },
  {
    slug: "salary-loan",
    iconKey: "salary-loan",
    relatedSlugs: ["personal-loan", "professional-loan", "car-loan"],
    en: {
      title: "Salary Loan",
      category: "Personal & Retail Finance",
      tagline:
        "Fast-track personal credit tailored for corporate, bank, NGO, and government salaried employees.",
      summary:
        "Enjoy streamlined documentation and competitive rates backed by your regular monthly payroll.",
      overviewParagraphs: [
        "Salaried professionals working in government offices, multinational corporations, banks, telecoms, RMG buying houses, universities, and established NGOs enjoy preferential credit terms from commercial banks due to predictable payroll income.",
        "RMKS helps salaried applicants leverage their employer category and payroll banking history to secure higher multiples of their monthly salary with faster processing and minimal paperwork.",
      ],
      keyHighlights: {
        amountRange: "BDT 50,000 – BDT 20,00,000",
        tenure: "12 – 60 Months",
        processingTime: "45 – 65 Working Days",
        collateral: "Unsecured (Payroll-backed)",
      },
      features: [
        "Faster approval turnaround for confirmed permanent employees.",
        "Preferential interest slabs for listed corporate and government organizations.",
        "Minimal paperwork when salary is routed through a partner bank.",
      ],
      eligibility: [
        "Permanent confirmed employee with minimum 6–12 months in current organization.",
        "Salary credited directly to a bank account.",
        "Age 22–60 years with clean CIB record.",
      ],
      documents: [
        "NID, 2 photos, and office ID card copy.",
        "Letter of Introduction (LOI) / Salary Certificate and last 3 months pay slips.",
        "Last 6 months salary bank statement and latest utility bill.",
      ],
      processSteps: [
        {
          step: "01",
          title: "Employer & Payroll Check",
          description: "Verify your organization tier and maximum eligible salary multiple.",
        },
        {
          step: "02",
          title: "LOI & Statement Review",
          description: "RMKS checks your LOI, pay slips, and bank statement accuracy.",
        },
        {
          step: "03",
          title: "Bank Verification",
          description: "Quick HR verification and CIB screening by the partner bank.",
        },
        {
          step: "04",
          title: "Disbursement",
          description: "Loan proceeds credited straight to your salary account.",
        },
      ],
      faqs: [
        {
          question: "Can contractual employees apply?",
          answer:
            "Some partner banks accept long-term contractual staff in reputed NGOs or multinationals, subject to contract validity.",
        },
      ],
      importantNote:
        "Salary loan multiples and rates depend on employer listing and net take-home pay.",
    },
    bn: {
      title: "স্যালারি লোন (Salary Loan)",
      category: "ব্যক্তিগত ও বেতনভুক্ত অর্থায়ন",
      tagline:
        "সরকারি, কর্পোরেট, ব্যাংক ও এনজিও চাকরিজীবীদের জন্য নিয়মিত বেতনের ভিত্তিতে দ্রুত ও সহজ ব্যক্তিগত ঋণ।",
      summary:
        "নিয়মিত বেতন অ্যাকাউন্টের মাধ্যমে কম কাগজপত্রে ও দ্রুত সময়ে স্যালারি লোন পেতে RMKS-এর সহায়তা নিন।",
      overviewParagraphs: [
        "সরকারি প্রতিষ্ঠান, কর্পোরেট কোম্পানি, ব্যাংক, বিশ্ববিদ্যালয় ও প্রতিষ্ঠিত এনজিওর স্থায়ী চাকরিজীবীরা নিয়মিত মাসিক বেতনের কারণে ব্যাংক থেকে বিশেষ সুবিধায় ঋণ পেয়ে থাকেন।",
        "আপনার প্রতিষ্ঠানের ধরন ও বেতন কাঠামো অনুযায়ী সর্বোচ্চ কত গুণ ঋণ পাওয়া যাবে তা যাচাই করে RMKS দ্রুত ফাইল প্রসেসিংয়ে সহায়তা করে।",
      ],
      keyHighlights: {
        amountRange: "৫০,০০০ – ২০,০০,০০০ টাকা",
        tenure: "১২ – ৬০ মাস",
        processingTime: "৪৫ – ৬৫ কর্মদিবস",
        collateral: "জামানতবিহীন",
      },
      features: [
        "স্থায়ী চাকরিজীবীদের জন্য দ্রুত অনুমোদন প্রক্রিয়া।",
        "তালিকাভুক্ত প্রতিষ্ঠানের কর্মীদের জন্য বিশেষ মুনাফার হার।",
        "সহজ মাসিক কিস্তিতে পরিশোধ।",
      ],
      eligibility: [
        "বর্তমান কর্মস্থলে ন্যূনতম ৬–১২ মাসের স্থায়ী চাকরি।",
        "ব্যাংক অ্যাকাউন্টের মাধ্যমে নিয়মিত বেতন গ্রহণ।",
        "বয়স ২২–৬০ বছর এবং পরিচ্ছন্ন সিআইবি।",
      ],
      documents: [
        "NID, ২ কপি ছবি ও অফিস আইডি কার্ড।",
        "স্যালারি সার্টিফিকেট (LOI) ও সর্বশেষ ৩ মাসের পে-স্লিপ।",
        "সর্বশেষ ৬ মাসের ব্যাংক স্টেটমেন্ট ও ইউটিলিটি বিল।",
      ],
      processSteps: [
        {
          step: "০১",
          title: "প্রতিষ্ঠান ও বেতন যাচাই",
          description: "আপনার নিট বেতন অনুযায়ী ঋণের সীমা হিসাব করা হয়।",
        },
        {
          step: "০২",
          title: "কাগজপত্র প্রস্তুতি",
          description: "LOI, পে-স্লিপ ও স্টেটমেন্ট যাচাই করে ফাইল সাজানো হয়।",
        },
        {
          step: "০৩",
          title: "ব্যাংক যাচাই",
          description: "HR ভেরিফিকেশন ও সিআইবি ক্লিয়ারেন্স সম্পন্ন হয়।",
        },
        {
          step: "০৪",
          title: "অর্থ ছাড়",
          description: "সরাসরি আপনার বেতন অ্যাকাউন্টে টাকা জমা হয়।",
        },
      ],
      faqs: [
        {
          question: "চুক্তিভিত্তিক কর্মীরা কি আবেদন করতে পারবেন?",
          answer:
            "প্রতিষ্ঠিত এনজিও বা বহুজাতিক সংস্থার দীর্ঘমেয়াদী চুক্তিভিত্তিক কর্মীদের জন্য ব্যাংক ভেদে সুযোগ রয়েছে।",
        },
      ],
      importantNote:
        "বেতন ঋণের সীমা ও শর্তাবলি কর্মস্থলের তালিকাভুক্তি ও নিট বেতনের ওপর নির্ভরশীল।",
    },
  },
  {
    slug: "professional-loan",
    iconKey: "professional-loan",
    relatedSlugs: ["personal-loan", "salary-loan", "sme-business-loan"],
    en: {
      title: "Professional Loan",
      category: "Personal & Professional Finance",
      tagline:
        "Dedicated credit line for doctors, engineers, architects, chartered accountants, and legal practitioners.",
      summary:
        "Finance clinic setups, chamber equipment, or personal commitments with professional-tier banking privileges.",
      overviewParagraphs: [
        "Licensed professionals—including physicians, dentists, civil/IT engineers, architects, chartered accountants, and advocates—often earn through a mix of institutional retainers, private practice, and consultancy fees.",
        "RMKS connects qualified professionals with specialized banking products that recognize professional degrees (BMDC, IEB, ICAB, Bar Council) and practice income, offering higher unsecured limits and tailored repayment terms.",
      ],
      keyHighlights: {
        amountRange: "BDT 1,00,000 – BDT 25,00,000",
        tenure: "12 – 60 Months",
        processingTime: "45 – 65 Working Days",
        collateral: "Unsecured for Eligible Professionals",
      },
      features: [
        "Higher loan ceilings recognizing professional credentials and practice income.",
        "Suitable for clinic/chamber setup, diagnostic tools, or personal needs.",
        "Preferential processing fees and flexible tenures.",
      ],
      eligibility: [
        "Registered Doctor (BMDC), Engineer (IEB), CA (ICAB), Architect (IAB), or Advocate.",
        "Minimum 1–2 years of active practice or institutional service.",
        "Clean CIB record and verifiable banking deposits.",
      ],
      documents: [
        "NID, photos, and professional registration certificate (BMDC / IEB / ICAB / Bar).",
        "Last 12 months bank statements showing practice/salary deposits.",
        "e-TIN, tax return, and chamber/office address proof.",
      ],
      processSteps: [
        {
          step: "01",
          title: "Credential & Income Review",
          description: "Verify your professional registration and combined practice/salary income.",
        },
        {
          step: "02",
          title: "Dossier Assembly",
          description: "Organize professional certificates, bank statements, and tax records.",
        },
        {
          step: "03",
          title: "Bank Appraisal",
          description: "Partner bank verifies practice location and CIB record.",
        },
        {
          step: "04",
          title: "Sanction & Release",
          description: "Receive approved funds directly in your bank account.",
        },
      ],
      faqs: [
        {
          question: "Can private-practice doctors without a fixed salary apply?",
          answer:
            "Yes, banks accept verified chamber practice deposits and BMDC registration for professional loans.",
        },
      ],
      importantNote:
        "Professional loan eligibility is governed by valid regulatory membership and verifiable banking income.",
    },
    bn: {
      title: "পেশাজীবী ঋণ (Professional Loan)",
      category: "ব্যক্তিগত ও পেশাজীবী অর্থায়ন",
      tagline:
        "ডাক্তার, ইঞ্জিনিয়ার, আর্কিটেক্ট, চার্টার্ড অ্যাকাউন্ট্যান্ট ও আইনজীবীদের জন্য বিশেষায়িত ঋণ সুবিধা।",
      summary:
        "চেম্বার স্থাপন, যন্ত্রপাতি ক্রয় বা ব্যক্তিগত প্রয়োজনে পেশাজীবী স্বীকৃতির ভিত্তিতে সহজ ঋণ পান।",
      overviewParagraphs: [
        "চিকিৎসক, প্রকৌশলী, স্থপতি, চার্টার্ড অ্যাকাউন্ট্যান্ট এবং আইনজীবীদের মতো নিবন্ধিত পেশাজীবীদের আয়ের ধরন সাধারণ চাকরিজীবীদের চেয়ে ভিন্ন হয়ে থাকে।",
        "BMDC, IEB, ICAB বা বার কাউন্সিল নিবন্ধনের ভিত্তিতে RMKS পেশাজীবীদের জন্য বিশেষায়িত ব্যাংক ঋণ সমন্বয় করে, যাতে চেম্বার উন্নয়ন বা ব্যক্তিগত প্রয়োজনে উচ্চ সীমার ঋণ পাওয়া যায়।",
      ],
      keyHighlights: {
        amountRange: "১,০০,০০০ – ২৫,০০,০০০ টাকা",
        tenure: "১২ – ৬০ মাস",
        processingTime: "৪৫ – ৬৫ কর্মদিবস",
        collateral: "জামানতবিহীন (যোগ্য পেশাজীবীদের জন্য)",
      },
      features: [
        "পেশাদার ডিগ্রি ও প্র্যাকটিস আয়ের ভিত্তিতে উচ্চতর ঋণসীমা।",
        "ক্লিনিক, চেম্বার বা অফিস আধুনিকায়নে ব্যবহারযোগ্য।",
        "সহজ ও নমনীয় কিস্তি সুবিধা।",
      ],
      eligibility: [
        "নিবন্ধিত ডাক্তার, ইঞ্জিনিয়ার, সিএ, স্থপতি বা আইনজীবী।",
        "ন্যূনতম ১–২ বছরের পেশাগত অভিজ্ঞতা।",
        "পরিচ্ছন্ন সিআইবি ও নিয়মিত ব্যাংক লেনদেন।",
      ],
      documents: [
        "NID, ছবি ও পেশাগত নিবন্ধন সনদ (BMDC/IEB/ICAB/Bar)।",
        "সর্বশেষ ১২ মাসের ব্যাংক স্টেটমেন্ট।",
        "ই-টিন, আয়কর রিটার্ন ও চেম্বার/অফিসের ঠিকানার প্রমাণ।",
      ],
      processSteps: [
        {
          step: "০১",
          title: "সনদ ও আয় পর্যালোচনা",
          description: "আপনার পেশাগত সনদ ও আয়ের বিবরণী যাচাই করা হয়।",
        },
        {
          step: "০২",
          title: "ফাইল প্রস্তুতি",
          description: "নিবন্ধন ও ব্যাংক স্টেটমেন্ট দিয়ে পূর্ণাঙ্গ ফাইল তৈরি হয়।",
        },
        {
          step: "০৩",
          title: "ব্যাংক মূল্যায়ন",
          description: "চেম্বার পরিদর্শন ও সিআইবি যাচাই সম্পন্ন হয়।",
        },
        {
          step: "০৪",
          title: "অর্থ ছাড়",
          description: "অনুমোদনের পর অ্যাকাউন্টে অর্থ জমা হয়।",
        },
      ],
      faqs: [
        {
          question: "শুধুমাত্র প্রাইভেট প্র্যাকটিস করা ডাক্তাররা কি আবেদন করতে পারবেন?",
          answer:
            "হ্যাঁ, বিএমডিসি নিবন্ধন এবং ব্যাংক স্টেটমেন্টে চেম্বার আয়ের প্রমাণ থাকলে আবেদন করা যাবে।",
        },
      ],
      importantNote:
        "পেশাজীবী ঋণের জন্য বৈধ পেশাগত নিবন্ধন ও যাচাইযোগ্য ব্যাংক লেনদেন থাকা আবশ্যক।",
    },
  },
];

export const FINANCE_LOAN_MAP: Record<string, FinanceLoanRecord> =
  Object.fromEntries(FINANCE_LOANS_DATA.map((loan) => [loan.slug, loan]));

export function getFinanceLoanBySlug(slug: string): FinanceLoanRecord | null {
  return FINANCE_LOAN_MAP[slug] ?? null;
}
