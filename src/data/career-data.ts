export type JobCategoryKey =
  | "microfinance"
  | "education_health"
  | "legal_youth";

export type JobLocationKey =
  | "dhaka"
  | "regional"
  | "campuses";

export interface JobPosting {
  id: string;
  categoryKey: JobCategoryKey;
  categoryLabel: string;
  locationKey: JobLocationKey;
  employmentType: string;
  deadline: string;
  title: string;
  summary: string;
  locationLabel: string;
  experienceLabel: string;
  responsibilities: string[];
  requirements: string[];
}

export interface CareerStat {
  value: string;
  label: string;
}

export interface CulturePillar {
  number: string;
  title: string;
  description: string;
}

export interface CareerContent {
  hero: {
    eyebrow: string;
    titlePrefix: string;
    titleHighlight: string;
    description: string;
    stats: CareerStat[];
  };
  filters: {
    searchLabel: string;
    searchPlaceholder: string;
    categoryLabel: string;
    allCategoriesLabel: string;
    categories: { key: JobCategoryKey; label: string }[];
    locationLabel: string;
    allLocationsLabel: string;
    locations: { key: JobLocationKey; label: string }[];
    showingPrefix: string;
    ofLabel: string;
    positionsLabel: string;
    clearAllLabel: string;
    emptyTitle: string;
    emptyDescription: string;
    resetFiltersLabel: string;
    pageLabel: string;
    previousLabel: string;
    nextLabel: string;
    viewDetailsLabel: string;
  };
  dialog: {
    closeLabel: string;
    responsibilitiesTitle: string;
    requirementsTitle: string;
    applyCtaLabel: string;
    deadlinePrefix: string;
  };
  jobs: JobPosting[];
  detailsPage: {
    backLabel: string;
    overviewTitle: string;
    benefitsTitle: string;
    benefits: string[];
    summaryCardTitle: string;
    categoryLabel: string;
    typeLabel: string;
    locationLabel: string;
    experienceLabel: string;
    deadlineLabel: string;
    applyFormEyebrow: string;
    applyFormTitle: string;
    applyFormSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    nameError: string;
    emailLabel: string;
    emailPlaceholder: string;
    emailError: string;
    phoneLabel: string;
    phonePlaceholder: string;
    cvLinkLabel: string;
    cvLinkPlaceholder: string;
    coverNoteLabel: string;
    coverNotePlaceholder: string;
    coverNoteError: string;
    submitLabel: string;
    submittingLabel: string;
    relatedTitle: string;
    relatedViewLabel: string;
  };
  culture: {
    eyebrow: string;
    title: string;
    pillars: CulturePillar[];
  };
}

export const careerContentEn: CareerContent = {
  hero: {
    eyebrow: "Careers at RMKS",
    titlePrefix: "Build a Purpose-Driven Career",
    titleHighlight: "With RMKS",
    description:
      "Join a multidisciplinary team driving microfinance, education, healthcare, legal protection, housing, and youth employment across Bangladesh since 2007.",
    stats: [
      { value: "06", label: "Open Roles" },
      { value: "04", label: "Directorates" },
      { value: "2007", label: "Est. Heritage" },
    ],
  },
  filters: {
    searchLabel: "Search open positions",
    searchPlaceholder: "Search open positions",
    categoryLabel: "Filter by Category",
    allCategoriesLabel: "All Categories",
    categories: [
      { key: "microfinance", label: "Microfinance & Banking" },
      { key: "education_health", label: "Education & Healthcare" },
      { key: "legal_youth", label: "Legal, Youth & Operations" },
    ],
    locationLabel: "Filter by Location",
    allLocationsLabel: "All Locations",
    locations: [
      { key: "dhaka", label: "Dhaka Head Office" },
      { key: "regional", label: "Regional Branches & Centers" },
      { key: "campuses", label: "RMKS Campuses & Hospital" },
    ],
    showingPrefix: "Showing",
    ofLabel: "of",
    positionsLabel: "open positions",
    clearAllLabel: "Clear all filters",
    emptyTitle: "No matching positions found",
    emptyDescription:
      "Try adjusting your search keyword, category, or location filter to view available opportunities at RMKS.",
    resetFiltersLabel: "Reset All Filters",
    pageLabel: "Page",
    previousLabel: "Previous",
    nextLabel: "Next",
    viewDetailsLabel: "View Details & Apply",
  },
  dialog: {
    closeLabel: "Close",
    responsibilitiesTitle: "Key Responsibilities",
    requirementsTitle: "Qualifications & Experience",
    applyCtaLabel: "Apply via Coordination Desk",
    deadlinePrefix: "Deadline:",
  },
  jobs: [
    {
      id: "branch-microfinance-officer",
      categoryKey: "microfinance",
      categoryLabel: "Microfinance & Banking",
      locationKey: "regional",
      employmentType: "Full-Time",
      deadline: "Deadline: 30 Jan 2027",
      title: "Branch Microfinance Officer",
      summary:
        "Manage community savings groups, conduct field credit assessments, and support household enterprise growth across regional RMKS branches.",
      locationLabel: "Regional Branches",
      experienceLabel: "1–3 Years Experience",
      responsibilities: [
        "Organize and facilitate weekly community savings and micro-credit group meetings.",
        "Conduct field-level household and small-enterprise creditworthiness assessments.",
        "Maintain accurate member passbooks, disbursement records, and repayment schedules.",
      ],
      requirements: [
        "Bachelor's degree in Finance, Economics, Accounting, or Social Sciences.",
        "1–3 years of field experience in microfinance or community banking.",
        "Strong interpersonal skills and willingness to travel across regional branches.",
      ],
    },
    {
      id: "credit-bank-loan-specialist",
      categoryKey: "microfinance",
      categoryLabel: "Microfinance & Banking",
      locationKey: "dhaka",
      employmentType: "Full-Time",
      deadline: "Deadline: 05 Feb 2027",
      title: "Credit & Bank Loan Advisory Specialist",
      summary:
        "Prepare SME financial feasibility files, guide documentation audits, and coordinate with partner commercial banks for institutional loan processing.",
      locationLabel: "Dhaka Head Office",
      experienceLabel: "3–5 Years Experience",
      responsibilities: [
        "Prepare bankable SME loan proposals, cash-flow projections, and risk briefs.",
        "Verify legal, collateral, and financial documentation prior to bank submission.",
        "Liaise with commercial bank credit teams to track approvals and disbursements.",
      ],
      requirements: [
        "BBA/MBA in Finance, Banking, or Accounting.",
        "3–5 years of experience in SME credit analysis or commercial bank loan advisory.",
        "Proficiency in financial modeling and regulatory compliance documentation.",
      ],
    },
    {
      id: "lecturer-senior-teacher",
      categoryKey: "education_health",
      categoryLabel: "Education & Healthcare",
      locationKey: "campuses",
      employmentType: "Full-Time",
      deadline: "Deadline: 10 Feb 2027",
      title: "Lecturer / Senior Teacher (Academic Programs)",
      summary:
        "Deliver high-standard classroom instruction, mentor students, and contribute to curriculum development across RMKS School, College & University.",
      locationLabel: "RMKS Campuses",
      experienceLabel: "2+ Years Teaching",
      responsibilities: [
        "Conduct engaging lectures, lab sessions, and structured academic assessments.",
        "Mentor students on academic progression and scholarship readiness.",
        "Collaborate with department heads on syllabus updates and teaching quality.",
      ],
      requirements: [
        "Master's degree in a relevant academic discipline with strong academic record.",
        "Minimum 2 years of teaching experience at school, college, or university level.",
        "Commitment to student-centered pedagogy and institutional values.",
      ],
    },
    {
      id: "medical-officer-outreach",
      categoryKey: "education_health",
      categoryLabel: "Education & Healthcare",
      locationKey: "campuses",
      employmentType: "Full-Time",
      deadline: "Deadline: 12 Feb 2027",
      title: "Medical Officer — Community Outreach",
      summary:
        "Provide primary clinical consultations, oversee mobile health screening camps, and support patient care at RMKS Medical College & Hospital.",
      locationLabel: "RMKS Medical Hospital",
      experienceLabel: "MBBS + BMDC Reg.",
      responsibilities: [
        "Deliver primary outpatient consultations and maternal/child health screenings.",
        "Lead mobile medical camps in underserved rural and peri-urban communities.",
        "Coordinate patient referrals and clinical records with hospital specialists.",
      ],
      requirements: [
        "MBBS degree with valid BMDC registration.",
        "Clinical experience in primary care or community health outreach.",
        "Strong diagnostic judgment and compassionate patient communication.",
      ],
    },
    {
      id: "legal-aid-coordinator",
      categoryKey: "legal_youth",
      categoryLabel: "Legal, Youth & Operations",
      locationKey: "dhaka",
      employmentType: "Full-Time",
      deadline: "Deadline: 15 Feb 2027",
      title: "Legal Aid & Women's Rights Coordinator",
      summary:
        "Lead confidential legal counseling, family mediation sessions, and rights advocacy workshops for women and children.",
      locationLabel: "Dhaka Head Office",
      experienceLabel: "LL.B / LL.M + 2 Yrs",
      responsibilities: [
        "Manage confidential legal aid intake, counseling, and case referral pathways.",
        "Facilitate community-level family mediation and legal awareness workshops.",
        "Coordinate with panel advocates, local administration, and welfare agencies.",
      ],
      requirements: [
        "LL.B / LL.M degree; Bangladesh Bar Council enrollment preferred.",
        "At least 2 years of experience in legal aid, human rights, or family law.",
        "High sensitivity, confidentiality, and strong Bengali/English communication.",
      ],
    },
    {
      id: "vocational-training-instructor",
      categoryKey: "legal_youth",
      categoryLabel: "Legal, Youth & Operations",
      locationKey: "regional",
      employmentType: "Full-Time",
      deadline: "Deadline: 20 Feb 2027",
      title: "Vocational Training & Placement Instructor",
      summary:
        "Train young adults in technical trades and digital skills, and coordinate job placement with partner corporate employers.",
      locationLabel: "Regional Training Centers",
      experienceLabel: "2+ Years Training",
      responsibilities: [
        "Deliver hands-on vocational and digital literacy training modules.",
        "Assess trainee competencies and guide portfolio/interview preparation.",
        "Build employer partnerships to place graduates into sustainable jobs.",
      ],
      requirements: [
        "Bachelor's or Diploma in Engineering, IT, or Technical Education.",
        "2+ years of experience in vocational instruction or workforce development.",
        "Strong coaching mindset and industry networking skills.",
      ],
    },
  ],
  detailsPage: {
    backLabel: "Back to Open Positions",
    overviewTitle: "Role Overview",
    benefitsTitle: "Why Join RMKS",
    benefits: [
      "Competitive institutional remuneration with festival bonuses and annual increments.",
      "Structured training, mentorship, and career progression across RMKS directorates.",
      "Supportive, merit-based work environment serving communities nationwide since 2007.",
    ],
    summaryCardTitle: "Position Summary",
    categoryLabel: "Department",
    typeLabel: "Employment Type",
    locationLabel: "Work Location",
    experienceLabel: "Experience",
    deadlineLabel: "Application Deadline",
    applyFormEyebrow: "Direct Application",
    applyFormTitle: "Apply for This Role",
    applyFormSubtitle:
      "Submit your details and CV link below. Our HR coordination desk reviews every application.",
    nameLabel: "Full Name",
    namePlaceholder: "Enter your full name",
    nameError: "Please enter your full name.",
    emailLabel: "Email Address",
    emailPlaceholder: "you@example.com",
    emailError: "Enter an email address in the format you@example.com.",
    phoneLabel: "Phone Number",
    phonePlaceholder: "+880 1XXX-XXXXXX",
    cvLinkLabel: "CV / Resume or LinkedIn URL",
    cvLinkPlaceholder: "https://drive.google.com/... or LinkedIn profile",
    coverNoteLabel: "Brief Cover Note",
    coverNotePlaceholder:
      "Share why you are a strong fit for this position at RMKS...",
    coverNoteError: "Please include a brief cover note.",
    submitLabel: "Submit Application",
    submittingLabel: "Submitting...",
    relatedTitle: "Other Open Positions at RMKS",
    relatedViewLabel: "View Role",
  },
  culture: {
    eyebrow: "Institutional Culture",
    title: "Why Build Your Career at RMKS",
    pillars: [
      {
        number: "01",
        title: "Meaningful Community Impact",
        description:
          "Every role directly advances financial inclusion, education, healthcare, or legal protection.",
      },
      {
        number: "02",
        title: "Structured Growth & Training",
        description:
          "Clear career progression, annual performance reviews, and continuous professional development.",
      },
      {
        number: "03",
        title: "Transparent & Inclusive",
        description:
          "Merit-based hiring and supportive team culture across all branches and campuses.",
      },
    ],
  },
};

export const careerContentBn: CareerContent = {
  hero: {
    eyebrow: "RMKS-এ ক্যারিয়ার",
    titlePrefix: "উদ্দেশ্যমূলক ক্যারিয়ার গড়ে তুলুন",
    titleHighlight: "RMKS-এর সাথে",
    description:
      "২০০৭ সাল থেকে বাংলাদেশজুড়ে ক্ষুদ্রঋণ, শিক্ষা, স্বাস্থ্যসেবা, আইনি সুরক্ষা, আবাসন ও যুব কর্মসংস্থানে কাজ করা বহুমুখী দলের অংশ হোন।",
    stats: [
      { value: "০৬", label: "খোলা পদ" },
      { value: "০৪", label: "অধিদপ্তর" },
      { value: "২০০৭", label: "প্রতিষ্ঠাকাল" },
    ],
  },
  filters: {
    searchLabel: "পদ অনুসন্ধান করুন",
    searchPlaceholder: "পদ অনুসন্ধান করুন",
    categoryLabel: "বিভাগ অনুযায়ী ফিল্টার",
    allCategoriesLabel: "সকল বিভাগ",
    categories: [
      { key: "microfinance", label: "ক্ষুদ্রঋণ ও ব্যাংকিং" },
      { key: "education_health", label: "শিক্ষা ও স্বাস্থ্যসেবা" },
      { key: "legal_youth", label: "আইন, যুব ও পরিচালনা" },
    ],
    locationLabel: "অবস্থান অনুযায়ী ফিল্টার",
    allLocationsLabel: "সকল অবস্থান",
    locations: [
      { key: "dhaka", label: "ঢাকা প্রধান কার্যালয়" },
      { key: "regional", label: "আঞ্চলিক শাখা ও কেন্দ্র" },
      { key: "campuses", label: "RMKS ক্যাম্পাস ও হাসপাতাল" },
    ],
    showingPrefix: "দেখানো হচ্ছে",
    ofLabel: "এর মধ্যে",
    positionsLabel: "টি খোলা পদ",
    clearAllLabel: "সব ফিল্টার মুছুন",
    emptyTitle: "কোনো মিল খুঁজে পাওয়া যায়নি",
    emptyDescription:
      "RMKS-এর চলমান নিয়োগ বিজ্ঞপ্তি দেখতে অনুসন্ধান শব্দ, বিভাগ বা অবস্থান পরিবর্তন করে চেষ্টা করুন।",
    resetFiltersLabel: "ফিল্টার রিসেট করুন",
    pageLabel: "পৃষ্ঠা",
    previousLabel: "পূর্ববর্তী",
    nextLabel: "পরবর্তী",
    viewDetailsLabel: "বিস্তারিত দেখুন ও আবেদন করুন",
  },
  dialog: {
    closeLabel: "বন্ধ করুন",
    responsibilitiesTitle: "প্রধান দায়িত্বসমূহ",
    requirementsTitle: "যোগ্যতা ও অভিজ্ঞতা",
    applyCtaLabel: "সমন্বয় ডেস্কের মাধ্যমে আবেদন করুন",
    deadlinePrefix: "শেষ তারিখ:",
  },
  jobs: [
    {
      id: "branch-microfinance-officer",
      categoryKey: "microfinance",
      categoryLabel: "ক্ষুদ্রঋণ ও ব্যাংকিং",
      locationKey: "regional",
      employmentType: "পূর্ণকালীন",
      deadline: "শেষ তারিখ: ৩০ জানুয়ারি ২০২৭",
      title: "শাখা ক্ষুদ্রঋণ কর্মকর্তা",
      summary:
        "আঞ্চলিক RMKS শাখায় কমিউনিটি সঞ্চয় দল পরিচালনা, মাঠপর্যায়ে ঋণ মূল্যায়ন এবং পারিবারিক উদ্যোগ সম্প্রসারণে সহায়তা করুন।",
      locationLabel: "আঞ্চলিক শাখাসমূহ",
      experienceLabel: "১–৩ বছরের অভিজ্ঞতা",
      responsibilities: [
        "সাপ্তাহিক কমিউনিটি সঞ্চয় ও ক্ষুদ্রঋণ দলের সভা পরিচালনা করা।",
        "মাঠপর্যায়ে পরিবার ও ক্ষুদ্র উদ্যোক্তাদের ঋণযোগ্যতা যাচাই করা।",
        "সদস্যদের পাসবুক, ঋণ বিতরণ এবং কিস্তি আদায়ের সঠিক হিসাব সংরক্ষণ করা।",
      ],
      requirements: [
        "ফাইন্যান্স, অর্থনীতি, হিসাববিজ্ঞান বা সমাজবিজ্ঞানে স্নাতক ডিগ্রি।",
        "ক্ষুদ্রঋণ বা কমিউনিটি ব্যাংকিংয়ে ১–৩ বছরের মাঠপর্যায়ের অভিজ্ঞতা।",
        "উত্তম যোগাযোগ দক্ষতা এবং আঞ্চলিক শাখায় ভ্রমণের মানসিকতা।",
      ],
    },
    {
      id: "credit-bank-loan-specialist",
      categoryKey: "microfinance",
      categoryLabel: "ক্ষুদ্রঋণ ও ব্যাংকিং",
      locationKey: "dhaka",
      employmentType: "পূর্ণকালীন",
      deadline: "শেষ তারিখ: ০৫ ফেব্রুয়ারি ২০২৭",
      title: "ক্রেডিট ও ব্যাংক লোন পরামর্শ বিশেষজ্ঞ",
      summary:
        "এসএমই আর্থিক সম্ভাব্যতা ফাইল প্রস্তুত, নথিপত্র নিরীক্ষা এবং সহযোগী বাণিজ্যিক ব্যাংকের সাথে প্রাতিষ্ঠানিক ঋণ প্রক্রিয়াকরণ সমন্বয় করুন।",
      locationLabel: "ঢাকা প্রধান কার্যালয়",
      experienceLabel: "৩–৫ বছরের অভিজ্ঞতা",
      responsibilities: [
        "ব্যাংকযোগ্য এসএমই ঋণ প্রস্তাবনা ও নগদ প্রবাহ বিশ্লেষণ প্রস্তুত করা।",
        "ব্যাংকে জমা দেওয়ার আগে আইনি ও আর্থিক নথিপত্র যাচাই করা।",
        "ঋণ অনুমোদন ও বিতরণের জন্য বাণিজ্যিক ব্যাংকের ক্রেডিট দলের সাথে সমন্বয় করা।",
      ],
      requirements: [
        "ফাইন্যান্স, ব্যাংকিং বা হিসাববিজ্ঞানে বিবিএ/এমবিএ।",
        "এসএমই ক্রেডিট বিশ্লেষণ বা বাণিজ্যিক ব্যাংক ঋণ পরামর্শে ৩–৫ বছরের অভিজ্ঞতা।",
        "আর্থিক মডেলিং এবং কমপ্লায়েন্স নথিপত্রে দক্ষতা।",
      ],
    },
    {
      id: "lecturer-senior-teacher",
      categoryKey: "education_health",
      categoryLabel: "শিক্ষা ও স্বাস্থ্যসেবা",
      locationKey: "campuses",
      employmentType: "পূর্ণকালীন",
      deadline: "শেষ তারিখ: ১০ ফেব্রুয়ারি ২০২৭",
      title: "প্রভাষক / সিনিয়র শিক্ষক (একাডেমিক প্রোগ্রাম)",
      summary:
        "RMKS স্কুল, কলেজ ও বিশ্ববিদ্যালয়ে মানসম্মত শ্রেণিকক্ষ পাঠদান, শিক্ষার্থীদের মেন্টরিং এবং পাঠ্যক্রম উন্নয়নে অবদান রাখুন।",
      locationLabel: "RMKS ক্যাম্পাসসমূহ",
      experienceLabel: "২+ বছরের শিক্ষকতা",
      responsibilities: [
        "আকর্ষণীয় পাঠদান, ল্যাব সেশন এবং কাঠামোবদ্ধ মূল্যায়ন পরিচালনা করা।",
        "শিক্ষার্থীদের একাডেমিক অগ্রগতি ও বৃত্তি প্রস্তুতিতে দিকনির্দেশনা দেওয়া।",
        "বিভাগীয় প্রধানদের সাথে সিলেবাস হালনাগাদ ও শিক্ষার মান উন্নয়নে কাজ করা।",
      ],
      requirements: [
        "সংশ্লিষ্ট বিষয়ে ভালো ফলাফলসহ স্নাতকোত্তর ডিগ্রি।",
        "স্কুল, কলেজ বা বিশ্ববিদ্যালয় পর্যায়ে ন্যূনতম ২ বছরের শিক্ষকতার অভিজ্ঞতা।",
        "শিক্ষার্থী-কেন্দ্রিক পাঠদান ও প্রাতিষ্ঠানিক মূল্যবোধের প্রতি অঙ্গীকার।",
      ],
    },
    {
      id: "medical-officer-outreach",
      categoryKey: "education_health",
      categoryLabel: "শিক্ষা ও স্বাস্থ্যসেবা",
      locationKey: "campuses",
      employmentType: "পূর্ণকালীন",
      deadline: "শেষ তারিখ: ১২ ফেব্রুয়ারি ২০২৭",
      title: "মেডিকেল অফিসার — কমিউনিটি আউটরিচ",
      summary:
        "RMKS মেডিকেল কলেজ ও হাসপাতালে প্রাথমিক চিকিৎসা পরামর্শ, ভ্রাম্যমাণ স্বাস্থ্য ক্যাম্প এবং রোগী সেবা পরিচালনা করুন।",
      locationLabel: "RMKS মেডিকেল হাসপাতাল",
      experienceLabel: "এমবিবিএস + বিএমডিসি",
      responsibilities: [
        "বহির্বিভাগে প্রাথমিক চিকিৎসা পরামর্শ এবং মা ও শিশু স্বাস্থ্য পরীক্ষা প্রদান করা।",
        "সুবিধাবঞ্চিত এলাকায় ভ্রাম্যমাণ মেডিকেল ক্যাম্প পরিচালনা করা।",
        "বিশেষজ্ঞ চিকিৎসকদের সাথে রোগী রেফারেল ও ক্লিনিক্যাল রেকর্ড সমন্বয় করা।",
      ],
      requirements: [
        "বৈধ বিএমডিসি নিবন্ধনসহ এমবিবিএস ডিগ্রি।",
        "প্রাথমিক স্বাস্থ্যসেবা বা কমিউনিটি আউটরিচে কাজের অভিজ্ঞতা।",
        "রোগীদের সাথে সহানুভূতিশীল আচরণ ও সঠিক রোগ নির্ণয় দক্ষতা।",
      ],
    },
    {
      id: "legal-aid-coordinator",
      categoryKey: "legal_youth",
      categoryLabel: "আইন, যুব ও পরিচালনা",
      locationKey: "dhaka",
      employmentType: "পূর্ণকালীন",
      deadline: "শেষ তারিখ: ১৫ ফেব্রুয়ারি ২০২৭",
      title: "আইনি সহায়তা ও নারী অধিকার সমন্বয়কারী",
      summary:
        "নারী ও শিশুদের জন্য গোপনীয় আইনি পরামর্শ, পারিবারিক মধ্যস্থতা এবং অধিকার সচেতনতা কর্মশালা পরিচালনা করুন।",
      locationLabel: "ঢাকা প্রধান কার্যালয়",
      experienceLabel: "এলএল.বি / এলএল.এম + ২ বছর",
      responsibilities: [
        "গোপনীয় আইনি সহায়তা গ্রহণ, পরামর্শ ও মামলা রেফারেল পরিচালনা করা।",
        "কমিউনিটি পর্যায়ে পারিবারিক মধ্যস্থতা ও আইনি সচেতনতা কর্মশালা আয়োজন করা।",
        "প্যানেল আইনজীবী ও স্থানীয় প্রশাসনের সাথে সমন্বয় রক্ষা করা।",
      ],
      requirements: [
        "এলএল.বি / এলএল.এম ডিগ্রি; বার কাউন্সিল সনদপ্রাপ্তদের অগ্রাধিকার।",
        "আইনি সহায়তা, মানবাধিকার বা পারিবারিক আইনে ন্যূনতম ২ বছরের অভিজ্ঞতা।",
        "উচ্চ গোপনীয়তা রক্ষা এবং বাংলা ও ইংরেজিতে সাবলীল যোগাযোগ দক্ষতা।",
      ],
    },
    {
      id: "vocational-training-instructor",
      categoryKey: "legal_youth",
      categoryLabel: "আইন, যুব ও পরিচালনা",
      locationKey: "regional",
      employmentType: "পূর্ণকালীন",
      deadline: "শেষ তারিখ: ২০ ফেব্রুয়ারি ২০২৭",
      title: "কারিগরি প্রশিক্ষণ ও প্লেসমেন্ট প্রশিক্ষক",
      summary:
        "তরুণদের কারিগরি ও ডিজিটাল দক্ষতায় প্রশিক্ষণ দিন এবং সহযোগী প্রতিষ্ঠানে কর্মসংস্থানের সুযোগ তৈরি করুন।",
      locationLabel: "আঞ্চলিক প্রশিক্ষণ কেন্দ্র",
      experienceLabel: "২+ বছরের প্রশিক্ষণ",
      responsibilities: [
        "হাতে-কলমে কারিগরি ও ডিজিটাল লিটারেসি প্রশিক্ষণ মডিউল পরিচালনা করা।",
        "প্রশিক্ষণার্থীদের দক্ষতা মূল্যায়ন ও চাকরির সাক্ষাৎকারের প্রস্তুতিতে সহায়তা করা।",
        "স্নাতকদের কর্মসংস্থানের জন্য নিয়োগদাতা প্রতিষ্ঠানের সাথে অংশীদারিত্ব গড়ে তোলা।",
      ],
      requirements: [
        "ইঞ্জিনিয়ারিং, আইটি বা কারিগরি শিক্ষায় স্নাতক বা ডিপ্লোমা।",
        "কারিগরি প্রশিক্ষণ বা কর্মসংস্থান উন্নয়নে ২+ বছরের অভিজ্ঞতা।",
        "দক্ষ কোচিং মনোভাব এবং শিল্পখাতে নেটওয়ার্কিং সক্ষমতা।",
      ],
    },
  ],
  detailsPage: {
    backLabel: "সকল খোলা পদে ফিরে যান",
    overviewTitle: "পদের সংক্ষিপ্ত বিবরণ",
    benefitsTitle: "RMKS-এ যোগ দেওয়ার সুবিধা",
    benefits: [
      "উৎসব বোনাস ও বার্ষিক বেতন বৃদ্ধিসহ প্রতিযোগিতামূলক প্রাতিষ্ঠানিক বেতন কাঠামো।",
      "RMKS-এর বিভিন্ন অধিদপ্তরে কাঠামোবদ্ধ প্রশিক্ষণ, মেন্টরশিপ ও ক্যারিয়ার উন্নয়নের সুযোগ।",
      "২০০৭ সাল থেকে দেশব্যাপী সামাজিক উন্নয়নে নিবেদিত মেধাভিত্তিক ও সহায়ক কর্মপরিবেশ।",
    ],
    summaryCardTitle: "পদের সারসংক্ষেপ",
    categoryLabel: "বিভাগ",
    typeLabel: "চাকরির ধরন",
    locationLabel: "কর্মস্থল",
    experienceLabel: "অভিজ্ঞতা",
    deadlineLabel: "আবেদনের শেষ তারিখ",
    applyFormEyebrow: "সরাসরি আবেদন",
    applyFormTitle: "এই পদের জন্য আবেদন করুন",
    applyFormSubtitle:
      "আপনার তথ্য ও সিভি লিংক নিচে জমা দিন। আমাদের এইচআর সমন্বয় ডেস্ক প্রতিটি আবেদন পর্যালোচনা করে।",
    nameLabel: "পূর্ণ নাম",
    namePlaceholder: "আপনার পূর্ণ নাম লিখুন",
    nameError: "অনুগ্রহ করে আপনার পূর্ণ নাম লিখুন।",
    emailLabel: "ইমেইল ঠিকানা",
    emailPlaceholder: "you@example.com",
    emailError: "সঠিক ফরম্যাটে ইমেইল ঠিকানা লিখুন (যেমন: you@example.com)।",
    phoneLabel: "ফোন নম্বর",
    phonePlaceholder: "+৮৮০ ১XXX-XXXXXX",
    cvLinkLabel: "সিভি / রিজিউমি বা লিংকডইন লিংক",
    cvLinkPlaceholder: "https://drive.google.com/... অথবা LinkedIn প্রোফাইল",
    coverNoteLabel: "সংক্ষিপ্ত কভার নোট",
    coverNotePlaceholder:
      "RMKS-এর এই পদের জন্য আপনি কেন উপযুক্ত তা সংক্ষেপে লিখুন...",
    coverNoteError: "অনুগ্রহ করে একটি সংক্ষিপ্ত কভার নোট লিখুন।",
    submitLabel: "আবেদন জমা দিন",
    submittingLabel: "জমা হচ্ছে...",
    relatedTitle: "RMKS-এর অন্যান্য খোলা পদসমূহ",
    relatedViewLabel: "বিস্তারিত দেখুন",
  },
  culture: {
    eyebrow: "প্রাতিষ্ঠানিক সংস্কৃতি",
    title: "কেন RMKS-এ ক্যারিয়ার গড়বেন",
    pillars: [
      {
        number: "০১",
        title: "অর্থবহ সামাজিক প্রভাব",
        description:
          "প্রতিটি পদ সরাসরি আর্থিক অন্তর্ভুক্তি, শিক্ষা, স্বাস্থ্যসেবা বা আইনি সুরক্ষাকে এগিয়ে নেয়।",
      },
      {
        number: "০২",
        title: "কাঠামোবদ্ধ উন্নয়ন ও প্রশিক্ষণ",
        description:
          "সুস্পষ্ট ক্যারিয়ার অগ্রগতি, বার্ষিক মূল্যায়ন এবং নিয়মিত পেশাগত দক্ষতা উন্নয়ন।",
      },
      {
        number: "০৩",
        title: "স্বচ্ছ ও অন্তর্ভুক্তিমূলক পরিবেশ",
        description:
          "সকল শাখা ও ক্যাম্পাসে মেধাভিত্তিক নিয়োগ এবং সহায়ক দলীয় কর্মপরিবেশ।",
      },
    ],
  },
};
