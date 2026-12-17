export interface DepartmentUnit {
  number: string;
  name: string;
  summary: string;
}

export interface DepartmentsContent {
  hero: {
    eyebrow: string;
    title: string;
    description: string;
  };
  orgChart: {
    eyebrow: string;
    title: string;
    rootRole: string;
  };
  departments: DepartmentUnit[];
}

export const departmentsContentEn: DepartmentsContent = {
  hero: {
    eyebrow: "Departments",
    title: "Departments",
    description:
      "Administration, HR, Finance & Accounts, Project Management, Training & Education, Marketing and IT.",
  },
  orgChart: {
    eyebrow: "Departments",
    title: "Seven departments, one organization.",
    rootRole: "Executive Director",
  },
  departments: [
    {
      number: "01",
      name: "Administration",
      summary:
        "Institutional governance, head-office & branch logistics, regulatory compliance, and daily operational coordination.",
    },
    {
      number: "02",
      name: "HR",
      summary:
        "Talent acquisition, staff welfare, performance appraisal, and merit-based workforce management across all directorates.",
    },
    {
      number: "03",
      name: "Finance & Accounts",
      summary:
        "Budgeting, microfinance & institutional treasury oversight, statutory audits, and transparent financial reporting.",
    },
    {
      number: "04",
      name: "Project Management",
      summary:
        "Planning, field execution, monitoring, and impact evaluation across RMKS social welfare, housing, and development initiatives.",
    },
    {
      number: "05",
      name: "Training & Education",
      summary:
        "Academic curriculum standards, vocational youth skill programs, and continuous staff capacity building.",
    },
    {
      number: "06",
      name: "Marketing",
      summary:
        "Public outreach, community engagement, institutional communications, and partner relationship development.",
    },
    {
      number: "07",
      name: "IT",
      summary:
        "Digital infrastructure, management information systems (MIS), cybersecurity, and online service portals.",
    },
  ],
};

export const departmentsContentBn: DepartmentsContent = {
  hero: {
    eyebrow: "বিভাগসমূহ",
    title: "বিভাগসমূহ",
    description:
      "প্রশাসন, মানবসম্পদ (HR), অর্থ ও হিসাব, প্রকল্প ব্যবস্থাপনা, প্রশিক্ষণ ও শিক্ষা, বিপণন এবং তথ্যপ্রযুক্তি (IT)।",
  },
  orgChart: {
    eyebrow: "বিভাগসমূহ",
    title: "সাতটি বিভাগ, একটি সমন্বিত প্রতিষ্ঠান।",
    rootRole: "নির্বাহী পরিচালক",
  },
  departments: [
    {
      number: "০১",
      name: "প্রশাসন",
      summary:
        "প্রাতিষ্ঠানিক সুশাসন, প্রধান কার্যালয় ও শাখা ব্যবস্থাপনা, নিয়ন্ত্রক কমপ্লায়েন্স এবং দৈনন্দিন পরিচালনা সমন্বয়।",
    },
    {
      number: "০২",
      name: "মানবসম্পদ (HR)",
      summary:
        "যোগ্য জনবল নিয়োগ, কর্মী কল্যাণ, বার্ষিক কর্মদক্ষতা মূল্যায়ন এবং সকল অধিদপ্তরে মেধাভিত্তিক মানবসম্পদ ব্যবস্থাপনা।",
    },
    {
      number: "০৩",
      name: "অর্থ ও হিসাব",
      summary:
        "বাজেট প্রণয়ন, ক্ষুদ্রঋণ ও প্রাতিষ্ঠানিক তহবিল তদারকি, অভ্যন্তরীণ নিরীক্ষা এবং স্বচ্ছ আর্থিক প্রতিবেদন।",
    },
    {
      number: "০৪",
      name: "প্রকল্প ব্যবস্থাপনা",
      summary:
        "RMKS-এর সামাজিক কল্যাণ, আবাসন ও উন্নয়নমূলক উদ্যোগসমূহের পরিকল্পনা, মাঠপর্যায়ে বাস্তবায়ন ও প্রভাব মূল্যায়ন।",
    },
    {
      number: "০৫",
      name: "প্রশিক্ষণ ও শিক্ষা",
      summary:
        "একাডেমিক পাঠ্যক্রম মানোন্নয়ন, যুব কারিগরি দক্ষতা প্রশিক্ষণ এবং কর্মীদের নিয়মিত পেশাগত দক্ষতা বৃদ্ধি।",
    },
    {
      number: "০৬",
      name: "বিপণন",
      summary:
        "জনসংযোগ, কমিউনিটি সম্পৃক্ততা, প্রাতিষ্ঠানিক যোগাযোগ এবং অংশীদারিত্ব সম্পর্ক উন্নয়ন।",
    },
    {
      number: "০৭",
      name: "তথ্যপ্রযুক্তি (IT)",
      summary:
        "ডিজিটাল অবকাঠামো, ম্যানেজমেন্ট ইনফরমেশন সিস্টেম (MIS), সাইবার নিরাপত্তা এবং অনলাইন সেবা পোর্টাল পরিচালনা।",
    },
  ],
};
