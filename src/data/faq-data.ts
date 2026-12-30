export type FaqCategoryId = "all" | "loans" | "language" | "projects";

export interface FaqCategory {
  id: FaqCategoryId;
  label: string;
}

export interface FaqItem {
  id: string;
  category: Exclude<FaqCategoryId, "all">;
  question: string;
  answer: string;
}

export interface FaqPageContent {
  heroTitle: string;
  heroSubtitle: string;
  categories: FaqCategory[];
  items: FaqItem[];
  ctaTitle: string;
  ctaSubtitle: string;
  ctaButton: string;
}

export const faqContentEn: FaqPageContent = {
  heroTitle: "Frequently Asked Questions",
  heroSubtitle:
    "Clear answers about RMKS small loans, Japanese language training, healthcare, and community programs.",
  categories: [
    { id: "all", label: "All Questions" },
    { id: "loans", label: "Loans & Finance" },
    { id: "language", label: "Language & JICA" },
    { id: "projects", label: "Other Projects" },
  ],
  items: [
    {
      id: "loan-amount",
      category: "loans",
      question: "How much loan can I get from RMKS?",
      answer:
        "First-time members can apply for ৳15,000 to ৳50,000. After successful repayment, enterprise loans scale up to ৳3,00,000 based on your business needs.",
    },
    {
      id: "collateral-required",
      category: "loans",
      question: "Do I need land papers or collateral to apply?",
      answer:
        "No land deeds or heavy collateral are required for standard RMKS microfinance loans. Applications are verified through local group membership, valid NID, and a simple household or business assessment.",
    },
    {
      id: "loan-approval-time",
      category: "loans",
      question: "How long does loan approval and savings withdrawal take?",
      answer:
        "Loan applications are typically reviewed and disbursed within 45 to 60 working days after document verification. Voluntary savings withdrawals are processed within 24 to 48 hours at your local branch.",
    },
    {
      id: "jica-eligibility",
      category: "language",
      question: "Who can join the RMKS + JICA Japanese Language program?",
      answer:
        "Motivated youth and job seekers aged 18 to 32 who have completed at least SSC or HSC (or equivalent) and are interested in career opportunities in Japan can apply for the RMKS-JICA Japanese Language & Skills program.",
    },
    {
      id: "japan-job-placement",
      category: "language",
      question: "Does RMKS help with Japan job placement after training?",
      answer:
        "Yes. Alongside N5 and N4 Japanese language and cultural orientation, RMKS guides qualified graduates through SSW/TITP interview preparation, documentation, and ethical placement pathways with partner organizations.",
    },
    {
      id: "healthcare-camps",
      category: "projects",
      question: "How can families access RMKS healthcare and medical camps?",
      answer:
        "RMKS members and local community families can visit our scheduled mobile medical camps and partner clinics for primary consultations, maternal health checkups, and subsidized diagnostics. Branch offices announce upcoming camp dates in advance.",
    },
    {
      id: "other-support-programs",
      category: "projects",
      question: "What other support programs does RMKS run?",
      answer:
        "Beyond microfinance and Japanese language training, RMKS operates community legal aid clinics, primary and adult literacy centers, disaster relief and winter assistance, clean water and sanitation initiatives, and agricultural advisory support.",
    },
  ],
  ctaTitle: "Still have a question?",
  ctaSubtitle: "Call +880 1XXX-XXXXXX (Sat-Thu, 9 AM - 5 PM)",
  ctaButton: "Contact Branch",
};

export const faqContentBn: FaqPageContent = {
  heroTitle: "সচরাচর জিজ্ঞাসিত প্রশ্নাবলী",
  heroSubtitle:
    "আরএমকেএস-এর ক্ষুদ্রঋণ, জাপানি ভাষা প্রশিক্ষণ, স্বাস্থ্যসেবা এবং সামাজিক উন্নয়ন কর্মসূচি সম্পর্কে স্পষ্ট উত্তর।",
  categories: [
    { id: "all", label: "সকল প্রশ্ন" },
    { id: "loans", label: "ঋণ ও অর্থায়ন" },
    { id: "language", label: "ভাষা ও জাইকা" },
    { id: "projects", label: "অন্যান্য প্রকল্প" },
  ],
  items: [
    {
      id: "loan-amount",
      category: "loans",
      question: "আরএমকেএস থেকে আমি কত টাকা ঋণ পেতে পারি?",
      answer:
        "প্রথমবার সদস্যরা ৳১৫,০০০ থেকে ৳৫০,০০০ পর্যন্ত ঋণের জন্য আবেদন করতে পারেন। নিয়মিত কিস্তি পরিশোধের পর আপনার ব্যবসার প্রয়োজন অনুযায়ী উদ্যোগ ঋণ ৳৩,০০,০০০ পর্যন্ত বৃদ্ধি করা হয়।",
    },
    {
      id: "collateral-required",
      category: "loans",
      question: "আবেদনের জন্য কি জমির কাগজ বা জামানত প্রয়োজন?",
      answer:
        "সাধারণ আরএমকেএস ক্ষুদ্রঋণের জন্য জমির দলিল বা বড় জামানতের প্রয়োজন হয় না। স্থানীয় দলীয় সদস্যপদ, বৈধ এনআইডি এবং সহজ পারিবারিক বা ব্যবসায়িক মূল্যায়নের মাধ্যমে আবেদন যাচাই করা হয়।",
    },
    {
      id: "loan-approval-time",
      category: "loans",
      question: "ঋণ অনুমোদন ও সঞ্চয় উত্তোলনে কত সময় লাগে?",
      answer:
        "কাগজপত্র যাচাইয়ের পর সাধারণত ৪৫ থেকে ৬০ কর্মদিবসের মধ্যে ঋণ অনুমোদন ও বিতরণ করা হয়। ঐচ্ছিক সঞ্চয় উত্তোলন আপনার স্থানীয় শাখায় ২৪ থেকে ৪৮ ঘণ্টার মধ্যে সম্পন্ন হয়।",
    },
    {
      id: "jica-eligibility",
      category: "language",
      question: "আরএমকেএস + জাইকা জাপানি ভাষা প্রশিক্ষণ কর্মসূচিতে কারা অংশগ্রহণ করতে পারবেন?",
      answer:
        "১৮ থেকে ৩২ বছর বয়সী আগ্রহী তরুণ ও চাকরিপ্রার্থী, যারা ন্যূনতম এসএসসি বা এইচএসসি (বা সমমান) সম্পন্ন করেছেন এবং জাপানে কর্মসংস্থানের সুযোগ নিতে চান, তারা আরএমকেএস-জাইকা জাপানি ভাষা ও দক্ষতা উন্নয়ন কর্মসূচিতে আবেদন করতে পারবেন।",
    },
    {
      id: "japan-job-placement",
      category: "language",
      question: "প্রশিক্ষণের পর জাপানে কর্মসংস্থানে আরএমকেএস কি সহায়তা করে?",
      answer:
        "হ্যাঁ। N5 ও N4 জাপানি ভাষা ও সাংস্কৃতিক প্রশিক্ষণের পাশাপাশি আরএমকেএস যোগ্য শিক্ষার্থীদের এসএসডব্লিউ/টিআইটিপি সাক্ষাৎকার প্রস্তুতি, কাগজপত্র যাচাই এবং অংশীদার প্রতিষ্ঠানের মাধ্যমে স্বচ্ছ কর্মসংস্থান প্রক্রিয়ায় সহায়তা করে।",
    },
    {
      id: "healthcare-camps",
      category: "projects",
      question: "পরিবারগুলো কীভাবে আরএমকেএস-এর স্বাস্থ্যসেবা ও মেডিকেল ক্যাম্পের সুবিধা পেতে পারে?",
      answer:
        "আরএমকেএস সদস্য এবং স্থানীয় পরিবারের সদস্যরা আমাদের নির্ধারিত ভ্রাম্যমাণ মেডিকেল ক্যাম্প ও অংশীদার ক্লিনিকে প্রাথমিক চিকিৎসা পরামর্শ, মাতৃস্বাস্থ্য পরীক্ষা এবং স্বল্পমূল্যে রোগ নির্ণয় সেবা নিতে পারেন। শাখা অফিস থেকে আসন্ন ক্যাম্পের তারিখ আগে থেকেই জানিয়ে দেওয়া হয়।",
    },
    {
      id: "other-support-programs",
      category: "projects",
      question: "আরএমকেএস আর কী কী সহায়তা কর্মসূচি পরিচালনা করে?",
      answer:
        "ক্ষুদ্রঋণ ও জাপানি ভাষা প্রশিক্ষণের পাশাপাশি আরএমকেএস কমিউনিটি আইনি সহায়তা ক্লিনিক, প্রাথমিক ও বয়স্ক শিক্ষা কেন্দ্র, দুর্যোগ ও শীতকালীন ত্রাণ সহায়তা, বিশুদ্ধ পানি ও স্যানিটেশন উদ্যোগ এবং কৃষি পরামর্শ সেবা পরিচালনা করে।",
    },
  ],
  ctaTitle: "আরও কোনো প্রশ্ন আছে?",
  ctaSubtitle: "কল করুন +880 1XXX-XXXXXX (শনি–বৃহঃ, সকাল ৯টা – বিকাল ৫টা)",
  ctaButton: "শাখায় যোগাযোগ করুন",
};
