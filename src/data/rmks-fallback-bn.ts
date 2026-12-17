import type { HomePageData } from "@/types/rmks";

export const rmksFallbackDataBn: HomePageData = {
  settings: {
    organizationName: "RMKS — রূপালী মানব কল্যাণ সোসাইটি",
    shortName: "RMKS",
    logoUrl: "/images/icon/logo_make.png",
    footerDescription:
      "RMKS (রূপালী মানব কল্যাণ সোসাইটি) সমাজকল্যাণ, আর্থিক অন্তর্ভুক্তি, শিক্ষা, স্বাস্থ্যসেবা এবং টেকসই কমিউনিটি উন্নয়নে নিবেদিত।",
    copyrightText: "© ২০২৬ RMKS — রূপালী মানব কল্যাণ সোসাইটি। সর্বস্বত্ব সংরক্ষিত।",
    portalTagline: "প্রাতিষ্ঠানিক ও সামাজিক উন্নয়ন পোর্টাল",
    contact: {
      address: "প্রধান কার্যালয়, ঢাকা, বাংলাদেশ",
      phone: "+৮৮০ ১XXX-XXXXXX",
      email: "info@rmks.org.bd",
      website: "www.rmks.org.bd",
    },
    socialLinks: {
      facebook: "#contact",
      linkedin: "#contact",
      email: "mailto:info@rmks.org.bd",
    },
  },
  navigation: [
    { label: "হোম", href: "/#home" },
    {
      label: "কোম্পানি",
      href: "/about-us",
      megaMenu: {
        title: "কোম্পানি",
        description:
          "২০০৭ সাল থেকে সততা, স্বচ্ছতা ও প্রাতিষ্ঠানিক উৎকর্ষতার সাথে কমিউনিটির সেবায় নিয়োজিত।",
        items: [
          {
            label: "আমাদের সম্পর্কে",
            description: "আমাদের ইতিহাস, লক্ষ্য ও ২০০৭ সাল থেকে পথচলা",
            href: "/about-us",
          },
          {
            label: "সিইও প্রোফাইল",
            description: "নির্বাহী নেতৃত্ব ও প্রাতিষ্ঠানিক দিকনির্দেশনা",
            href: "/about-us#ceo-profile",
          },
          {
            label: "পরিচালনা পর্ষদ",
            description: "গভর্নিং বডি ও পরিচালনা পর্ষদের সদস্যবৃন্দ",
            href: "/about-us#board-members",
          },
          {
            label: "বিভাগসমূহ",
            description: "মূল ডিরেক্টরেট ও পরিচালন ইউনিটসমূহ",
            href: "/about-us#departments",
          },
          {
            label: "ক্যারিয়ার",
            description: "আমাদের টিমে যোগ দিন এবং সামাজিক উন্নয়নে ভূমিকা রাখুন",
            href: "/about-us#career",
          },
        ],
        featured: {
          badge: "২০০৭ থেকে",
          title: "৮টি মূল খাতে ১৯+ বছরের প্রাতিষ্ঠানিক সেবা ও অর্জন",
          href: "/about-us#history",
          imageSrc:
            "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80",
          imageAlt: "RMKS নেতৃত্ব ও প্রাতিষ্ঠানিক পরিকল্পনা",
        },
      },
    },
    { label: "আমাদের প্রকল্প", href: "/#projects" },
    { label: "ফিন্যান্স", href: "/#focus-areas" },
    { label: "ক্রিয়েটিভ লার্নিং সেন্টার", href: "/#projects" },
    { label: "সংবাদ ও ইভেন্ট", href: "/#news" },
    { label: "যোগাযোগ", href: "/contact-us" },
  ],
  hero: {
    badge: "রূপালী মানব কল্যাণ সোসাইটি",
    titlePrefix: "কমিউনিটির ক্ষমতায়ন।",
    titleHighlight: "উন্নত ভবিষ্যৎ বিনির্মাণ।",
    description:
      "RMKS রূপালী মানব কল্যাণ সোসাইটি বহুমুখী উদ্যোগের মাধ্যমে নতুন সুযোগ সৃষ্টি এবং সামাজিক ও অর্থনৈতিক উন্নয়নে অবদান রাখতে প্রতিশ্রুতিবদ্ধ।",
    primaryCtaLabel: "আমাদের প্রকল্পসমূহ দেখুন",
    primaryCtaHref: "#projects",
    secondaryCtaLabel: "যোগাযোগ করুন",
    secondaryCtaHref: "#contact",
    highlights: [
      { icon: "account_balance", label: "আর্থিক অন্তর্ভুক্তি" },
      { icon: "school", label: "শিক্ষা ও স্বাস্থ্য" },
      { icon: "volunteer_activism", label: "সমাজকল্যাণ" },
    ],
    mosaic: {
      main: {
        src: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=1080&q=80",
        alt: "RMKS কমিউনিটি উন্নয়ন ও ক্ষমতায়ন উদ্যোগ",
      },
      topRight: {
        src: "https://images.unsplash.com/photo-1758270704763-22072a90d3b6?auto=format&fit=crop&w=900&q=80",
        alt: "RMKS স্কুল, কলেজ ও বিশ্ববিদ্যালয়ের শিক্ষার্থীরা",
      },
      bottomRight: {
        src: "https://images.unsplash.com/photo-1628372095387-017d1099fc19?auto=format&fit=crop&w=900&q=80",
        alt: "RMKS মেডিকেল কলেজ ও হাসপাতাল",
      },
    },
  },
  about: {
    eyebrow: "RMKS সম্পর্কে",
    title: "সামাজিক ও অর্থনৈতিক অগ্রগতির সেবায় প্রাতিষ্ঠানিক সততা",
    description:
      "RMKS (রূপালী মানব কল্যাণ সোসাইটি) একটি বহুমুখী সামাজিক উন্নয়ন ও সেবামূলক সংস্থা, যা আর্থিক অন্তর্ভুক্তি, মানসম্মত শিক্ষা, সহজলভ্য স্বাস্থ্যসেবা, আবাসন এবং আইনি ক্ষমতায়নের মাধ্যমে সমাজের উন্নয়নে কাজ করে যাচ্ছে।",
    image: {
      src: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1080&q=80",
      alt: "RMKS নেতৃত্ব ও সামাজিক উন্নয়ন পরিকল্পনা দল",
    },
    mission: {
      title: "আমাদের লক্ষ্য",
      description:
        "স্বচ্ছ আর্থিক, শিক্ষামূলক, চিকিৎসা ও কল্যাণমূলক সেবা প্রদান করা, যাতে পরিবার ও তরুণরা স্বনির্ভর ভবিষ্যৎ গড়তে পারে।",
    },
    vision: {
      title: "আমাদের রূপকল্প",
      description:
        "একটি সহনশীল ও ন্যায়সংগত সমাজ, যেখানে প্রতিটি মানুষের জন্য অর্থনৈতিক সুযোগ, স্বাস্থ্যসেবা এবং আজীবন শিক্ষার মর্যাদাপূর্ণ প্রবেশাধিকার নিশ্চিত থাকবে।",
    },
    ctaLabel: "আরও জানুন",
    ctaHref: "#projects",
  },
  focusAreas: [
    {
      id: "financial-inclusion",
      icon: "account_balance",
      title: "আর্থিক অন্তর্ভুক্তি",
      description:
        "পরিবার ও উদ্যোক্তাদের জন্য সুসংগঠিত ক্ষুদ্রঋণ, কমিউনিটি সঞ্চয় কার্যক্রম এবং সহজলভ্য ব্যাংক লোন সহায়তা।",
      accentTone: "primary",
    },
    {
      id: "education-healthcare",
      icon: "school",
      title: "শিক্ষা ও স্বাস্থ্যসেবা",
      description:
        "মানসম্মত শিক্ষা ও প্রয়োজনীয় চিকিৎসাসেবা প্রদানে নিবেদিত স্কুল, কলেজ, বিশ্ববিদ্যালয় এবং মেডিকেল হাসপাতাল।",
      accentTone: "gold",
    },
    {
      id: "social-welfare",
      icon: "volunteer_activism",
      title: "সমাজকল্যাণ",
      description:
        "নারী ও শিশুদের জন্য আইনি সহায়তা, নিরাপদ আবাসন উন্নয়ন এবং কমিউনিটি বিনোদন কেন্দ্র।",
      accentTone: "primary",
    },
    {
      id: "skills-employment",
      icon: "work",
      title: "দক্ষতা উন্নয়ন ও কর্মসংস্থান",
      description:
        "তরুণদের টেকসই কর্মসংস্থানের জন্য ব্যবহারিক কারিগরি প্রশিক্ষণ ও ক্যারিয়ার গঠনের সুযোগ।",
      accentTone: "gold",
    },
  ],
  partners: [
    { id: 1, name: "Meridian Finance PLC", logoUrl: "/images/partners/meridian-finance.svg" },
    { id: 2, name: "Lankan Alliance Finance Limited", logoUrl: "/images/partners/lankan-alliance.svg" },
    { id: 3, name: "City Bank", logoUrl: "/images/partners/city-bank.svg" },
    { id: 4, name: "Standard Chartered", logoUrl: "/images/partners/standard-chartered.svg" },
    { id: 5, name: "Doha Bank", logoUrl: "/images/partners/doha-bank.svg" },
    { id: 6, name: "World Food Programme", logoUrl: "/images/partners/world-food-programme.svg" },
    { id: 7, name: "P&G", logoUrl: "/images/partners/pg.svg" },
    { id: 8, name: "ERA", logoUrl: "/images/partners/era.svg" },
    { id: 9, name: "Thia", logoUrl: "/images/partners/thia.svg" },
    { id: 10, name: "Institutional Partner", logoUrl: "/images/partners/institutional-partner.svg" },
    { id: 11, name: "Corporate Partner", logoUrl: "/images/partners/corporate-partner.svg" },
  ],
  projects: [
    {
      id: 1,
      slug: "microfinance-savings",
      title: "ক্ষুদ্র ঋণ ও সঞ্চয় কার্যক্রম",
      bengaliTitle: "Microfinance & Savings Activities",
      description:
        "স্থানীয় উদ্যোক্তা ও পারিবারিক স্থিতিশীলতায় সহায়তাকারী কমিউনিটি-ভিত্তিক সঞ্চয় কার্যক্রম এবং দায়িত্বশীল ক্ষুদ্রঋণ সেবা।",
      image: {
        src: "https://images.unsplash.com/photo-1753161618037-e6a8f740fd47?auto=format&fit=crop&w=1080&q=80",
        alt: "ক্ষুদ্রঋণ সহায়তাপ্রাপ্ত ক্ষুদ্র ব্যবসায়ী উদ্যোক্তা",
      },
      href: "#contact",
      featured: true,
    },
    {
      id: 2,
      slug: "school-college-university",
      title: "RMKS স্কুল, কলেজ ও বিশ্ববিদ্যালয়",
      bengaliTitle: "শিক্ষা কার্যক্রম",
      description:
        "প্রাথমিক শিক্ষা, উচ্চমাধ্যমিক ও বিশ্ববিদ্যালয় পর্যায়ের পূর্ণাঙ্গ শিক্ষাব্যবস্থা গড়ে তোলার সমন্বিত শিক্ষাপ্রতিষ্ঠান।",
      image: {
        src: "https://images.unsplash.com/photo-1758270704763-22072a90d3b6?auto=format&fit=crop&w=1080&q=80",
        alt: "RMKS স্কুল, কলেজ ও বিশ্ববিদ্যালয়ের শ্রেণিকক্ষ",
      },
      href: "#contact",
      featured: true,
    },
    {
      id: 3,
      slug: "medical-college-hospital",
      title: "RMKS মেডিকেল কলেজ ও হাসপাতাল",
      bengaliTitle: "চিকিৎসা ও স্বাস্থ্যসেবা",
      description:
        "রোগীদের সুস্থতায় নিবেদিত সহজলভ্য ক্লিনিক্যাল সেবা, চিকিৎসা প্রশিক্ষণ এবং কমিউনিটি স্বাস্থ্যসেবা কার্যক্রম।",
      image: {
        src: "https://images.unsplash.com/photo-1628372095387-017d1099fc19?auto=format&fit=crop&w=900&q=80",
        alt: "RMKS মেডিকেল কলেজ ও হাসপাতালের চিকিৎসাসেবা",
      },
      href: "#contact",
    },
    {
      id: 4,
      slug: "park-and-resort",
      title: "RMKS পার্ক ও রিসোর্ট",
      bengaliTitle: "পার্ক ও রিসোর্ট",
      description:
        "পারিবারিক বিনোদন, সামাজিক অনুষ্ঠান ও ইকো-ট্যুরিজমের জন্য পরিকল্পিত সবুজ পার্ক ও রিসোর্ট সুবিধা।",
      image: {
        src: "https://images.unsplash.com/photo-1765421528551-2bdcce4ddade?auto=format&fit=crop&w=900&q=80",
        alt: "RMKS পার্ক ও রিসোর্টের সবুজ উদ্যান",
      },
      href: "#contact",
    },
    {
      id: 5,
      slug: "real-estate",
      title: "অ্যাপার্টমেন্ট, ফ্ল্যাট ও প্লট / রিয়েল এস্টেট",
      bengaliTitle: "আবাসন ও রিয়েল এস্টেট",
      description:
        "পরিবারগুলোর জন্য নিরাপদ ও আধুনিক আবাসন সুবিধা নিশ্চিত করতে পরিকল্পিত আবাসিক অ্যাপার্টমেন্ট, ফ্ল্যাট ও জমির প্লট।",
      image: {
        src: "https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&w=900&q=80",
        alt: "আধুনিক আবাসিক অ্যাপার্টমেন্ট ভবন",
      },
      href: "#contact",
    },
    {
      id: 6,
      slug: "bank-loan-support",
      title: "ব্যাংক লোন সাপোর্ট ও প্রসেসিং",
      bengaliTitle: "ব্যাংক লোন সাপোর্ট ও প্রসেসিং",
      description:
        "ব্যক্তি ও ব্যবসা প্রতিষ্ঠানকে প্রাতিষ্ঠানিক ব্যাংক অর্থায়ন পেতে সুসংগঠিত পরামর্শ ও ডকুমেন্টেশন সহায়তা।",
      image: {
        src: "https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&w=900&q=80",
        alt: "ব্যাংক লোন সহায়তা পর্যালোচনাকারী আর্থিক উপদেষ্টা",
      },
      href: "#contact",
    },
    {
      id: 7,
      slug: "women-child-legal-aid",
      title: "নারী ও শিশু নির্যাতন আইন সহায়তা",
      bengaliTitle: "নারী ও শিশু নির্যাতন আইন সহায়তা",
      description:
        "নারী ও শিশুদের সুরক্ষায় নিবেদিত আইনি পরামর্শ, অধিকার সচেতনতা এবং সুরক্ষামূলক সহায়তা সেবা।",
      image: {
        src: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=900&q=80",
        alt: "নারী ও শিশুদের আইনি ন্যায়বিচার ও অধিকার সহায়তা",
      },
      href: "#contact",
    },
    {
      id: 8,
      slug: "youth-development-training",
      title: "যুব উন্নয়ন প্রশিক্ষণ ও কর্মসংস্থান",
      bengaliTitle: "যুব উন্নয়ন প্রশিক্ষণ ও কর্মসংস্থান",
      description:
        "তরুণদের অর্থবহ ক্যারিয়ার গড়ে তুলতে কারিগরি দক্ষতা কর্মশালা, ডিজিটাল সাক্ষরতা ও কর্মসংস্থান সহায়তা।",
      image: {
        src: "https://images.unsplash.com/photo-1719159381981-1327b22aff9b?auto=format&fit=crop&w=900&q=80",
        alt: "প্রশিক্ষণ ল্যাবে কম্পিউটারে কর্মরত তরুণ শিক্ষার্থীরা",
      },
      href: "#contact",
    },
  ],
  whyRmks: [
    {
      id: 1,
      icon: "diversity_3",
      title: "কমিউনিটি-কেন্দ্রিক উদ্যোগ",
      description:
        "শিক্ষা, স্বাস্থ্য ও জীবিকার প্রকৃত স্থানীয় চাহিদাকে কেন্দ্র করে পরিকল্পিত কার্যক্রম।",
    },
    {
      id: 2,
      icon: "hub",
      title: "বহুমুখী উন্নয়ন কর্মসূচি",
      description:
        "ক্ষুদ্রঋণ, স্বাস্থ্যসেবা, আবাসন ও আইনি সহায়তাসহ সমন্বিত উন্নয়ন উদ্যোগ।",
    },
    {
      id: 3,
      icon: "verified",
      title: "পেশাদার সেবা পদ্ধতি",
      description:
        "প্রতিটি সদস্যের জন্য স্বচ্ছ প্রক্রিয়া, দক্ষ টিম এবং দ্রুত ও নির্ভরযোগ্য দিকনির্দেশনা।",
    },
    {
      id: 4,
      icon: "shield_with_heart",
      title: "সমাজকল্যাণে অঙ্গীকারবদ্ধ",
      description:
        "নারী, শিশু ও সুবিধাবঞ্চিত পরিবারগুলোর সুরক্ষা ও ক্ষমতায়নে নিবেদিত কার্যক্রম।",
    },
    {
      id: 5,
      icon: "eco",
      title: "টেকসই উন্নয়ন রূপকল্প",
      description:
        "দক্ষতা, শিক্ষা ও অবকাঠামোতে দীর্ঘমেয়াদী প্রাতিষ্ঠানিক বিনিয়োগ, যা প্রজন্মের পর প্রজন্ম ধরে সুফল বয়ে আনে।",
      accentTone: "gold",
      wide: true,
    },
  ],
  impact: [
    { id: 1, value: "২৫+", label: "প্রকল্পসমূহ" },
    { id: 2, value: "১৫,০০০+", label: "উপকারভোগী" },
    { id: 3, value: "৪০+", label: "প্রশিক্ষণ কর্মসূচি" },
    { id: 4, value: "১৫+", label: "বছরের অভিজ্ঞতা" },
  ],
  gallery: {
    eyebrow: "মাঠপর্যায়ের কার্যক্রম",
    title: "গ্যালারি ও কমিউনিটি কার্যক্রম",
    description:
      "আমাদের শিক্ষাপ্রতিষ্ঠান, স্বাস্থ্য ক্যাম্প এবং দক্ষতা উন্নয়ন উদ্যোগের কিছু মুহূর্ত।",
    featured: {
      src: "https://images.unsplash.com/photo-1631217871099-88310a909a32?auto=format&fit=crop&w=1080&q=80",
      alt: "RMKS কমিউনিটি মেডিকেল আউটরিচ ক্যাম্প",
    },
    grid: [
      {
        src: "https://images.unsplash.com/photo-1758270704763-22072a90d3b6?auto=format&fit=crop&w=720&q=80",
        alt: "RMKS শিক্ষা কার্যক্রমের শিক্ষার্থীরা",
      },
      {
        src: "https://images.unsplash.com/photo-1719159381981-1327b22aff9b?auto=format&fit=crop&w=720&q=80",
        alt: "যুব কারিগরি প্রশিক্ষণ কর্মশালা",
      },
      {
        src: "https://images.unsplash.com/photo-1753161618037-e6a8f740fd47?auto=format&fit=crop&w=720&q=80",
        alt: "ক্ষুদ্রঋণ কমিউনিটি কার্যক্রম",
      },
      {
        src: "https://images.unsplash.com/photo-1765421528551-2bdcce4ddade?auto=format&fit=crop&w=720&q=80",
        alt: "RMKS পার্ক ও রিসোর্ট প্রাঙ্গণ",
      },
    ],
  },
  news: [
    {
      id: 1,
      slug: "youth-technical-digital-skills-workshop",
      category: "দক্ষতা ও যুব উন্নয়ন",
      categoryTone: "gold",
      publishedAt: "ডিসেম্বর ২০২৬",
      title: "যুব কারিগরি ও ডিজিটাল দক্ষতা কর্মশালা",
      excerpt:
        "ব্যবহারিক কারিগরি সনদ ও কর্মসংস্থান নির্দেশনা পেতে আগ্রহী তরুণদের জন্য নতুন প্রশিক্ষণ ব্যাচ শুরু হয়েছে।",
      image: {
        src: "https://images.unsplash.com/photo-1655337690778-694dda7f4454?auto=format&fit=crop&w=900&q=80",
        alt: "কারিগরি প্রশিক্ষণ সেমিনার",
      },
      href: "#contact",
    },
    {
      id: 2,
      slug: "community-medical-outreach-screening",
      category: "স্বাস্থ্যসেবা",
      categoryTone: "primary",
      publishedAt: "নভেম্বর ২০২৬",
      title: "কমিউনিটি মেডিকেল আউটরিচ ও স্বাস্থ্য পরীক্ষা",
      excerpt:
        "RMKS মেডিকেল কলেজ ও হাসপাতালের বিশেষজ্ঞ চিকিৎসকরা স্থানীয় পরিবারগুলোর জন্য প্রাথমিক স্বাস্থ্য পরীক্ষা ও পরামর্শ প্রদান করেছেন।",
      image: {
        src: "https://images.unsplash.com/photo-1770221797840-8f5a095ad7ae?auto=format&fit=crop&w=900&q=80",
        alt: "কমিউনিটি স্বাস্থ্য পরীক্ষা ক্যাম্প",
      },
      href: "#contact",
    },
    {
      id: 3,
      slug: "women-child-legal-support-clinic",
      category: "আইনি সহায়তা",
      categoryTone: "gold",
      publishedAt: "অক্টোবর ২০২৬",
      title: "নারী ও শিশু আইনি সহায়তা ক্লিনিক",
      excerpt:
        "আইনি সুরক্ষা ও পরামর্শ সেবা জোরদার করতে বর্ধিত পরামর্শ সময় এবং কমিউনিটি সচেতনতা সেশন আয়োজন করা হয়েছে।",
      image: {
        src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80",
        alt: "নারী ও শিশু আইনি সচেতনতা সেমিনার",
      },
      href: "#contact",
    },
  ],
};
