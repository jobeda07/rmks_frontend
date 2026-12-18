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
      name: "[Chairman Name]",
      bio: "Leads board governance, institutional policy, and long-term community development strategy across Bangladesh.",
      imageSrc:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80",
      imageAlt: "Portrait of the Chairman of RMKS",
    },
    {
      id: "vice-chairperson",
      role: "Vice Chairperson",
      name: "[Vice Chairperson Name]",
      bio: "Oversees social inclusion initiatives, women's empowerment programs, and institutional partnerships.",
      imageSrc:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
      imageAlt: "Portrait of the Vice Chairperson of RMKS",
    },
    {
      id: "ceo",
      role: "Chief Executive Officer",
      name: "[Chief Executive Officer Name]",
      bio: "Directs executive operations, multi-sector programs, and international cooperation with JICA.",
      imageSrc:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
      imageAlt: "Portrait of the Chief Executive Officer of RMKS",
      profileHref: "/ceo-profile",
      profileLabel: "View Profile",
    },
    {
      id: "treasurer",
      role: "Treasurer & Finance",
      name: "[Treasurer Name]",
      bio: "Guides financial stewardship, annual statutory audits, and sustainable microfinance capital allocation.",
      imageSrc:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80",
      imageAlt: "Portrait of the Treasurer and Finance Director of RMKS",
    },
    {
      id: "director-education",
      role: "Director · Education & Welfare",
      name: "[Director Name]",
      bio: "Advises on RMKS School, College, Medical Hospital operations, and youth skill development initiatives.",
      imageSrc:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80",
      imageAlt: "Portrait of Board Director for Education and Welfare",
    },
    {
      id: "director-legal",
      role: "Director · Legal & Governance",
      name: "[Director Name]",
      bio: "Supports regulatory compliance, legal aid outreach, and institutional risk oversight across branches.",
      imageSrc:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      imageAlt: "Portrait of Board Director for Legal and Governance",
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
      name: "[চেয়ারম্যানের নাম]",
      bio: "সারা বাংলাদেশে বোর্ডের সুশাসন, প্রাতিষ্ঠানিক নীতিমালা এবং দীর্ঘমেয়াদী কমিউনিটি উন্নয়ন কৌশল পরিচালনা করেন।",
      imageSrc:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80",
      imageAlt: "RMKS চেয়ারম্যানের প্রতিকৃতি",
    },
    {
      id: "vice-chairperson",
      role: "ভাইস চেয়ারপার্সন",
      name: "[ভাইস চেয়ারপার্সনের নাম]",
      bio: "সামাজিক অন্তর্ভুক্তি, নারীর ক্ষমতায়ন কার্যক্রম এবং প্রাতিষ্ঠানিক অংশীদারিত্ব তদারকি করেন।",
      imageSrc:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
      imageAlt: "RMKS ভাইস চেয়ারপার্সনের প্রতিকৃতি",
    },
    {
      id: "ceo",
      role: "প্রধান নির্বাহী কর্মকর্তা",
      name: "[প্রধান নির্বাহী কর্মকর্তার নাম]",
      bio: "নির্বাহী কার্যক্রম, বহুমুখী উন্নয়ন প্রকল্প এবং JICA-সহ আন্তর্জাতিক সহযোগিতা পরিচালনা করেন।",
      imageSrc:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
      imageAlt: "RMKS প্রধান নির্বাহী কর্মকর্তার প্রতিকৃতি",
      profileHref: "/ceo-profile",
      profileLabel: "প্রোফাইল দেখুন",
    },
    {
      id: "treasurer",
      role: "কোষাধ্যক্ষ ও অর্থ",
      name: "[কোষাধ্যক্ষের নাম]",
      bio: "আর্থিক ব্যবস্থাপনা, বার্ষিক অডিট এবং টেকসই ক্ষুদ্রঋণ মূলধন বণ্টন তদারকি করেন।",
      imageSrc:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80",
      imageAlt: "RMKS কোষাধ্যক্ষ ও অর্থ পরিচালকের প্রতিকৃতি",
    },
    {
      id: "director-education",
      role: "পরিচালক · শিক্ষা ও কল্যাণ",
      name: "[পরিচালকের নাম]",
      bio: "RMKS স্কুল, কলেজ, মেডিকেল হাসপাতাল পরিচালনা এবং যুব দক্ষতা উন্নয়ন কার্যক্রমে পরামর্শ প্রদান করেন।",
      imageSrc:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80",
      imageAlt: "শিক্ষা ও কল্যাণ বিষয়ক বোর্ড পরিচালকের প্রতিকৃতি",
    },
    {
      id: "director-legal",
      role: "পরিচালক · আইন ও সুশাসন",
      name: "[পরিচালকের নাম]",
      bio: "সব শাখায় নিয়ন্ত্রক কমপ্লায়েন্স, আইনি সহায়তা কার্যক্রম এবং প্রাতিষ্ঠানিক ঝুঁকি তদারকিতে সহায়তা করেন।",
      imageSrc:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      imageAlt: "আইন ও সুশাসন বিষয়ক বোর্ড পরিচালকের প্রতিকৃতি",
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
