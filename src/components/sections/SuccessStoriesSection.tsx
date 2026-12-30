"use client";

import Image from "next/image";
import { Quote } from "lucide-react";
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
      "Starting with a ৳25,000 RMKS microfinance loan in 2021, Nasima built a thriving tailoring workshop in Rajshahi that now provides steady income for six women in her community. With ongoing business mentorship and flexible working capital, she expanded her production capacity and now supplies custom garments to regional markets.",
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
      "With timely SME working capital and business advisory from RMKS, Rafiqul scaled his agricultural supply store in Rangpur and achieved 140% growth in annual sales. By stocking quality seeds and fertilizers ahead of peak seasons, he now serves farmers reliably across three neighboring upazilas.",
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
      "Through disciplined weekly savings and low-interest microfinance with RMKS, Salma secured her household finances in Dhaka and funded her daughter's college education. Her steady savings habit also enabled her to launch a small home-based boutique, creating a dependable second income stream for the family.",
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
      "After completing JLPT-oriented Japanese language classes and 5S workplace training at RMKS Creative Learning Center in Gazipur, Tariqul earned a technical placement in Japan. The structured cultural orientation and hands-on interview preparation gave him the confidence to excel in a modern Tokyo manufacturing facility.",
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
      "Beginning with one RMKS livestock loan and veterinary guidance in Cumilla, Farhana now manages four dairy cows and supplies fresh milk daily to the local cooperative. Her farm's steady growth tripled the family's monthly income within four years and inspired neighboring women to start dairy ventures.",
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
      "RMKS SME financing and market-linkage workshops helped Rahima's women-led handicraft collective in Bogura deliver products directly to buyers in Dhaka and Chattogram. Today, twelve rural artisans earn fair wages year-round crafting eco-friendly jute and woven goods for urban retail and seasonal fairs.",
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
    memberSince: "২০২১ সাল থেকে আরএমকেএস সদস্য",
    quote: "একটি সেলাই মেশিন থেকে ৬ জন নারীর কর্মসংস্থান।",
    description:
      "২০২১ সালে আরএমকেএস থেকে ২৫,০০০ টাকার ক্ষুদ্রঋণ নিয়ে নাসিমা রাজশাহীতে নিজের দর্জি কর্মশালা গড়ে তোলেন, যেখানে এখন গ্রামের ৬ জন নারী নিয়মিত আয় করছেন। নিয়মিত ব্যবসায়িক পরামর্শ ও সহজ শর্তে চলতি মূলধন সহায়তার মাধ্যমে তিনি উৎপাদন ক্ষমতা বাড়িয়েছেন এবং এখন আঞ্চলিক বাজারেও তৈরি পোশাক সরবরাহ করছেন।",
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
    memberSince: "২০২০ সাল থেকে আরএমকেএস সদস্য",
    quote: "তিনটি স্থানীয় বাজারে কৃষি উপকরণের ব্যবসা সম্প্রসারণ।",
    description:
      "আরএমকেএস-এর সময়োপযোগী এসএমই মূলধন ও ব্যবসায়িক পরামর্শের সহায়তায় রফিকুল রংপুরে তাঁর কৃষি উপকরণের ব্যবসা বড় করেছেন এবং বার্ষিক বিক্রয় ১৪০% বৃদ্ধি করেছেন। মৌসুমের আগেই মানসম্মত বীজ ও সার মজুত করার সক্ষমতা অর্জন করায় তিনি এখন আশপাশের তিনটি উপজেলার কৃষকদের নিয়মিত সেবা দিচ্ছেন।",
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
    memberSince: "২০২২ সাল থেকে আরএমকেএস সদস্য",
    quote: "নিয়মিত সঞ্চয় আমাদের পরিবারকে দিয়েছে আর্থিক নিরাপত্তা।",
    description:
      "আরএমকেএস-এর নিয়মিত সাপ্তাহিক সঞ্চয় ও স্বল্প সুদের ক্ষুদ্রঋণের মাধ্যমে ঢাকায় সালমা তাঁর পরিবারের আর্থিক স্থিতিশীলতা নিশ্চিত করেছেন এবং মেয়ের কলেজ পড়াশোনা চালিয়ে নিচ্ছেন। পাশাপাশি নিয়মিত সঞ্চয়ের অভ্যাসের ফলে তিনি ঘরে বসেই একটি ছোট বুটিক উদ্যোগ শুরু করে পরিবারের জন্য আয়ের নতুন উৎস তৈরি করেছেন।",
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
    shortMeta: "গাজীপুর · জেএলপিটি এন৪ সনদপ্রাপ্ত",
    memberSince: "২০২৩ সাল থেকে আরএমকেএস প্রশিক্ষণার্থী",
    quote: "জাপানি ভাষা প্রশিক্ষণ খুলে দিয়েছে টোকিওতে ক্যারিয়ারের পথ।",
    description:
      "গাজীপুরে আরএমকেএস ক্রিয়েটিভ লার্নিং সেন্টার থেকে জেএলপিটি-ভিত্তিক জাপানি ভাষা ও ৫এস কর্মক্ষেত্র প্রশিক্ষণ সম্পন্ন করে তারিকুল এখন জাপানে কারিগরি কর্মসংস্থানে যুক্ত হয়েছেন। সুশৃঙ্খল ভাষা শিক্ষা ও সাক্ষাৎকার প্রস্তুতির মাধ্যমে তিনি টোকিওর একটি আধুনিক উৎপাদন প্রতিষ্ঠানে দক্ষতার সাথে কাজ করার আত্মবিশ্বাস অর্জন করেছেন।",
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
    memberSince: "২০১৯ সাল থেকে আরএমকেএস সদস্য",
    quote: "একটি প্রাণিসম্পদ ঋণে চার বছরে আয় বেড়েছে তিন গুণ।",
    description:
      "কুমিল্লায় আরএমকেএস-এর প্রথম প্রাণিসম্পদ ঋণ ও পশুচিকিৎসা পরামর্শ নিয়ে শুরু করে ফারহানা এখন ৪টি দুগ্ধবতী গাভী লালন-পালন করছেন এবং স্থানীয় সমবায়ে নিয়মিত দুধ সরবরাহ করছেন। খামারের ধারাবাহিক উন্নতিতে চার বছরে তাঁর পরিবারের মাসিক আয় তিন গুণ হয়েছে এবং এলাকার অন্য নারীরাও খামার গড়তে অনুপ্রাণিত হচ্ছেন।",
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
    memberSince: "২০১৮ সাল থেকে আরএমকেএস সদস্য",
    quote: "১২ জন গ্রামীণ নারী কারিগরের পণ্য এখন জাতীয় বাজারে।",
    description:
      "আরএমকেএস-এর এসএমই অর্থায়ন ও বাজার সংযোগ কর্মশালার সহায়তায় বগুড়ার এই নারী হস্তশিল্প সমবায় এখন ঢাকা ও চট্টগ্রামের ক্রেতাদের কাছে সরাসরি পণ্য সরবরাহ করছে। বর্তমানে ১২ জন গ্রামীণ নারী কারিগর পরিবেশবান্ধব পাট ও বুননশিল্পের পণ্য তৈরি করে সারা বছর ন্যায্য মজুরি ও স্থায়ী কর্মসংস্থান পাচ্ছেন।",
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

  const renderCard = (
    story: StoryMember,
    key: string,
    isDuplicate: boolean
  ) => (
    <article
      key={key}
      aria-hidden={isDuplicate}
      className="mr-5 sm:mr-6 shrink-0 w-[330px] sm:w-[580px] lg:w-[680px] rounded-2xl overflow-hidden bg-white shadow-xl flex flex-col sm:flex-row sm:min-h-[290px] lg:min-h-[320px]"
    >
      {/* Left Photo */}
      <div className="relative w-full sm:w-[42%] h-56 sm:h-auto shrink-0 bg-deep-brand">
        <Image
          src={story.image.src}
          alt={isDuplicate ? "" : story.image.alt}
          fill
          sizes="(max-width: 640px) 330px, (max-width: 1024px) 245px, 286px"
          className="object-cover"
        />
      </div>

      {/* Right Direct Message & Member Info */}
      <div className="flex-1 bg-white p-5 sm:p-7 lg:p-8 flex flex-col justify-between gap-5">
        <div>
          <div
            className={`inline-flex items-center gap-2 text-accent-gold text-xs sm:text-sm font-bold ${
              isBn ? "" : "tracking-wider uppercase"
            }`}
          >
            <Quote className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {story.location} &bull; {story.trade}
            </span>
          </div>

          <p className="mt-4 text-sm sm:text-[15px] text-body-text leading-relaxed text-justify">
            {story.description}
          </p>
        </div>

        <div className="border-t border-deep-brand/10 pt-4 flex flex-col">
          <span className="font-headline text-base sm:text-lg font-bold text-deep-brand">
            {story.name}
          </span>
          <span className="text-xs sm:text-sm text-deep-brand/65 mt-0.5">
            {story.memberSince}
          </span>
        </div>
      </div>
    </article>
  );

  return (
    <section
      id="success-stories"
      className="relative overflow-hidden bg-white pt-20 pb-20 sm:py-28"
    >
      <Image
        src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/success_section_wave_background_3_flowing_ribbon.svg`}
        alt=""
        fill
        unoptimized
        aria-hidden="true"
        className="object-fill pointer-events-none select-none"
      />
      <div className="relative z-10 max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8">
          <span
            className={`font-label text-xs font-bold text-accent-gold ${
              isBn ? "" : "tracking-wider uppercase"
            }`}
          >
            {isBn ? "সাফল্যের গল্প" : "SUCCESS STORIES"}
          </span>
          <h2 className="font-headline text-3xl sm:text-4xl font-bold text-white mt-1.5">
            {isBn
              ? "আরএমকেএস-এর সাথে এগিয়ে চলা পরিবারগুলো"
              : "Real Families Growing With RMKS"}
          </h2>
        </div>

        {/* Continuous Left-to-Right Marquee */}
        <div className="row-drift-viewport relative overflow-hidden py-1">
          <div
            className="row-drift-track row-drift-right flex w-max"
            style={{ animationDuration: "48s" }}
          >
            {stories.map((story, idx) =>
              renderCard(story, `story-a-${story.id}-${idx}`, false)
            )}
            {stories.map((story, idx) =>
              renderCard(story, `story-b-${story.id}-${idx}`, true)
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
