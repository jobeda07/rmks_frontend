import type { HomePageData } from "@/types/rmks";

export const rmksFallbackData: HomePageData = {
  settings: {
    organizationName: "RMKS — Rupali Manab Kallyan Society",
    shortName: "RMKS",
    logoUrl: "/images/icon/logo_make.png",
    footerDescription:
      "RMKS (Rupali Manab Kallyan Society) is dedicated to social welfare, financial inclusion, education, healthcare, and sustainable community development.",
    copyrightText: "© 2026 RMKS — Rupali Manab Kallyan Society. All rights reserved.",
    portalTagline: "All Bank Support Service Bangladesh",
    contact: {
      address: "House No. 15, Flat No. 501, Road No. 128, Gulshan-1, Dhaka-1212",
      corporateAddress: "Mun Tower, 3rd Floor, Banasree, Dhaka-1219",
      phone: "+880 1XXX-XXXXXX",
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
    { label: "Home", href: "/" },
    {
      label: "Company",
      href: "/about-us",
      megaMenu: {
        title: "Company",
        description:
          "Serving communities with integrity, transparency, and institutional excellence since 2007.",
        items: [
          {
            label: "About Us",
            description: "Our story, mission, and heritage since 2007",
            href: "/about-us",
          },
          {
            label: "CEO Profile",
            description: "Executive leadership and institutional vision",
            href: "/ceo-profile",
          },
          {
            label: "Board Members",
            description: "Governing body and board of directors",
            href: "/board-members",
          },
          {
            label: "Branches",
            description: "Regional offices, service hubs, and branch teams nationwide",
            href: "/branches",
          },
          {
            label: "Career",
            description: "Join our team and create community impact",
            href: "/career",
          },
        ],
        featured: {
          badge: "Since 2007",
          title: "19+ Years of Institutional Service Across 8 Core Sectors",
          href: "/about-us#history",
          imageSrc:
            "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80",
          imageAlt: "RMKS leadership and institutional planning",
        },
      },
    },
    {
      label: "Our Projects",
      href: "/our-project-and-service",
      megaMenu: {
        title: "Our Projects & Services",
        description:
          "Explore our key initiatives across banking support, youth employment, microfinance, education, healthcare, and housing.",
        ctaLabel: "Learn More",
        items: [
          {
            label: "Bank Loan Support & Processing",
            description: "All-bank financing for small to large loans",
            href: "/our-project-and-service/bank-loan-support",
            imageSrc:
              "https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&w=600&q=80",
            imageAlt: "Bank Loan Support & Processing",
          },
          {
            label: "Youth Development Training & Employment",
            description: "Vocational skills & career placement",
            href: "/our-project-and-service/youth-development-training",
            imageSrc:
              "https://images.unsplash.com/photo-1719159381981-1327b22aff9b?auto=format&fit=crop&w=600&q=80",
            imageAlt: "Youth Development Training & Employment",
          },
          {
            label: "Microfinance & Savings Activities",
            description: "Community savings & small enterprise credit",
            href: "/our-project-and-service/microfinance-savings",
            imageSrc:
              "https://images.unsplash.com/photo-1753161618037-e6a8f740fd47?auto=format&fit=crop&w=600&q=80",
            imageAlt: "Microfinance & Savings Activities",
          },
          {
            label: "RMKS School, College & University",
            description: "Comprehensive academic institutions",
            href: "/our-project-and-service/school-college-university",
            imageSrc:
              "https://images.unsplash.com/photo-1758270704763-22072a90d3b6?auto=format&fit=crop&w=600&q=80",
            imageAlt: "RMKS School, College & University",
            disabled: true,
          },
          {
            label: "RMKS Medical College & Hospital",
            description: "Accessible clinical care & health services",
            href: "/our-project-and-service/medical-college-hospital",
            imageSrc:
              "https://images.unsplash.com/photo-1628372095387-017d1099fc19?auto=format&fit=crop&w=600&q=80",
            imageAlt: "RMKS Medical College & Hospital",
            disabled: true,
          },
          {
            label: "Apartment, Flat & Plot / Real Estate",
            description: "Planned modern residential housing",
            href: "/our-project-and-service/real-estate",
            imageSrc:
              "https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&w=600&q=80",
            imageAlt: "Apartment, Flat & Plot / Real Estate",
            disabled: true,
          },
        ],
        featured: {
          badge: "8 Programs",
          title: "View All RMKS Projects & Services",
          href: "/our-project-and-service",
          imageSrc:
            "https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&w=900&q=80",
          imageAlt: "RMKS Projects and Services",
        },
      },
    },
    {
      label: "Finance",
      href: "/finance",
      dropdownItems: [
        {
          label: "Corporate Loan",
          description: "Large commercial, industrial, syndicated & project financing",
          href: "/finance/corporate-loan",
        },
        {
          label: "Personal Loan",
          description: "Unsecured financing for personal & family needs",
          href: "/finance/personal-loan",
        },
        {
          label: "SME Business Loan",
          description: "Growth capital for trading, workshops & SMEs",
          href: "/finance/sme-business-loan",
        },
        {
          label: "Home & Property Loan",
          description: "Long-term apartment, construction & home finance",
          href: "/finance/home-loan",
        },
        {
          label: "Agriculture & Dairy Loan",
          description: "Seasonal crops, dairy, poultry & fisheries credit",
          href: "/finance/agriculture-loan",
        },
        {
          label: "Education Loan",
          description: "Tuition & academic support at home or abroad",
          href: "/finance/education-loan",
        },
        {
          label: "Women Entrepreneur Loan",
          description: "Preferential low-rate credit for women-led businesses",
          href: "/finance/women-entrepreneur-loan",
        },
        {
          label: "Vehicle & Car Loan",
          description: "Auto finance for new, reconditioned & used cars",
          href: "/finance/car-loan",
        },
        {
          label: "Probashi / Migration Loan",
          description: "Safe overseas employment financing with BMET clearance",
          href: "/finance/probashi-migration-loan",
        },
        {
          label: "Medical & Healthcare Loan",
          description: "Priority financing for hospital & surgical expenses",
          href: "/finance/medical-loan",
        },
        {
          label: "Working Capital Loan",
          description: "Revolving CC & OD liquidity for daily operations",
          href: "/finance/working-capital-loan",
        },
      ],
    },
    { label: "JICA Japanese", href: "/jica-japanese" },
    {
      label: "News & Events",
      href: "/news",
      dropdownItems: [
        { label: "News", href: "/news" },
        { label: "Event", href: "/events" },
        { label: "Notice", href: "/notices" },
        { label: "Gallery", href: "/gallery" },
      ],
    },
    { label: "Contact", href: "/contact-us" },
  ],
  hero: {
    badge: "Rupali Manab Kallyan Society",
    titlePrefix: "Empowering Communities.",
    titleHighlight: "Building Better Futures.",
    description:
      "RMKS Rupali Manab Kallyan Society is committed to creating opportunities and contributing to social and economic development through diverse initiatives.",
    primaryCtaLabel: "Explore Our Projects",
    primaryCtaHref: "#projects",
    secondaryCtaLabel: "Contact Us",
    secondaryCtaHref: "#contact",
    highlights: [
      { icon: "account_balance", label: "Financial Inclusion" },
      { icon: "school", label: "Education & Health" },
      { icon: "volunteer_activism", label: "Social Welfare" },
    ],
    mosaic: {
      main: {
        src: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=1080&q=80",
        alt: "RMKS community development and empowerment initiative",
      },
      topRight: {
        src: "https://images.unsplash.com/photo-1758270704763-22072a90d3b6?auto=format&fit=crop&w=900&q=80",
        alt: "RMKS School, College and University students",
      },
      bottomRight: {
        src: "https://images.unsplash.com/photo-1628372095387-017d1099fc19?auto=format&fit=crop&w=900&q=80",
        alt: "RMKS Medical College and Hospital",
      },
    },
  },
  about: {
    eyebrow: "About RMKS",
    title: "Building Financial Strength. Creating Career Opportunities.",
    description:
      "Since 2007, Rupali Manab Kallyan Society (RMKS) has been expanding financial access and economic empowerment across Bangladesh. Through our All Bank Support Services and comprehensive loan advisory, we help individuals, families, SMEs, and large enterprises secure all types of financing—from small personal, agricultural, and housing loans to large-scale commercial and industrial bank loans.\n\nAlongside our banking and financing initiatives, RMKS is committed to youth development through skill-based training, career development, and employment opportunities. By connecting accessible finance with practical skills, we strive to build self-reliant individuals and contribute to a stronger, more prosperous Bangladesh.",
    image: {
      src: "/images/about_us.png",
      alt: "RMKS leadership and social development planning team",
    },
    mission: {
      title: "Our Mission",
      description:
        "To deliver transparent financial, educational, medical, and welfare services that enable families and youth to build self-reliant futures.",
    },
    vision: {
      title: "Our Vision",
      description:
        "A resilient, equitable society where every community has dignified access to economic opportunity, healthcare, and lifelong learning.",
    },
    ctaLabel: "Learn More",
    ctaHref: "/about-us",
  },
  focusAreas: [
    {
      id: "financial-inclusion",
      icon: "account_balance",
      title: "Financial Inclusion",
      description:
        "Structured microfinance, community savings programs, and accessible bank loan support for households and enterprises.",
      accentTone: "primary",
    },
    {
      id: "education-healthcare",
      icon: "school",
      title: "Education & Healthcare",
      description:
        "Dedicated schools, colleges, universities, and medical hospital services delivering essential learning and care.",
      accentTone: "gold",
    },
    {
      id: "social-welfare",
      icon: "volunteer_activism",
      title: "Social Welfare",
      description:
        "Legal assistance for women and children, safe housing development, and community recreation spaces.",
      accentTone: "primary",
    },
    {
      id: "skills-employment",
      icon: "work",
      title: "Skills Development & Employment",
      description:
        "Practical vocational training and career pathways equipping young adults for sustainable employment.",
      accentTone: "gold",
    },
  ],
  partners: [
    { id: 1, name: "Meridian Finance PLC", logoUrl: "/images/partners/clients/client-01.png" },
    { id: 2, name: "Lankan Alliance Finance Limited", logoUrl: "/images/partners/clients/client-02.jpg" },
    { id: 3, name: "Client Partner 3", logoUrl: "/images/partners/clients/client-03.png" },
    { id: 4, name: "Client Partner 4", logoUrl: "/images/partners/clients/client-04.png" },
    { id: 5, name: "City Bank PLC", logoUrl: "/images/partners/clients/client-05.png" },
    { id: 6, name: "Client Partner 6", logoUrl: "/images/partners/clients/client-06.jpeg" },
    { id: 7, name: "Client Partner 7", logoUrl: "/images/partners/clients/client-07.png" },
    { id: 8, name: "Client Partner 8", logoUrl: "/images/partners/clients/client-08.png" },
    { id: 9, name: "Client Partner 9", logoUrl: "/images/partners/clients/client-09.png" },
    { id: 10, name: "Client Partner 10", logoUrl: "/images/partners/clients/client-10.png" },
    { id: 11, name: "Client Partner 11", logoUrl: "/images/partners/clients/client-11.png" },
    { id: 12, name: "Client Partner 12", logoUrl: "/images/partners/clients/client-12.png" },
    { id: 13, name: "Client Partner 13", logoUrl: "/images/partners/clients/client-13.png" },
    { id: 14, name: "Sonali Bank PLC", logoUrl: "/images/partners/banks/sonali-bank.svg" },
    { id: 15, name: "Janata Bank PLC", logoUrl: "/images/partners/banks/janata-bank.svg" },
    { id: 16, name: "Agrani Bank PLC", logoUrl: "/images/partners/banks/agrani-bank.svg" },
    { id: 17, name: "Rupali Bank PLC", logoUrl: "/images/partners/banks/rupali-bank.svg" },
    { id: 18, name: "Dutch-Bangla Bank PLC", logoUrl: "/images/partners/banks/dbbl.svg" },
    { id: 19, name: "BRAC Bank PLC", logoUrl: "/images/partners/banks/brac-bank.svg" },
    { id: 20, name: "Eastern Bank PLC", logoUrl: "/images/partners/banks/ebl.svg" },
    { id: 21, name: "Prime Bank PLC", logoUrl: "/images/partners/banks/prime-bank.svg" },
    { id: 22, name: "Pubali Bank PLC", logoUrl: "/images/partners/banks/pubali-bank.svg" },
    { id: 23, name: "Islami Bank Bangladesh PLC", logoUrl: "/images/partners/banks/islami-bank.svg" },
    { id: 24, name: "United Commercial Bank PLC", logoUrl: "/images/partners/banks/ucb.svg" },
    { id: 25, name: "Mutual Trust Bank PLC", logoUrl: "/images/partners/banks/mtb.svg" },
    { id: 26, name: "Bank Asia PLC", logoUrl: "/images/partners/banks/bank-asia.svg" },
    { id: 27, name: "Trust Bank PLC", logoUrl: "/images/partners/banks/trust-bank.svg" },
    { id: 28, name: "Southeast Bank PLC", logoUrl: "/images/partners/banks/southeast-bank.svg" },
    { id: 29, name: "Dhaka Bank PLC", logoUrl: "/images/partners/banks/dhaka-bank.svg" },
    { id: 30, name: "Mercantile Bank PLC", logoUrl: "/images/partners/banks/mercantile-bank.svg" },
    { id: 31, name: "Jamuna Bank PLC", logoUrl: "/images/partners/banks/jamuna-bank.svg" },
    { id: 32, name: "NCC Bank PLC", logoUrl: "/images/partners/banks/ncc-bank.svg" },
    { id: 33, name: "ONE Bank PLC", logoUrl: "/images/partners/banks/one-bank.svg" },
    { id: 34, name: "Shahjalal Islami Bank PLC", logoUrl: "/images/partners/banks/sjibl.svg" },
    { id: 35, name: "Al-Arafah Islami Bank PLC", logoUrl: "/images/partners/banks/aibl.svg" },
    { id: 36, name: "Standard Bank PLC", logoUrl: "/images/partners/banks/standard-bank.svg" },
    { id: 37, name: "Premier Bank PLC", logoUrl: "/images/partners/banks/premier-bank.svg" },
    { id: 38, name: "IFIC Bank PLC", logoUrl: "/images/partners/banks/ific-bank.svg" },
    { id: 39, name: "AB Bank PLC", logoUrl: "/images/partners/banks/ab-bank.svg" },
    { id: 40, name: "Midland Bank PLC", logoUrl: "/images/partners/banks/midland-bank.svg" },
    { id: 41, name: "NRB Bank PLC", logoUrl: "/images/partners/banks/nrb-bank.svg" },
    { id: 42, name: "Modhumoti Bank PLC", logoUrl: "/images/partners/banks/modhumoti-bank.svg" },
    { id: 43, name: "Bangladesh Krishi Bank", logoUrl: "/images/partners/banks/krishi-bank.svg" },
  ],
  projects: [
    {
      id: 1,
      slug: "microfinance-savings",
      title: "Microfinance & Savings Activities",
      bengaliTitle: "ক্ষুদ্র ঋণ ও সঞ্চয় কার্যক্রম",
      description:
        "Community-based savings programs and responsible micro-credit supporting local entrepreneurs and household stability.",
      image: {
        src: "/images/projects/project_1_microfinance_savings_svg.svg",
        alt: "Small business entrepreneur supported by microfinance",
      },
      href: "#contact",
      featured: true,
    },
    {
      id: 2,
      slug: "school-college-university",
      title: "RMKS School, College & University",
      bengaliTitle: "শিক্ষা কার্যক্রম",
      description:
        "Comprehensive academic institutions fostering foundational schooling, higher secondary studies, and university education.",
      image: {
        src: "/images/projects/project_2_school_college_university_svg.svg",
        alt: "RMKS School, College and University lecture hall",
      },
      href: "#contact",
      featured: true,
    },
    {
      id: 3,
      slug: "medical-college-hospital",
      title: "RMKS Medical College & Hospital",
      bengaliTitle: "চিকিৎসা ও স্বাস্থ্যসেবা",
      description:
        "Accessible clinical care, medical training, and community health services focused on patient well-being.",
      image: {
        src: "/images/projects/project_3_medical_college_hospital_svg.svg",
        alt: "RMKS Medical College and Hospital clinical care",
      },
      href: "#contact",
    },
    {
      id: 4,
      slug: "park-and-resort",
      title: "RMKS Park & Resort",
      bengaliTitle: "পার্ক ও রিসোর্ট",
      description:
        "Green recreational parks and hospitality facilities designed for family leisure, community events, and eco-tourism.",
      image: {
        src: "/images/projects/project_4_park_resort_svg.svg",
        alt: "RMKS Park and Resort lush green garden path",
      },
      href: "#contact",
    },
    {
      id: 5,
      slug: "real-estate",
      title: "Apartment, Flat & Plot / Real Estate",
      bengaliTitle: "আবাসন ও রিয়েল এস্টেট",
      description:
        "Planned residential apartments, flats, and land plots offering secure, modern housing options for families.",
      image: {
        src: "/images/projects/project_5_real_estate_housing_svg.svg",
        alt: "Modern residential apartment building",
      },
      href: "#contact",
    },
    {
      id: 6,
      slug: "bank-loan-support",
      title: "Bank Loan Support & Processing",
      bengaliTitle: "ব্যাংক লোন সাপোর্ট ও প্রসেসিং",
      description:
        "All-bank advisory, project profiling, and documentation support for small, SME, and large-scale commercial, industrial, and personal loans.",
      image: {
        src: "/images/projects/project_6_bank_loan_support_svg.svg",
        alt: "Financial advisor reviewing bank loan support",
      },
      href: "#contact",
    },
    {
      id: 7,
      slug: "women-child-legal-aid",
      title: "Women & Child Legal Assistance",
      bengaliTitle: "নারী ও শিশু নির্যাতন আইন সহায়তা",
      description:
        "Dedicated legal counsel, rights advocacy, and protective support services safeguarding women and children.",
      image: {
        src: "/images/projects/project_7_women_child_legal_aid_svg.svg",
        alt: "Legal justice and rights advocacy for women and children",
      },
      href: "#contact",
    },
    {
      id: 8,
      slug: "youth-development-training",
      title: "Youth Development Training & Employment",
      bengaliTitle: "যুব উন্নয়ন প্রশিক্ষণ ও কর্মসংস্থান",
      description:
        "Vocational skill workshops, digital literacy, and job placement support empowering young adults for meaningful careers.",
      image: {
        src: "/images/projects/project_8_youth_development_training_svg.svg",
        alt: "Youth students working at computers in training lab",
      },
      href: "#contact",
    },
    {
      id: 9,
      slug: "covid-19-emergency-response",
      title: "COVID-19 Emergency Relief & Healthcare Support",
      bengaliTitle: "কোভিড-১৯ জরুরি সেবা ও ত্রাণ কার্যক্রম",
      description:
        "Completed pandemic response delivering emergency food relief, protective hygiene kits, and community health support, earning official recognition and certification.",
      image: {
        src: "/images/projects/covid_banner.png",
        alt: "RMKS COVID-19 emergency relief and community healthcare support",
      },
      href: "#contact",
    },
  ],
  whyRmks: [
    {
      id: 1,
      icon: "diversity_3",
      title: "Community-Focused Initiatives",
      description:
        "Programs shaped around real local needs in education, health, and livelihoods.",
    },
    {
      id: 2,
      icon: "hub",
      title: "Diverse Development Programs",
      description:
        "Integrated initiatives spanning microfinance, healthcare, housing, and legal aid.",
    },
    {
      id: 3,
      icon: "verified",
      title: "Professional Service Approach",
      description:
        "Transparent processes, qualified teams, and responsive guidance for every member.",
    },
    {
      id: 4,
      icon: "shield_with_heart",
      title: "Commitment to Social Welfare",
      description:
        "Dedicated protection and empowerment for women, children, and underserved families.",
    },
    {
      id: 5,
      icon: "eco",
      title: "Sustainable Development Vision",
      description:
        "Long-term institutional investments in skills, education, and infrastructure that endure across generations.",
      accentTone: "gold",
      wide: true,
    },
  ],
  impact: [
    {
      id: 1,
      value: "25+",
      label: "Projects",
      description: "Multi-sector initiatives across Bangladesh",
    },
    {
      id: 2,
      value: "15,000+",
      label: "Beneficiaries",
      description: "Individuals & families empowered",
    },
    {
      id: 3,
      value: "40+",
      label: "Training Programs",
      description: "Skill, IT & JICA language courses",
    },
    {
      id: 4,
      value: "15+",
      label: "Years of Experience",
      description: "Trusted community service since 2007",
    },
  ],
  gallery: {
    eyebrow: "Field Activities",
    title: "Gallery & Community Activities",
    description:
      "Moments from our educational campuses, health outreach camps, and skill development initiatives.",
    featured: {
      src: "/images/news/community-medical-camp.jpg",
      alt: "RMKS community medical outreach camp",
    },
    grid: [
      {
        src: "/images/news/rural-scholarship-awards.jpg",
        alt: "RMKS educational program students",
      },
      {
        src: "/images/news/youth-digital-skills.jpg",
        alt: "Youth vocational training workshop",
      },
      {
        src: "/images/news/bank-loan-advisory.jpg",
        alt: "Microfinance community outreach",
      },
      {
        src: "/images/news/eco-housing-park.jpg",
        alt: "RMKS Park and Resort grounds",
      },
    ],
  },
  news: [
    {
      id: 1,
      slug: "youth-technical-digital-skills-workshop",
      category: "Skills & Youth",
      categoryTone: "gold",
      publishedAt: "December 2026",
      title: "Youth Technical & Digital Skills Workshop",
      excerpt:
        "New training cohorts open for young adults seeking practical vocational certification and career placement guidance.",
      image: {
        src: "/images/news/youth-digital-skills.jpg",
        alt: "Vocational training seminar",
      },
      href: "#contact",
    },
    {
      id: 2,
      slug: "community-medical-outreach-screening",
      category: "Healthcare",
      categoryTone: "primary",
      publishedAt: "November 2026",
      title: "Community Medical Outreach & Screening",
      excerpt:
        "RMKS Medical College & Hospital specialists conducted primary health checkups and consultations for local families.",
      image: {
        src: "/images/news/community-medical-camp.jpg",
        alt: "Community health screening camp",
      },
      href: "#contact",
    },
    {
      id: 3,
      slug: "women-child-legal-support-clinic",
      category: "Legal Aid",
      categoryTone: "gold",
      publishedAt: "October 2026",
      title: "Women & Child Legal Support Clinic",
      excerpt:
        "Expanded advisory hours and community awareness sessions to strengthen access to legal protection and counseling.",
      image: {
        src: "/images/news/women-legal-aid-clinic.jpg",
        alt: "Women and child legal awareness seminar",
      },
      href: "#contact",
    },
  ],
};
