"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface StoryMember {
  id: string;
  name: string;
  location: string;
  trade: string;
  shortMeta: string;
  memberSince: string;
  quote: string;
  description: string;
  badge: string;
  image: {
    src: string;
    alt: string;
  };
}

const STORIES_EN: StoryMember[] = [
  {
    id: "nasima",
    name: "Nasima Akter",
    location: "Rajshahi",
    trade: "Tailoring Workshop",
    shortMeta: "Rajshahi · 6 Employees",
    memberSince: "RMKS Member Since 2021",
    quote: "From one sewing machine to empowering six village women.",
    description:
      "Starting with a ৳25,000 RMKS microfinance loan in 2021, Nasima built a thriving tailoring workshop in Rajshahi that now provides steady income for six women in her community.",
    badge: "৳25,000 → ৳2,50,000",
    image: {
      src: "/images/news/youth-digital-skills.jpg",
      alt: "Nasima Akter at her tailoring and enterprise workshop",
    },
  },
  {
    id: "rafiqul",
    name: "Md. Rafiqul Islam",
    location: "Rangpur",
    trade: "Agro-Input & Trade",
    shortMeta: "Rangpur · +140% Sales",
    memberSince: "RMKS Member Since 2020",
    quote: "Expanding my agro-input business across three local markets.",
    description:
      "With timely SME working capital and business advisory from RMKS, Rafiqul scaled his agricultural supply store in Rangpur and achieved 140% growth in annual sales.",
    badge: "Sales +140% Growth",
    image: {
      src: "/images/news/bank-loan-advisory.jpg",
      alt: "Md. Rafiqul Islam at his agro-input and trade enterprise",
    },
  },
  {
    id: "salma",
    name: "Salma Begum",
    location: "Dhaka",
    trade: "Microfinance & Savings",
    shortMeta: "Dhaka · ৳2,000/mo Saved",
    memberSince: "RMKS Member Since 2022",
    quote: "Weekly savings built financial security for my family.",
    description:
      "Through disciplined weekly savings and low-interest microfinance with RMKS, Salma secured her household finances in Dhaka and funded her daughter's college education.",
    badge: "৳2,000/mo Regular Savings",
    image: {
      src: "/images/news/microfinance-sme-forum.jpg",
      alt: "Salma Begum participating in RMKS microfinance savings program",
    },
  },
  {
    id: "tariqul",
    name: "Tariqul Islam",
    location: "Gazipur",
    trade: "JICA Skills & Japan Placement",
    shortMeta: "Gazipur · JLPT N4 Certified",
    memberSince: "RMKS Trainee Since 2023",
    quote: "Japanese language training opened my career path in Tokyo.",
    description:
      "After completing JLPT-oriented Japanese language classes and 5S workplace training at RMKS Creative Learning Center in Gazipur, Tariqul earned a technical placement in Japan.",
    badge: "Placed in Tokyo, Japan",
    image: {
      src: "/images/news/jica-japanese-language.jpg",
      alt: "Tariqul Islam studying at RMKS JICA Japanese Language program",
    },
  },
  {
    id: "farhana",
    name: "Farhana Yasmin",
    location: "Cumilla",
    trade: "Dairy & Poultry Enterprise",
    shortMeta: "Cumilla · 4 Dairy Cows",
    memberSince: "RMKS Member Since 2019",
    quote: "A single livestock loan tripled our family's farm income.",
    description:
      "Beginning with one RMKS livestock loan and veterinary guidance in Cumilla, Farhana now manages four dairy cows and supplies fresh milk daily to the local cooperative.",
    badge: "Income ×3 in 4 Years",
    image: {
      src: "/images/news/maternal-child-nutrition.jpg",
      alt: "Farhana Yasmin supported by RMKS rural enterprise and family welfare",
    },
  },
  {
    id: "rahima",
    name: "Rahima Khatun",
    location: "Bogura",
    trade: "Handicrafts & Women's Co-op",
    shortMeta: "Bogura · 12 Artisans",
    memberSince: "RMKS Member Since 2018",
    quote: "Connecting twelve rural artisans to national craft markets.",
    description:
      "RMKS SME financing and market-linkage workshops helped Rahima's women-led handicraft collective in Bogura deliver products directly to buyers in Dhaka and Chattogram.",
    badge: "12 Women Employed",
    image: {
      src: "/images/news/women-legal-aid-clinic.jpg",
      alt: "Rahima Khatun leading a women's craft collective supported by RMKS",
    },
  },
];

const STORIES_BN: StoryMember[] = [
  {
    id: "nasima",
    name: "নাসিমা আক্তার",
    location: "রাজশাহী",
    trade: "দর্জি ও পোশাক কর্মশালা",
    shortMeta: "রাজশাহী · ৬ জন কর্মী",
    memberSince: "২০২১ সাল থেকে RMKS সদস্য",
    quote: "একটি সেলাই মেশিন থেকে ৬ জন নারীর কর্মসংস্থান।",
    description:
      "২০২১ সালে RMKS থেকে ২৫,০০০ টাকার ক্ষুদ্রঋণ নিয়ে নাসিমা রাজশাহীতে নিজের দর্জি কর্মশালা গড়ে তোলেন, যেখানে এখন গ্রামের ৬ জন নারী নিয়মিত আয় করছেন।",
    badge: "৳২৫,০০০ → ৳২,৫০,০০০",
    image: {
      src: "/images/news/youth-digital-skills.jpg",
      alt: "নাসিমা আক্তারের দর্জি ও পোশাক কর্মশালা",
    },
  },
  {
    id: "rafiqul",
    name: "মো. রফিকুল ইসলাম",
    location: "রংপুর",
    trade: "কৃষি উপকরণ ও ব্যবসা",
    shortMeta: "রংপুর · +১৪০% বিক্রয়",
    memberSince: "২০২০ সাল থেকে RMKS সদস্য",
    quote: "তিনটি স্থানীয় বাজারে কৃষি উপকরণের ব্যবসা সম্প্রসারণ।",
    description:
      "RMKS-এর সময়োপযোগী এসএমই মূলধন ও ব্যবসায়িক পরামর্শের সহায়তায় রফিকুল রংপুরে তাঁর কৃষি উপকরণের ব্যবসা বড় করেছেন এবং বিক্রয় ১৪০% বৃদ্ধি করেছেন।",
    badge: "বিক্রয় +১৪০% বৃদ্ধি",
    image: {
      src: "/images/news/bank-loan-advisory.jpg",
      alt: "মো. রফিকুল ইসলামের কৃষি উপকরণ ও ব্যবসা উদ্যোগ",
    },
  },
  {
    id: "salma",
    name: "সালমা বেগম",
    location: "ঢাকা",
    trade: "ক্ষুদ্রঋণ ও সঞ্চয়",
    shortMeta: "ঢাকা · ৳২,০০০/মাস সঞ্চয়",
    memberSince: "২০২২ সাল থেকে RMKS সদস্য",
    quote: "নিয়মিত সঞ্চয় আমাদের পরিবারকে দিয়েছে আর্থিক নিরাপত্তা।",
    description:
      "RMKS-এর সাপ্তাহিক সঞ্চয় ও স্বল্প সুদের ক্ষুদ্রঋণের মাধ্যমে ঢাকায় সালমা তাঁর পরিবারের আর্থিক স্থিতিশীলতা নিশ্চিত করেছেন এবং মেয়ের কলেজ পড়াশোনা চালিয়ে নিচ্ছেন।",
    badge: "৳২,০০০/মাস নিয়মিত সঞ্চয়",
    image: {
      src: "/images/news/microfinance-sme-forum.jpg",
      alt: "RMKS ক্ষুদ্রঋণ ও সঞ্চয় কার্যক্রমে সালমা বেগম",
    },
  },
  {
    id: "tariqul",
    name: "তারিকুল ইসলাম",
    location: "গাজীপুর",
    trade: "জাইকা দক্ষতা ও জাপান কর্মসংস্থান",
    shortMeta: "গাজীপুর · JLPT N4 সনদপ্রাপ্ত",
    memberSince: "২০২৩ সাল থেকে RMKS প্রশিক্ষণার্থী",
    quote: "জাপানি ভাষা প্রশিক্ষণ খুলে দিয়েছে টোকিওতে ক্যারিয়ারের পথ।",
    description:
      "গাজীপুরে RMKS ক্রিয়েটিভ লার্নিং সেন্টার থেকে জাপানি ভাষা ও 5S কর্মক্ষেত্র প্রশিক্ষণ সম্পন্ন করে তারিকুল এখন জাপানে কারিগরি কর্মসংস্থানে যুক্ত হয়েছেন।",
    badge: "টোকিও, জাপানে কর্মসংস্থান",
    image: {
      src: "/images/news/jica-japanese-language.jpg",
      alt: "RMKS জাইকা জাপানি ভাষা কর্মসূচিতে তারিকুল ইসলাম",
    },
  },
  {
    id: "farhana",
    name: "ফারহানা ইয়াসমিন",
    location: "কুমিল্লা",
    trade: "দুগ্ধ ও পোল্ট্রি খামার",
    shortMeta: "কুমিল্লা · ৪টি দুগ্ধবতী গাভী",
    memberSince: "২০১৯ সাল থেকে RMKS সদস্য",
    quote: "একটি প্রাণিসম্পদ ঋণে চার বছরে আয় বেড়েছে তিন গুণ।",
    description:
      "কুমিল্লায় RMKS-এর প্রথম প্রাণিসম্পদ ঋণ ও পশুচিকিৎসা পরামর্শ নিয়ে শুরু করে ফারহানা এখন ৪টি দুগ্ধবতী গাভী লালন-পালন করছেন এবং স্থানীয় সমবায়ে দুধ সরবরাহ করছেন।",
    badge: "৪ বছরে আয় ৩ গুণ",
    image: {
      src: "/images/news/maternal-child-nutrition.jpg",
      alt: "RMKS গ্রামীণ উদ্যোগ ও পরিবার কল্যাণ সহায়তায় ফারহানা ইয়াসমিন",
    },
  },
  {
    id: "rahima",
    name: "রহিমা খাতুন",
    location: "বগুড়া",
    trade: "হস্তশিল্প ও নারী সমবায়",
    shortMeta: "বগুড়া · ১২ জন কারিগর",
    memberSince: "২০১৮ সাল থেকে RMKS সদস্য",
    quote: "১২ জন গ্রামীণ নারী কারিগরের পণ্য এখন জাতীয় বাজারে।",
    description:
      "RMKS-এর এসএমই অর্থায়ন ও বাজার সংযোগ কর্মশালার সহায়তায় বগুড়ার এই নারী হস্তশিল্প সমবায় এখন ঢাকা ও চট্টগ্রামের ক্রেতাদের কাছে সরাসরি পণ্য সরবরাহ করছে।",
    badge: "১২ জন নারীর কর্মসংস্থান",
    image: {
      src: "/images/news/women-legal-aid-clinic.jpg",
      alt: "RMKS সহায়তাপ্রাপ্ত নারী হস্তশিল্প সমবায়ের নেতৃত্বে রহিমা খাতুন",
    },
  },
];

export function SuccessStoriesSection() {
  const { language } = useLanguage();
  const isBn = language === "BN";
  const stories = isBn ? STORIES_BN : STORIES_EN;
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (stories.length <= 1) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % stories.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [stories.length, activeIndex]);

  const activeStory = stories[activeIndex % stories.length];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + stories.length) % stories.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % stories.length);
  };

  return (
    <section
      id="success-stories"
      className="bg-deep-brand py-16 sm:py-20 border-b border-white/10"
    >
      <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold tracking-wider uppercase text-accent-gold">
              {isBn ? "সাফল্যের গল্প" : "SUCCESS STORIES"}
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl font-bold text-white mt-1.5">
              {isBn
                ? "RMKS-এর সাথে এগিয়ে চলা পরিবারগুলো"
                : "Real Families Growing With RMKS"}
            </h2>
          </div>

          <div className="flex items-center gap-2.5 shrink-0 self-end sm:self-auto">
            <button
              type="button"
              onClick={handlePrev}
              aria-label={isBn ? "পূর্ববর্তী গল্প" : "Previous story"}
              className="w-10 h-10 rounded-full border border-white/30 bg-white/10 text-white hover:bg-white hover:text-deep-brand flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-accent-gold"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={isBn ? "পরবর্তী গল্প" : "Next story"}
              className="w-10 h-10 rounded-full border border-white/30 bg-white/10 text-white hover:bg-white hover:text-deep-brand flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-accent-gold"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Featured Story Card */}
        <article className="mt-8 rounded-2xl overflow-hidden border border-white/20 bg-white shadow-xl grid grid-cols-1 lg:grid-cols-12">
          {/* Left Photo */}
          <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[340px] lg:min-h-[400px] bg-deep-brand">
            <Image
              src={activeStory.image.src}
              alt={activeStory.image.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>

          {/* Right Quote & Member Details */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 text-primary-brand text-xs sm:text-sm font-semibold">
                <Quote className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {activeStory.location} &middot; {activeStory.trade}
                </span>
              </div>

              <blockquote className="font-headline text-xl sm:text-2xl lg:text-[26px] font-bold text-deep-brand leading-snug mt-4">
                &ldquo;{activeStory.quote}&rdquo;
              </blockquote>

              <p className="mt-3 text-sm sm:text-base text-deep-brand/80 leading-relaxed">
                {activeStory.description}
              </p>
            </div>

            <div className="border-t border-deep-brand/15 pt-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-col">
                <span className="font-headline text-base sm:text-lg font-bold text-deep-brand">
                  {activeStory.name}
                </span>
                <span className="text-xs sm:text-sm text-deep-brand/70">
                  {activeStory.memberSince}
                </span>
              </div>

              <span className="inline-flex items-center px-4 py-1.5 rounded-md bg-accent-gold text-on-accent-gold text-xs sm:text-sm font-bold shadow-sm whitespace-nowrap">
                {activeStory.badge}
              </span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
