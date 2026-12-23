export interface AboutUsObjective {
  number: string;
  title: string;
  description: string;
}

export interface AboutUsMilestone {
  year: string;
  title: string;
  description: string;
}

export interface AboutUsDirectorate {
  code: string;
  title: string;
  description: string;
}

export interface AboutUsAwardItem {
  id: string;
  kind: "Award" | "Certificate";
  year: string;
  title: string;
  issuer: string;
  description: string;
  image: {
    src: string;
    alt: string;
  };
}

export interface AboutUsPageContent {
  hero: {
    eyebrow: string;
    titlePrefix: string;
    titleHighlight: string;
    description: string;
    anchors: { label: string; href: string }[];
    image: { src: string; alt: string };
    heritage: {
      establishedLabel: string;
      year: string;
      title: string;
      description: string;
    };
  };
  profile: {
    eyebrow: string;
    title: string;
    lead: string;
    body: string;
    stats: { value: string; label: string }[];
  };
  visionMission: {
    vision: {
      eyebrow: string;
      title: string;
      description: string;
    };
    mission: {
      eyebrow: string;
      title: string;
      description: string;
    };
    objectivesEyebrow: string;
    objectivesTitle: string;
    objectivesSubtitle: string;
    objectives: AboutUsObjective[];
  };
  history: {
    eyebrow: string;
    title: string;
    badge: string;
    milestones: AboutUsMilestone[];
  };
  structure: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tier1: {
      label: string;
      title: string;
      description: string;
    };
    tier2: {
      label: string;
      title: string;
      description: string;
    };
    directorates: AboutUsDirectorate[];
    tier4: {
      label: string;
      units: string;
    };
  };
  awards: {
    eyebrow: string;
    title: string;
    subtitle: string;
    badge: string;
    items: AboutUsAwardItem[];
  };
  cta: {
    title: string;
    description: string;
    primaryLabel: string;
    primaryHref: string;
    careerEyebrow: string;
    careerTitle: string;
    careerDescription: string;
    careerActionLabel: string;
    careerActionHref: string;
  };
}

export const aboutUsContentEn: AboutUsPageContent = {
  hero: {
    eyebrow: "About Rupali Manab Kallyan Society",
    titlePrefix: "Serving Communities With Integrity",
    titleHighlight: "Since 2007",
    description:
      "RMKS (Rupali Manab Kallyan Society) is a multi-sector social development, financial inclusion, educational, healthcare, and community welfare organization dedicated to building resilient, self-reliant futures across Bangladesh.",
    anchors: [
      { label: "Vision & Mission", href: "#vision-mission" },
      { label: "Core Objectives", href: "#objectives" },
      // { label: "History (2007–Present)", href: "#history" },
      { label: "Organization Structure", href: "#structure" },
      { label: "Awards & Certificates", href: "#awards" },
    ],
    image: {
      src: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1080&q=80",
      alt: "RMKS leadership and institutional planning",
    },
    heritage: {
      establishedLabel: "Established",
      year: "2007",
      title: "19+ Years of Institutional Service",
      description:
        "Started in 2007 with grassroots microfinance and expanded into 8 core development sectors.",
    },
  },
  profile: {
    eyebrow: "Company Profile",
    title: "Who We Are",
    lead: "Founded in 2007, Rupali Manab Kallyan Society (RMKS) operates at the intersection of social responsibility and institutional professionalism—combining grassroots financial empowerment with modern education, healthcare, housing, and legal protection.",
    body: "Rather than addressing community challenges in isolation, RMKS connects households to an integrated ecosystem: responsible micro-credit and bank loan advisory to grow livelihoods, accredited schools, colleges, and medical hospitals to build human capital, vocational training to equip youth for employment, and legal aid to protect women and children.",
    stats: [
      { value: "2007", label: "Year Founded" },
      { value: "08", label: "Core Sectors" },
      { value: "15+", label: "Partner Banks & NGOs" },
      { value: "50,000+", label: "Families Served" },
    ],
  },
  visionMission: {
    vision: {
      eyebrow: "Our Vision",
      title: "A Resilient, Equitable & Self-Reliant Society",
      description:
        "A society where every family and young person has dignified access to economic opportunity, quality education, dependable healthcare, safe housing, and equal legal protection.",
    },
    mission: {
      eyebrow: "Our Mission",
      title: "Transparent, Multi-Sector Community Empowerment",
      description:
        "To deliver accountable microfinance, institutional education, clinical healthcare, housing development, and protective social welfare programs that create measurable, lasting progress.",
    },
    objectivesEyebrow: "Strategic Mandate",
    objectivesTitle: "Core Objectives",
    objectivesSubtitle:
      "Five foundational goals guiding every RMKS branch, campus, and community program.",
    objectives: [
      {
        number: "01",
        title: "Financial Inclusion & Livelihood Growth",
        description:
          "Expand access to ethical microfinance, savings habits, and institutional bank loan advisory for small entrepreneurs and households.",
      },
      {
        number: "02",
        title: "Accessible Quality Education",
        description:
          "Build and operate schools, colleges, and universities that nurture academic excellence, character, and merit-based access.",
      },
      {
        number: "03",
        title: "Affordable Healthcare & Medical Training",
        description:
          "Provide clinical hospital care, preventive health camps, and medical education focused on underserved communities.",
      },
      {
        number: "04",
        title: "Women & Child Rights Protection",
        description:
          "Safeguard vulnerable women and children through free legal counsel, family mediation, and community rights awareness.",
      },
      {
        number: "05",
        title: "Youth Employment & Sustainable Infrastructure",
        description:
          "Equip young adults with market-ready vocational skills while developing planned housing and eco-recreational spaces.",
      },
    ],
  },
  history: {
    eyebrow: "Our Heritage",
    title: "History & Institutional Milestones (Since 2007)",
    badge: "Founded in 2007",
    milestones: [
      {
        year: "2007",
        title: "Foundation & Microfinance",
        description:
          "RMKS was established in 2007 with a mission to support rural and semi-urban families through community savings and responsible micro-credit.",
      },
      {
        year: "2012",
        title: "Education & Youth Skills",
        description:
          "Expanded into foundational schooling, higher education initiatives, and vocational skill workshops to empower young adults.",
      },
      {
        year: "2017",
        title: "Healthcare, Legal & Banking",
        description:
          "Launched community medical outreach, women and child legal assistance clinics, and institutional bank loan processing advisory.",
      },
      {
        year: "2022–26",
        title: "Integrated Institutions",
        description:
          "Scaled residential real estate, RMKS Park & Resort, and multi-campus medical and academic institutions serving communities nationwide.",
      },
    ],
  },
  structure: {
    eyebrow: "Governance & Leadership",
    title: "Organization Structure",
    subtitle:
      "Structured institutional governance ensuring transparency, specialized operational leadership, and accountable field delivery.",
    tier1: {
      label: "Tier 01 · Governing Body & Board Members",
      title: "General Body & Board of Directors",
      description:
        "Provides fiduciary oversight, policy direction, and institutional accountability across all RMKS initiatives.",
    },
    tier2: {
      label: "Tier 02 · CEO Profile & Executive Leadership",
      title: "Chief Executive Officer (CEO) & Management Committee",
      description:
        "Leads strategic execution, inter-sector coordination, banking partnerships, and nationwide operational excellence.",
    },
    directorates: [
      {
        code: "Directorate 01",
        title: "Finance & Microfinance",
        description:
          "Micro-credit operations, savings mobilization, and bank loan processing desks.",
      },
      {
        code: "Directorate 02",
        title: "Education & Healthcare",
        description:
          "Academic administration for schools, colleges, university, and medical hospital.",
      },
      {
        code: "Directorate 03",
        title: "Social Welfare & Youth",
        description:
          "Women & child legal aid clinics, vocational training, and career placement.",
      },
      {
        code: "Directorate 04",
        title: "Real Estate & Operations",
        description:
          "Housing & plot development, RMKS Park & Resort, HR, and compliance.",
      },
    ],
    tier4: {
      label: "Tier 04 · Ground Execution",
      units:
        "Regional Branch Offices · Academic Campuses · Hospital Outreach Units · Legal Advisory Desks · Youth Training Centers",
    },
  },
  awards: {
    eyebrow: "Recognition & Accreditations",
    title: "Awards & Certificates",
    subtitle:
      "Institutional honors, compliance certifications, and national recognitions earned for transparent community service since 2007.",
    badge: "Verified Institutional Honors",
    items: [
      {
        id: "social-welfare-award",
        kind: "Award",
        year: "2024",
        title: "National Social Welfare & Community Impact Award",
        issuer: "Social Development & Welfare Council",
        description:
          "Recognized for sustained multi-sector contributions in grassroots microfinance, women's empowerment, and rural healthcare outreach.",
        image: {
          src: "/images/awards/social-welfare-award.jpg",
          alt: "Crystal and gold social welfare award trophy on pedestal",
        },
      },
      {
        id: "accreditation-certificate",
        kind: "Certificate",
        year: "2023",
        title: "Institutional Governance & Microfinance Compliance Certificate",
        issuer: "National Regulatory & Audit Authority",
        description:
          "Certified for transparent financial reporting, ethical lending practices, and accountable institutional governance across all regional branches.",
        image: {
          src: "/images/awards/accreditation-certificate.svg",
          alt: "Framed official institutional accreditation certificate with gold seal",
        },
      },
      {
        id: "community-excellence-plaque",
        kind: "Award",
        year: "2022",
        title: "Excellence in Education & Youth Skill Development",
        issuer: "Bangladesh Civic & Education Forum",
        description:
          "Honored for expanding accessible schooling, vocational training workshops, and merit-based youth employment pathways.",
        image: {
          src: "/images/awards/community-excellence-plaque.svg",
          alt: "Polished wood and gold-plated institutional excellence plaque",
        },
      },
    ],
  },
  cta: {
    title: "Partner With RMKS for Community Impact",
    description:
      "Connect with our leadership and coordination desk for institutional collaborations or program inquiries.",
    primaryLabel: "Contact Us",
    primaryHref: "/#contact",
    careerEyebrow: "Careers at RMKS",
    careerTitle: "Build a Purpose-Driven Career",
    careerDescription:
      "We welcome educators, healthcare professionals, field officers, and development specialists dedicated to lasting social progress.",
    careerActionLabel: "Inquire About Openings",
    careerActionHref: "/#contact",
  },
};

export const aboutUsContentBn: AboutUsPageContent = {
  hero: {
    eyebrow: "রূপালী মানব কল্যাণ সোসাইটি সম্পর্কে",
    titlePrefix: "সততা ও নিষ্ঠার সাথে কমিউনিটির সেবায়",
    titleHighlight: "২০০৭ সাল থেকে",
    description:
      "RMKS (রূপালী মানব কল্যাণ সোসাইটি) একটি বহুমুখী সামাজিক উন্নয়ন, আর্থিক অন্তর্ভুক্তি, শিক্ষা, স্বাস্থ্যসেবা এবং সমাজকল্যাণমূলক প্রতিষ্ঠান—যা সারাদেশে টেকসই ও স্বনির্ভর ভবিষ্যৎ গঠনে কাজ করে যাচ্ছে।",
    anchors: [
      { label: "ভিশন ও মিশন", href: "#vision-mission" },
      { label: "মূল লক্ষ্যসমূহ", href: "#objectives" },
      // { label: "ইতিহাস (২০০৭–বর্তমান)", href: "#history" },
      { label: "সাংগঠনিক কাঠামো", href: "#structure" },
      { label: "পুরস্কার ও সনদপত্র", href: "#awards" },
    ],
    image: {
      src: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1080&q=80",
      alt: "RMKS নেতৃত্ব ও প্রাতিষ্ঠানিক পরিকল্পনা",
    },
    heritage: {
      establishedLabel: "প্রতিষ্ঠিত",
      year: "২০০৭",
      title: "১৯+ বছরের প্রাতিষ্ঠানিক সেবা",
      description:
        "২০০৭ সালে তৃণমূল ক্ষুদ্রঋণ কার্যক্রম দিয়ে শুরু হয়ে বর্তমানে ৮টি মূল উন্নয়ন খাতে বিস্তৃত।",
    },
  },
  profile: {
    eyebrow: "কোম্পানি প্রোফাইল",
    title: "আমরা কারা",
    lead: "২০০৭ সালে প্রতিষ্ঠিত রূপালী মানব কল্যাণ সোসাইটি (RMKS) সামাজিক দায়বদ্ধতা এবং প্রাতিষ্ঠানিক পেশাদারিত্বের সমন্বয়ে কাজ করে—যেখানে তৃণমূল আর্থিক ক্ষমতায়নের সাথে আধুনিক শিক্ষা, স্বাস্থ্যসেবা, আবাসন ও আইনি সুরক্ষা যুক্ত রয়েছে।",
    body: "কমিউনিটির সমস্যাগুলোকে বিচ্ছিন্নভাবে না দেখে RMKS পরিবারগুলোকে একটি সমন্বিত ইকোসিস্টেমের সাথে যুক্ত করে: জীবিকা উন্নয়নে দায়িত্বশীল ক্ষুদ্রঋণ ও ব্যাংক ঋণ পরামর্শ, মানবসম্পদ গঠনে স্কুল, কলেজ ও মেডিকেল হাসপাতাল, তরুণদের কর্মসংস্থানে কারিগরি প্রশিক্ষণ এবং নারী ও শিশুদের সুরক্ষায় আইনি সহায়তা।",
    stats: [
      { value: "২০০৭", label: "প্রতিষ্ঠার বছর" },
      { value: "০৮", label: "মূল খাত" },
      { value: "১৫+", label: "অংশীদার ব্যাংক ও এনজিও" },
      { value: "৫০,০০০+", label: "উপকৃত পরিবার" },
    ],
  },
  visionMission: {
    vision: {
      eyebrow: "আমাদের ভিশন",
      title: "একটি টেকসই, ন্যায্য ও স্বনির্ভর সমাজ",
      description:
        "এমন একটি সমাজ যেখানে প্রতিটি পরিবার ও তরুণ মর্যাদার সাথে অর্থনৈতিক সুযোগ, মানসম্মত শিক্ষা, নির্ভরযোগ্য স্বাস্থ্যসেবা, নিরাপদ আবাসন এবং সমান আইনি সুরক্ষা লাভ করে।",
    },
    mission: {
      eyebrow: "আমাদের মিশন",
      title: "স্বচ্ছ ও বহুমুখী কমিউনিটি ক্ষমতায়ন",
      description:
        "জবাবদিহিমূলক ক্ষুদ্রঋণ, প্রাতিষ্ঠানিক শিক্ষা, ক্লিনিক্যাল স্বাস্থ্যসেবা, আবাসন উন্নয়ন এবং সুরক্ষামূলক সমাজকল্যাণ কর্মসূচির মাধ্যমে পরিমাপযোগ্য ও স্থায়ী অগ্রগতি নিশ্চিত করা।",
    },
    objectivesEyebrow: "কৌশলগত অঙ্গীকার",
    objectivesTitle: "মূল লক্ষ্যসমূহ",
    objectivesSubtitle:
      "RMKS-এর প্রতিটি শাখা, ক্যাম্পাস এবং কমিউনিটি প্রোগ্রাম পরিচালনাকারী পাঁচটি মৌলিক লক্ষ্য।",
    objectives: [
      {
        number: "০১",
        title: "আর্থিক অন্তর্ভুক্তি ও জীবিকা উন্নয়ন",
        description:
          "ক্ষুদ্র উদ্যোক্তা ও পরিবারগুলোর জন্য নৈতিক ক্ষুদ্রঋণ, সঞ্চয় অভ্যাস এবং প্রাতিষ্ঠানিক ব্যাংক ঋণ পরামর্শ সেবা সম্প্রসারণ।",
      },
      {
        number: "০২",
        title: "সবার জন্য মানসম্মত শিক্ষা",
        description:
          "মেধা ও নৈতিকতার বিকাশে স্কুল, কলেজ ও বিশ্ববিদ্যালয় প্রতিষ্ঠা ও পরিচালনা।",
      },
      {
        number: "০৩",
        title: "সাশ্রয়ী স্বাস্থ্যসেবা ও মেডিকেল প্রশিক্ষণ",
        description:
          "সুবিধাবঞ্চিত জনগোষ্ঠীর জন্য ক্লিনিক্যাল হাসপাতাল সেবা, প্রতিরোধমূলক স্বাস্থ্য ক্যাম্প এবং মেডিকেল শিক্ষা নিশ্চিত করা।",
      },
      {
        number: "০৪",
        title: "নারী ও শিশু অধিকার সুরক্ষা",
        description:
          "বিনামূল্যে আইনি পরামর্শ, পারিবারিক মধ্যস্থতা এবং কমিউনিটি সচেতনতার মাধ্যমে ঝুঁকিপূর্ণ নারী ও শিশুদের সুরক্ষা।",
      },
      {
        number: "০৫",
        title: "যুব কর্মসংস্থান ও টেকসই অবকাঠামো",
        description:
          "বাজার-উপযোগী কারিগরি দক্ষতায় তরুণদের প্রস্তুত করা এবং পরিকল্পিত আবাসন ও পরিবেশবান্ধব বিনোদন কেন্দ্র গড়ে তোলা।",
      },
    ],
  },
  history: {
    eyebrow: "আমাদের ঐতিহ্য",
    title: "ইতিহাস ও প্রাতিষ্ঠানিক মাইলফলক (২০০৭ থেকে)",
    badge: "২০০৭ সালে প্রতিষ্ঠিত",
    milestones: [
      {
        year: "২০০৭",
        title: "প্রতিষ্ঠা ও ক্ষুদ্রঋণ কার্যক্রম",
        description:
          "গ্রামীণ ও আধা-শহুরে পরিবারগুলোর সঞ্চয় ও দায়িত্বশীল ক্ষুদ্রঋণের মাধ্যমে সহায়তার লক্ষ্যে ২০০৭ সালে RMKS প্রতিষ্ঠিত হয়।",
      },
      {
        year: "২০১২",
        title: "শিক্ষা ও যুব দক্ষতা উন্নয়ন",
        description:
          "তরুণদের ক্ষমতায়নের লক্ষ্যে মৌলিক শিক্ষা, উচ্চশিক্ষা উদ্যোগ এবং কারিগরি প্রশিক্ষণ কর্মশালায় সম্প্রসারণ।",
      },
      {
        year: "২০১৭",
        title: "স্বাস্থ্যসেবা, আইনি সহায়তা ও ব্যাংকিং",
        description:
          "কমিউনিটি মেডিকেল আউটরিচ, নারী ও শিশু আইনি সহায়তা ক্লিনিক এবং প্রাতিষ্ঠানিক ব্যাংক ঋণ প্রসেসিং পরামর্শ চালু।",
      },
      {
        year: "২০২২–২৬",
        title: "সমন্বিত প্রাতিষ্ঠানিক নেটওয়ার্ক",
        description:
          "আবাসিক রিয়েল এস্টেট, RMKS পার্ক ও রিসোর্ট এবং দেশব্যাপী সেবা প্রদানকারী একাধিক মেডিকেল ও শিক্ষা প্রতিষ্ঠান সম্প্রসারণ।",
      },
    ],
  },
  structure: {
    eyebrow: "সুশাসন ও নেতৃত্ব",
    title: "সাংগঠনিক কাঠামো",
    subtitle:
      "স্বচ্ছতা, বিশেষায়িত পরিচালন নেতৃত্ব এবং জবাবদিহিমূলক মাঠ পর্যায়ের সেবা নিশ্চিতকারী সুশৃঙ্খল প্রাতিষ্ঠানিক কাঠামো।",
    tier1: {
      label: "স্তর ০১ · গভর্নিং বডি ও পরিচালনা পর্ষদ",
      title: "সাধারণ পরিষদ ও পরিচালনা পর্ষদ",
      description:
        "RMKS-এর সকল উদ্যোগে নীতিগত দিকনির্দেশনা, তদারকি ও প্রাতিষ্ঠানিক জবাবদিহিতা নিশ্চিত করে।",
    },
    tier2: {
      label: "স্তর ০২ · সিইও প্রোফাইল ও নির্বাহী নেতৃত্ব",
      title: "প্রধান নির্বাহী কর্মকর্তা (CEO) ও ব্যবস্থাপনা কমিটি",
      description:
        "কৌশলগত বাস্তবায়ন, আন্তঃখাত সমন্বয়, ব্যাংকিং অংশীদারিত্ব এবং দেশব্যাপী পরিচালন উৎকর্ষতায় নেতৃত্ব প্রদান করে।",
    },
    directorates: [
      {
        code: "ডিরেক্টরেট ০১",
        title: "অর্থ ও ক্ষুদ্রঋণ",
        description:
          "ক্ষুদ্রঋণ কার্যক্রম, সঞ্চয় সংগ্রহ এবং ব্যাংক ঋণ প্রসেসিং ডেস্ক।",
      },
      {
        code: "ডিরেক্টরেট ০২",
        title: "শিক্ষা ও স্বাস্থ্যসেবা",
        description:
          "স্কুল, কলেজ, বিশ্ববিদ্যালয় এবং মেডিকেল হাসপাতালের প্রাতিষ্ঠানিক পরিচালনা।",
      },
      {
        code: "ডিরেক্টরেট ০৩",
        title: "সমাজকল্যাণ ও যুব উন্নয়ন",
        description:
          "নারী ও শিশু আইনি সহায়তা ক্লিনিক, কারিগরি প্রশিক্ষণ ও কর্মসংস্থান সহায়তা।",
      },
      {
        code: "ডিরেক্টরেট ০৪",
        title: "রিয়েল এস্টেট ও অপারেশনস",
        description:
          "আবাসন ও প্লট উন্নয়ন, RMKS পার্ক ও রিসোর্ট, মানবসম্পদ ও কমপ্লায়েন্স।",
      },
    ],
    tier4: {
      label: "স্তর ০৪ · মাঠ পর্যায়ের বাস্তবায়ন",
      units:
        "আঞ্চলিক শাখা অফিস · একাডেমিক ক্যাম্পাস · হাসপাতাল আউটরিচ ইউনিট · আইনি পরামর্শ ডেস্ক · যুব প্রশিক্ষণ কেন্দ্র",
    },
  },
  awards: {
    eyebrow: "স্বীকৃতি ও সনদায়ন",
    title: "পুরস্কার ও সনদপত্র",
    subtitle:
      "২০০৭ সাল থেকে স্বচ্ছ কমিউনিটি সেবার স্বীকৃতি হিসেবে অর্জিত প্রাতিষ্ঠানিক সম্মাননা, কমপ্লায়েন্স সনদ এবং জাতীয় পুরস্কারসমূহ।",
    badge: "যাচাইকৃত প্রাতিষ্ঠানিক সম্মাননা",
    items: [
      {
        id: "social-welfare-award",
        kind: "Award",
        year: "২০২৪",
        title: "জাতীয় সমাজকল্যাণ ও কমিউনিটি ইমপ্যাক্ট পুরস্কার",
        issuer: "সামাজিক উন্নয়ন ও কল্যাণ পরিষদ",
        description:
          "তৃণমূল ক্ষুদ্রঋণ, নারীর ক্ষমতায়ন এবং গ্রামীণ স্বাস্থ্যসেবায় ধারাবাহিক বহুমুখী অবদানের জন্য সম্মানিত।",
        image: {
          src: "/images/awards/social-welfare-award.jpg",
          alt: "জাতীয় সমাজকল্যাণ ও কমিউনিটি ইমপ্যাক্ট পুরস্কার ট্রফি",
        },
      },
      {
        id: "accreditation-certificate",
        kind: "Certificate",
        year: "২০২৩",
        title: "প্রাতিষ্ঠানিক সুশাসন ও ক্ষুদ্রঋণ কমপ্লায়েন্স সনদ",
        issuer: "জাতীয় নিয়ন্ত্রক ও নিরীক্ষা কর্তৃপক্ষ",
        description:
          "সকল আঞ্চলিক শাখায় স্বচ্ছ আর্থিক প্রতিবেদন, নৈতিক ঋণ কার্যক্রম এবং জবাবদিহিমূলক প্রাতিষ্ঠানিক সুশাসনের জন্য সনদপ্রাপ্ত।",
        image: {
          src: "/images/awards/accreditation-certificate.svg",
          alt: "সোনালি সিলমোহরযুক্ত প্রাতিষ্ঠানিক স্বীকৃতি ও কমপ্লায়েন্স সনদপত্র",
        },
      },
      {
        id: "community-excellence-plaque",
        kind: "Award",
        year: "২০২২",
        title: "শিক্ষা ও যুব দক্ষতা উন্নয়নে উৎকর্ষতা সম্মাননা",
        issuer: "বাংলাদেশ নাগরিক ও শিক্ষা ফোরাম",
        description:
          "সহজলভ্য বিদ্যালয় শিক্ষা, কারিগরি প্রশিক্ষণ কর্মশালা এবং মেধাভিত্তিক যুব কর্মসংস্থান সম্প্রসারণের জন্য সম্মানিত।",
        image: {
          src: "/images/awards/community-excellence-plaque.svg",
          alt: "শিক্ষা ও যুব দক্ষতা উন্নয়ন সম্মাননা স্মারক",
        },
      },
    ],
  },
  cta: {
    title: "কমিউনিটি উন্নয়নে RMKS-এর সাথে অংশীদার হোন",
    description:
      "প্রাতিষ্ঠানিক সহযোগিতা বা কর্মসূচি সংক্রান্ত তথ্যের জন্য আমাদের নেতৃত্ব ও সমন্বয় ডেস্কের সাথে যোগাযোগ করুন।",
    primaryLabel: "যোগাযোগ করুন",
    primaryHref: "/#contact",
    careerEyebrow: "RMKS-এ ক্যারিয়ার",
    careerTitle: "উদ্দেশ্যমূলক ক্যারিয়ার গড়ে তুলুন",
    careerDescription:
      "টেকসই সামাজিক অগ্রগতিতে নিবেদিত শিক্ষক, স্বাস্থ্যকর্মী, ফিল্ড অফিসার ও উন্নয়ন বিশেষজ্ঞদের আমরা স্বাগত জানাই।",
    careerActionLabel: "নিয়োগ সংক্রান্ত তথ্য জানুন",
    careerActionHref: "/#contact",
  },
};
