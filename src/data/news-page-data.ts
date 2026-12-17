import type { GalleryData, NewsArticle } from "@/types/rmks";

export interface EventItem {
  id: string;
  day: string;
  monthYear: string;
  category: string;
  title: string;
  location: string;
  description: string;
}

export interface NoticeItem {
  id: string;
  refNo: string;
  date: string;
  tag: string;
  title: string;
  summary: string;
}

export interface GalleryPhotoItem {
  id: string;
  src: string;
  alt: string;
  category: string;
}

export interface NewsPageContent {
  hero: {
    eyebrow: string;
    title: string;
    description: string;
  };
  newsSection: {
    eyebrow: string;
    title: string;
    searchPlaceholder: string;
    allCategoriesLabel: string;
    emptyText: string;
    articles: NewsArticle[];
  };
  eventsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    allCategoriesLabel: string;
    items: EventItem[];
  };
  noticesSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allTagsLabel: string;
    emptyText: string;
    items: NoticeItem[];
  };
  gallerySection: GalleryData & {
    allCategoriesLabel: string;
    photos: GalleryPhotoItem[];
  };
}

export const newsPageContentEn: NewsPageContent = {
  hero: {
    eyebrow: "Updates & Announcements",
    title: "News & Stories",
    description:
      "Read the latest announcements, program milestones, and community impact stories from RMKS across Bangladesh.",
  },
  newsSection: {
    eyebrow: "Latest Stories",
    title: "All News Articles",
    searchPlaceholder: "Search news articles...",
    allCategoriesLabel: "All",
    emptyText: "No news articles match your search.",
    articles: [
      {
        id: 1,
        slug: "youth-technical-digital-skills-workshop",
        category: "Skills & Youth",
        categoryTone: "gold",
        publishedAt: "December 2026",
        title: "Youth Technical & Digital Skills Workshop",
        excerpt:
          "New training cohorts open for young adults seeking practical vocational certification, office IT fluency, and career placement guidance.",
        image: {
          src: "https://images.unsplash.com/photo-1655337690778-694dda7f4454?auto=format&fit=crop&w=900&q=80",
          alt: "Vocational training seminar",
        },
        href: "/contact-us",
      },
      {
        id: 2,
        slug: "community-medical-outreach-screening",
        category: "Healthcare",
        categoryTone: "primary",
        publishedAt: "November 2026",
        title: "Community Medical Outreach & Screening",
        excerpt:
          "RMKS Medical College & Hospital specialists conducted primary health checkups, maternal care briefings, and consultations for local families.",
        image: {
          src: "https://images.unsplash.com/photo-1770221797840-8f5a095ad7ae?auto=format&fit=crop&w=900&q=80",
          alt: "Community health screening camp",
        },
        href: "/contact-us",
      },
      {
        id: 3,
        slug: "women-child-legal-support-clinic",
        category: "Legal Aid",
        categoryTone: "gold",
        publishedAt: "October 2026",
        title: "Women & Child Legal Support Clinic",
        excerpt:
          "Expanded advisory hours and community awareness sessions to strengthen access to free legal protection, mediation, and counseling.",
        image: {
          src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80",
          alt: "Women and child legal awareness seminar",
        },
        href: "/contact-us",
      },
      {
        id: 4,
        slug: "rmks-jica-japanese-language-batch",
        category: "Education",
        categoryTone: "primary",
        publishedAt: "October 2026",
        title: "RMKS × JICA Japanese Language Cohort Launch",
        excerpt:
          "Creative Learning Center & Japan Language Center welcomed new learners for JLPT N5, JLPT N4, and Japanese workplace 5S orientation.",
        image: {
          src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80",
          alt: "RMKS JICA Japanese language classroom",
        },
        href: "/creative-learning-center",
      },
      {
        id: 5,
        slug: "sme-microfinance-entrepreneur-summit",
        category: "Financial Inclusion",
        categoryTone: "gold",
        publishedAt: "September 2026",
        title: "Microfinance & Small Enterprise Growth Forum",
        excerpt:
          "Regional branch coordinators and partner bank advisors reviewed ethical micro-credit disbursement and SME loan facilitation milestones.",
        image: {
          src: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80",
          alt: "RMKS financial inclusion planning forum",
        },
        href: "/contact-us",
      },
      {
        id: 6,
        slug: "planned-housing-community-green-park",
        category: "Infrastructure",
        categoryTone: "primary",
        publishedAt: "August 2026",
        title: "Eco-Friendly Housing & RMKS Park Expansion",
        excerpt:
          "New landscaped walkways, family recreation zones, and sustainable residential plot infrastructure unveiled for community well-being.",
        image: {
          src: "https://images.unsplash.com/photo-1765421528551-2bdcce4ddade?auto=format&fit=crop&w=900&q=80",
          alt: "RMKS Park and Resort green garden path",
        },
        href: "/contact-us",
      },
      {
        id: 7,
        slug: "annual-scholarship-merit-awards",
        category: "Education",
        categoryTone: "gold",
        publishedAt: "July 2026",
        title: "Merit Scholarship Distribution for Rural Scholars",
        excerpt:
          "Over 350 deserving school and college students received annual academic stipends and learning materials through RMKS education wing.",
        image: {
          src: "https://images.unsplash.com/photo-1758270704763-22072a90d3b6?auto=format&fit=crop&w=900&q=80",
          alt: "RMKS scholarship recipients",
        },
        href: "/contact-us",
      },
      {
        id: 8,
        slug: "bank-loan-advisory-desk-expansion",
        category: "Financial Inclusion",
        categoryTone: "primary",
        publishedAt: "June 2026",
        title: "New Partner Bank Loan Advisory Desks Opened",
        excerpt:
          "Expanded SME and agricultural credit facilitation desks in three additional districts to streamline formal banking access.",
        image: {
          src: "https://images.unsplash.com/photo-1753161618037-e6a8f740fd47?auto=format&fit=crop&w=900&q=80",
          alt: "Small enterprise entrepreneur supported by RMKS",
        },
        href: "/contact-us",
      },
      {
        id: 9,
        slug: "maternal-child-nutrition-drive",
        category: "Healthcare",
        categoryTone: "gold",
        publishedAt: "May 2026",
        title: "Maternal & Child Nutrition Awareness Campaign",
        excerpt:
          "Community health workers conducted door-to-door nutrition counseling and preventive checkups across 18 union clusters.",
        image: {
          src: "https://images.unsplash.com/photo-1628372095387-017d1099fc19?auto=format&fit=crop&w=900&q=80",
          alt: "RMKS medical team outreach",
        },
        href: "/contact-us",
      },
    ],
  },
  eventsSection: {
    eyebrow: "Event Calendar",
    title: "Events & Programs",
    subtitle:
      "Workshops, health camps, seminars, and orientation sessions organized by RMKS directorates.",
    allCategoriesLabel: "All",
    items: [
      {
        id: "evt-1",
        day: "24",
        monthYear: "Dec 2026",
        category: "Language & Career",
        title: "JLPT N5 & JFT-Basic Orientation Seminar",
        location: "RMKS Creative Learning Center, Dhaka",
        description:
          "Free orientation session for prospective learners covering Japan SSW visa pathways, curriculum structure, and batch schedules.",
      },
      {
        id: "evt-2",
        day: "10",
        monthYear: "Jan 2027",
        category: "Healthcare",
        title: "Winter Free Medical & Eye Screening Camp",
        location: "RMKS Medical Outreach Unit",
        description:
          "Full-day primary health diagnostics, pediatric consultation, and essential medicine support for community families.",
      },
      {
        id: "evt-3",
        day: "28",
        monthYear: "Jan 2027",
        category: "Financial Literacy",
        title: "Women Entrepreneurs Savings & Credit Workshop",
        location: "RMKS Regional Coordination Desk",
        description:
          "Practical guidance on micro-enterprise bookkeeping, savings mobilization, and bank loan documentation.",
      },
      {
        id: "evt-4",
        day: "14",
        monthYear: "Feb 2027",
        category: "Skills & Youth",
        title: "Youth Digital Literacy & Office IT Bootcamp",
        location: "RMKS Training Center, Dhaka",
        description:
          "Two-day intensive hands-on workshop on spreadsheet analytics, cloud tools, and workplace communication.",
      },
      {
        id: "evt-5",
        day: "05",
        monthYear: "Mar 2027",
        category: "Legal Aid",
        title: "Community Legal Rights & Mediation Clinic",
        location: "RMKS Social Welfare Wing",
        description:
          "Open legal counseling session with panel advocates addressing family law, women's rights, and documentation.",
      },
      {
        id: "evt-6",
        day: "22",
        monthYear: "Mar 2027",
        category: "Education",
        title: "Annual Science & Innovation Fair",
        location: "RMKS School & College Campus",
        description:
          "Student-led exhibitions showcasing sustainable energy, agritech models, and community problem-solving.",
      },
      {
        id: "evt-7",
        day: "08",
        monthYear: "Apr 2027",
        category: "Language & Career",
        title: "JICA Workplace 5S & Kaizen Mock Assessment",
        location: "RMKS Japan Language Center",
        description:
          "Simulated employer interview and 5S practical evaluation for graduating N4 language cohorts.",
      },
      {
        id: "evt-8",
        day: "19",
        monthYear: "Apr 2027",
        category: "Healthcare",
        title: "Maternal Wellness & Immunization Drive",
        location: "RMKS Hospital & Outreach Clinics",
        description:
          "Preventive maternal checkups, pediatric nutrition briefings, and immunization awareness.",
      },
    ],
  },
  noticesSection: {
    eyebrow: "Official Circulars",
    title: "Notice Board",
    subtitle:
      "Public announcements, admission circulars, recruitment updates, and institutional notices.",
    searchPlaceholder: "Search notices...",
    allTagsLabel: "All",
    emptyText: "No notices match your search.",
    items: [
      {
        id: "ntc-1",
        refNo: "RMKS/CLC/2026-14",
        date: "15 Dec 2026",
        tag: "Admission",
        title: "Admission Open for January 2027 Japanese Language Batch (JLPT N5 / N4)",
        summary:
          "Applications are open for morning, afternoon, and weekend cohorts at RMKS Creative Learning Center & Japan Language Center.",
      },
      {
        id: "ntc-2",
        refNo: "RMKS/HR/2026-09",
        date: "04 Dec 2026",
        tag: "Recruitment",
        title: "Shortlisted Candidates Interview Schedule — Branch Microfinance Officers",
        summary:
          "Shortlisted applicants for regional microfinance operations are requested to check their email for interview slot details.",
      },
      {
        id: "ntc-3",
        refNo: "RMKS/MED/2026-21",
        date: "20 Nov 2026",
        tag: "Healthcare",
        title: "Extended Outpatient Clinic Hours at RMKS Medical Center",
        summary:
          "Outpatient consultation and diagnostic services are now open six days a week from 8:00 AM to 8:00 PM.",
      },
      {
        id: "ntc-4",
        refNo: "RMKS/EDU/2026-18",
        date: "11 Nov 2026",
        tag: "Education",
        title: "Academic Session 2027 Admission Forms Available",
        summary:
          "Prospectus and admission forms for RMKS School & College primary and secondary sections are available at the campus office.",
      },
      {
        id: "ntc-5",
        refNo: "RMKS/FIN/2026-12",
        date: "28 Oct 2026",
        tag: "Finance",
        title: "SME & Agri-Enterprise Credit Advisory Desk Timing Update",
        summary:
          "Loan documentation and bank linkage counseling is available Sunday through Thursday from 9:30 AM to 4:30 PM.",
      },
      {
        id: "ntc-6",
        refNo: "RMKS/HR/2026-07",
        date: "14 Oct 2026",
        tag: "Recruitment",
        title: "Call for Applications — Japanese Language Instructor (JLPT N2/N1)",
        summary:
          "Experienced Japanese language instructors are invited to apply via the RMKS Career Portal before the closing deadline.",
      },
      {
        id: "ntc-7",
        refNo: "RMKS/LEG/2026-05",
        date: "02 Oct 2026",
        tag: "Legal Aid",
        title: "Free Women & Child Legal Assistance Weekly Clinic Schedule",
        summary:
          "Panel advocates will provide free consultations every Tuesday and Thursday at the RMKS Social Welfare Desk.",
      },
      {
        id: "ntc-8",
        refNo: "RMKS/ADM/2026-30",
        date: "19 Sep 2026",
        tag: "General",
        title: "Annual Institutional Audit & Governance Compliance Report Published",
        summary:
          "The summary of RMKS FY 2025–26 financial compliance and community impact audit is available for partner review.",
      },
    ],
  },
  gallerySection: {
    eyebrow: "Visual Highlights",
    title: "Photo Gallery",
    description:
      "Moments from RMKS campuses, medical outreach camps, vocational workshops, and community gatherings.",
    allCategoriesLabel: "All",
    featured: {
      src: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=1080&q=80",
      alt: "RMKS community development and empowerment initiative",
    },
    grid: [],
    photos: [
      {
        id: "gal-1",
        src: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=1080&q=80",
        alt: "RMKS community development and empowerment initiative",
        category: "Community",
      },
      {
        id: "gal-2",
        src: "https://images.unsplash.com/photo-1758270704763-22072a90d3b6?auto=format&fit=crop&w=900&q=80",
        alt: "RMKS School, College and University students",
        category: "Education",
      },
      {
        id: "gal-3",
        src: "https://images.unsplash.com/photo-1628372095387-017d1099fc19?auto=format&fit=crop&w=900&q=80",
        alt: "RMKS Medical College and Hospital clinical care",
        category: "Healthcare",
      },
      {
        id: "gal-4",
        src: "https://images.unsplash.com/photo-1655337690778-694dda7f4454?auto=format&fit=crop&w=900&q=80",
        alt: "Youth technical and digital skills workshop",
        category: "Skills & Youth",
      },
      {
        id: "gal-5",
        src: "https://images.unsplash.com/photo-1765421528551-2bdcce4ddade?auto=format&fit=crop&w=900&q=80",
        alt: "RMKS Park and Resort lush green grounds",
        category: "Infrastructure",
      },
      {
        id: "gal-6",
        src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80",
        alt: "RMKS × JICA Japanese language classroom",
        category: "Education",
      },
      {
        id: "gal-7",
        src: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80",
        alt: "RMKS leadership and strategic planning session",
        category: "Community",
      },
      {
        id: "gal-8",
        src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80",
        alt: "Creative learning and IT literacy lab",
        category: "Skills & Youth",
      },
      {
        id: "gal-9",
        src: "https://images.unsplash.com/photo-1770221797840-8f5a095ad7ae?auto=format&fit=crop&w=900&q=80",
        alt: "Community medical screening outreach camp",
        category: "Healthcare",
      },
    ],
  },
};

export const newsPageContentBn: NewsPageContent = {
  hero: {
    eyebrow: "আপডেট ও ঘোষণা",
    title: "সংবাদ ও প্রতিবেদন",
    description:
      "সারা বাংলাদেশে RMKS-এর সর্বশেষ ঘোষণা, কর্মসূচির অগ্রগতি এবং কমিউনিটি উন্নয়নের গল্প পড়ুন।",
  },
  newsSection: {
    eyebrow: "সর্বশেষ প্রতিবেদন",
    title: "সকল সংবাদ",
    searchPlaceholder: "সংবাদ খুঁজুন...",
    allCategoriesLabel: "সকল",
    emptyText: "আপনার অনুসন্ধানের সাথে কোনো সংবাদ পাওয়া যায়নি।",
    articles: [
      {
        id: 1,
        slug: "youth-technical-digital-skills-workshop",
        category: "দক্ষতা ও যুব উন্নয়ন",
        categoryTone: "gold",
        publishedAt: "ডিসেম্বর ২০২৬",
        title: "যুব কারিগরি ও ডিজিটাল দক্ষতা উন্নয়ন কর্মশালা",
        excerpt:
          "ব্যবহারিক কারিগরি সনদ, অফিস আইটি দক্ষতা এবং কর্মসংস্থান সহায়তার জন্য তরুণদের নতুন প্রশিক্ষণ ব্যাচে ভর্তি চলছে।",
        image: {
          src: "https://images.unsplash.com/photo-1655337690778-694dda7f4454?auto=format&fit=crop&w=900&q=80",
          alt: "কারিগরি প্রশিক্ষণ কর্মশালা",
        },
        href: "/contact-us",
      },
      {
        id: 2,
        slug: "community-medical-outreach-screening",
        category: "স্বাস্থ্যসেবা",
        categoryTone: "primary",
        publishedAt: "নভেম্বর ২০২৬",
        title: "কমিউনিটি মেডিকেল আউটরিচ ও স্বাস্থ্য পরীক্ষা",
        excerpt:
          "RMKS মেডিকেল কলেজ ও হাসপাতালের বিশেষজ্ঞ চিকিৎসকবৃন্দ স্থানীয় পরিবারগুলোর জন্য প্রাথমিক স্বাস্থ্য পরীক্ষা ও পরামর্শ সেবা প্রদান করেছেন।",
        image: {
          src: "https://images.unsplash.com/photo-1770221797840-8f5a095ad7ae?auto=format&fit=crop&w=900&q=80",
          alt: "কমিউনিটি স্বাস্থ্য পরীক্ষা ক্যাম্প",
        },
        href: "/contact-us",
      },
      {
        id: 3,
        slug: "women-child-legal-support-clinic",
        category: "আইনি সহায়তা",
        categoryTone: "gold",
        publishedAt: "অক্টোবর ২০২৬",
        title: "নারী ও শিশু আইনি সহায়তা ক্লিনিক",
        excerpt:
          "বিনামূল্যে আইনি সুরক্ষা, পারিবারিক মধ্যস্থতা এবং পরামর্শ সেবায় প্রবেশাধিকার বাড়াতে নতুন সেশন ও সময়সূচি চালু করা হয়েছে।",
        image: {
          src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80",
          alt: "নারী ও শিশু আইনি সচেতনতা সেমিনার",
        },
        href: "/contact-us",
      },
      {
        id: 4,
        slug: "rmks-jica-japanese-language-batch",
        category: "শিক্ষা",
        categoryTone: "primary",
        publishedAt: "অক্টোবর ২০২৬",
        title: "RMKS × JICA জাপানি ভাষা প্রশিক্ষণ ব্যাচ উদ্বোধন",
        excerpt:
          "ক্রিয়েটিভ লার্নিং সেন্টার ও জাপান ল্যাঙ্গুয়েজ সেন্টারে JLPT N5, JLPT N4 এবং জাপানি কর্মক্ষেত্রের 5S ওরিয়েন্টেশনের নতুন ব্যাচ শুরু হয়েছে।",
        image: {
          src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80",
          alt: "RMKS JICA জাপানি ভাষা শ্রেণিকক্ষ",
        },
        href: "/creative-learning-center",
      },
      {
        id: 5,
        slug: "sme-microfinance-entrepreneur-summit",
        category: "আর্থিক অন্তর্ভুক্তি",
        categoryTone: "gold",
        publishedAt: "সেপ্টেম্বর ২০২৬",
        title: "ক্ষুদ্রঋণ ও ক্ষুদ্র উদ্যোক্তা উন্নয়ন ফোরাম",
        excerpt:
          "আঞ্চলিক শাখা সমন্বয়কারী ও অংশীদার ব্যাংকের পরামর্শকবৃন্দ নৈতিক ক্ষুদ্রঋণ বিতরণ এবং এসএমই ঋণ সহায়তার অগ্রগতি পর্যালোচনা করেন।",
        image: {
          src: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80",
          alt: "RMKS আর্থিক অন্তর্ভুক্তি পরিকল্পনা ফোরাম",
        },
        href: "/contact-us",
      },
      {
        id: 6,
        slug: "planned-housing-community-green-park",
        category: "অবকাঠামো",
        categoryTone: "primary",
        publishedAt: "আগস্ট ২০২৬",
        title: "পরিবেশবান্ধব আবাসন ও RMKS পার্ক সম্প্রসারণ",
        excerpt:
          "কমিউনিটির সুস্থ বিনোদনের জন্য নতুন সবুজ হাঁটার পথ, পারিবারিক বিনোদন জোন এবং পরিকল্পিত আবাসন প্লট অবকাঠামো উন্মোচন করা হয়েছে।",
        image: {
          src: "https://images.unsplash.com/photo-1765421528551-2bdcce4ddade?auto=format&fit=crop&w=900&q=80",
          alt: "RMKS পার্ক ও রিসোর্ট সবুজ উদ্যান",
        },
        href: "/contact-us",
      },
      {
        id: 7,
        slug: "annual-scholarship-merit-awards",
        category: "শিক্ষা",
        categoryTone: "gold",
        publishedAt: "জুলাই ২০২৬",
        title: "মেধাবী শিক্ষার্থীদের জন্য বার্ষিক শিক্ষাবৃত্তি প্রদান",
        excerpt:
          "RMKS শিক্ষা উইংয়ের মাধ্যমে ৩৫০-এর বেশি মেধাবী স্কুল ও কলেজ শিক্ষার্থীকে বার্ষিক বৃত্তি ও শিক্ষা উপকরণ প্রদান করা হয়েছে।",
        image: {
          src: "https://images.unsplash.com/photo-1758270704763-22072a90d3b6?auto=format&fit=crop&w=900&q=80",
          alt: "RMKS বৃত্তিপ্রাপ্ত শিক্ষার্থীরা",
        },
        href: "/contact-us",
      },
      {
        id: 8,
        slug: "bank-loan-advisory-desk-expansion",
        category: "আর্থিক অন্তর্ভুক্তি",
        categoryTone: "primary",
        publishedAt: "জুন ২০২৬",
        title: "নতুন অংশীদার ব্যাংক ঋণ পরামর্শ ডেস্ক চালু",
        excerpt:
          "আনুষ্ঠানিক ব্যাংকিং সেবা সহজতর করতে আরও তিনটি জেলায় এসএমই ও কৃষি ঋণ সহায়তা ডেস্ক সম্প্রসারণ করা হয়েছে।",
        image: {
          src: "https://images.unsplash.com/photo-1753161618037-e6a8f740fd47?auto=format&fit=crop&w=900&q=80",
          alt: "RMKS-এর সহায়তাপ্রাপ্ত ক্ষুদ্র উদ্যোক্তা",
        },
        href: "/contact-us",
      },
      {
        id: 9,
        slug: "maternal-child-nutrition-drive",
        category: "স্বাস্থ্যসেবা",
        categoryTone: "gold",
        publishedAt: "মে ২০২৬",
        title: "মা ও শিশু পুষ্টি সচেতনতা অভিযান",
        excerpt:
          "কমিউনিটি স্বাস্থ্যকর্মীরা ১৮টি ইউনিয়নে বাড়ি বাড়ি গিয়ে পুষ্টি পরামর্শ ও প্রাথমিক স্বাস্থ্য পরীক্ষা পরিচালনা করেছেন।",
        image: {
          src: "https://images.unsplash.com/photo-1628372095387-017d1099fc19?auto=format&fit=crop&w=900&q=80",
          alt: "RMKS মেডিকেল আউটরিচ দল",
        },
        href: "/contact-us",
      },
    ],
  },
  eventsSection: {
    eyebrow: "ইভেন্ট ক্যালেন্ডার",
    title: "ইভেন্ট ও কর্মসূচি",
    subtitle:
      "RMKS-এর বিভিন্ন ডিরেক্টরেট আয়োজিত কর্মশালা, স্বাস্থ্য ক্যাম্প, সেমিনার ও ওরিয়েন্টেশন সেশন।",
    allCategoriesLabel: "সকল",
    items: [
      {
        id: "evt-1",
        day: "২৪",
        monthYear: "ডিসে ২০২৬",
        category: "ভাষা ও ক্যারিয়ার",
        title: "JLPT N5 ও JFT-Basic ওরিয়েন্টেশন সেমিনার",
        location: "RMKS ক্রিয়েটিভ লার্নিং সেন্টার, ঢাকা",
        description:
          "জাপান SSW ভিসা পাথওয়ে, পাঠ্যক্রম ও ব্যাচ সময়সূচি নিয়ে আগ্রহী শিক্ষার্থীদের জন্য বিনামূল্যে ওরিয়েন্টেশন সেশন।",
      },
      {
        id: "evt-2",
        day: "১০",
        monthYear: "জানু ২০২৭",
        category: "স্বাস্থ্যসেবা",
        title: "শীতকালীন বিনামূল্যে চিকিৎসা ও চক্ষু পরীক্ষা ক্যাম্প",
        location: "RMKS মেডিকেল আউটরিচ ইউনিট",
        description:
          "কমিউনিটির পরিবারগুলোর জন্য দিনব্যাপী প্রাথমিক স্বাস্থ্য পরীক্ষা, শিশু চিকিৎসা পরামর্শ এবং প্রয়োজনীয় ওষুধ সহায়তা।",
      },
      {
        id: "evt-3",
        day: "২৮",
        monthYear: "জানু ২০২৭",
        category: "আর্থিক সাক্ষরতা",
        title: "নারী উদ্যোক্তা সঞ্চয় ও ঋণ ব্যবস্থাপনা কর্মশালা",
        location: "RMKS আঞ্চলিক সমন্বয় ডেস্ক",
        description:
          "ক্ষুদ্র উদ্যোগের হিসাবরক্ষণ, সঞ্চয় গড়ে তোলা এবং ব্যাংক ঋণ নথিপত্র প্রস্তুতি বিষয়ক ব্যবহারিক প্রশিক্ষণ।",
      },
      {
        id: "evt-4",
        day: "১৪",
        monthYear: "ফেব্রু ২০২৭",
        category: "দক্ষতা ও যুব উন্নয়ন",
        title: "যুব ডিজিটাল সাক্ষরতা ও অফিস আইটি বুটক্যাম্প",
        location: "RMKS প্রশিক্ষণ কেন্দ্র, ঢাকা",
        description:
          "স্প্রেডশিট বিশ্লেষণ, ক্লাউড টুলস এবং কর্মক্ষেত্রের যোগাযোগ দক্ষতা বিষয়ে দুই দিনের ব্যবহারিক কর্মশালা।",
      },
      {
        id: "evt-5",
        day: "০৫",
        monthYear: "মার্চ ২০২৭",
        category: "আইনি সহায়তা",
        title: "কমিউনিটি আইনি অধিকার ও মধ্যস্থতা ক্লিনিক",
        location: "RMKS সমাজকল্যাণ উইং",
        description:
          "পারিবারিক আইন, নারীর অধিকার এবং নথিপত্র বিষয়ে প্যানেল আইনজীবীদের সাথে উন্মুক্ত আইনি পরামর্শ সেশন।",
      },
      {
        id: "evt-6",
        day: "২২",
        monthYear: "মার্চ ২০২৭",
        category: "শিক্ষা",
        title: "বার্ষিক বিজ্ঞান ও উদ্ভাবন মেলা",
        location: "RMKS স্কুল ও কলেজ ক্যাম্পাস",
        description:
          "টেকসই শক্তি, কৃষি প্রযুক্তি ও কমিউনিটি সমস্যা সমাধানে শিক্ষার্থীদের উদ্ভাবনী প্রদর্শনী।",
      },
      {
        id: "evt-7",
        day: "০৮",
        monthYear: "এপ্রিল ২০২৭",
        category: "ভাষা ও ক্যারিয়ার",
        title: "JICA ওয়ার্কপ্লেস 5S ও কাইজেন মক মূল্যায়ন",
        location: "RMKS জাপান ল্যাঙ্গুয়েজ সেন্টার",
        description:
          "উত্তীর্ণ N4 শিক্ষার্থীদের জন্য অনুশীলনমূলক সাক্ষাৎকার ও 5S ব্যবহারিক মূল্যায়ন।",
      },
      {
        id: "evt-8",
        day: "১৯",
        monthYear: "এপ্রিল ২০২৭",
        category: "স্বাস্থ্যসেবা",
        title: "মাতৃস্বাস্থ্য ও টিকাদান সচেতনতা অভিযান",
        location: "RMKS হাসপাতাল ও আউটরিচ ক্লিনিক",
        description:
          "প্রতিরোধমূলক মাতৃস্বাস্থ্য পরীক্ষা, শিশু পুষ্টি পরামর্শ এবং টিকাদান সচেতনতা।",
      },
    ],
  },
  noticesSection: {
    eyebrow: "অফিশিয়াল বিজ্ঞপ্তি",
    title: "নোটিশ বোর্ড",
    subtitle: "ভর্তি বিজ্ঞপ্তি, নিয়োগ সংক্রান্ত তথ্য এবং প্রাতিষ্ঠানিক ঘোষণা।",
    searchPlaceholder: "নোটিশ খুঁজুন...",
    allTagsLabel: "সকল",
    emptyText: "আপনার অনুসন্ধানের সাথে কোনো নোটিশ পাওয়া যায়নি।",
    items: [
      {
        id: "ntc-1",
        refNo: "RMKS/CLC/2026-14",
        date: "১৫ ডিসে ২০২৬",
        tag: "ভর্তি",
        title: "জানুয়ারি ২০২৭ জাপানি ভাষা ব্যাচে (JLPT N5 / N4) ভর্তি চলছে",
        summary:
          "RMKS ক্রিয়েটিভ লার্নিং সেন্টার ও জাপান ল্যাঙ্গুয়েজ সেন্টারে সকাল, বিকেল ও সাপ্তাহিক ছুটির দিনের ব্যাচে আবেদন গ্রহণ করা হচ্ছে।",
      },
      {
        id: "ntc-2",
        refNo: "RMKS/HR/2026-09",
        date: "০৪ ডিসে ২০২৬",
        tag: "নিয়োগ",
        title: "শাখা ক্ষুদ্রঋণ কর্মকর্তা পদের প্রাথমিক বাছাইকৃত প্রার্থীদের সাক্ষাৎকার সূচি",
        summary:
          "আঞ্চলিক ক্ষুদ্রঋণ কার্যক্রমের জন্য বাছাইকৃত প্রার্থীদের ইমেইলে প্রেরিত সাক্ষাৎকারের সময়সূচি যাচাই করার অনুরোধ করা হচ্ছে।",
      },
      {
        id: "ntc-3",
        refNo: "RMKS/MED/2026-21",
        date: "২০ নভে ২০২৬",
        tag: "স্বাস্থ্যসেবা",
        title: "RMKS মেডিকেল সেন্টারে বহির্বিভাগ সেবার বর্ধিত সময়সূচি",
        summary:
          "এখন থেকে সপ্তাহে ছয় দিন সকাল ৮:০০টা থেকে রাত ৮:০০টা পর্যন্ত বহির্বিভাগ পরামর্শ ও ডায়াগনস্টিক সেবা চালু থাকবে।",
      },
      {
        id: "ntc-4",
        refNo: "RMKS/EDU/2026-18",
        date: "১১ নভে ২০২৬",
        tag: "শিক্ষা",
        title: "শিক্ষাবর্ষ ২০২৭-এর ভর্তি ফরম বিতরণ শুরু",
        summary:
          "RMKS স্কুল ও কলেজের প্রাথমিক ও মাধ্যমিক শাখার ভর্তি ফরম ও প্রসপেক্টাস ক্যাম্পাস অফিস থেকে সংগ্রহ করা যাবে।",
      },
      {
        id: "ntc-5",
        refNo: "RMKS/FIN/2026-12",
        date: "২৮ অক্টো ২০২৬",
        tag: "অর্থ",
        title: "এসএমই ও কৃষি উদ্যোক্তা ঋণ পরামর্শ ডেস্কের সময়সূচি",
        summary:
          "রবিবার থেকে বৃহস্পতিবার সকাল ৯:৩০টা থেকে বিকাল ৪:৩০টা পর্যন্ত ব্যাংক ঋণ নথিপত্র ও পরামর্শ সেবা প্রদান করা হয়।",
      },
      {
        id: "ntc-6",
        refNo: "RMKS/HR/2026-07",
        date: "১৪ অক্টো ২০২৬",
        tag: "নিয়োগ",
        title: "নিয়োগ বিজ্ঞপ্তি — জাপানি ভাষা প্রশিক্ষক (JLPT N2/N1)",
        summary:
          "অভিজ্ঞ জাপানি ভাষা প্রশিক্ষকদের নির্ধারিত সময়ের মধ্যে RMKS ক্যারিয়ার পোর্টালের মাধ্যমে আবেদন করার জন্য আহ্বান জানানো হচ্ছে।",
      },
      {
        id: "ntc-7",
        refNo: "RMKS/LEG/2026-05",
        date: "০২ অক্টো ২০২৬",
        tag: "আইনি সহায়তা",
        title: "বিনামূল্যে নারী ও শিশু আইনি সহায়তা ক্লিনিকের সাপ্তাহিক সূচি",
        summary:
          "প্রতি মঙ্গলবার ও বৃহস্পতিবার RMKS সমাজকল্যাণ ডেস্কে প্যানেল আইনজীবীরা বিনামূল্যে পরামর্শ প্রদান করবেন।",
      },
      {
        id: "ntc-8",
        refNo: "RMKS/ADM/2026-30",
        date: "১৯ সেপ্টে ২০২৬",
        tag: "সাধারণ",
        title: "বার্ষিক প্রাতিষ্ঠানিক নিরীক্ষা ও সুশাসন প্রতিবেদন প্রকাশিত",
        summary:
          "২০২৫–২৬ অর্থবছরের আর্থিক কমপ্লায়েন্স এবং কমিউনিটি ইমপ্যাক্ট নিরীক্ষার সারসংক্ষেপ অংশীদারদের জন্য প্রকাশিত হয়েছে।",
      },
    ],
  },
  gallerySection: {
    eyebrow: "দৃশ্যমান অর্জন",
    title: "ফটো গ্যালারি",
    description:
      "RMKS ক্যাম্পাস, মেডিকেল আউটরিচ ক্যাম্প, কারিগরি কর্মশালা এবং কমিউনিটি কার্যক্রমের উল্লেখযোগ্য মুহূর্তসমূহ।",
    allCategoriesLabel: "সকল",
    featured: {
      src: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=1080&q=80",
      alt: "RMKS কমিউনিটি উন্নয়ন ও ক্ষমতায়ন উদ্যোগ",
    },
    grid: [],
    photos: [
      {
        id: "gal-1",
        src: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=1080&q=80",
        alt: "RMKS কমিউনিটি উন্নয়ন ও ক্ষমতায়ন উদ্যোগ",
        category: "কমিউনিটি",
      },
      {
        id: "gal-2",
        src: "https://images.unsplash.com/photo-1758270704763-22072a90d3b6?auto=format&fit=crop&w=900&q=80",
        alt: "RMKS স্কুল, কলেজ ও বিশ্ববিদ্যালয়ের শিক্ষার্থীরা",
        category: "শিক্ষা",
      },
      {
        id: "gal-3",
        src: "https://images.unsplash.com/photo-1628372095387-017d1099fc19?auto=format&fit=crop&w=900&q=80",
        alt: "RMKS মেডিকেল কলেজ ও হাসপাতাল সেবা",
        category: "স্বাস্থ্যসেবা",
      },
      {
        id: "gal-4",
        src: "https://images.unsplash.com/photo-1655337690778-694dda7f4454?auto=format&fit=crop&w=900&q=80",
        alt: "যুব কারিগরি ও ডিজিটাল দক্ষতা কর্মশালা",
        category: "দক্ষতা ও যুব উন্নয়ন",
      },
      {
        id: "gal-5",
        src: "https://images.unsplash.com/photo-1765421528551-2bdcce4ddade?auto=format&fit=crop&w=900&q=80",
        alt: "RMKS পার্ক ও রিসোর্ট সবুজ প্রাঙ্গণ",
        category: "অবকাঠামো",
      },
      {
        id: "gal-6",
        src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80",
        alt: "RMKS × JICA জাপানি ভাষা শ্রেণিকক্ষ",
        category: "শিক্ষা",
      },
      {
        id: "gal-7",
        src: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80",
        alt: "RMKS নেতৃত্ব ও কৌশলগত পরিকল্পনা সেশন",
        category: "কমিউনিটি",
      },
      {
        id: "gal-8",
        src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80",
        alt: "ক্রিয়েটিভ লার্নিং ও আইটি ল্যাব",
        category: "দক্ষতা ও যুব উন্নয়ন",
      },
      {
        id: "gal-9",
        src: "https://images.unsplash.com/photo-1770221797840-8f5a095ad7ae?auto=format&fit=crop&w=900&q=80",
        alt: "কমিউনিটি মেডিকেল স্ক্রিনিং ক্যাম্প",
        category: "স্বাস্থ্যসেবা",
      },
    ],
  },
};
