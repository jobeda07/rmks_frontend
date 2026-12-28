"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Building2,
  Factory,
  HardHat,
  Languages,
  Package,
  Phone,
  Sprout,
  Users,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/context/LanguageContext";
import type { NavItem, SiteSettings } from "@/types/rmks";

interface JicaJapaneseClientShellProps {
  enSettings: SiteSettings;
  enNavigation: NavItem[];
  bnSettings: SiteSettings;
  bnNavigation: NavItem[];
}

interface HeroSlide {
  src: string;
  altEn: string;
  altBn: string;
  titleEn: string;
  titleBn: string;
  subtitleEn: string;
  subtitleBn: string;
  quoteEn: string;
  quoteBn: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    src: "/images/jica_slider/jica_slider_1_caregiving_svg.svg",
    altEn: "Farhana Akter working in caregiving in Tokyo, Japan",
    altBn: "জাপানের টোকিওতে কেয়ারগিভিংয়ে কর্মরত ফারহানা আক্তার",
    titleEn: "Farhana Akter • Tokyo, Japan",
    titleBn: "ফারহানা আক্তার • টোকিও, জাপান",
    subtitleEn: "Caregiver (Kaigo) • RMKS × JICA Batch 16",
    subtitleBn: "কেয়ারগিভার (কাইগো) • আরএমকেএস × জাইকা ব্যাচ ১৬",
    quoteEn:
      "“I joined RMKS × JICA knowing zero Japanese. In 4 months I passed my test, got my legal SSW visa, and now earn a respected living in Tokyo.”",
    quoteBn:
      "“শূন্য জাপানি ভাষা জ্ঞান নিয়ে আমি আরএমকেএস × জাইকা-তে ভর্তি হই। ৪ মাসে পরীক্ষায় উত্তীর্ণ হয়ে বৈধ এসএসডব্লিউ ভিসা পাই এবং এখন টোকিওতে সম্মানজনকভাবে কাজ করছি।”",
  },
  {
    src: "/images/jica_slider/jica_slider_2_factory_svg.svg",
    altEn: "Tanvir Ahmed working in a precision factory in Osaka, Japan",
    altBn: "জাপানের ওসাকায় একটি প্রিসিশন ফ্যাক্টরিতে কর্মরত তানভীর আহমেদ",
    titleEn: "Tanvir Ahmed • Osaka, Japan",
    titleBn: "তানভীর আহমেদ • ওসাকা, জাপান",
    subtitleEn: "Precision Factory • RMKS × JICA Batch 14",
    subtitleBn: "প্রিসিশন ফ্যাক্টরি • আরএমকেএস × জাইকা ব্যাচ ১৪",
    quoteEn:
      "“Our teachers taught us Japanese step by step from zero. Today I work safely in an Osaka factory and support my entire family in Cumilla.”",
    quoteBn:
      "“আমাদের শিক্ষকেরা শূন্য থেকে ধাপে ধাপে জাপানি ভাষা শিখিয়েছেন। আজ আমি ওসাকার একটি কারখানায় নিরাপদে কাজ করছি এবং কুমিল্লায় আমার পুরো পরিবারের পাশে আছি।”",
  },
  {
    src: "/images/jica_slider/jica_slider_3_agriculture_svg.svg",
    altEn: "Sohel Rana and team working in a greenhouse farm in Nagano, Japan",
    altBn: "জাপানের নাগানোতে গ্রিনহাউস খামারে কর্মরত সোহেল রানা ও দল",
    titleEn: "Sohel Rana & Team • Nagano, Japan",
    titleBn: "সোহেল রানা ও দল • নাগানো, জাপান",
    subtitleEn: "Greenhouse Agriculture • RMKS × JICA Batch 15",
    subtitleBn: "গ্রিনহাউস কৃষি • আরএমকেএস × জাইকা ব্যাচ ১৫",
    quoteEn:
      "“RMKS × JICA guided us through every step—from free books and JFT-Basic practice to visa paperwork and safe arrival in Japan.”",
    quoteBn:
      "“বিনামূল্যে বই ও জেএফটি-বেসিক অনুশীলন থেকে শুরু করে ভিসার কাগজপত্র এবং জাপানে নিরাপদ পৌঁছানো পর্যন্ত আরএমকেএস × জাইকা প্রতিটি ধাপে আমাদের সহায়তা করেছে।”",
  },
  {
    src: "/images/jica_slider/jica_slider_4_classroom_svg.svg",
    altEn: "Bangladeshi male and female students learning Japanese at RMKS × JICA classroom",
    altBn: "আরএমকেএস × জাইকা শ্রেণিকক্ষে জাপানি ভাষা শিখছেন বাংলাদেশি ছাত্র-ছাত্রীরা",
    titleEn: "RMKS × JICA Classroom • Dhaka",
    titleBn: "আরএমকেএস × জাইকা শ্রেণিকক্ষ • ঢাকা",
    subtitleEn: "4-Month Language & Skill Batch • 800+ Placed",
    subtitleBn: "৪ মাসের ভাষা ও দক্ষতা ব্যাচ • ৮০০+ কর্মসংস্থান",
    quoteEn:
      "“Open to both men and women. Learn everyday Japanese from scratch, pass your skill test with confidence, and prepare for legal jobs in Japan.”",
    quoteBn:
      "“ছেলে ও মেয়ে সবার জন্য উন্মুক্ত। একদম শুরু থেকে দৈনন্দিন জাপানি ভাষা শিখুন, আত্মবিশ্বাসের সাথে দক্ষতা পরীক্ষায় উত্তীর্ণ হোন এবং জাপানে বৈধ চাকরির জন্য প্রস্তুত হোন।”",
  },
];

export function JicaJapaneseClientShell({
  enSettings,
  enNavigation,
  bnSettings,
  bnNavigation,
}: JicaJapaneseClientShellProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";
  const settings = isBn ? bnSettings : enSettings;
  const navigation = isBn ? bnNavigation : enNavigation;

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const activeSlide = HERO_SLIDES[currentSlide] ?? HERO_SLIDES[0];

  const guarantees = [
    {
      icon: <Users className="w-6 h-6" aria-hidden="true" />,
      title: isBn ? "ছেলে ও মেয়ে সবার জন্য" : "For Both Men & Women",
      desc: isBn
        ? "বাংলাদেশের যেকোনো প্রান্তের ছেলে ও মেয়ে শিক্ষার্থীদের জন্য আমাদের শ্রেণিকক্ষ নিরাপদ, সম্মানজনক ও বন্ধুত্বপূর্ণ।"
        : "Our classrooms are safe, respectful, and welcoming for both male and female students from any part of Bangladesh.",
    },
    {
      icon: <Languages className="w-6 h-6" aria-hidden="true" />,
      title: isBn ? "ধাপে ধাপে সহজ শিক্ষাদান" : "Easy Step-by-Step Teaching",
      desc: isBn
        ? "ভর্তির আগে জাপানি ভাষা জানার প্রয়োজন নেই। আন্তরিক শিক্ষকেরা সহজ দৈনন্দিন পাঠের মাধ্যমে পড়া, লেখা ও বলা শেখান।"
        : "You do not need to know Japanese before joining. Friendly teachers help you read, write, and speak in simple daily lessons.",
    },
    {
      icon: <BookOpen className="w-6 h-6" aria-hidden="true" />,
      title: isBn ? "বিনামূল্যে বই ও পরীক্ষার সহায়তা" : "Free Books & Test Help",
      desc: isBn
        ? "আমরা বিনামূল্যে পাঠ্যবই, দক্ষতা পরীক্ষার বিশেষ অনুশীলন এবং কোর্স শেষে স্বীকৃত সনদপত্র প্রদান করি।"
        : "We provide free learning books, special practice for your skill test, and a recognized certificate when you finish.",
    },
  ];

  const learningSteps = [
    {
      num: isBn ? "১" : "1",
      title: isBn ? "জাপানি ভাষা প্রশিক্ষণ" : "Japanese Language Training",
      desc: isBn
        ? "JLPT এবং JFT-Basic পরীক্ষার জন্য দৈনন্দিন জাপানি ভাষায় কথা বলা, শোনা, পড়া ও লেখা শিখুন।"
        : "Learn how to speak, listen, read, and write everyday Japanese for JLPT and JFT-Basic exams.",
    },
    {
      num: isBn ? "২" : "2",
      title: isBn ? "দক্ষতা পরীক্ষার প্রস্তুতি" : "Skill Test Preparation",
      desc: isBn
        ? "প্রকৃত পরীক্ষার প্রশ্ন ও ব্যবহারিক কাজ অনুশীলন করুন যাতে পরীক্ষার দিন পূর্ণ আত্মবিশ্বাস থাকে।"
        : "Practice real exam questions and hands-on tasks so you feel confident on test day.",
    },
    {
      num: isBn ? "৩" : "3",
      title: isBn ? "আতিথেয়তা ও কর্মক্ষেত্রের শিষ্টাচার" : "Hospitality & Work Manners",
      desc: isBn
        ? "জাপানি কর্মক্ষেত্রের নিয়ম, ভদ্র সম্ভাষণ, দলগত কাজ এবং দৈনন্দিন জীবনের নিরাপত্তা অভ্যাস শিখুন।"
        : "Learn Japanese workplace rules, polite greetings, teamwork, and safety habits for daily life.",
    },
    {
      num: isBn ? "৪" : "4",
      title: isBn ? "চাকরি ও ভিসা নির্দেশনা" : "Job & Visa Guidance",
      desc: isBn
        ? "SSW / JFT ভিসার কাগজপত্র, সাক্ষাৎকার এবং নতুন কর্মস্থলে মানিয়ে নেওয়ার জন্য স্পষ্ট ধাপে ধাপে সহায়তা পান।"
        : "Get clear step-by-step help with SSW / JFT visa paperwork, interviews, and settling into your new job.",
    },
  ];

  const roadmapSteps = [
    {
      period: isBn ? "মাস ১ – ২" : "MONTH 1 – 2",
      title: isBn ? "হিরাগানা ও কথোপকথন" : "Hiragana & Speaking",
      desc: isBn
        ? "বিনামূল্যে বইসহ একদম শুরু থেকে দৈনন্দিন জাপানি কথোপকথন, পড়া ও লেখা শিখুন।"
        : "Learn daily Japanese conversation, reading, and writing from scratch with free books.",
      featured: false,
    },
    {
      period: isBn ? "মাস ৩" : "MONTH 3",
      title: isBn ? "JFT-Basic ও দক্ষতা পরীক্ষা" : "JFT-Basic & Skill Test",
      desc: isBn
        ? "কারখানা, কেয়ারগিভিং বা কৃষি কাজের জন্য সাপ্তাহিক মক টেস্ট এবং ব্যবহারিক খাতভিত্তিক প্রশিক্ষণ।"
        : "Weekly mock tests and practical sector training for Factory, Care, or Farm work.",
      featured: false,
    },
    {
      period: isBn ? "মাস ৪" : "MONTH 4",
      title: isBn ? "নিয়োগকর্তার সাক্ষাৎকার" : "Employer Interview",
      desc: isBn
        ? "যাচাইকৃত জাপানি কোম্পানির সাথে সরাসরি ভিডিও সাক্ষাৎকার এবং SSW ভিসা প্রক্রিয়াকরণ।"
        : "Direct video interviews with verified Japanese companies and SSW visa processing.",
      featured: false,
    },
    {
      period: isBn ? "জাপানে যাত্রা" : "ARRIVAL",
      title: isBn ? "জাপানে কর্মজীবন শুরু" : "Start Work in Japan",
      desc: isBn
        ? "নিরাপদ আবাসন, পূর্ণাঙ্গ আইনি চুক্তি এবং আরএমকেএস টোকিও ডেস্ক থেকে চলমান সহায়তা।"
        : "Safe accommodation, full legal contract, and ongoing support from RMKS Tokyo desk.",
      featured: true,
    },
  ];

  const jobSectors = [
    {
      icon: <HardHat className="w-6 h-6 text-[#004FCF]" aria-hidden="true" />,
      title: isBn ? "সাধারণ কর্মী" : "General Worker",
      desc: isBn
        ? "দৈনন্দিন কর্মক্ষেত্রের সহায়তা ও দলগত কাজ।"
        : "Daily workplace support and team tasks.",
    },
    {
      icon: <Factory className="w-6 h-6 text-[#004FCF]" aria-hidden="true" />,
      title: isBn ? "কারখানা কর্মী" : "Factory Worker",
      desc: isBn
        ? "পরিচ্ছন্ন আধুনিক কারখানা এবং পণ্য সংযোজন কাজ।"
        : "Clean modern factories and product assembly.",
    },
    {
      icon: <Sprout className="w-6 h-6 text-[#0F6B3E]" aria-hidden="true" />,
      title: isBn ? "কৃষিকাজ" : "Agriculture",
      desc: isBn
        ? "গ্রিনহাউস চাষাবাদ, চারা রোপণ ও ফসল সংগ্রহ।"
        : "Greenhouse farming, planting, and harvesting.",
    },
    {
      icon: <Package className="w-6 h-6 text-[#004FCF]" aria-hidden="true" />,
      title: isBn ? "প্যাকেজিং" : "Packaging",
      desc: isBn
        ? "খাদ্য বা পণ্য বাছাই, প্যাকিং ও মান যাচাই।"
        : "Sorting, packing, and checking food or goods.",
    },
    {
      icon: <Building2 className="w-6 h-6 text-[#00174A]" aria-hidden="true" />,
      title: isBn ? "নির্মাণ কাজ" : "Construction",
      desc: isBn
        ? "ভবন নির্মাণ সহায়তা এবং প্রশিক্ষিত সাইট কাজ।"
        : "Building support and trained site work.",
    },
  ];

  const stories = [
    {
      image: "/images/jica_slider/jica_slider_2_factory_svg.svg",
      alt: isBn
        ? "জাপানি কারখানায় কর্মরত আরএমকেএস × জাইকা প্রাক্তন শিক্ষার্থী"
        : "RMKS × JICA graduate working in a Japanese factory",
      tag: isBn ? "কারখানা ও কারিগরি কাজ" : "Factory & Technical Work",
      tagClass: "text-[#004FCF]",
      title: isBn ? "জাপানি কারখানায় কর্মরত" : "Working in Japanese Factories",
      desc: isBn
        ? "ওসাকার পরিচ্ছন্ন ও আধুনিক কর্মশালায় জাপানি ভাষা ও দক্ষতা প্রশিক্ষণ কাজে লাগাচ্ছেন তানভীর ও তাঁর সহপাঠীরা।"
        : "Tanvir & batchmates using their Japanese language and skill training in clean, modern workshops in Osaka.",
    },
    {
      image: "/images/jica_slider/jica_slider_1_caregiving_svg.svg",
      alt: isBn
        ? "জাপানে কেয়ারগিভিংয়ে কর্মরত আরএমকেএস × জাইকা প্রশিক্ষণপ্রাপ্ত নারী"
        : "Bangladeshi woman trained at RMKS × JICA working in Japanese caregiving",
      tag: isBn ? "কেয়ারগিভিং ও আতিথেয়তা" : "Caregiving & Hospitality",
      tagClass: "text-[#004FCF]",
      title: isBn ? "আত্মবিশ্বাসের সাথে নারীদের সেবা" : "Women Serving with Confidence",
      desc: isBn
        ? "টোকিও ও ইয়োকোহামায় পরিবার এবং কমিউনিটি কেয়ার সেন্টারগুলোতে সেবা দিচ্ছেন বাংলাদেশের নারী প্রশিক্ষণার্থীরা।"
        : "Female trainees from Bangladesh supporting families and community care centers in Tokyo & Yokohama.",
    },
    {
      image: "/images/jica_slider/jica_slider_3_agriculture_svg.svg",
      alt: isBn
        ? "জাপানি গ্রিনহাউস কৃষিতে কর্মরত আরএমকেএস × জাইকা শিক্ষার্থীরা"
        : "RMKS × JICA graduates working in Japanese greenhouse agriculture",
      tag: isBn ? "গ্রিনহাউস কৃষি" : "Greenhouse Agriculture",
      tagClass: "text-[#0F6B3E]",
      title: isBn ? "নিরাপদ ও আধুনিক খামার চাকরি" : "Safe & Modern Farm Jobs",
      desc: isBn
        ? "JFT-Basic উত্তীর্ণ হওয়ার পর জাপানের আধুনিক গ্রিনহাউস খামারে একসাথে কাজ করছেন ছেলে ও মেয়েরা।"
        : "Men and women working together in modern Japanese greenhouse farms after passing JFT-Basic.",
    },
  ];

  return (
    <>
      <Header settings={settings} navigation={navigation} />

      <div className="flex-1 flex flex-col bg-[#FAF8FF] text-[#191B24] antialiased">
        <main id="top" className="flex-1">
          {/* 1. Hero Section (Image Slider + Institutional Copy) */}
          <section className="bg-[#FAF8FF] border-b border-[#C4C6D3] py-10 sm:py-14">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left: Auto-Sliding Photo Card (No Arrows, Dot Indicators) */}
              <div
                className="lg:col-span-6 flex flex-col"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
              >
                <div className="rounded-xl overflow-hidden border border-[#C4C6D3] bg-white shadow-sm">
                  <div className="relative h-64 sm:h-80 bg-[#F3F2FF] overflow-hidden">
                    <Image
                      key={activeSlide.src}
                      src={activeSlide.src}
                      alt={isBn ? activeSlide.altBn : activeSlide.altEn}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-top transition-opacity duration-500"
                    />
                  </div>
                  <div className="px-5 sm:px-6 py-4 bg-[#00174A] text-white flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <div className="font-headline text-base font-bold text-white truncate">
                        {isBn ? activeSlide.titleBn : activeSlide.titleEn}
                      </div>
                      <div className="font-label text-xs font-bold text-[#D5A52E] truncate">
                        {isBn ? activeSlide.subtitleBn : activeSlide.subtitleEn}
                      </div>
                    </div>
                    <BadgeCheck className="w-6 h-6 text-[#D5A52E] shrink-0" aria-hidden="true" />
                  </div>
                </div>

                {/* Slider Dots (No Arrows) */}
                <div
                  className="flex items-center justify-center gap-2 mt-4"
                  role="tablist"
                  aria-label={isBn ? "হিরো ফটো স্লাইড" : "Hero photo slides"}
                >
                  {HERO_SLIDES.map((slide, idx) => {
                    const isSelected = idx === currentSlide;
                    return (
                      <button
                        key={slide.titleEn}
                        type="button"
                        role="tab"
                        aria-label={
                          isBn
                            ? `স্লাইড ${idx + 1}: ${slide.titleBn}`
                            : `Slide ${idx + 1}: ${slide.titleEn}`
                        }
                        aria-selected={isSelected}
                        onClick={() => setCurrentSlide(idx)}
                        className={`h-2 rounded-full transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00174A] ${
                          isSelected
                            ? "w-6 bg-[#00174A]"
                            : "w-2 bg-[#C4C6D3] hover:bg-[#747682]"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Right: Headline, Quote & Primary Actions */}
              <div className="lg:col-span-6 flex flex-col gap-5 sm:gap-6">
                <h1 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-balance">
                  {isBn ? (
                    <>
                      <span className="text-deep-brand">জাপানি ভাষা শিখুন।</span>
                      <br />
                      <span className="text-accent-gold">জাপানে নিরাপদে কাজ করুন।</span>
                    </>
                  ) : (
                    <>
                      <span className="text-deep-brand">Learn Japanese.</span>
                      <br />
                      <span className="text-accent-gold">Work Safely in Japan.</span>
                    </>
                  )}
                </h1>

                <p className="font-body text-base text-[#444651] leading-relaxed text-pretty min-h-[4.5rem]">
                  {isBn ? activeSlide.quoteBn : activeSlide.quoteEn}
                </p>

                <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4 pt-1">
                  <a
                    href="#apply"
                    className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 rounded-lg bg-[#00174A] text-white hover:bg-[#002A77] transition-colors duration-150 font-label text-sm font-bold"
                  >
                    <span>
                      {isBn ? "পরবর্তী ব্যাচে আবেদন করুন" : "Apply for Next Batch"}
                    </span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                  <a
                    href="#learn"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-[#C4C6D3] bg-white text-[#00174A] hover:bg-[#F3F2FF] transition-colors duration-150 font-label text-sm font-bold"
                  >
                    <span>{isBn ? "কী কী শিখবেন দেখুন" : "See What You Learn"}</span>
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Three Key Guarantees */}
          <section className="bg-[#F3F2FF] border-b border-[#C4C6D3] py-8 sm:py-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
              {guarantees.map((item) => (
                <div
                  key={item.title}
                  className="bg-white border border-[#C4C6D3] rounded-xl p-5 sm:p-6 flex flex-col gap-2.5"
                >
                  <div className="w-11 h-11 rounded-lg bg-[#F3F2FF] text-[#004FCF] flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <h2 className="font-headline text-lg font-bold text-[#00174A]">
                    {item.title}
                  </h2>
                  <p className="font-body text-sm text-[#444651] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 3. Simple Learning Path (4 Steps) */}
          <section
            id="learn"
            className="bg-white border-b border-[#C4C6D3] py-12 sm:py-14"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-xs font-bold uppercase tracking-wider text-[#004FCF]">
                  {isBn ? "সহজ শিক্ষণ পথ" : "SIMPLE LEARNING PATH"}
                </span>
                <h2 className="font-headline text-2xl sm:text-3xl lg:text-4xl font-bold text-[#00174A]">
                  {isBn ? "এখানে আপনি যা শিখবেন" : "What You Will Learn Here"}
                </h2>
                <p className="font-body text-base text-[#444651] max-w-2xl">
                  {isBn
                    ? "সবকিছু সহজ ও ব্যবহারিক ধাপে শেখানো হয় যাতে ছেলে বা মেয়ে—প্রত্যেক শিক্ষার্থী সহজে বুঝতে ও সফল হতে পারেন।"
                    : "Everything is taught in plain, practical steps so every student—male or female—can understand and succeed."}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
                {learningSteps.map((step) => (
                  <div
                    key={step.num}
                    className="p-5 sm:p-6 rounded-xl bg-[#F3F2FF] border border-[#C4C6D3] flex flex-col gap-2.5"
                  >
                    <span className="w-9 h-9 rounded-lg bg-[#002A77] text-white font-mono text-base font-bold flex items-center justify-center tabular-nums">
                      {step.num}
                    </span>
                    <h3 className="font-headline text-lg font-bold text-[#00174A]">
                      {step.title}
                    </h3>
                    <p className="font-body text-sm text-[#444651] leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 4. Visual 4-Step Timeline */}
          <section className="bg-[#00174A] text-white py-12 sm:py-14">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
              <div className="text-center flex flex-col items-center gap-1.5">
                <span className="font-label text-xs font-bold uppercase tracking-wider text-[#D5A52E]">
                  {isBn ? "স্পষ্ট রোডম্যাপ" : "CLEAR ROADMAP"}
                </span>
                <h2 className="font-headline text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                  {isBn ? "জাপানে আপনার ৪-ধাপের যাত্রা" : "Your 4-Step Journey to Japan"}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6">
                {roadmapSteps.map((item) => (
                  <div
                    key={item.period}
                    className={`p-5 sm:p-6 rounded-xl bg-[#002A77] flex flex-col gap-2.5 ${
                      item.featured
                        ? "border-2 border-[#D5A52E]"
                        : "border border-[#747682]"
                    }`}
                  >
                    <span className="font-mono text-xs font-bold text-[#D5A52E] tracking-wider">
                      {item.period}
                    </span>
                    <h3 className="font-headline text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="font-body text-sm text-[#DBE1FF] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 5. Jobs You Can Apply For in Japan */}
          <section
            id="jobs"
            className="bg-[#F3F2FF] border-b border-[#C4C6D3] py-12 sm:py-14"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-bold uppercase tracking-wider text-[#004FCF]">
                    {isBn
                      ? "নিরাপদ কাজের সুযোগ • SSW / JFT ভিসা"
                      : "SAFE WORK OPPORTUNITIES • SSW / JFT VISA"}
                  </span>
                  <h2 className="font-headline text-2xl sm:text-3xl lg:text-4xl font-bold text-[#00174A]">
                    {isBn
                      ? "জাপানে যে চাকরিগুলোতে আবেদন করতে পারবেন"
                      : "Jobs You Can Apply For in Japan"}
                  </h2>
                  <p className="font-body text-sm text-[#444651]">
                    {isBn
                      ? "ভাষা ও দক্ষতা প্রশিক্ষণ শেষ করার পর ছেলে ও মেয়ে উভয়ই বৈধ ও সম্মানজনক চাকরিতে আবেদন করতে পারবেন:"
                      : "After finishing your language and skill training, both men and women can apply for legal, respected jobs:"}
                  </p>
                </div>
                <a
                  href="#apply"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#004FCF] text-white hover:bg-[#00174A] transition-colors duration-150 font-label text-sm font-bold shrink-0"
                >
                  <span>{isBn ? "প্রশিক্ষণের জন্য আবেদন করুন" : "Apply for Training"}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {jobSectors.map((job) => (
                  <div
                    key={job.title}
                    className="p-5 sm:p-6 rounded-xl bg-white border border-[#C4C6D3] flex flex-col gap-2.5"
                  >
                    {job.icon}
                    <h3 className="font-headline text-base font-bold text-[#00174A]">
                      {job.title}
                    </h3>
                    <p className="font-body text-sm text-[#444651] leading-relaxed">
                      {job.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 6. Our Students Now Working in Japan (With Real Photos) */}
          <section id="stories" className="bg-white py-12 sm:py-14">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-bold uppercase tracking-wider text-[#004FCF]">
                    {isBn ? "বাস্তব গল্প • ফটো গ্যালারি" : "REAL STORIES • PHOTO GALLERY"}
                  </span>
                  <h2 className="font-headline text-2xl sm:text-3xl lg:text-4xl font-bold text-[#00174A]">
                    {isBn
                      ? "জাপানে কর্মরত আমাদের শিক্ষার্থীরা"
                      : "Our Students Now Working in Japan"}
                  </h2>
                  <p className="font-body text-sm text-[#444651]">
                    {isBn
                      ? "আরএমকেএস × জাইকা-তে জাপানি ভাষা শিখে এখন জাপানে নিরাপদে কাজ করছেন এমন ছেলে ও মেয়েদের দেখুন।"
                      : "See men and women who learned Japanese at RMKS × JICA and are now working safely in Japan."}
                  </p>
                </div>
                <a
                  href="#apply"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-[#747682] text-[#00174A] hover:bg-[#F3F2FF] transition-colors duration-150 font-label text-sm font-bold shrink-0"
                >
                  <span>{isBn ? "পরবর্তী ব্যাচে যোগ দিন" : "Join the Next Batch"}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                {stories.map((story) => (
                  <article
                    key={story.title}
                    className="bg-[#F3F2FF] border border-[#C4C6D3] rounded-xl overflow-hidden flex flex-col"
                  >
                    <div className="relative w-full h-56 bg-[#E7E7F4]">
                      <Image
                        src={story.image}
                        alt={story.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="p-5 sm:p-6 flex flex-col gap-2.5">
                      <span
                        className={`self-start px-2.5 py-1 rounded bg-white border border-[#C4C6D3] font-label text-xs font-bold ${story.tagClass}`}
                      >
                        {story.tag}
                      </span>
                      <h3 className="font-headline text-lg font-bold text-[#00174A]">
                        {story.title}
                      </h3>
                      <p className="font-body text-sm text-[#444651] leading-relaxed">
                        {story.desc}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 7. Apply / Center Contact Strip */}
          <section
            id="apply"
            className="bg-[#00174A] text-white border-t-4 border-[#D5A52E] py-10 sm:py-12"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-xs font-bold uppercase tracking-wider text-[#D5A52E]">
                  {isBn ? "ভর্তি ও পরামর্শ ডেস্ক" : "Admissions & Guidance Desk"}
                </span>
                <h2 className="font-headline text-xl sm:text-2xl font-bold text-white">
                  {isBn
                    ? "আরএমকেএস ও জাইকা জাপানি ভাষা প্রশিক্ষণ কেন্দ্র"
                    : "RMKS & JICA Japanese Language Center"}
                </h2>
                <p className="font-body text-sm sm:text-base text-[#DBE1FF]">
                  {isBn
                    ? "মিরপুর-১০, ঢাকা-১২১৬ • হটলাইন: +৮৮ ০১৭১১-০০৪৯২০ • info@rmks.org.bd"
                    : "Mirpur-10, Dhaka-1216 • Hotline: +88 01711-004920 • info@rmks.org.bd"}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#D5A52E] text-[#261A00] hover:opacity-90 transition-opacity font-label text-sm font-bold"
                >
                  <span>{isBn ? "ভর্তির জন্য যোগাযোগ করুন" : "Apply / Contact Us"}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <a
                  href="tel:+8801711004920"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#002A77] text-white border border-[#747682] hover:bg-[#004FCF] transition-colors font-label text-sm font-bold"
                >
                  <Phone className="w-4 h-4 text-[#D5A52E] shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">
                    {isBn ? "০১৭১১-০০৪৯২০" : "+88 01711-004920"}
                  </span>
                </a>
              </div>
            </div>
          </section>
        </main>
      </div>

      <Footer settings={settings} />
    </>
  );
}
