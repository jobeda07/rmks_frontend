import type { HomePageData } from "@/types/rmks";

export const rmksFallbackDataBn: HomePageData = {
  settings: {
    organizationName: "RMKS — রূপালী মানব কল্যাণ সোসাইটি",
    shortName: "RMKS",
    logoUrl: "/images/icon/logo_make.png",
    footerDescription:
      "RMKS (রূপালী মানব কল্যাণ সোসাইটি) সমাজকল্যাণ, আর্থিক অন্তর্ভুক্তি, শিক্ষা, স্বাস্থ্যসেবা এবং টেকসই কমিউনিটি উন্নয়নে নিবেদিত।",
    copyrightText: "© ২০২৬ RMKS — রূপালী মানব কল্যাণ সোসাইটি। সর্বস্বত্ব সংরক্ষিত।",
    portalTagline: "অল ব্যাংক সাপোর্ট সার্ভিস বাংলাদেশ",
    contact: {
      address: "বাড়ি নং-১৫, ফ্ল্যাট নং-৫০১, রোড-১২৮, গুলশান-১, ঢাকা-১২১২",
      corporateAddress: "মুন টাওয়ার, ৩য় তলা, বনশ্রী, ঢাকা-১২১৯",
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
    { label: "হোম", href: "/" },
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
            href: "/ceo-profile",
          },
          {
            label: "পরিচালনা পর্ষদ",
            description: "গভর্নিং বডি ও পরিচালনা পর্ষদের সদস্যবৃন্দ",
            href: "/board-members",
          },
          {
            label: "শাখাসমূহ",
            description: "দেশব্যাপী আঞ্চলিক কার্যালয়, সেবা কেন্দ্র ও শাখা টিমসমূহ",
            href: "/branches",
          },
          {
            label: "ক্যারিয়ার",
            description: "আমাদের টিমে যোগ দিন এবং সামাজিক উন্নয়নে ভূমিকা রাখুন",
            href: "/career",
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
    {
      label: "আমাদের প্রকল্প",
      href: "/our-project-and-service",
      megaMenu: {
        title: "আমাদের প্রকল্প ও সেবাসমূহ",
        description:
          "ব্যাংক লোন সহায়তা, যুব কর্মসংস্থান, ক্ষুদ্রঋণ, শিক্ষা, স্বাস্থ্যসেবা ও আবাসন খাতে আমাদের মূল উদ্যোগসমূহ দেখুন।",
        ctaLabel: "আরও জানুন",
        items: [
          {
            label: "ব্যাংক লোন সাপোর্ট ও প্রসেসিং",
            description: "ছোট থেকে বৃহৎ সকল ব্যাংক ঋণ সহায়তা",
            href: "/our-project-and-service/bank-loan-support",
            imageSrc:
              "https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&w=600&q=80",
            imageAlt: "ব্যাংক লোন সাপোর্ট ও প্রসেসিং",
          },
          {
            label: "যুব উন্নয়ন প্রশিক্ষণ ও কর্মসংস্থান",
            description: "কারিগরি দক্ষতা ও ক্যারিয়ার সহায়তা",
            href: "/our-project-and-service/youth-development-training",
            imageSrc:
              "https://images.unsplash.com/photo-1719159381981-1327b22aff9b?auto=format&fit=crop&w=600&q=80",
            imageAlt: "যুব উন্নয়ন প্রশিক্ষণ ও কর্মসংস্থান",
          },
          {
            label: "ক্ষুদ্র ঋণ ও সঞ্চয় কার্যক্রম",
            description: "কমিউনিটি সঞ্চয় ও ক্ষুদ্র উদ্যোক্তা সহায়তা",
            href: "/our-project-and-service/microfinance-savings",
            imageSrc:
              "https://images.unsplash.com/photo-1753161618037-e6a8f740fd47?auto=format&fit=crop&w=600&q=80",
            imageAlt: "ক্ষুদ্র ঋণ ও সঞ্চয় কার্যক্রম",
          },
          {
            label: "RMKS স্কুল, কলেজ ও বিশ্ববিদ্যালয়",
            description: "সমন্বিত আধুনিক শিক্ষাপ্রতিষ্ঠান",
            href: "/our-project-and-service/school-college-university",
            imageSrc:
              "https://images.unsplash.com/photo-1758270704763-22072a90d3b6?auto=format&fit=crop&w=600&q=80",
            imageAlt: "RMKS স্কুল, কলেজ ও বিশ্ববিদ্যালয়",
            disabled: true,
          },
          {
            label: "RMKS মেডিকেল কলেজ ও হাসপাতাল",
            description: "সহজলভ্য ক্লিনিক্যাল ও স্বাস্থ্যসেবা",
            href: "/our-project-and-service/medical-college-hospital",
            imageSrc:
              "https://images.unsplash.com/photo-1628372095387-017d1099fc19?auto=format&fit=crop&w=600&q=80",
            imageAlt: "RMKS মেডিকেল কলেজ ও হাসপাতাল",
            disabled: true,
          },
          {
            label: "অ্যাপার্টমেন্ট, ফ্ল্যাট ও প্লট / রিয়েল এস্টেট",
            description: "পরিকল্পিত আধুনিক আবাসন প্রকল্প",
            href: "/our-project-and-service/real-estate",
            imageSrc:
              "https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&w=600&q=80",
            imageAlt: "অ্যাপার্টমেন্ট, ফ্ল্যাট ও প্লট / রিয়েল এস্টেট",
            disabled: true,
          },
        ],
        featured: {
          badge: "৮টি প্রকল্প",
          title: "সব প্রকল্প ও সেবাসমূহ দেখুন",
          href: "/our-project-and-service",
          imageSrc:
            "https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&w=900&q=80",
          imageAlt: "RMKS প্রকল্প ও সেবাসমূহ",
        },
      },
    },
    {
      label: "ফাইন্যান্স",
      href: "/finance",
      dropdownItems: [
        {
          label: "কর্পোরেট ঋণ (Corporate Loan)",
          description: "বৃহৎ শিল্প, বাণিজ্যিক, সিন্ডিকেট ও প্রকল্প অর্থায়ন",
          href: "/finance/corporate-loan",
        },
        {
          label: "ব্যক্তিগত ঋণ (Personal Loan)",
          description: "পারিবারিক ও জরুরি প্রয়োজনে জামানতবিহীন ঋণ",
          href: "/finance/personal-loan",
        },
        {
          label: "এসএমই ও ব্যবসা ঋণ",
          description: "ট্রেডিং, কারখানা ও ব্যবসা সম্প্রসারণের মূলধন",
          href: "/finance/sme-business-loan",
        },
        {
          label: "গৃহ ও সম্পত্তি ঋণ",
          description: "ফ্ল্যাট ক্রয়, বাড়ি নির্মাণ ও সংস্কার অর্থায়ন",
          href: "/finance/home-loan",
        },
        {
          label: "কৃষি ও খামার ঋণ",
          description: "ফসল, ডেইরি, পোল্ট্রি ও মৎস্য চাষের স্বল্প সুদের ঋণ",
          href: "/finance/agriculture-loan",
        },
        {
          label: "শিক্ষা ঋণ (Education Loan)",
          description: "দেশ ও বিদেশে উচ্চশিক্ষার টিউশন ফি সহায়তা",
          href: "/finance/education-loan",
        },
        {
          label: "নারী উদ্যোক্তা ঋণ",
          description: "নারী পরিচালিত ব্যবসার জন্য বিশেষ স্বল্প সুদের ঋণ",
          href: "/finance/women-entrepreneur-loan",
        },
        {
          label: "গাড়ি ও যানবাহন ঋণ",
          description: "নতুন, রিকন্ডিশন্ড ও ব্যবহৃত গাড়ির অটো ফাইন্যান্স",
          href: "/finance/car-loan",
        },
        {
          label: "প্রবাসী ও অভিবাসন ঋণ",
          description: "বৈধ ভিসা ও বিএমইটি ছাড়পত্রে নিরাপদ অভিবাসন ঋণ",
          href: "/finance/probashi-migration-loan",
        },
        {
          label: "চিকিৎসা ও স্বাস্থ্য ঋণ",
          description: "জরুরি চিকিৎসা ও হাসপাতালের বিলের অগ্রাধিকার ঋণ",
          href: "/finance/medical-loan",
        },
        {
          label: "চলতি মূলধন ঋণ (CC/OD)",
          description: "ব্যবসার দৈনন্দিন লেনদেনে রিভলভিং মূলধন সুবিধা",
          href: "/finance/working-capital-loan",
        },
      ],
    },
    { label: "JICA জাপানিজ", href: "/jica-japanese" },
    {
      label: "সংবাদ ও ইভেন্ট",
      href: "/news",
      dropdownItems: [
        { label: "সংবাদ", href: "/news" },
        { label: "ইভেন্ট", href: "/events" },
        { label: "নোটিশ", href: "/notices" },
        { label: "গ্যালারি", href: "/gallery" },
      ],
    },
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
    title: "আর্থিক সক্ষমতা গড়ে তোলা। ক্যারিয়ারের সুযোগ সৃষ্টি করা।",
    description:
      "২০০৭ সাল থেকে রূপালী মানব কল্যাণ সোসাইটি (RMKS) সারাদেশে আর্থিক সুযোগ সম্প্রসারণ ও অর্থনৈতিক ক্ষমতায়ন এগিয়ে নিতে কাজ করে যাচ্ছে। আমাদের অল ব্যাংক সাপোর্ট সার্ভিস ও পূর্ণাঙ্গ ঋণ পরামর্শ সেবার মাধ্যমে আমরা ব্যক্তি, পরিবার, এসএমই এবং বৃহৎ শিল্প ও বাণিজ্যিক প্রতিষ্ঠানকে ছোট ব্যক্তিগত, কৃষি ও আবাসন ঋণ থেকে শুরু করে বড় পরিসরের বাণিজ্যিক ও শিল্প ব্যাংক ঋণসহ সব ধরনের অর্থায়ন পেতে সহায়তা করি।\n\nব্যাংকিং ও অর্থায়ন কার্যক্রমের পাশাপাশি RMKS দক্ষতাভিত্তিক প্রশিক্ষণ, ক্যারিয়ার উন্নয়ন এবং কর্মসংস্থানের সুযোগ সৃষ্টির মাধ্যমে যুব উন্নয়নে প্রতিশ্রুতিবদ্ধ। সহজলভ্য অর্থায়নের সাথে ব্যবহারিক দক্ষতার সমন্বয় ঘটিয়ে আমরা স্বনির্ভর মানুষ গড়ে তুলতে এবং একটি আরও শক্তিশালী ও সমৃদ্ধ বাংলাদেশ গঠনে অবদান রাখতে কাজ করছি।",
    image: {
      src: "/images/about_us.png",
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
    ctaHref: "/about-us",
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
    { id: 1, name: "মেরিডিয়ান ফাইন্যান্স পিএলসি", logoUrl: "/images/partners/clients/client-01.png" },
    { id: 2, name: "লঙ্কান অ্যালায়েন্স ফাইন্যান্স লিমিটেড", logoUrl: "/images/partners/clients/client-02.jpg" },
    { id: 3, name: "ক্লায়েন্ট ও অংশীদার ৩", logoUrl: "/images/partners/clients/client-03.png" },
    { id: 4, name: "ক্লায়েন্ট ও অংশীদার ৪", logoUrl: "/images/partners/clients/client-04.png" },
    { id: 5, name: "সিটি ব্যাংক পিএলসি", logoUrl: "/images/partners/clients/client-05.png" },
    { id: 6, name: "ক্লায়েন্ট ও অংশীদার ৬", logoUrl: "/images/partners/clients/client-06.jpeg" },
    { id: 7, name: "ক্লায়েন্ট ও অংশীদার ৭", logoUrl: "/images/partners/clients/client-07.png" },
    { id: 8, name: "ক্লায়েন্ট ও অংশীদার ৮", logoUrl: "/images/partners/clients/client-08.png" },
    { id: 9, name: "ক্লায়েন্ট ও অংশীদার ৯", logoUrl: "/images/partners/clients/client-09.png" },
    { id: 10, name: "ক্লায়েন্ট ও অংশীদার ১০", logoUrl: "/images/partners/clients/client-10.png" },
    { id: 11, name: "ক্লায়েন্ট ও অংশীদার ১১", logoUrl: "/images/partners/clients/client-11.png" },
    { id: 12, name: "ক্লায়েন্ট ও অংশীদার ১২", logoUrl: "/images/partners/clients/client-12.png" },
    { id: 13, name: "ক্লায়েন্ট ও অংশীদার ১৩", logoUrl: "/images/partners/clients/client-13.png" },
    { id: 14, name: "সোনালী ব্যাংক পিএলসি", logoUrl: "/images/partners/banks/sonali-bank.svg" },
    { id: 15, name: "জনতা ব্যাংক পিএলসি", logoUrl: "/images/partners/banks/janata-bank.svg" },
    { id: 16, name: "অগ্রণী ব্যাংক পিএলসি", logoUrl: "/images/partners/banks/agrani-bank.svg" },
    { id: 17, name: "রূপালী ব্যাংক পিএলসি", logoUrl: "/images/partners/banks/rupali-bank.svg" },
    { id: 18, name: "ডাচ-বাংলা ব্যাংক পিএলসি", logoUrl: "/images/partners/banks/dbbl.svg" },
    { id: 19, name: "ব্র্যাক ব্যাংক পিএলসি", logoUrl: "/images/partners/banks/brac-bank.svg" },
    { id: 20, name: "ইস্টার্ন ব্যাংক পিএলসি", logoUrl: "/images/partners/banks/ebl.svg" },
    { id: 21, name: "প্রাইম ব্যাংক পিএলসি", logoUrl: "/images/partners/banks/prime-bank.svg" },
    { id: 22, name: "পূবালী ব্যাংক পিএলসি", logoUrl: "/images/partners/banks/pubali-bank.svg" },
    { id: 23, name: "ইসলামী ব্যাংক বাংলাদেশ পিএলসি", logoUrl: "/images/partners/banks/islami-bank.svg" },
    { id: 24, name: "ইউনাইটেড কমার্শিয়াল ব্যাংক পিএলসি", logoUrl: "/images/partners/banks/ucb.svg" },
    { id: 25, name: "মিউচুয়াল ট্রাস্ট ব্যাংক পিএলসি", logoUrl: "/images/partners/banks/mtb.svg" },
    { id: 26, name: "ব্যাংক এশিয়া পিএলসি", logoUrl: "/images/partners/banks/bank-asia.svg" },
    { id: 27, name: "ট্রাস্ট ব্যাংক পিএলসি", logoUrl: "/images/partners/banks/trust-bank.svg" },
    { id: 28, name: "সাউথইস্ট ব্যাংক পিএলসি", logoUrl: "/images/partners/banks/southeast-bank.svg" },
    { id: 29, name: "ঢাকা ব্যাংক পিএলসি", logoUrl: "/images/partners/banks/dhaka-bank.svg" },
    { id: 30, name: "মার্কেন্টাইল ব্যাংক পিএলসি", logoUrl: "/images/partners/banks/mercantile-bank.svg" },
    { id: 31, name: "যমুনা ব্যাংক পিএলসি", logoUrl: "/images/partners/banks/jamuna-bank.svg" },
    { id: 32, name: "এনসিসি ব্যাংক পিএলসি", logoUrl: "/images/partners/banks/ncc-bank.svg" },
    { id: 33, name: "ওয়ান ব্যাংক পিএলসি", logoUrl: "/images/partners/banks/one-bank.svg" },
    { id: 34, name: "শাহজালাল ইসলামী ব্যাংক পিএলসি", logoUrl: "/images/partners/banks/sjibl.svg" },
    { id: 35, name: "আল-আরাফাহ ইসলামী ব্যাংক পিএলসি", logoUrl: "/images/partners/banks/aibl.svg" },
    { id: 36, name: "স্ট্যান্ডার্ড ব্যাংক পিএলসি", logoUrl: "/images/partners/banks/standard-bank.svg" },
    { id: 37, name: "প্রিমিয়ার ব্যাংক পিএলসি", logoUrl: "/images/partners/banks/premier-bank.svg" },
    { id: 38, name: "আইএফআইসি ব্যাংক পিএলসি", logoUrl: "/images/partners/banks/ific-bank.svg" },
    { id: 39, name: "এবি ব্যাংক পিএলসি", logoUrl: "/images/partners/banks/ab-bank.svg" },
    { id: 40, name: "মিডল্যান্ড ব্যাংক পিএলসি", logoUrl: "/images/partners/banks/midland-bank.svg" },
    { id: 41, name: "এনআরবি ব্যাংক পিএলসি", logoUrl: "/images/partners/banks/nrb-bank.svg" },
    { id: 42, name: "মধুমতি ব্যাংক পিএলসি", logoUrl: "/images/partners/banks/modhumoti-bank.svg" },
    { id: 43, name: "বাংলাদেশ কৃষি ব্যাংক", logoUrl: "/images/partners/banks/krishi-bank.svg" },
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
        src: "/images/projects/project_1_microfinance_savings_svg.svg",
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
        src: "/images/projects/project_2_school_college_university_svg.svg",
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
        src: "/images/projects/project_3_medical_college_hospital_svg.svg",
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
        src: "/images/projects/project_4_park_resort_svg.svg",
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
        src: "/images/projects/project_5_real_estate_housing_svg.svg",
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
        "ছোট, মাঝারি ও বৃহৎ বাণিজ্যিক বা শিল্প ঋণসহ সকল ব্যাংকের লোন প্রাপ্তিতে সুসংগঠিত পরামর্শ, প্রজেক্ট প্রোফাইল ও ডকুমেন্টেশন সহায়তা।",
      image: {
        src: "/images/projects/project_6_bank_loan_support_svg.svg",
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
        src: "/images/projects/project_7_women_child_legal_aid_svg.svg",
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
        src: "/images/projects/project_8_youth_development_training_svg.svg",
        alt: "প্রশিক্ষণ ল্যাবে কম্পিউটারে কর্মরত তরুণ শিক্ষার্থীরা",
      },
      href: "#contact",
    },
    {
      id: 9,
      slug: "covid-19-emergency-response",
      title: "কোভিড-১৯ জরুরি স্বাস্থ্যসেবা ও ত্রাণ কার্যক্রম",
      bengaliTitle: "COVID-19 Emergency Relief & Recognition",
      description:
        "মহামারী চলাকালীন জরুরি খাদ্য ও ত্রাণ বিতরণ, সুরক্ষা সামগ্রী ও স্বাস্থ্যসেবা প্রদান এবং মানবিক অবদানের স্বীকৃতিস্বরূপ সনদপ্রাপ্ত সমাপ্ত প্রকল্প।",
      image: {
        src: "/images/projects/covid_banner.png",
        alt: "কোভিড-১৯ জরুরি ত্রাণ ও কমিউনিটি স্বাস্থ্যসেবা কার্যক্রম",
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
    {
      id: 1,
      value: "২৫+",
      label: "প্রকল্পসমূহ",
      description: "সারা বাংলাদেশে বহুমুখী উন্নয়ন উদ্যোগ",
    },
    {
      id: 2,
      value: "১৫,০০০+",
      label: "উপকারভোগী",
      description: "ক্ষমতায়িত ব্যক্তি ও পরিবারসমূহ",
    },
    {
      id: 3,
      value: "৪০+",
      label: "প্রশিক্ষণ কর্মসূচি",
      description: "দক্ষতা, আইটি ও JICA ভাষা কোর্স",
    },
    {
      id: 4,
      value: "১৫+",
      label: "বছরের অভিজ্ঞতা",
      description: "২০০৭ সাল থেকে বিশ্বস্ত কমিউনিটি সেবা",
    },
  ],
  gallery: {
    eyebrow: "মাঠপর্যায়ের কার্যক্রম",
    title: "গ্যালারি ও কমিউনিটি কার্যক্রম",
    description:
      "আমাদের শিক্ষাপ্রতিষ্ঠান, স্বাস্থ্য ক্যাম্প এবং দক্ষতা উন্নয়ন উদ্যোগের কিছু মুহূর্ত।",
    featured: {
      src: "/images/news/community-medical-camp.jpg",
      alt: "RMKS কমিউনিটি মেডিকেল আউটরিচ ক্যাম্প",
    },
    grid: [
      {
        src: "/images/news/rural-scholarship-awards.jpg",
        alt: "RMKS শিক্ষা কার্যক্রমের শিক্ষার্থীরা",
      },
      {
        src: "/images/news/youth-digital-skills.jpg",
        alt: "যুব কারিগরি প্রশিক্ষণ কর্মশালা",
      },
      {
        src: "/images/news/bank-loan-advisory.jpg",
        alt: "ক্ষুদ্রঋণ কমিউনিটি কার্যক্রম",
      },
      {
        src: "/images/news/eco-housing-park.jpg",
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
        src: "/images/news/youth-digital-skills.jpg",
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
        src: "/images/news/community-medical-camp.jpg",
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
        src: "/images/news/women-legal-aid-clinic.jpg",
        alt: "নারী ও শিশু আইনি সচেতনতা সেমিনার",
      },
      href: "#contact",
    },
  ],
};
