export interface CeoMetadataItem {
  label: string;
  value: string;
}

export interface CeoPriorityItem {
  title: string;
  description: string;
}

export interface CeoProfileContent {
  hero: {
    eyebrow: string;
    name: string;
    role: string;
    designations: string[];
    bioLead: string;
    bioBody: string;
    portrait: {
      src: string;
      alt: string;
    };
    metadata: CeoMetadataItem[];
  };
  message: {
    title: string;
    paragraphs: string[];
    signatureName: string;
    signatureRole: string;
  };
  priorities: {
    eyebrow: string;
    title: string;
    items: CeoPriorityItem[];
  };
}

export const ceoProfileContentEn: CeoProfileContent = {
  hero: {
    eyebrow: "Executive Leadership",
    name: "Robiul Alam",
    role: "Executive Director & CEO, Chief Executive Officer",
    designations: [
      "RMKS Finance & Credit",
      "Rupali Manab Kallyan Society (RMKS)",
    ],
    bioLead:
      "Guiding RMKS since its establishment in 2007, our Chief Executive Officer leads multi-sector initiatives across microfinance, education, healthcare, real estate, and international skill development in cooperation with institutional partners including JICA.",
    bioBody:
      "With a strong commitment to transparent governance and people-centered progress, his leadership focuses on building sustainable community institutions and opening global career pathways for Bangladeshi youth.",
    portrait: {
      src: "/images/ceo_profile.jpeg",
      alt: "Portrait of the Chief Executive Officer of RMKS",
    },
    metadata: [
      { label: "Leadership Since", value: "2007" },
      { label: "Headquarters", value: "Dhaka, Bangladesh" },
      { label: "Core Mandate", value: "Community Development" },
    ],
  },
  message: {
    title: "Message from the Chief Executive Officer",
    paragraphs: [
      "“When we founded Rupali Manab Kallyan Society (RMKS) in 2007, our goal was simple: to stand beside communities with practical tools for self-reliance—whether through fair microfinance, accessible schooling and healthcare, or legal protection for women and children.”",
      "“Today, alongside our national development programs, we are proud to partner with JICA through our Creative Learning Centre and Japan Language Center, empowering young people with the language skills and discipline needed to succeed globally.”",
    ],
    signatureName: "Robiul Alam",
    signatureRole:
      "Executive Director & CEO, Rupali Manab Kallyan Society (RMKS)",
  },
  priorities: {
    eyebrow: "Strategic Focus",
    title: "Leadership Priorities",
    items: [
      {
        title: "Financial Inclusion",
        description:
          "Expanding responsible microfinance, savings, and bank loan advisory services for households and small enterprises.",
      },
      {
        title: "Education & Healthcare",
        description:
          "Strengthening RMKS schools, colleges, medical facilities, and youth skill centers across Bangladesh.",
      },
      {
        title: "Global Partnerships",
        description:
          "Deepening international cooperation with partners like JICA to create certified language and career pathways.",
      },
    ],
  },
};

export const ceoProfileContentBn: CeoProfileContent = {
  hero: {
    eyebrow: "নির্বাহী নেতৃত্ব",
    name: "রবিউল আলম",
    role: "নির্বাহী পরিচালক ও সিইও, প্রধান নির্বাহী কর্মকর্তা",
    designations: [
      "RMKS ফাইন্যান্স অ্যান্ড ক্রেডিট",
      "রূপালী মানব কল্যাণ সোসাইটি (RMKS)",
    ],
    bioLead:
      "২০০৭ সালে প্রতিষ্ঠার পর থেকে আমাদের প্রধান নির্বাহী কর্মকর্তা ক্ষুদ্রঋণ, শিক্ষা, স্বাস্থ্যসেবা, রিয়েল এস্টেট এবং JICA-সহ আন্তর্জাতিক অংশীদারদের সাথে দক্ষতা উন্নয়ন কর্মসূচির নেতৃত্ব দিয়ে আসছেন।",
    bioBody:
      "স্বচ্ছ সুশাসন ও মানবকেন্দ্রিক উন্নয়নের প্রতি দৃঢ় অঙ্গীকার নিয়ে তাঁর নেতৃত্ব টেকসই কমিউনিটি প্রতিষ্ঠান গড়ে তোলা এবং বাংলাদেশি তরুণদের জন্য বৈশ্বিক কর্মসংস্থানের পথ প্রশস্ত করতে কাজ করছে।",
    portrait: {
      src: "/images/ceo_profile.jpeg",
      alt: "RMKS-এর প্রধান নির্বাহী কর্মকর্তার প্রতিকৃতি",
    },
    metadata: [
      { label: "নেতৃত্বের সূচনা", value: "২০০৭" },
      { label: "প্রধান কার্যালয়", value: "ঢাকা, বাংলাদেশ" },
      { label: "মূল লক্ষ্য", value: "কমিউনিটি উন্নয়ন" },
    ],
  },
  message: {
    title: "প্রধান নির্বাহী কর্মকর্তার বাণী",
    paragraphs: [
      "“২০০৭ সালে যখন আমরা রূপালী মানব কল্যাণ সোসাইটি (RMKS) প্রতিষ্ঠা করি, তখন আমাদের লক্ষ্য ছিল সহজ ও স্পষ্ট: নৈতিক ক্ষুদ্রঋণ, সহজলভ্য শিক্ষা ও স্বাস্থ্যসেবা এবং নারী ও শিশুদের আইনি সুরক্ষার মাধ্যমে কমিউনিটির পাশে দাঁড়ানো।”",
      "“আজ আমাদের জাতীয় উন্নয়ন কর্মসূচির পাশাপাশি ক্রিয়েটিভ লার্নিং সেন্টার ও জাপান ল্যাঙ্গুয়েজ সেন্টারের মাধ্যমে JICA-এর সাথে অংশীদারিত্ব করতে পেরে আমরা গর্বিত—যা তরুণদের আন্তর্জাতিক পর্যায়ে সফল হওয়ার ভাষাগত দক্ষতা ও শৃঙ্খলা গড়ে তুলছে।”",
    ],
    signatureName: "রবিউল আলম",
    signatureRole:
      "নির্বাহী পরিচালক ও সিইও, রূপালী মানব কল্যাণ সোসাইটি (RMKS)",
  },
  priorities: {
    eyebrow: "কৌশলগত অগ্রাধিকার",
    title: "নেতৃত্বের মূল ক্ষেত্রসমূহ",
    items: [
      {
        title: "আর্থিক অন্তর্ভুক্তি",
        description:
          "পরিবার ও ক্ষুদ্র উদ্যোক্তাদের জন্য দায়িত্বশীল ক্ষুদ্রঋণ, সঞ্চয় এবং ব্যাংক ঋণ পরামর্শ সেবা সম্প্রসারণ।",
      },
      {
        title: "শিক্ষা ও স্বাস্থ্যসেবা",
        description:
          "সারাদেশে RMKS স্কুল, কলেজ, চিকিৎসাকেন্দ্র এবং যুব দক্ষতা উন্নয়ন কেন্দ্রসমূহকে শক্তিশালী করা।",
      },
      {
        title: "আন্তর্জাতিক অংশীদারিত্ব",
        description:
          "সার্টিফায়েড ভাষা ও বৈশ্বিক ক্যারিয়ার পাথওয়ে তৈরিতে JICA-এর মতো আন্তর্জাতিক অংশীদারদের সাথে সহযোগিতা বৃদ্ধি।",
      },
    ],
  },
};
