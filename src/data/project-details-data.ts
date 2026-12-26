export type ProjectStatus = "running" | "upcoming" | "closed";

export interface ProjectWorkPhoto {
  src: string;
  altEn: string;
  altBn: string;
  captionEn: string;
  captionBn: string;
}

export interface ProjectDetailContent {
  slug: string;
  status: ProjectStatus;
  categoryEn: string;
  categoryBn: string;
  titleEn: string;
  titleBn: string;
  subtitleEn: string;
  subtitleBn: string;
  heroImage: {
    src: string;
    altEn: string;
    altBn: string;
    captionEn: string;
    captionBn: string;
  };
  overviewEn: string[];
  overviewBn: string[];
  highlightsEn: string[];
  highlightsBn: string[];
  workPhotos: ProjectWorkPhoto[];
  coverageEn: string;
  coverageBn: string;
  beneficiariesEn: string;
  beneficiariesBn: string;
  deskEn: string;
  deskBn: string;
}

export const PROJECT_DETAILS_MAP: Record<string, ProjectDetailContent> = {
  "microfinance-savings": {
    slug: "microfinance-savings",
    status: "running",
    categoryEn: "Microfinance & SME",
    categoryBn: "ক্ষুদ্রঋণ ও সঞ্চয়",
    titleEn: "Microfinance & Savings Activities",
    titleBn: "ক্ষুদ্র ঋণ ও সঞ্চয় কার্যক্রম",
    subtitleEn:
      "Transparent community-based savings and responsible micro-credit helping families, farmers, and small businesses grow steadily.",
    subtitleBn:
      "স্বচ্ছ কমিউনিটি-ভিত্তিক সঞ্চয় এবং দায়িত্বশীল ক্ষুদ্রঋণের মাধ্যমে পরিবার, কৃষক ও ক্ষুদ্র উদ্যোক্তাদের টেকসই উন্নয়নে সহায়তা।",
    heroImage: {
      src: "/images/news/microfinance-sme-forum.jpg",
      altEn: "RMKS field officers conducting a community microfinance and SME meeting",
      altBn: "কমিউনিটি ক্ষুদ্রঋণ ও এসএমই সভা পরিচালনা করছেন RMKS মাঠকর্মীরা",
      captionEn: "Field officers reviewing business plans with local small-enterprise members.",
      captionBn: "স্থানীয় ক্ষুদ্র উদ্যোক্তাদের সাথে ব্যবসা ও ঋণ পরিকল্পনা পর্যালোচনা।",
    },
    overviewEn: [
      "RMKS Microfinance & Savings provides accessible working capital and structured savings plans to grassroots entrepreneurs, women-led households, and rural tradespeople without hidden charges.",
      "Our field teams visit local centers regularly to ensure clear documentation, fair repayment schedules, and practical financial guidance so every member builds long-term stability.",
    ],
    overviewBn: [
      "RMKS ক্ষুদ্রঋণ ও সঞ্চয় কার্যক্রম গ্রামীণ ও শহরের ক্ষুদ্র উদ্যোক্তা, নারী-নেতৃত্বাধীন পরিবার এবং প্রান্তিক ব্যবসায়ীদের জন্য সহজ শর্তে মূলধন ও নিয়মিত সঞ্চয় সুবিধা প্রদান করে।",
      "আমাদের মাঠ পর্যায়ের কর্মকর্তারা নিয়মিত সদস্যদের সাথে যোগাযোগ রেখে স্বচ্ছ হিসাব, সহজ কিস্তি এবং প্রয়োজনীয় আর্থিক পরামর্শ নিশ্চিত করেন।",
    ],
    highlightsEn: [
      "Weekly & monthly community savings with passbook transparency",
      "Small business, agriculture, and livestock working capital",
      "Dedicated field-officer support at local branch centers",
      "Clear terms with zero hidden processing fees",
    ],
    highlightsBn: [
      "পাসবুকের মাধ্যমে স্বচ্ছ সাপ্তাহিক ও মাসিক সঞ্চয় সুবিধা",
      "ক্ষুদ্র ব্যবসা, কৃষি ও খামার উদ্যোগে কার্যকরী মূলধন সহায়তা",
      "স্থানীয় শাখা ও কেন্দ্র পর্যায়ে সরাসরি মাঠকর্মীর সহায়তা",
      "কোনো গোপন চার্জ ছাড়াই সহজ ও স্পষ্ট শর্তাবলি",
    ],
    workPhotos: [
      {
        src: "/images/news/microfinance-sme-forum.jpg",
        altEn: "Community SME and microfinance orientation session",
        altBn: "কমিউনিটি এসএমই ও ক্ষুদ্রঋণ বিষয়ক সচেতনতা সভা",
        captionEn: "Group orientation and financial literacy session",
        captionBn: "সদস্যদের আর্থিক সচেতনতা ও দলীয় পরামর্শ সভা",
      },
      {
        src: "/images/projects/project_1_microfinance_savings_svg.svg",
        altEn: "Microfinance savings and small enterprise support",
        altBn: "ক্ষুদ্রঋণ সঞ্চয় ও ক্ষুদ্র উদ্যোক্তা সহায়তা",
        captionEn: "Supporting local shops and household enterprises",
        captionBn: "স্থানীয় দোকান ও পারিবারিক ক্ষুদ্র ব্যবসায় অর্থায়ন",
      },
      {
        src: "/images/gallery/community-finance.svg",
        altEn: "RMKS branch savings passbook and member record keeping",
        altBn: "RMKS শাখায় সঞ্চয় পাসবুক ও সদস্য হিসাব ব্যবস্থাপনা",
        captionEn: "Structured passbook & branch record verification",
        captionBn: "শাখা পর্যায়ে স্বচ্ছ পাসবুক ও হিসাব সংরক্ষণ",
      },
    ],
    coverageEn: "All active RMKS branches",
    coverageBn: "সকল সক্রিয় RMKS শাখা",
    beneficiariesEn: "Small traders, women entrepreneurs & rural households",
    beneficiariesBn: "ক্ষুদ্র ব্যবসায়ী, নারী উদ্যোক্তা ও গ্রামীণ পরিবার",
    deskEn: "Branch Microfinance Desk",
    deskBn: "শাখা ক্ষুদ্রঋণ ও সঞ্চয় ডেস্ক",
  },

  "bank-loan-support": {
    slug: "bank-loan-support",
    status: "running",
    categoryEn: "Bank Loan Support",
    categoryBn: "ব্যাংক লোন সহায়তা",
    titleEn: "Bank Loan Support & Processing",
    titleBn: "ব্যাংক লোন সাপোর্ট ও প্রসেসিং",
    subtitleEn:
      "End-to-end all-bank advisory and documentation preparation for small, medium, and large-scale loans—from personal and SME financing to major commercial and industrial projects.",
    subtitleBn:
      "ছোট, মাঝারি ও বৃহৎ অঙ্কের সকল ধরনের ঋণ—ব্যক্তিগত ও এসএমই থেকে শুরু করে বড় বাণিজ্যিক ও শিল্প অর্থায়ন পর্যন্ত—সকল ব্যাংকের লোন প্রাপ্তিতে ধাপে ধাপে পরামর্শ ও ডকুমেন্টেশন সহায়তা।",
    heroImage: {
      src: "/images/projects/bank_loan_support.jpeg",
      altEn: "RMKS advisor assisting a client with bank loan documentation",
      altBn: "ব্যাংক লোন ডকুমেন্টেশন নিয়ে গ্রাহককে সহায়তা করছেন RMKS পরামর্শক",
      captionEn: "One-on-one loan eligibility review and file preparation for small to large bank loans.",
      captionBn: "RMKS পরামর্শ ডেস্কে ছোট থেকে বৃহৎ সকল ব্যাংক ঋণের যোগ্যতা যাচাই ও ফাইল প্রস্তুতি।",
    },
    overviewEn: [
      "Whether applying for a small personal or agricultural loan or securing large-scale corporate, commercial, or industrial financing, capable borrowers and businesses often face delays due to complex bank paperwork, project feasibility requirements, and strict compliance checks.",
      "RMKS delivers All Bank Support Services across public and private commercial banks—structuring financial statements, preparing comprehensive project profiles for large and SME loans, verifying NID/trade/collateral documents, and guiding applicants from initial assessment to final bank disbursement.",
    ],
    overviewBn: [
      "ছোট অঙ্কের ব্যক্তিগত বা কৃষি ঋণ হোক কিংবা বৃহৎ পরিসরের বাণিজ্যিক, কর্পোরেট ও শিল্প ঋণ—জটিল কাগজপত্র, প্রজেক্ট প্রোফাইল ও ব্যাংকিং নীতিমালার সঠিক তথ্যের অভাবে অনেক যোগ্য উদ্যোক্তা ও গ্রাহক কাঙ্ক্ষিত অর্থায়ন পেতে সমস্যার সম্মুখীন হন।",
      "RMKS সরকারি ও বেসরকারি সকল বাণিজ্যিক ব্যাংকের আওতায় অল ব্যাংক সাপোর্ট সার্ভিস প্রদান করে—যেখানে ছোট, মাঝারি ও বড় সকল ধরনের ঋণের জন্য আর্থিক বিবরণী ও প্রজেক্ট প্রোফাইল তৈরি, প্রয়োজনীয় কাগজপত্র ও জামানত যাচাই এবং ব্যাংকে আবেদন থেকে ঋণ অনুমোদন ও বিতরণ পর্যন্ত প্রতিটি ধাপে পেশাদার সহায়তা দেওয়া হয়।",
    ],
    highlightsEn: [
      "All loan sizes supported: Small, SME, Personal, Agricultural, Housing & Large Commercial/Corporate Loans",
      "Comprehensive project profiles, financial projections & complete checklist verification before bank submission",
      "Expert guidance on collateral valuation, guarantor structure, cash flow & repayment capacity",
      "End-to-end coordination across all major public and private commercial banks",
    ],
    highlightsBn: [
      "ছোট থেকে বৃহৎ সকল ধরনের ঋণ: ব্যক্তিগত, কৃষি, আবাসন, এসএমই এবং বড় বাণিজ্যিক/কর্পোরেট লোন ফাইল প্রস্তুতি",
      "ব্যাংকে জমার আগে পূর্ণাঙ্গ প্রজেক্ট প্রোফাইল, আর্থিক প্রক্ষেপণ ও ডকুমেন্ট চেকলিস্ট যাচাই",
      "জামানত মূল্যায়ন, গ্যারান্টার কাঠামো ও কিস্তি পরিশোধ সক্ষমতা বিষয়ে স্পষ্ট দিকনির্দেশনা",
      "দেশের সকল সরকারি ও বেসরকারি বাণিজ্যিক ব্যাংকের সাথে সমন্বয় সহায়তা",
    ],
    workPhotos: [
      {
        src: "/images/projects/bank_loan_support.jpeg",
        altEn: "RMKS bank loan advisory consultation",
        altBn: "RMKS ব্যাংক লোন পরামর্শ সেবা",
        captionEn: "Direct consultation & eligibility check",
        captionBn: "সরাসরি পরামর্শ ও ঋণ যোগ্যতা যাচাই",
      },
      {
        src: "/images/news/bank-loan-advisory.jpg",
        altEn: "Reviewing SME loan documents with partner bank guidelines",
        altBn: "অংশীদার ব্যাংকের নিয়ম অনুযায়ী এসএমই লোন ফাইল পর্যালোচনা",
        captionEn: "SME project profile & document verification",
        captionBn: "এসএমই প্রজেক্ট প্রোফাইল ও কাগজপত্র যাচাই",
      },
      {
        src: "/images/projects/bank_loan_project.png",
        altEn: "Structured bank loan processing workflow",
        altBn: "সুবিন্যস্ত ব্যাংক লোন প্রসেসিং কার্যক্রম",
        captionEn: "Organized application tracking to approval",
        captionBn: "আবেদন থেকে অনুমোদন পর্যন্ত সুশৃঙ্খল তদারকি",
      },
    ],
    coverageEn: "Nationwide via RMKS Finance Advisory",
    coverageBn: "RMKS ফাইন্যান্স অ্যাডভাইজরি সেবার মাধ্যমে দেশব্যাপী",
    beneficiariesEn: "Individuals, SMEs, large enterprises, corporate borrowers & agribusinesses",
    beneficiariesBn: "ব্যক্তি, এসএমই উদ্যোক্তা, বৃহৎ শিল্প ও বাণিজ্যিক প্রতিষ্ঠান এবং কৃষি উদ্যোগ",
    deskEn: "Finance & Bank Loan Advisory Desk",
    deskBn: "ফাইন্যান্স ও ব্যাংক লোন পরামর্শ ডেস্ক",
  },

  "youth-development-training": {
    slug: "youth-development-training",
    status: "running",
    categoryEn: "Skills & Employment",
    categoryBn: "যুব প্রশিক্ষণ ও কর্মসংস্থান",
    titleEn: "Youth Development Training & Employment",
    titleBn: "যুব উন্নয়ন প্রশিক্ষণ ও কর্মসংস্থান",
    subtitleEn:
      "Practical vocational training, digital skills, and language preparation connecting young adults with local and international careers.",
    subtitleBn:
      "বাস্তবমুখী কারিগরি প্রশিক্ষণ, ডিজিটাল দক্ষতা ও ভাষা শিক্ষার মাধ্যমে তরুণদের দেশি ও আন্তর্জাতিক কর্মসংস্থানের জন্য প্রস্তুত করা।",
    heroImage: {
      src: "/images/news/youth-digital-skills.jpg",
      altEn: "Young trainees practicing digital and technical skills in an RMKS lab",
      altBn: "RMKS প্রশিক্ষণ ল্যাবে ডিজিটাল ও কারিগরি দক্ষতা অনুশীলন করছেন তরুণরা",
      captionEn: "Hands-on computer and career readiness training at our youth skill lab.",
      captionBn: "যুব দক্ষতা উন্নয়ন ল্যাবে হাতে-কলমে কম্পিউটার ও ক্যারিয়ার প্রশিক্ষণ।",
    },
    overviewEn: [
      "RMKS equips young men and women with market-ready skills in computer literacy, technical trades, and workplace communication so they can earn sustainable livelihoods.",
      "Through dedicated training cohorts—including our Japanese language and JICA-aligned career pathway—graduates receive interview guidance and employer placement support.",
    ],
    overviewBn: [
      "তরুণ-তরুণীদের স্বাবলম্বী করে গড়ে তুলতে RMKS কম্পিউটার দক্ষতা, কারিগরি ট্রেড ও পেশাগত যোগাযোগ বিষয়ে বাস্তবভিত্তিক প্রশিক্ষণ প্রদান করে।",
      "জাপানি ভাষা শিক্ষা এবং দক্ষতা উন্নয়ন ব্যাচের মাধ্যমে প্রশিক্ষণার্থীদের ইন্টারভিউ প্রস্তুতি ও কর্মসংস্থান সংযোগে সহায়তা করা হয়।",
    ],
    highlightsEn: [
      "Hands-on IT, office productivity, and technical workshops",
      "Japanese language & overseas career readiness tracks",
      "CV preparation, mock interviews, and job placement guidance",
      "Supportive batch schedules for students and job seekers",
    ],
    highlightsBn: [
      "হাতে-কলমে আইটি, অফিস অ্যাপ্লিকেশন ও কারিগরি ওয়ার্কশপ",
      "জাপানি ভাষা ও আন্তর্জাতিক কর্মসংস্থান প্রস্তুতি কোর্স",
      "সিভি তৈরি, মক ইন্টারভিউ এবং চাকরির সংযোগ সহায়তা",
      "শিক্ষার্থী ও চাকরিপ্রার্থীদের জন্য সুবিধাজনক ব্যাচ সময়সূচি",
    ],
    workPhotos: [
      {
        src: "/images/news/youth-digital-skills.jpg",
        altEn: "Youth digital skills classroom training",
        altBn: "যুব ডিজিটাল স্কিলস শ্রেণিকক্ষ প্রশিক্ষণ",
        captionEn: "Practical computer & digital skills lab",
        captionBn: "ব্যবহারিক কম্পিউটার ও ডিজিটাল দক্ষতা ল্যাব",
      },
      {
        src: "/images/news/jica-japanese-language.jpg",
        altEn: "Japanese language and career training session",
        altBn: "জাপানি ভাষা ও ক্যারিয়ার প্রস্তুতি ক্লাস",
        captionEn: "Language & international work readiness",
        captionBn: "ভাষা শিক্ষা ও বিদেশে কর্মসংস্থান প্রস্তুতি",
      },
      {
        src: "/images/projects/project_8_youth_development_training_svg.svg",
        altEn: "Youth vocational training and employment support",
        altBn: "যুব কারিগরি প্রশিক্ষণ ও কর্মসংস্থান সহায়তা",
        captionEn: "Vocational mentoring & job placement support",
        captionBn: "কারিগরি মেন্টরিং ও কর্মসংস্থান সহায়তা",
      },
    ],
    coverageEn: "RMKS Training Centers & JICA Language Wing",
    coverageBn: "RMKS প্রশিক্ষণ কেন্দ্র ও জাইকা ল্যাঙ্গুয়েজ উইং",
    beneficiariesEn: "Students, fresh graduates & job-seeking youth",
    beneficiariesBn: "শিক্ষার্থী, সদ্য স্নাতক ও কর্মপ্রত্যাশী তরুণ সমাজ",
    deskEn: "Youth Skill & Placement Desk",
    deskBn: "যুব দক্ষতা ও কর্মসংস্থান ডেস্ক",
  },

  "school-college-university": {
    slug: "school-college-university",
    status: "upcoming",
    categoryEn: "Education & Academia",
    categoryBn: "শিক্ষা কার্যক্রম",
    titleEn: "RMKS School, College & University",
    titleBn: "শিক্ষা কার্যক্রম (স্কুল, কলেজ ও বিশ্ববিদ্যালয়)",
    subtitleEn:
      "Structured academic institutions designed to deliver quality foundational schooling, college education, and higher studies.",
    subtitleBn:
      "মানসম্মত প্রাথমিক ও মাধ্যমিক শিক্ষা, কলেজ এবং উচ্চশিক্ষার সমন্বিত প্রাতিষ্ঠানিক উদ্যোগ।",
    heroImage: {
      src: "/images/news/rural-scholarship-awards.jpg",
      altEn: "Students receiving academic support and scholarships from RMKS",
      altBn: "RMKS-এর শিক্ষা সহায়তা ও বৃত্তি অনুষ্ঠানে শিক্ষার্থীরা",
      captionEn: "Community education outreach and student scholarship recognition.",
      captionBn: "কমিউনিটি শিক্ষা সহায়তা ও মেধাবী শিক্ষার্থীদের বৃত্তি প্রদান।",
    },
    overviewEn: [
      "Education is the cornerstone of lasting community progress. RMKS is developing an integrated academic pathway spanning primary schooling, higher secondary college, and university-level learning.",
      "While the full campus network is in active planning, RMKS already supports local students through scholarships, learning materials, and community tutoring.",
    ],
    overviewBn: [
      "টেকসই সামাজিক উন্নয়নের মূল ভিত্তি হলো মানসম্মত শিক্ষা। RMKS স্কুল, কলেজ ও বিশ্ববিদ্যালয় পর্যায়ের একটি সমন্বিত শিক্ষাব্যবস্থা গড়ে তোলার পরিকল্পনায় কাজ করছে।",
      "পূর্ণাঙ্গ ক্যাম্পাস স্থাপনের পাশাপাশি বর্তমানে মেধাবী ও সুবিধাবঞ্চিত শিক্ষার্থীদের বৃত্তি ও শিক্ষা উপকরণ সহায়তা প্রদান করা হচ্ছে।",
    ],
    highlightsEn: [
      "Safe, modern classrooms with qualified faculty",
      "Merit & need-based scholarships for rural students",
      "Science, digital literacy, and co-curricular development",
      "Transparent admission and guardian engagement",
    ],
    highlightsBn: [
      "দক্ষ শিক্ষকমণ্ডলী ও নিরাপদ আধুনিক শ্রেণিকক্ষ",
      "গ্রামীণ ও মেধাবী শিক্ষার্থীদের জন্য বৃত্তি সুবিধা",
      "বিজ্ঞান, ডিজিটাল শিক্ষা ও সহশিক্ষা কার্যক্রমের সমন্বয়",
      "স্বচ্ছ ভর্তি প্রক্রিয়া ও অভিভাবক সমন্বয়",
    ],
    workPhotos: [
      {
        src: "/images/news/rural-scholarship-awards.jpg",
        altEn: "RMKS student scholarship distribution",
        altBn: "RMKS শিক্ষার্থী বৃত্তি প্রদান অনুষ্ঠান",
        captionEn: "Student scholarship & academic awards",
        captionBn: "মেধাবী শিক্ষার্থীদের বৃত্তি ও সম্মাননা প্রদান",
      },
      {
        src: "/images/projects/project_2_school_college_university_svg.svg",
        altEn: "RMKS School, College and University academic initiative",
        altBn: "RMKS স্কুল, কলেজ ও বিশ্ববিদ্যালয় শিক্ষা উদ্যোগ",
        captionEn: "Planned multi-tier academic campus model",
        captionBn: "বহুস্তরীয় আধুনিক শিক্ষা ক্যাম্পাস পরিকল্পনা",
      },
      {
        src: "/images/gallery/campus-life.svg",
        altEn: "Interactive classroom learning environment",
        altBn: "আধুনিক শ্রেণিকক্ষ ও পাঠদান পরিবেশ",
        captionEn: "Student-centered classroom environment",
        captionBn: "শিক্ষার্থী-কেন্দ্রিক পাঠদান ও চর্চা",
      },
    ],
    coverageEn: "Planned Campus Network & Current Scholarship Outreach",
    coverageBn: "পরিকল্পিত ক্যাম্পাস নেটওয়ার্ক ও চলমান বৃত্তি কার্যক্রম",
    beneficiariesEn: "School, college & aspiring university students",
    beneficiariesBn: "স্কুল, কলেজ ও উচ্চশিক্ষা প্রত্যাশী শিক্ষার্থী",
    deskEn: "Education & Academic Planning Wing",
    deskBn: "শিক্ষা ও একাডেমিক পরিকল্পনা বিভাগ",
  },

  "medical-college-hospital": {
    slug: "medical-college-hospital",
    status: "upcoming",
    categoryEn: "Health & Hospital",
    categoryBn: "স্বাস্থ্য ও হাসপাতাল",
    titleEn: "RMKS Medical College & Hospital",
    titleBn: "চিকিৎসা ও স্বাস্থ্যসেবা",
    subtitleEn:
      "Expanding accessible clinical care, maternal health support, and medical education for underserved communities.",
    subtitleBn:
      "সুবিধাবঞ্চিত জনগোষ্ঠীর জন্য সহজলভ্য চিকিৎসা সেবা, মাতৃস্বাস্থ্য সুরক্ষা এবং মেডিকেল শিক্ষার প্রসার।",
    heroImage: {
      src: "/images/news/community-medical-camp.jpg",
      altEn: "Doctors and health workers serving patients at an RMKS community medical camp",
      altBn: "RMKS কমিউনিটি মেডিকেল ক্যাম্পে রোগীদের সেবা দিচ্ছেন চিকিৎসক ও স্বাস্থ্যকর্মীরা",
      captionEn: "Free primary checkups and medicine distribution at an RMKS health camp.",
      captionBn: "RMKS স্বাস্থ্য ক্যাম্পে বিনামূল্যে প্রাথমিক চিকিৎসা ও ওষুধ বিতরণ।",
    },
    overviewEn: [
      "Access to reliable healthcare remains a critical need for rural and semi-urban families. RMKS is working toward establishing a dedicated Medical College & Hospital alongside ongoing community health camps.",
      "Our current medical outreach organizes free diagnostic screenings, maternal and child nutrition counseling, and essential medicine support.",
    ],
    overviewBn: [
      "গ্রামীণ ও মফস্বল পরিবারের জন্য নির্ভরযোগ্য স্বাস্থ্যসেবা নিশ্চিত করা অত্যন্ত জরুরি। RMKS একটি পূর্ণাঙ্গ মেডিকেল কলেজ ও হাসপাতাল প্রতিষ্ঠার লক্ষ্যে কাজ করছে।",
      "এর পাশাপাশি নিয়মিত ফ্রি মেডিকেল ক্যাম্প, মা ও শিশুর পুষ্টি পরামর্শ এবং প্রয়োজনীয় প্রাথমিক চিকিৎসা সেবা পরিচালিত হচ্ছে।",
    ],
    highlightsEn: [
      "Regular community medical camps & primary health screening",
      "Maternal, child, and preventive nutrition awareness",
      "Planned hospital beds, diagnostic lab & emergency wing",
      "Affordable treatment pathways for low-income families",
    ],
    highlightsBn: [
      "নিয়মিত কমিউনিটি মেডিকেল ক্যাম্প ও প্রাথমিক স্বাস্থ্য পরীক্ষা",
      "মা ও শিশুর স্বাস্থ্য ও পুষ্টি বিষয়ক সচেতনতা",
      "পরিকল্পিত হাসপাতাল শয্যা, ডায়াগনস্টিক ল্যাব ও জরুরি বিভাগ",
      "স্বল্প আয়ের পরিবারের জন্য সাশ্রয়ী চিকিৎসা ব্যবস্থা",
    ],
    workPhotos: [
      {
        src: "/images/news/community-medical-camp.jpg",
        altEn: "Community medical camp health checkup",
        altBn: "কমিউনিটি মেডিকেল ক্যাম্পে স্বাস্থ্য পরীক্ষা",
        captionEn: "Community medical camp & doctor consultation",
        captionBn: "কমিউনিটি মেডিকেল ক্যাম্প ও চিকিৎসকের পরামর্শ",
      },
      {
        src: "/images/news/maternal-child-nutrition.jpg",
        altEn: "Maternal and child nutrition support program",
        altBn: "মা ও শিশুর পুষ্টি সহায়তা কার্যক্রম",
        captionEn: "Maternal & child health awareness session",
        captionBn: "মা ও শিশুর স্বাস্থ্য ও পুষ্টি সহায়তা",
      },
      {
        src: "/images/projects/project_3_medical_college_hospital_svg.svg",
        altEn: "RMKS Medical College and Hospital clinical vision",
        altBn: "RMKS মেডিকেল কলেজ ও হাসপাতাল পরিকল্পনা",
        captionEn: "Dedicated clinical care & medical training",
        captionBn: "আধুনিক হাসপাতাল ও চিকিৎসা প্রশিক্ষণ উদ্যোগ",
      },
    ],
    coverageEn: "Community Health Camps & Planned Hospital Campus",
    coverageBn: "কমিউনিটি স্বাস্থ্য ক্যাম্প ও পরিকল্পিত হাসপাতাল ক্যাম্পাস",
    beneficiariesEn: "Rural families, mothers, children & senior citizens",
    beneficiariesBn: "গ্রামীণ পরিবার, মা, শিশু ও প্রবীণ নাগরিক",
    deskEn: "Health & Community Welfare Wing",
    deskBn: "স্বাস্থ্য ও সমাজকল্যাণ বিভাগ",
  },

  "women-child-legal-aid": {
    slug: "women-child-legal-aid",
    status: "upcoming",
    categoryEn: "Legal Aid • Free",
    categoryBn: "আইনি সহায়তা • বিনামূল্যে",
    titleEn: "Women & Child Legal Assistance",
    titleBn: "নারী ও শিশু নির্যাতন আইন সহায়তা",
    subtitleEn:
      "Confidential legal counseling, rights awareness, and protective support safeguarding women and children.",
    subtitleBn:
      "নারী ও শিশুদের সুরক্ষায় গোপনীয় আইনি পরামর্শ, অধিকার সচেতনতা এবং সহায়ক পদক্ষেপ।",
    heroImage: {
      src: "/images/news/women-legal-aid-clinic.jpg",
      altEn: "RMKS legal aid workshop and rights awareness clinic for women",
      altBn: "নারীদের জন্য RMKS আইনি সহায়তা ও অধিকার সচেতনতা ক্লিনিক",
      captionEn: "Community legal awareness clinic and confidential consultation support.",
      captionBn: "কমিউনিটি আইনি সচেতনতা ক্লিনিক ও গোপনীয় পরামর্শ সেবা।",
    },
    overviewEn: [
      "Vulnerable women and children often lack safe, affordable access to legal advice when facing domestic abuse, harassment, or rights violations.",
      "RMKS is expanding dedicated branch-level legal aid desks staffed with empathetic counselors and partner legal professionals to provide confidential guidance at no cost.",
    ],
    overviewBn: [
      "পারিবারিক সহিংসতা বা অধিকার লঙ্ঘনের শিকার নারী ও শিশুরা অনেক সময় নিরাপদ ও বিনামূল্যে আইনি পরামর্শ থেকে বঞ্চিত হন।",
      "RMKS অভিজ্ঞ আইনজীবী ও পরামর্শকদের সমন্বয়ে শাখা পর্যায়ে গোপনীয় ও সম্পূর্ণ বিনামূল্যে আইনি সহায়তা ডেস্ক চালুর উদ্যোগ নিয়েছে।",
    ],
    highlightsEn: [
      "100% confidential consultation and safe intake process",
      "Free primary legal advice and documentation guidance",
      "Community workshops on women & child protection laws",
      "Referral support to relevant social & legal authorities",
    ],
    highlightsBn: [
      "শতভাগ গোপনীয়তা ও নিরাপদ পরামর্শ গ্রহণের পরিবেশ",
      "বিনামূল্যে প্রাথমিক আইনি পরামর্শ ও কাগজপত্র সহায়তা",
      "নারী ও শিশু সুরক্ষা আইন বিষয়ে কমিউনিটি সচেতনতা",
      "প্রয়োজনে সংশ্লিষ্ট আইনি ও সামাজিক সংস্থার সাথে সংযোগ",
    ],
    workPhotos: [
      {
        src: "/images/news/women-legal-aid-clinic.jpg",
        altEn: "Women legal aid clinic session",
        altBn: "নারী আইনি সহায়তা ক্লিনিক কার্যক্রম",
        captionEn: "Legal rights clinic & community dialogue",
        captionBn: "আইনি অধিকার ক্লিনিক ও সচেতনতামূলক আলোচনা",
      },
      {
        src: "/images/projects/project_7_women_child_legal_aid_svg.svg",
        altEn: "Women and child legal protection program",
        altBn: "নারী ও শিশু সুরক্ষা আইনি কার্যক্রম",
        captionEn: "Protective legal counsel & advocacy",
        captionBn: "নিরাপদ আইনি পরামর্শ ও অধিকার সুরক্ষা",
      },
      {
        src: "/images/news/legal-clinic.svg",
        altEn: "Confidential legal desk support",
        altBn: "গোপনীয় আইনি সহায়তা ডেস্ক",
        captionEn: "Branch-level confidential support desk",
        captionBn: "শাখা পর্যায়ে গোপনীয় সহায়তা ডেস্ক",
      },
    ],
    coverageEn: "Planned Branch Protection Desks",
    coverageBn: "পরিকল্পিত শাখা সুরক্ষা ডেস্কসমূহ",
    beneficiariesEn: "Women, children & vulnerable families",
    beneficiariesBn: "নারী, শিশু ও ঝুঁকিপূর্ণ পরিবার",
    deskEn: "Women & Child Protection Desk",
    deskBn: "নারী ও শিশু সুরক্ষা ডেস্ক",
  },

  "real-estate": {
    slug: "real-estate",
    status: "upcoming",
    categoryEn: "Housing & Real Estate",
    categoryBn: "আবাসন ও রিয়েল এস্টেট",
    titleEn: "Apartment, Flat & Plot / Real Estate",
    titleBn: "আবাসন ও রিয়েল এস্টেট",
    subtitleEn:
      "Planned residential apartments, flats, and verified land plots built around clear titles and family-friendly living.",
    subtitleBn:
      "স্বচ্ছ মালিকানা ও পরিবার-বান্ধব পরিবেশে পরিকল্পিত আবাসিক অ্যাপার্টমেন্ট, ফ্ল্যাট ও জমি প্রকল্প।",
    heroImage: {
      src: "/images/news/eco-housing-park.jpg",
      altEn: "Planned green residential housing and community neighborhood",
      altBn: "সবুজ ও পরিকল্পিত আবাসিক এলাকা এবং হাউজিং প্রকল্প",
      captionEn: "Master-planned residential environment with green open spaces.",
      captionBn: "খোলামেলা সবুজ পরিবেশসহ পরিকল্পিত আবাসন ব্যবস্থা।",
    },
    overviewEn: [
      "Owning a safe home or verified plot is a lifelong milestone for families. RMKS Real Estate focuses on transparent land documentation, quality construction standards, and practical installment options.",
      "Each upcoming residential project is designed with utility access, wide internal roads, and community-friendly green spaces.",
    ],
    overviewBn: [
      "একটি নিরাপদ বাড়ি বা নিষ্কণ্টক জমি প্রতিটি পরিবারের আজীবনের স্বপ্ন। RMKS রিয়েল এস্টেট স্বচ্ছ দলিলপত্র, মানসম্মত নির্মাণ এবং সহজ কিস্তি সুবিধার ওপর গুরুত্ব দেয়।",
      "আমাদের প্রতিটি আসন্ন আবাসন প্রকল্পে আধুনিক নাগরিক সুবিধা, প্রশস্ত রাস্তা ও সবুজ পরিবেশ নিশ্চিত করা হচ্ছে।",
    ],
    highlightsEn: [
      "Verified land deeds and transparent legal documentation",
      "Planned apartments, flats, and demarcated residential plots",
      "Accessible installment plans for middle-income families",
      "Green walkways, utilities, and community security",
    ],
    highlightsBn: [
      "যাচাইকৃত জমির দলিল ও স্বচ্ছ আইনি কাগজপত্র",
      "পরিকল্পিত অ্যাপার্টমেন্ট, ফ্ল্যাট এবং আবাসিক প্লট",
      "মধ্যবিত্ত পরিবারের জন্য সহজ কিস্তি সুবিধা",
      "সবুজ হাঁটার পথ, ইউটিলিটি ও নিরাপদ কমিউনিটি ব্যবস্থা",
    ],
    workPhotos: [
      {
        src: "/images/news/eco-housing-park.jpg",
        altEn: "Eco-friendly residential housing development",
        altBn: "পরিবেশবান্ধব আবাসিক হাউজিং প্রকল্প",
        captionEn: "Green neighborhood planning & layout",
        captionBn: "সবুজ পরিবেশ ও পরিকল্পিত আবাসন নকশা",
      },
      {
        src: "/images/projects/project_5_real_estate_housing_svg.svg",
        altEn: "Modern residential apartment and flat project",
        altBn: "আধুনিক আবাসিক অ্যাপার্টমেন্ট ও ফ্ল্যাট প্রকল্প",
        captionEn: "Modern family apartment & flat design",
        captionBn: "আধুনিক পারিবারিক অ্যাপার্টমেন্ট ও ফ্ল্যাট",
      },
    ],
    coverageEn: "Upcoming Residential Zones",
    coverageBn: "আসন্ন পরিকল্পিত আবাসিক এলাকা",
    beneficiariesEn: "Families, professionals & long-term homeowners",
    beneficiariesBn: "পরিবার, পেশাজীবী ও স্থায়ী আবাসন প্রত্যাশী",
    deskEn: "Housing & Real Estate Desk",
    deskBn: "আবাসন ও রিয়েল এস্টেট ডেস্ক",
  },

  "park-and-resort": {
    slug: "park-and-resort",
    status: "upcoming",
    categoryEn: "Eco-Tourism & Leisure",
    categoryBn: "ইকো-ট্যুরিজম ও বিনোদন",
    titleEn: "RMKS Park & Resort",
    titleBn: "পার্ক ও রিসোর্ট",
    subtitleEn:
      "Eco-friendly recreational parks and hospitality spaces crafted for family leisure, nature retreats, and community events.",
    subtitleBn:
      "পারিবারিক বিনোদন, প্রকৃতির সান্নিধ্য ও সামাজিক আয়োজনের জন্য পরিবেশবান্ধব পার্ক ও রিসোর্ট।",
    heroImage: {
      src: "/images/news/eco-housing-park.jpg",
      altEn: "Lush green park grounds and eco-resort landscape",
      altBn: "সবুজ পার্ক ও ইকো-রিসোর্টের মনোরম পরিবেশ",
      captionEn: "Natural landscape designed for peaceful family outings and retreats.",
      captionBn: "পরিবার ও দর্শনার্থীদের প্রশান্তিময় ভ্রমণের জন্য সবুজ প্রাকৃতিক পরিবেশ।",
    },
    overviewEn: [
      "RMKS Park & Resort is envisioned as a clean, family-safe destination blending natural greenery, children's play areas, and comfortable hospitality facilities.",
      "Designed for weekend getaways, educational picnics, and community gatherings, the project prioritizes eco-conservation and local employment.",
    ],
    overviewBn: [
      "RMKS পার্ক ও রিসোর্ট এমন একটি নিরাপদ ও পরিচ্ছন্ন বিনোদন কেন্দ্র হিসেবে গড়ে তোলা হচ্ছে যেখানে প্রকৃতি, শিশুদের খেলার জায়গা ও আধুনিক আতিথেয়তার সমন্বয় থাকবে।",
      "পারিবারিক ভ্রমণ, শিক্ষামূলক পিকনিক ও সামাজিক অনুষ্ঠানের পাশাপাশি এটি স্থানীয় কর্মসংস্থান ও পরিবেশ সংরক্ষণে ভূমিকা রাখবে।",
    ],
    highlightsEn: [
      "Safe family recreation zones and landscaped gardens",
      "Eco-cottages, dining spaces, and event pavilions",
      "Clean walking trails and children's activity areas",
      "Local community hospitality job opportunities",
    ],
    highlightsBn: [
      "নিরাপদ পারিবারিক বিনোদন জোন ও সুসজ্জিত বাগান",
      "ইকো-কটেজ, ডাইনিং ও সামাজিক অনুষ্ঠানের ভেন্যু",
      "পরিচ্ছন্ন হাঁটার পথ এবং শিশুদের বিনোদন এলাকা",
      "স্থানীয় জনগোষ্ঠীর জন্য আতিথেয়তা খাতে কর্মসংস্থান",
    ],
    workPhotos: [
      {
        src: "/images/news/eco-housing-park.jpg",
        altEn: "Eco-resort green park grounds",
        altBn: "ইকো-রিসোর্ট ও সবুজ পার্ক প্রাঙ্গণ",
        captionEn: "Green open grounds & eco-tourism concept",
        captionBn: "সবুজ খোলা প্রাঙ্গণ ও ইকো-ট্যুরিজম পরিকল্পনা",
      },
      {
        src: "/images/projects/project_4_park_resort_svg.svg",
        altEn: "RMKS Park and Resort garden pathway",
        altBn: "RMKS পার্ক ও রিসোর্ট বাগান পথ",
        captionEn: "Landscaped garden & hospitality design",
        captionBn: "সুসজ্জিত বাগান ও আতিথেয়তা নকশা",
      },
      {
        src: "/images/gallery/resort-grounds.svg",
        altEn: "Family leisure and community event space",
        altBn: "পারিবারিক অবসর ও অনুষ্ঠান স্থান",
        captionEn: "Family picnic & event pavilion grounds",
        captionBn: "পারিবারিক পিকনিক ও অনুষ্ঠান চত্বর",
      },
    ],
    coverageEn: "Upcoming Eco-Tourism Destination",
    coverageBn: "আসন্ন ইকো-ট্যুরিজম প্রকল্প এলাকা",
    beneficiariesEn: "Families, schools, tourists & local communities",
    beneficiariesBn: "পরিবার, শিক্ষাপ্রতিষ্ঠান, পর্যটক ও স্থানীয় জনগোষ্ঠী",
    deskEn: "Hospitality & Park Project Desk",
    deskBn: "হসপিটালিটি ও পার্ক প্রকল্প ডেস্ক",
  },

  "covid-19-emergency-response": {
    slug: "covid-19-emergency-response",
    status: "closed",
    categoryEn: "COVID-19 Relief & Certificate",
    categoryBn: "কোভিড-১৯ সেবা ও সনদ",
    titleEn: "COVID-19 Emergency Relief & Healthcare Support",
    titleBn: "কোভিড-১৯ জরুরি স্বাস্থ্যসেবা ও ত্রাণ কার্যক্রম",
    subtitleEn:
      "Completed humanitarian response providing emergency food packs, protective hygiene kits, and community health awareness during the pandemic—formally recognized with an appreciation certificate.",
    subtitleBn:
      "কোভিড-১৯ মহামারীর কঠিন সময়ে জরুরি খাদ্য সহায়তা, স্বাস্থ্য সুরক্ষা সামগ্রী বিতরণ এবং সচেতনতামূলক সেবার জন্য আনুষ্ঠানিক স্বীকৃতি ও সনদপ্রাপ্ত সমাপ্ত মানবিক প্রকল্প।",
    heroImage: {
      src: "/images/projects/covid_banner.png",
      altEn: "RMKS community healthcare and COVID-19 emergency relief camp",
      altBn: "RMKS কমিউনিটি স্বাস্থ্যসেবা ও কোভিড-১৯ জরুরি ত্রাণ কার্যক্রম",
      captionEn:
        "RMKS volunteers and medical support staff delivering essential health & relief services during the COVID-19 response.",
      captionBn:
        "কোভিড-১৯ মহামারীর সময় RMKS স্বেচ্ছাসেবক ও স্বাস্থ্যকর্মীদের জরুরি ত্রাণ ও স্বাস্থ্যসেবা কার্যক্রম।",
    },
    overviewEn: [
      "During the COVID-19 pandemic, Rupali Manab Kallyan Society (RMKS) mobilized branch teams and community volunteers to stand beside vulnerable, low-income families affected by lockdowns and health risks.",
      "The organization distributed emergency food packages, face masks, hand sanitizers, and essential hygiene supplies while conducting public health awareness and primary medical support camps across service areas.",
      "In recognition of this dedicated frontline humanitarian service and community support, RMKS was formally awarded an official Certificate of Appreciation. The emergency campaign has been successfully completed.",
    ],
    overviewBn: [
      "কোভিড-১৯ মহামারীর সংকটময় সময়ে রূপালী মানব কল্যাণ সোসাইটি (RMKS) লকডাউন ও স্বাস্থ্যঝুঁকিতে পড়া অসহায় ও নিম্নআয়ের পরিবারের পাশে দাঁড়াতে শাখা পর্যায়ে জরুরি মানবিক কার্যক্রম পরিচালনা করে।",
      "সংস্থার উদ্যোগে ক্ষতিগ্রস্ত পরিবারগুলোর মাঝে জরুরি খাদ্যসামগ্রী, মাস্ক, হ্যান্ড স্যানিটাইজার ও প্রয়োজনীয় সুরক্ষা কিট বিতরণের পাশাপাশি স্বাস্থ্য সচেতনতা এবং প্রাথমিক চিকিৎসাসেবা প্রদান করা হয়।",
      "মহামারীকালে এই নিবেদিত মানবিক সেবা ও কমিউনিটি সহায়তার স্বীকৃতিস্বরূপ RMKS আনুষ্ঠানিক প্রশংসাপত্র ও সনদ অর্জন করে। প্রকল্পটি সফলভাবে সম্পন্ন হয়েছে।",
    ],
    highlightsEn: [
      "Emergency food & essential ration distribution for lockdown-affected families",
      "Free distribution of masks, hand sanitizers, and hygiene protection kits",
      "Community health awareness campaigns & primary medical outreach",
      "Awarded official Certificate of Appreciation for COVID-19 humanitarian service",
    ],
    highlightsBn: [
      "লকডাউনে ক্ষতিগ্রস্ত অসহায় পরিবারের মাঝে জরুরি খাদ্য ও ত্রাণ সামগ্রী বিতরণ",
      "বিনামূল্যে মাস্ক, হ্যান্ড স্যানিটাইজার ও স্বাস্থ্য সুরক্ষা কিট সরবরাহ",
      "কমিউনিটি পর্যায়ে স্বাস্থ্য সচেতনতা প্রচারণা ও প্রাথমিক চিকিৎসাসেবা",
      "কোভিড-১৯ মানবিক সেবার স্বীকৃতিস্বরূপ আনুষ্ঠানিক প্রশংসাপত্র ও সনদ অর্জন",
    ],
    workPhotos: [
      {
        src: "/images/projects/covid_img1.png",
        altEn: "COVID-19 community medical outreach and relief distribution",
        altBn: "কোভিড-১৯ কমিউনিটি স্বাস্থ্যসেবা ও ত্রাণ বিতরণ",
        captionEn: "Emergency food & hygiene relief distribution",
        captionBn: "জরুরি খাদ্য ও স্বাস্থ্য সুরক্ষা সামগ্রী বিতরণ",
      },
      {
        src: "/images/projects/covid_img2.png",
        altEn: "RMKS frontline volunteers supporting communities during COVID-19",
        altBn: "কোভিড-১৯ চলাকালীন RMKS স্বেচ্ছাসেবকদের মানবিক সেবা কার্যক্রম",
        captionEn: "Frontline community support & awareness drive",
        captionBn: "মাঠ পর্যায়ে মানবিক সহায়তা ও সচেতনতা কার্যক্রম",
      },
      {
        src: "/images/projects/covid_certificate.jpeg",
        altEn: "Official certificate of appreciation for COVID-19 humanitarian service",
        altBn: "কোভিড-১৯ মানবিক সেবার স্বীকৃতিস্বরূপ প্রাপ্ত সনদপত্র",
        captionEn: "Official Recognition & Appreciation Certificate",
        captionBn: "মানবিক সেবার স্বীকৃতিস্বরূপ প্রাপ্ত আনুষ্ঠানিক সনদ",
      },
    ],
    coverageEn: "RMKS Service Areas (2020–2022 • Completed)",
    coverageBn: "RMKS কর্মএলাকা (২০২০–২০২২ • সমাপ্ত)",
    beneficiariesEn: "Low-income families, daily-wage earners & local communities",
    beneficiariesBn: "নিম্নআয়ের পরিবার, দিনমজুর ও স্থানীয় অসহায় জনগোষ্ঠী",
    deskEn: "Social Welfare & Archive Desk (Completed)",
    deskBn: "সমাজকল্যাণ ও আর্কাইভ ডেস্ক (সমাপ্ত প্রকল্প)",
  },
};

export const PROJECT_DETAIL_SLUGS = Object.keys(PROJECT_DETAILS_MAP);
