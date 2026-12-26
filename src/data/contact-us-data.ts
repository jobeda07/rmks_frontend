export interface SupportDeskItem {
  id: string;
  label: string;
  extension: string;
  topicValue: string;
}

export interface ContactUsContent {
  hero: {
    eyebrow: string;
    titlePrefix: string;
    titleHighlight: string;
    description: string;
  };
  directContact: {
    eyebrow: string;
    title: string;
    addressLabel: string;
    corporateAddressLabel: string;
    phoneLabel: string;
    emailLabel: string;
    hoursLabel: string;
    hoursValue: string;
  };
  supportDesks: {
    title: string;
    items: SupportDeskItem[];
  };
  form: {
    eyebrow: string;
    title: string;
    subtitle: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    fullNameError: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    emailError: string;
    topicLabel: string;
    topics: string[];
    messageLabel: string;
    messagePlaceholder: string;
    messageError: string;
    submitLabel: string;
    submittingLabel: string;
    confidentialNote: string;
  };
  networkBanner: {
    title: string;
    descriptionSuffix: string;
    ctaLabel: string;
    ctaHref: string;
  };
}

export const contactUsContentEn: ContactUsContent = {
  hero: {
    eyebrow: "Contact & Coordination",
    titlePrefix: "Connect With",
    titleHighlight: "RMKS",
    description:
      "Reach our head office or program coordination desks for institutional inquiries, community services, admissions, and partnership opportunities.",
  },
  directContact: {
    eyebrow: "Head Office",
    title: "Direct Contact Details",
    addressLabel: "Head Office Address",
    corporateAddressLabel: "Corporate Office Address",
    phoneLabel: "Phone / Helpline",
    emailLabel: "Official Email",
    hoursLabel: "Office Hours",
    hoursValue: "Sunday – Thursday · 9:00 AM – 5:00 PM",
  },
  supportDesks: {
    title: "Program Support Desks",
    items: [
      {
        id: "microfinance",
        label: "Microfinance & Bank Loan Advisory",
        extension: "Ext. 101",
        topicValue: "Microfinance & Bank Loan Advisory",
      },
      {
        id: "admissions",
        label: "School, College & Medical Admissions",
        extension: "Ext. 102",
        topicValue: "School, College & Medical Admissions",
      },
      {
        id: "real-estate",
        label: "Real Estate & Park Resort Bookings",
        extension: "Ext. 103",
        topicValue: "Real Estate & Park Resort Bookings",
      },
      {
        id: "legal-aid",
        label: "Women & Child Legal Aid & Youth Skills",
        extension: "Ext. 104",
        topicValue: "Women & Child Legal Aid & Youth Skills",
      },
    ],
  },
  form: {
    eyebrow: "Send an Inquiry",
    title: "Write to Us",
    subtitle:
      "Complete the form below and our coordination desk will respond within one business day.",
    fullNameLabel: "Full Name",
    fullNamePlaceholder: "Enter your full name",
    fullNameError: "Please enter your full name.",
    phoneLabel: "Phone Number",
    phonePlaceholder: "+880 1XXX-XXXXXX",
    emailLabel: "Email Address",
    emailPlaceholder: "you@example.com",
    emailError: "Enter an email address in the format you@example.com.",
    topicLabel: "Program / Inquiry Topic",
    topics: [
      "General Institutional Inquiry",
      "Microfinance & Bank Loan Advisory",
      "School, College & Medical Admissions",
      "Real Estate & Park Resort Bookings",
      "Women & Child Legal Aid & Youth Skills",
      "Partnership & CSR Collaboration",
    ],
    messageLabel: "Message",
    messagePlaceholder: "How can RMKS assist you?",
    messageError: "Please enter a brief message describing your inquiry.",
    submitLabel: "Send Message",
    submittingLabel: "Sending...",
    confidentialNote: "Your details remain strictly confidential.",
  },
  networkBanner: {
    title: "Head Office & Regional Service Network",
    descriptionSuffix:
      "— Coordinating field branches, academic campuses, healthcare units, and legal aid clinics nationwide.",
    ctaLabel: "Explore Our Projects",
    ctaHref: "/#projects",
  },
};

export const contactUsContentBn: ContactUsContent = {
  hero: {
    eyebrow: "যোগাযোগ ও সমন্বয়",
    titlePrefix: "যোগাযোগ করুন",
    titleHighlight: "RMKS-এর সাথে",
    description:
      "প্রাতিষ্ঠানিক তথ্য, কমিউনিটি সেবা, ভর্তি ও অংশীদারিত্ব সংক্রান্ত যেকোনো প্রয়োজনে আমাদের প্রধান কার্যালয় বা প্রোগ্রাম সহায়তা ডেস্কে যোগাযোগ করুন।",
  },
  directContact: {
    eyebrow: "প্রধান কার্যালয়",
    title: "সরাসরি যোগাযোগের তথ্য",
    addressLabel: "প্রধান কার্যালয়ের ঠিকানা",
    corporateAddressLabel: "কর্পোরেট অফিসের ঠিকানা",
    phoneLabel: "ফোন / হেল্পলাইন",
    emailLabel: "অফিসিয়াল ইমেইল",
    hoursLabel: "অফিস সময়",
    hoursValue: "রবিবার – বৃহস্পতিবার · সকাল ৯:০০ – বিকাল ৫:০০",
  },
  supportDesks: {
    title: "প্রোগ্রাম সহায়তা ডেস্ক",
    items: [
      {
        id: "microfinance",
        label: "ক্ষুদ্রঋণ ও ব্যাংক লোন পরামর্শ",
        extension: "এক্সটেনশন ১০১",
        topicValue: "ক্ষুদ্রঋণ ও ব্যাংক লোন পরামর্শ",
      },
      {
        id: "admissions",
        label: "স্কুল, কলেজ ও মেডিকেল ভর্তি",
        extension: "এক্সটেনশন ১০২",
        topicValue: "স্কুল, কলেজ ও মেডিকেল ভর্তি",
      },
      {
        id: "real-estate",
        label: "রিয়েল এস্টেট ও পার্ক রিসোর্ট বুকিং",
        extension: "এক্সটেনশন ১০৩",
        topicValue: "রিয়েল এস্টেট ও পার্ক রিসোর্ট বুকিং",
      },
      {
        id: "legal-aid",
        label: "নারী ও শিশু আইনি সহায়তা ও যুব দক্ষতা",
        extension: "এক্সটেনশন ১০৪",
        topicValue: "নারী ও শিশু আইনি সহায়তা ও যুব দক্ষতা",
      },
    ],
  },
  form: {
    eyebrow: "বার্তা পাঠান",
    title: "আমাদের লিখুন",
    subtitle:
      "নিচের ফর্মটি পূরণ করুন; আমাদের সমন্বয় ডেস্ক এক কর্মদিবসের মধ্যে আপনার সাথে যোগাযোগ করবে।",
    fullNameLabel: "পূর্ণ নাম",
    fullNamePlaceholder: "আপনার পূর্ণ নাম লিখুন",
    fullNameError: "অনুগ্রহ করে আপনার পূর্ণ নাম লিখুন।",
    phoneLabel: "ফোন নম্বর",
    phonePlaceholder: "+৮৮০ ১XXX-XXXXXX",
    emailLabel: "ইমেইল ঠিকানা",
    emailPlaceholder: "you@example.com",
    emailError: "সঠিক ফরম্যাটে ইমেইল ঠিকানা লিখুন (যেমন: you@example.com)।",
    topicLabel: "প্রোগ্রাম / অনুসন্ধানের বিষয়",
    topics: [
      "সাধারণ প্রাতিষ্ঠানিক অনুসন্ধান",
      "ক্ষুদ্রঋণ ও ব্যাংক লোন পরামর্শ",
      "স্কুল, কলেজ ও মেডিকেল ভর্তি",
      "রিয়েল এস্টেট ও পার্ক রিসোর্ট বুকিং",
      "নারী ও শিশু আইনি সহায়তা ও যুব দক্ষতা",
      "অংশীদারিত্ব ও সিএসআর সহযোগিতা",
    ],
    messageLabel: "বার্তা",
    messagePlaceholder: "RMKS আপনাকে কীভাবে সহায়তা করতে পারে?",
    messageError: "অনুগ্রহ করে আপনার অনুসন্ধান সম্পর্কে সংক্ষেপে লিখুন।",
    submitLabel: "বার্তা পাঠান",
    submittingLabel: "পাঠানো হচ্ছে...",
    confidentialNote: "আপনার প্রদত্ত তথ্য সম্পূর্ণ গোপন রাখা হবে।",
  },
  networkBanner: {
    title: "প্রধান কার্যালয় ও আঞ্চলিক সেবা নেটওয়ার্ক",
    descriptionSuffix:
      "— দেশব্যাপী আঞ্চলিক শাখা, শিক্ষাপ্রতিষ্ঠান, স্বাস্থ্যসেবা ইউনিট ও আইনি সহায়তা ক্লিনিক সমন্বয় করছে।",
    ctaLabel: "আমাদের প্রকল্পসমূহ দেখুন",
    ctaHref: "/#projects",
  },
};
