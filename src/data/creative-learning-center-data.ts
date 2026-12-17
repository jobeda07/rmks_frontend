export interface ClcProgramRow {
  track: string;
  title: string;
  description: string;
  duration: string;
}

export interface ClcSkillCard {
  id: "digital" | "communication" | "pathway";
  title: string;
  description: string;
}

export interface CreativeLearningCenterContent {
  hero: {
    partnershipLabel: string;
    titlePrefix: string;
    titleHighlight: string;
    description: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
    primaryImage: { src: string; alt: string };
    secondaryImage: { src: string; alt: string };
  };
  programs: {
    eyebrow: string;
    title: string;
    description: string;
    rows: ClcProgramRow[];
  };
  skills: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: ClcSkillCard[];
  };
  cta: {
    eyebrow: string;
    title: string;
    description: string;
    buttonLabel: string;
    buttonHref: string;
  };
}

export const clcContentEn: CreativeLearningCenterContent = {
  hero: {
    partnershipLabel: "Official Partnership Initiative · Bangladesh & Japan",
    titlePrefix: "Creative Learning Centre &",
    titleHighlight: "Japan Language Center",
    description:
      "Established in official partnership with JICA (Japan International Cooperation Agency), we train Bangladeshi youth in certified Japanese language, workplace culture, and practical creative skills for global careers.",
    primaryCtaLabel: "Inquire for Admission",
    primaryCtaHref: "/contact-us",
    secondaryCtaLabel: "View Curriculum",
    secondaryCtaHref: "#japanese-programs",
    primaryImage: {
      src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1080&q=80",
      alt: "Japanese language classroom at RMKS Creative Learning Centre",
    },
    secondaryImage: {
      src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80",
      alt: "Creative learning and digital skills workshop",
    },
  },
  programs: {
    eyebrow: "Japan Language Center",
    title: "JICA-Aligned Japanese Curriculum",
    description:
      "Every course combines structured classroom instruction, native audio-visual practice, and Japanese workplace ethics to prepare learners for SSW, TITP, and academic pathways.",
    rows: [
      {
        track: "FOUNDATION TRACK",
        title: "JLPT N5 Beginner Course",
        description:
          "Hiragana, Katakana, 120+ essential Kanji, and everyday spoken Japanese using Minna no Nihongo and audio drills.",
        duration: "4 Months · 200 Hrs",
      },
      {
        track: "CAREER TRACK",
        title: "JLPT N4 & JFT-Basic Preparation",
        description:
          "Intermediate grammar, Keigo honorifics, listening comprehension, and CBT mock tests for Specified Skilled Worker visas.",
        duration: "4 Months · 220 Hrs",
      },
      {
        track: "JICA ORIENTATION",
        title: "Japanese Workplace Culture & 5S",
        description:
          "Practical orientation in 5S, Kaizen, Horenso communication, punctuality, and daily living standards in Japan.",
        duration: "4 Weeks · Practical",
      },
    ],
  },
  skills: {
    eyebrow: "Creative Learning Wing",
    title: "Practical Skills Beyond Language",
    subtitle:
      "Complementing Japanese language training with modern digital, communication, and career-placement capabilities.",
    cards: [
      {
        id: "digital",
        title: "Digital & IT Literacy",
        description:
          "Hands-on office productivity, cloud collaboration, and essential digital fluency for modern workplaces.",
      },
      {
        id: "communication",
        title: "Communication & Soft Skills",
        description:
          "Spoken confidence, creative problem solving, teamwork, and structured employer interview coaching.",
      },
      {
        id: "pathway",
        title: "Japan Pathway Guidance",
        description:
          "End-to-end counseling on JLPT/JFT registration, documentation, and overseas career placement.",
      },
    ],
  },
  cta: {
    eyebrow: "Admissions Open",
    title: "Enroll in the Next RMKS × JICA Batch",
    description:
      "Morning, afternoon, and weekend schedules are open for Japanese language and creative skill tracks.",
    buttonLabel: "Apply for Next Batch",
    buttonHref: "/contact-us",
  },
};

export const clcContentBn: CreativeLearningCenterContent = {
  hero: {
    partnershipLabel: "অফিশিয়াল অংশীদারিত্ব উদ্যোগ · বাংলাদেশ ও জাপান",
    titlePrefix: "ক্রিয়েটিভ লার্নিং সেন্টার ও",
    titleHighlight: "জাপান ল্যাঙ্গুয়েজ সেন্টার",
    description:
      "জাইকা (JICA)-এর অফিশিয়াল অংশীদারিত্বে প্রতিষ্ঠিত, যেখানে বাংলাদেশি তরুণদের আন্তর্জাতিক ক্যারিয়ারের জন্য সার্টিফায়েড জাপানি ভাষা, কর্মক্ষেত্রের সংস্কৃতি এবং ব্যবহারিক সৃজনশীল দক্ষতায় প্রশিক্ষিত করা হয়।",
    primaryCtaLabel: "ভর্তির জন্য যোগাযোগ করুন",
    primaryCtaHref: "/contact-us",
    secondaryCtaLabel: "পাঠ্যক্রম দেখুন",
    secondaryCtaHref: "#japanese-programs",
    primaryImage: {
      src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1080&q=80",
      alt: "RMKS ক্রিয়েটিভ লার্নিং সেন্টারে জাপানি ভাষা প্রশিক্ষণ শ্রেণিকক্ষ",
    },
    secondaryImage: {
      src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80",
      alt: "ক্রিয়েটিভ লার্নিং ও ডিজিটাল স্কিলস কর্মশালা",
    },
  },
  programs: {
    eyebrow: "জাপান ল্যাঙ্গুয়েজ সেন্টার",
    title: "JICA-সম্মত জাপানি ভাষা পাঠ্যক্রম",
    description:
      "প্রতিটি কোর্সে সুশৃঙ্খল শ্রেণিকক্ষ শিক্ষা, অডিও-ভিজ্যুয়াল অনুশীলন এবং জাপানি কর্মক্ষেত্রের নৈতিকতা সমন্বয় করে শিক্ষার্থীদের SSW, TITP ও উচ্চশিক্ষার জন্য প্রস্তুত করা হয়।",
    rows: [
      {
        track: "ফাউন্ডেশন ট্র্যাক",
        title: "JLPT N5 বিগিনার কোর্স",
        description:
          "হিরাগানা, কাতাকানা, ১২০+ প্রয়োজনীয় কাঞ্জি এবং Minna no Nihongo ও অডিও ড্রিলের মাধ্যমে দৈনন্দিন জাপানি কথোপকথন।",
        duration: "৪ মাস · ২০০ ঘণ্টা",
      },
      {
        track: "ক্যারিয়ার ট্র্যাক",
        title: "JLPT N4 ও JFT-Basic প্রস্তুতি",
        description:
          "মধ্যবর্তী ব্যাকরণ, কেইগো সম্মানসূচক ভাষা, শ্রবণ দক্ষতা এবং স্পেসিফায়েড স্কিলড ওয়ার্কার ভিসার জন্য CBT মক টেস্ট।",
        duration: "৪ মাস · ২২০ ঘণ্টা",
      },
      {
        track: "JICA ওরিয়েন্টেশন",
        title: "জাপানি কর্মক্ষেত্রের সংস্কৃতি ও 5S",
        description:
          "5S, কাইজেন, হোরেনসো যোগাযোগ পদ্ধতি, সময়ানুবর্তিতা এবং জাপানে দৈনন্দিন জীবনযাপনের ব্যবহারিক ওরিয়েন্টেশন।",
        duration: "৪ সপ্তাহ · ব্যবহারিক",
      },
    ],
  },
  skills: {
    eyebrow: "ক্রিয়েটিভ লার্নিং উইং",
    title: "ভাষার পাশাপাশি ব্যবহারিক দক্ষতা",
    subtitle:
      "জাপানি ভাষা প্রশিক্ষণের পাশাপাশি আধুনিক ডিজিটাল, যোগাযোগ এবং ক্যারিয়ার-প্লেসমেন্ট সক্ষমতা গড়ে তোলা।",
    cards: [
      {
        id: "digital",
        title: "ডিজিটাল ও আইটি দক্ষতা",
        description:
          "আধুনিক কর্মক্ষেত্রের জন্য অফিস প্রোডাক্টিভিটি, ক্লাউড সহযোগিতা এবং প্রয়োজনীয় ডিজিটাল দক্ষতা।",
      },
      {
        id: "communication",
        title: "যোগাযোগ ও সফট স্কিলস",
        description:
          "কথোপকথনে আত্মবিশ্বাস, সৃজনশীল সমস্যা সমাধান, দলগত কাজ এবং কাঠামোগত সাক্ষাৎকার প্রস্তুতি।",
      },
      {
        id: "pathway",
        title: "জাপান পাথওয়ে গাইডেন্স",
        description:
          "JLPT/JFT নিবন্ধন, ডকুমেন্টেশন এবং বিদেশে কর্মসংস্থান প্লেসমেন্টে পূর্ণাঙ্গ পরামর্শ সেবা।",
      },
    ],
  },
  cta: {
    eyebrow: "ভর্তি চলছে",
    title: "পরবর্তী RMKS × JICA ব্যাচে ভর্তি হোন",
    description:
      "জাপানি ভাষা এবং ক্রিয়েটিভ স্কিল ট্র্যাকের জন্য সকাল, বিকেল ও সাপ্তাহিক ছুটির দিনের ব্যাচে ভর্তি চলছে।",
    buttonLabel: "পরবর্তী ব্যাচে আবেদন করুন",
    buttonHref: "/contact-us",
  },
};
