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
    slogan: string;
    paragraphs: string[];
    signatureName: string;
    signatureRole: string;
    signatureOrg: string;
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
    role: "Executive Director & CEO",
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
    slogan: "Our Commitment to Serving Humanity.",
    paragraphs: [
      "“Human welfare is our primary goal, and humanitarian values are our greatest strength. We are committed to building an aware, self-reliant, and compassionate society through education, healthcare, employment opportunities, entrepreneurship development, and socio-economic progress. Our journey towards the well-being of humanity will continue, Insha’Allah.”",
    ],
    signatureName: "Robiul Alam",
    signatureRole: "Executive Director & CEO",
    signatureOrg: "Rupali Manab Kallyan Society (RMKS)",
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
    role: "নির্বাহী পরিচালক ও সিইও",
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
    slogan: "মানবসেবায় আমাদের অঙ্গীকার",
    paragraphs: [
      "“মানবসেবাই আমাদের মূল লক্ষ্য, মানবিক মূল্যবোধই আমাদের শক্তি। শিক্ষা, স্বাস্থ্য, কর্মসংস্থান, উদ্যোক্তা উন্নয়ন ও আর্থসামাজিক অগ্রগতির মাধ্যমে একটি সচেতন, স্বাবলম্বী ও মানবিক সমাজ গড়ে তুলতে আমরা প্রতিশ্রুতিবদ্ধ। মানুষের কল্যাণে আমাদের পথচলা অব্যাহত থাকবে, ইনশাআল্লাহ।”",
    ],
    signatureName: "জনাব রবিউল আলম",
    signatureRole: "নির্বাহী পরিচালক ও CEO",
    signatureOrg: "রূপালী মানব কল্যাণ সোসাইটি (RMKS)",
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
