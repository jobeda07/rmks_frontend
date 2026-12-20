export interface JicaHighlight {
  icon: "users" | "voice" | "book";
  title: string;
  description: string;
}

export interface LearningStep {
  step: string;
  title: string;
  description: string;
}

export interface JapanJobSector {
  icon: "engineering" | "factory" | "agriculture" | "packaging" | "construction";
  title: string;
  description: string;
}

export interface GalleryStory {
  badge: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

export interface JicaJapaneseContent {
  hero: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    partnershipLabel: string;
    heroImage: {
      src: string;
      alt: string;
    };
  };
  highlights: JicaHighlight[];
  learningPath: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: LearningStep[];
  };
  jobSectors: {
    eyebrow: string;
    title: string;
    description: string;
    ctaLabel: string;
    items: JapanJobSector[];
  };
  gallery: {
    eyebrow: string;
    title: string;
    description: string;
    ctaLabel: string;
    stories: GalleryStory[];
  };
  applicationForm: {
    eyebrow: string;
    title: string;
    subtitle: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    fullNameError: string;
    mobileLabel: string;
    mobilePlaceholder: string;
    mobileError: string;
    genderLabel: string;
    genderOptions: { value: string; label: string }[];
    jobInterestLabel: string;
    jobOptions: string[];
    callbackNote: string;
    submitLabel: string;
    submittingLabel: string;
    successMessage: string;
  };
}

export const jicaJapaneseContentEn: JicaJapaneseContent = {
  hero: {
    badge: "Admissions Open · Men & Women",
    titleLine1: "Learn Japanese Language.",
    titleLine2: "Build Your Future in Japan.",
    description:
      "Open to both men and women. At the RMKS × JICA Japanese Language Center, we teach you Japanese step by step from zero, help you pass your skill test, and guide you toward safe jobs in Japan.",
    primaryCta: "Apply Now",
    secondaryCta: "See What You Learn",
    partnershipLabel: "Official Partnership · RMKS × JICA",
    heroImage: {
      src: "https://lh3.googleusercontent.com/aida/ALJJyrAZoh1UeBNrNW2or9HRlQS59kGZokAfmjFiKywUqxtWueIn03PiUbNhUJFOINvrkcKnM6Ssra3S6OyrOXUnpZn5u5kgZjydFVKJcdhM_ho8GZueGNEkO6mWCp7rL_6Cko6roSv_DuyQtxSyuUNPIeUvn6fg8vlklOupbgWaZukcFxNbBY7FFkLqU-UcXvsxkciDVsZVFTRyATHkhCBLLtH1bE6OJoZlBzZzrvi4NkV0LIoUQdI_oxXnJz-ZZBKTJw",
      alt: "Both male and female Bangladeshi students learning Japanese together at RMKS and JICA classroom",
    },
  },
  highlights: [
    {
      icon: "users",
      title: "For Both Men & Women",
      description:
        "Our classrooms are safe, respectful, and welcoming for both male and female students from any part of Bangladesh.",
    },
    {
      icon: "voice",
      title: "Easy Step-by-Step Teaching",
      description:
        "You do not need to know Japanese before joining. Friendly teachers help you read, write, and speak in simple daily lessons.",
    },
    {
      icon: "book",
      title: "Free Books & Test Help",
      description:
        "We provide free learning books, special practice for your skill test, and a free certificate when you finish your course.",
    },
  ],
  learningPath: {
    eyebrow: "Simple Learning Path",
    title: "What You Will Learn Here",
    subtitle:
      "Everything is taught in plain, practical steps so every student—male or female—can understand and succeed.",
    steps: [
      {
        step: "1",
        title: "Japanese Language Training",
        description:
          "Learn how to speak, listen, read, and write everyday Japanese for JLPT and JFT-Basic exams.",
      },
      {
        step: "2",
        title: "Skill Test Preparation",
        description:
          "Practice real exam questions and hands-on tasks so you feel confident on test day.",
      },
      {
        step: "3",
        title: "Hospitality & Work Manners",
        description:
          "Learn Japanese workplace rules, polite greetings, teamwork, and safety habits for daily life in Japan.",
      },
      {
        step: "4",
        title: "Job & Visa Guidance",
        description:
          "Get clear step-by-step help with SSW / JFT visa paperwork, interviews, and settling into your new job.",
      },
    ],
  },
  jobSectors: {
    eyebrow: "Safe Work Opportunities · SSW / JFT Visa",
    title: "Jobs You Can Apply For in Japan",
    description:
      "After finishing your Japanese language and skill training, both men and women can apply for legal, respected jobs in these areas:",
    ctaLabel: "Apply for Training",
    items: [
      {
        icon: "engineering",
        title: "General Worker",
        description: "Daily workplace support and team tasks.",
      },
      {
        icon: "factory",
        title: "Factory Worker",
        description: "Clean modern factories and product assembly.",
      },
      {
        icon: "agriculture",
        title: "Agriculture",
        description: "Greenhouse farming, planting, and harvesting.",
      },
      {
        icon: "packaging",
        title: "Packaging",
        description: "Sorting, packing, and checking food or goods.",
      },
      {
        icon: "construction",
        title: "Construction",
        description: "Building support and trained site work.",
      },
    ],
  },
  gallery: {
    eyebrow: "Real Stories · Photo Gallery",
    title: "Our Students Now Working in Japan",
    description:
      "See men and women who learned Japanese at RMKS × JICA and are now working safely in Japan.",
    ctaLabel: "Join the Next Batch",
    stories: [
      {
        badge: "Factory & Technical Work",
        title: "Working in Japanese Factories",
        description:
          "Graduates using their Japanese language and skill training in clean, modern workshops.",
        imageSrc:
          "https://lh3.googleusercontent.com/aida/ALJJyrCR2bjc5ehuTuLSozz1VNcmaJpbCA-I84RdblcB619EggR1Wnsv-NLPliHQoRHxFJ5nUnFNowSQQpwf4YSSCU1L8jFIpmVtAwlR5IigM01OUJFRGALWOayGkPspd4bOVznjFt0c7RZ7dcIICKKxb_p4k7Nrigkq3jVgLmK4vsLr7As0ox-yneyq0gnICIbjvmB4caGso5BGI5tpAgVvmaHL9zimsK4DMTQoROCjjODMDyxW86xEQaVjHF-NCj2G8enmYHU",
        imageAlt: "RMKS × JICA graduates working in a Japanese factory",
      },
      {
        badge: "Caregiving & Hospitality",
        title: "Women Serving with Confidence",
        description:
          "Female trainees from Bangladesh supporting families and community centers across Japan.",
        imageSrc:
          "https://lh3.googleusercontent.com/aida/ALJJyrDrH9Fq6eK2qb6fRWw0dllwH-zNCpls-B01R1Dm5FbAevD9zbZMzZ3hOwUJi0IhN9mJG_e0X-eGKMiQjT3n5q0i8ewH7XGXt6mspeXmswxOexEVSMqGLu1Q8kWNOyyV2zVJXDZzKevEkBUnJI2vNO4kAtg6ZAV4ClvJEu4TD9qaIWwypwHfCEIOKcIxAH3Z4Z-3_umrZF16wlSl64a0RCHw0ffTcldIYB9evzgzmNG2xwnFYIg_DPTpzuRzbphI3XrV3jlAuQ4R",
        imageAlt:
          "Bangladeshi women trained at RMKS × JICA working in Japanese hospitality and caregiving",
      },
      {
        badge: "Greenhouse Agriculture",
        title: "Safe & Modern Farm Jobs",
        description:
          "Men and women working together in modern Japanese greenhouse farms after training here.",
        imageSrc:
          "https://lh3.googleusercontent.com/aida/ALJJyrDb0iDK5OjCpXwKjSBxiRZZdSZuCzfb2bCZ0SIQbQgvKytL95LW00kAJY7vAxonvh5I31Hkd6eI-TvepnBoGbVsfXm6SGkMz5XQ5Ucqrhl-fFuYifJ9l0MkjrCRPpzr1hQaOThHaEHksw5K02LSAq6cyTTZuOhAKw2bJSyi8sh4A6XIj7LPoys7FPhgU6GaGFyG0hZmA_3m3MRV7sCgkdAL-4yJ3pAVWJLM1E4RvgpG9QFBDRQNF-6G76kVvNrAew",
        imageAlt:
          "RMKS × JICA male and female graduates working in Japanese greenhouse agriculture",
      },
    ],
  },
  applicationForm: {
    eyebrow: "Easy Application",
    title: "Apply to Join the Next Class",
    subtitle:
      "Fill in your name and phone number below. Our team will call you and explain everything in simple steps.",
    fullNameLabel: "Your Full Name",
    fullNamePlaceholder: "Enter your full name",
    fullNameError: "Please enter your full name.",
    mobileLabel: "Your Mobile Number",
    mobilePlaceholder: "+880 1XXX-XXXXXX",
    mobileError: "Please enter your mobile number.",
    genderLabel: "Gender (Men & Women Welcome)",
    genderOptions: [
      { value: "Male", label: "Male" },
      { value: "Female", label: "Female" },
    ],
    jobInterestLabel: "Which Job Interests You?",
    jobOptions: [
      "General Worker",
      "Factory Worker",
      "Agriculture",
      "Packaging",
      "Construction",
      "Not Sure Yet — Help Me Choose",
    ],
    callbackNote: "Our friendly staff will call you back within 2 days.",
    submitLabel: "Send My Application",
    submittingLabel: "Sending...",
    successMessage:
      "Thank you! We received your application and will call you soon.",
  },
};

export const jicaJapaneseContentBn: JicaJapaneseContent = {
  hero: {
    badge: "ভর্তি চলছে · নারী ও পুরুষ উভয়ের জন্য",
    titleLine1: "জাপানি ভাষা শিখুন।",
    titleLine2: "জাপানে নিরাপদ ভবিষ্যৎ গড়ুন।",
    description:
      "নারী ও পুরুষ উভয়ের জন্য উন্মুক্ত। RMKS × JICA জাপানিজ ল্যাঙ্গুয়েজ সেন্টারে আমরা শূন্য থেকে ধাপে ধাপে জাপানি ভাষা শেখাই, দক্ষতা পরীক্ষায় উত্তীর্ণ হতে সাহায্য করি এবং জাপানে নিরাপদ কর্মসংস্থানের দিকনির্দেশনা দিই।",
    primaryCta: "এখনই আবেদন করুন",
    secondaryCta: "কী কী শিখবেন দেখুন",
    partnershipLabel: "প্রাতিষ্ঠানিক অংশীদারিত্ব · RMKS × JICA",
    heroImage: {
      src: "https://lh3.googleusercontent.com/aida/ALJJyrAZoh1UeBNrNW2or9HRlQS59kGZokAfmjFiKywUqxtWueIn03PiUbNhUJFOINvrkcKnM6Ssra3S6OyrOXUnpZn5u5kgZjydFVKJcdhM_ho8GZueGNEkO6mWCp7rL_6Cko6roSv_DuyQtxSyuUNPIeUvn6fg8vlklOupbgWaZukcFxNbBY7FFkLqU-UcXvsxkciDVsZVFTRyATHkhCBLLtH1bE6OJoZlBzZzrvi4NkV0LIoUQdI_oxXnJz-ZZBKTJw",
      alt: "RMKS এবং JICA শ্রেণিকক্ষে একসাথে জাপানি ভাষা শিখছেন বাংলাদেশি নারী ও পুরুষ শিক্ষার্থীরা",
    },
  },
  highlights: [
    {
      icon: "users",
      title: "নারী ও পুরুষ উভয়ের জন্য",
      description:
        "বাংলাদেশের যেকোনো প্রান্ত থেকে আসা নারী ও পুরুষ শিক্ষার্থীদের জন্য আমাদের শ্রেণিকক্ষ নিরাপদ, সম্মানজনক ও বন্ধুত্বপূর্ণ।",
    },
    {
      icon: "voice",
      title: "সহজ ধাপে ধাপে পাঠদান",
      description:
        "ভর্তির আগে জাপানি ভাষা জানার প্রয়োজন নেই। অভিজ্ঞ শিক্ষকরা দৈনন্দিন সহজ পাঠের মাধ্যমে পড়া, লেখা ও বলা শেখান।",
    },
    {
      icon: "book",
      title: "বিনামূল্যে বই ও পরীক্ষার সহায়তা",
      description:
        "আমরা বিনামূল্যে পাঠ্যবই, দক্ষতা পরীক্ষার বিশেষ অনুশীলন এবং কোর্স শেষে বিনামূল্যে সনদপত্র প্রদান করি।",
    },
  ],
  learningPath: {
    eyebrow: "সহজ শিক্ষণ ধাপ",
    title: "এখানে আপনি যা যা শিখবেন",
    subtitle:
      "প্রতিটি বিষয় সহজ ও বাস্তবসম্মত ধাপে শেখানো হয় যাতে নারী ও পুরুষ সকল শিক্ষার্থী সহজে বুঝতে ও সফল হতে পারেন।",
    steps: [
      {
        step: "১",
        title: "জাপানি ভাষা প্রশিক্ষণ",
        description:
          "JLPT এবং JFT-Basic পরীক্ষার জন্য দৈনন্দিন জাপানি ভাষা বলা, শোনা, পড়া ও লেখা শিখুন।",
      },
      {
        step: "২",
        title: "দক্ষতা পরীক্ষার প্রস্তুতি",
        description:
          "আসল পরীক্ষার প্রশ্ন ও হাতে-কলমে কাজের অনুশীলন করুন যাতে পরীক্ষার দিন আত্মবিশ্বাসী থাকেন।",
      },
      {
        step: "৩",
        title: "আতিথেয়তা ও কর্মক্ষেত্রের আদবকেতা",
        description:
          "জাপানে দৈনন্দিন জীবন ও কর্মক্ষেত্রের নিয়ম, ভদ্র আচরণ, দলগত কাজ এবং নিরাপত্তা অভ্যাস শিখুন।",
      },
      {
        step: "৪",
        title: "চাকরি ও ভিসা নির্দেশনা",
        description:
          "SSW / JFT ভিসার কাগজপত্র, সাক্ষাৎকার এবং নতুন চাকরিতে যোগদানের প্রতিটি ধাপে স্পষ্ট সহায়তা পান।",
      },
    ],
  },
  jobSectors: {
    eyebrow: "নিরাপদ কর্মসংস্থান · SSW / JFT ভিসা",
    title: "জাপানে যেসব কাজে আবেদন করতে পারবেন",
    description:
      "জাপানি ভাষা ও দক্ষতা প্রশিক্ষণ শেষ করে নারী ও পুরুষ উভয়েই নিচের খাতগুলোতে বৈধ ও সম্মানজনক চাকরির জন্য আবেদন করতে পারবেন:",
    ctaLabel: "প্রশিক্ষণের জন্য আবেদন করুন",
    items: [
      {
        icon: "engineering",
        title: "জেনারেল ওয়ার্কার",
        description: "দৈনন্দিন কর্মক্ষেত্র সহায়তা ও দলগত কাজ।",
      },
      {
        icon: "factory",
        title: "ফ্যাক্টরি ওয়ার্কার",
        description: "পরিচ্ছন্ন আধুনিক কারখানা ও পণ্য সংযোজন।",
      },
      {
        icon: "agriculture",
        title: "কৃষি (Agriculture)",
        description: "গ্রিনহাউস চাষাবাদ, রোপণ ও ফসল সংগ্রহ।",
      },
      {
        icon: "packaging",
        title: "প্যাকেজিং",
        description: "খাদ্য বা পণ্য বাছাই, প্যাকেজিং ও মান যাচাই।",
      },
      {
        icon: "construction",
        title: "নির্মাণ (Construction)",
        description: "ভবন নির্মাণ সহায়তা ও প্রশিক্ষিত সাইট কাজ।",
      },
    ],
  },
  gallery: {
    eyebrow: "বাস্তব গল্প · ফটো গ্যালারি",
    title: "আমাদের শিক্ষার্থীরা এখন জাপানে কর্মরত",
    description:
      "দেখুন RMKS × JICA থেকে জাপানি ভাষা শিখে যাওয়া নারী ও পুরুষরা কীভাবে জাপানে নিরাপদে কাজ করছেন।",
    ctaLabel: "পরবর্তী ব্যাচে যোগ দিন",
    stories: [
      {
        badge: "ফ্যাক্টরি ও কারিগরি কাজ",
        title: "জাপানি কারখানায় কর্মরত",
        description:
          "পরিচ্ছন্ন আধুনিক ওয়ার্কশপে জাপানি ভাষা ও দক্ষতা প্রশিক্ষণ কাজে লাগাচ্ছেন আমাদের শিক্ষার্থীরা।",
        imageSrc:
          "https://lh3.googleusercontent.com/aida/ALJJyrCR2bjc5ehuTuLSozz1VNcmaJpbCA-I84RdblcB619EggR1Wnsv-NLPliHQoRHxFJ5nUnFNowSQQpwf4YSSCU1L8jFIpmVtAwlR5IigM01OUJFRGALWOayGkPspd4bOVznjFt0c7RZ7dcIICKKxb_p4k7Nrigkq3jVgLmK4vsLr7As0ox-yneyq0gnICIbjvmB4caGso5BGI5tpAgVvmaHL9zimsK4DMTQoROCjjODMDyxW86xEQaVjHF-NCj2G8enmYHU",
        imageAlt: "জাপানের কারখানায় কর্মরত RMKS × JICA স্নাতকরা",
      },
      {
        badge: "কেয়ারগিভিং ও হসপিটালিটি",
        title: "আত্মবিশ্বাসের সাথে নারীদের সেবা",
        description:
          "বাংলাদেশ থেকে প্রশিক্ষণপ্রাপ্ত নারী শিক্ষার্থীরা জাপানজুড়ে পরিবার ও কমিউনিটি সেন্টারে সেবা দিচ্ছেন।",
        imageSrc:
          "https://lh3.googleusercontent.com/aida/ALJJyrDrH9Fq6eK2qb6fRWw0dllwH-zNCpls-B01R1Dm5FbAevD9zbZMzZ3hOwUJi0IhN9mJG_e0X-eGKMiQjT3n5q0i8ewH7XGXt6mspeXmswxOexEVSMqGLu1Q8kWNOyyV2zVJXDZzKevEkBUnJI2vNO4kAtg6ZAV4ClvJEu4TD9qaIWwypwHfCEIOKcIxAH3Z4Z-3_umrZF16wlSl64a0RCHw0ffTcldIYB9evzgzmNG2xwnFYIg_DPTpzuRzbphI3XrV3jlAuQ4R",
        imageAlt:
          "জাপানের কেয়ারগিভিং ও হসপিটালিটি খাতে কর্মরত RMKS × JICA প্রশিক্ষিত বাংলাদেশি নারীরা",
      },
      {
        badge: "গ্রিনহাউস কৃষি",
        title: "নিরাপদ ও আধুনিক কৃষি কর্মসংস্থান",
        description:
          "এখানে প্রশিক্ষণ শেষে নারী ও পুরুষরা একসাথে জাপানের আধুনিক গ্রিনহাউস খামারে কাজ করছেন।",
        imageSrc:
          "https://lh3.googleusercontent.com/aida/ALJJyrDb0iDK5OjCpXwKjSBxiRZZdSZuCzfb2bCZ0SIQbQgvKytL95LW00kAJY7vAxonvh5I31Hkd6eI-TvepnBoGbVsfXm6SGkMz5XQ5Ucqrhl-fFuYifJ9l0MkjrCRPpzr1hQaOThHaEHksw5K02LSAq6cyTTZuOhAKw2bJSyi8sh4A6XIj7LPoys7FPhgU6GaGFyG0hZmA_3m3MRV7sCgkdAL-4yJ3pAVWJLM1E4RvgpG9QFBDRQNF-6G76kVvNrAew",
        imageAlt:
          "জাপানের গ্রিনহাউস কৃষিতে কর্মরত RMKS × JICA নারী ও পুরুষ স্নাতকরা",
      },
    ],
  },
  applicationForm: {
    eyebrow: "সহজ আবেদন",
    title: "পরবর্তী ক্লাসে যোগ দিতে আবেদন করুন",
    subtitle:
      "নিচে আপনার নাম ও মোবাইল নম্বর লিখুন। আমাদের দল আপনাকে ফোন করে সহজভাবে সবকিছু বুঝিয়ে দেবে।",
    fullNameLabel: "আপনার পূর্ণ নাম",
    fullNamePlaceholder: "আপনার পূর্ণ নাম লিখুন",
    fullNameError: "অনুগ্রহ করে আপনার পূর্ণ নাম লিখুন।",
    mobileLabel: "আপনার মোবাইল নম্বর",
    mobilePlaceholder: "+৮৮০ ১XXX-XXXXXX",
    mobileError: "অনুগ্রহ করে আপনার মোবাইল নম্বর লিখুন।",
    genderLabel: "লিঙ্গ (নারী ও পুরুষ উভয়ই স্বাগতম)",
    genderOptions: [
      { value: "Male", label: "পুরুষ" },
      { value: "Female", label: "নারী" },
    ],
    jobInterestLabel: "কোন কাজটি আপনার পছন্দ?",
    jobOptions: [
      "জেনারেল ওয়ার্কার",
      "ফ্যাক্টরি ওয়ার্কার",
      "কৃষি (Agriculture)",
      "প্যাকেজিং",
      "নির্মাণ (Construction)",
      "এখনো নিশ্চিত নই — আমাকে বেছে নিতে সাহায্য করুন",
    ],
    callbackNote: "আমাদের বন্ধুত্বপূর্ণ কর্মীরা ২ দিনের মধ্যে আপনাকে ফোন করবেন।",
    submitLabel: "আবেদন পাঠান",
    submittingLabel: "পাঠানো হচ্ছে...",
    successMessage:
      "ধন্যবাদ! আমরা আপনার আবেদন পেয়েছি এবং শীঘ্রই আপনাকে ফোন করব।",
  },
};
