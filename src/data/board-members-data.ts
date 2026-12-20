export interface BoardMember {
  id: string;
  role: string;
  name: string;
  bio: string;
  imageSrc: string;
  imageAlt: string;
  profileHref?: string;
  profileLabel?: string;
}

export interface GovernanceStandard {
  title: string;
  description: string;
}

export interface BoardMembersContent {
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
  };
  members: BoardMember[];
  governance: {
    eyebrow: string;
    title: string;
    items: GovernanceStandard[];
  };
}

export const boardMembersContentEn: BoardMembersContent = {
  hero: {
    eyebrow: "Governance & Leadership",
    title: "Board of Directors",
    description:
      "Our governing board provides strategic oversight, fiduciary accountability, and ethical stewardship across RMKS programs in microfinance, education, healthcare, and international partnerships since 2007.",
    ctaLabel: "View CEO Profile",
    ctaHref: "/ceo-profile",
  },
  members: [
    {
      id: "chairman",
      role: "Chairman",
      name: "Rahima Akter",
      bio: "Leads board governance, institutional policy, and long-term community development strategy across Bangladesh.",
      imageSrc: "/images/boardMember/board_member1.png",
      imageAlt: "Portrait of Rahima Akter, Chairman of RMKS",
    },
    {
      id: "director-finance",
      role: "Director Finance",
      name: "Nur Islam Ansari",
      bio: "Oversees financial governance, treasury stewardship, institutional audits, and sustainable resource allocation.",
      imageSrc: "/images/boardMember/board_member2.png",
      imageAlt: "Portrait of Nur Islam Ansari, Director Finance of RMKS",
    },
  ],
  governance: {
    eyebrow: "Institutional Standards",
    title: "Board Governance & Accountability",
    items: [
      {
        title: "Transparent Oversight",
        description:
          "Quarterly board reviews ensure every program aligns with RMKS's social welfare mandate and ethical standards.",
      },
      {
        title: "Audit & Compliance",
        description:
          "Independent financial audits and regulatory reporting maintain full accountability to communities and partners.",
      },
      {
        title: "Strategic Direction",
        description:
          "Guides long-term investments in education, healthcare, housing, and international cooperation programs.",
      },
    ],
  },
};

export const boardMembersContentBn: BoardMembersContent = {
  hero: {
    eyebrow: "সুশাসন ও নেতৃত্ব",
    title: "পরিচালনা পর্ষদ",
    description:
      "২০০৭ সাল থেকে ক্ষুদ্রঋণ, শিক্ষা, স্বাস্থ্যসেবা ও আন্তর্জাতিক অংশীদারিত্বে RMKS-এর সকল কার্যক্রমে কৌশলগত তদারকি, আর্থিক জবাবদিহিতা ও নৈতিক নেতৃত্ব দিয়ে যাচ্ছে আমাদের পরিচালনা পর্ষদ।",
    ctaLabel: "সিইও প্রোফাইল দেখুন",
    ctaHref: "/ceo-profile",
  },
  members: [
    {
      id: "chairman",
      role: "চেয়ারম্যান",
      name: "রহিমা আক্তার",
      bio: "সারা বাংলাদেশে বোর্ডের সুশাসন, প্রাতিষ্ঠানিক নীতিমালা এবং দীর্ঘমেয়াদী কমিউনিটি উন্নয়ন কৌশল পরিচালনা করেন।",
      imageSrc: "/images/boardMember/board_member1.png",
      imageAlt: "RMKS চেয়ারম্যান রহিমা আক্তারের প্রতিকৃতি",
    },
    {
      id: "director-finance",
      role: "পরিচালক (অর্থ)",
      name: "নূর ইসলাম আনসারী",
      bio: "আর্থিক সুশাসন, তহবিল ব্যবস্থাপনা, প্রাতিষ্ঠানিক নিরীক্ষা এবং টেকসই সম্পদ বণ্টন তদারকি করেন।",
      imageSrc: "/images/boardMember/board_member2.png",
      imageAlt: "RMKS-এর পরিচালক (অর্থ) নূর ইসলাম আনসারীর প্রতিকৃতি",
    },
  ],
  governance: {
    eyebrow: "প্রাতিষ্ঠানিক মানদণ্ড",
    title: "বোর্ড সুশাসন ও জবাবদিহিতা",
    items: [
      {
        title: "স্বচ্ছ তদারকি",
        description:
          "ত্রৈমাসিক বোর্ড পর্যালোচনার মাধ্যমে প্রতিটি কার্যক্রম RMKS-এর সমাজকল্যাণমূলক লক্ষ্য ও নৈতিক মানদণ্ডের সাথে সামঞ্জস্যপূর্ণ রাখা হয়।",
      },
      {
        title: "অডিট ও কমপ্লায়েন্স",
        description:
          "স্বাধীন আর্থিক অডিট ও নিয়ন্ত্রক প্রতিবেদন কমিউনিটি ও অংশীদারদের কাছে পূর্ণ জবাবদিহিতা নিশ্চিত করে।",
      },
      {
        title: "কৌশলগত দিকনির্দেশনা",
        description:
          "শিক্ষা, স্বাস্থ্যসেবা, আবাসন ও আন্তর্জাতিক সহযোগিতা কর্মসূচিতে দীর্ঘমেয়াদী বিনিয়োগের দিকনির্দেশনা প্রদান করে।",
      },
    ],
  },
};
