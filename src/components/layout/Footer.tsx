"use client";

import Image from "next/image";
import Link from "next/link";
import { Globe, Mail, Share2 } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import { useLanguage } from "@/context/LanguageContext";
import type { SiteSettings } from "@/types/rmks";

interface FooterProps {
  settings: SiteSettings;
}

export function Footer({ settings }: FooterProps) {
  const { language } = useLanguage();
  const isBn = language === "BN";

  return (
    <footer className="bg-deep-brand text-white border-t-4 border-accent-gold">
      <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-primary-brand/40">
          {/* Brand Column */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <div className="inline-flex bg-white p-2.5 rounded-md w-fit">
              <Image
                src={settings.logoUrl}
                alt={settings.organizationName}
                width={160}
                height={40}
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="text-sm leading-relaxed text-light-gold max-w-sm">
              {settings.footerDescription}
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a
                href={settings.socialLinks.facebook || "#contact"}
                aria-label="Facebook"
                className="w-9 h-9 rounded-full border border-accent-gold flex items-center justify-center text-accent-gold hover:bg-accent-gold hover:text-on-accent-gold transition-colors duration-150"
              >
                <Globe className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={settings.socialLinks.linkedin || "#contact"}
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full border border-accent-gold flex items-center justify-center text-accent-gold hover:bg-accent-gold hover:text-on-accent-gold transition-colors duration-150"
              >
                <Share2 className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={settings.socialLinks.email || "#contact"}
                aria-label="Email"
                className="w-9 h-9 rounded-full border border-accent-gold flex items-center justify-center text-accent-gold hover:bg-accent-gold hover:text-on-accent-gold transition-colors duration-150"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 flex flex-col gap-3">
            <h3 className="font-headline text-lg font-semibold text-accent-gold">
              {isBn ? "দ্রুত লিংক" : "Quick Links"}
            </h3>
            <ul className="flex flex-col gap-1.5 text-sm text-white">
              <li>
                <Link href="/" className="hover:text-accent-gold transition-colors">
                  {isBn ? "হোম" : "Home"}
                </Link>
              </li>
              <li>
                <Link href="/about-us" className="hover:text-accent-gold transition-colors">
                  {isBn ? "কোম্পানি" : "Company"}
                </Link>
              </li>
              <li>
                <Link href="/#projects" className="hover:text-accent-gold transition-colors">
                  {isBn ? "আমাদের প্রকল্প" : "Our Projects"}
                </Link>
              </li>
              <li>
                <Link href="/#focus-areas" className="hover:text-accent-gold transition-colors">
                  {isBn ? "আমাদের সেবাসমূহ" : "Our Services"}
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-accent-gold transition-colors">
                  {isBn ? "সংবাদ ও ইভেন্ট" : "News & Events"}
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-accent-gold transition-colors">
                  {isBn ? "সচরাচর জিজ্ঞাসা (FAQ)" : "FAQ"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Our Projects */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h3 className="font-headline text-lg font-semibold text-accent-gold">
              {isBn ? "আমাদের প্রকল্প" : "Our Projects"}
            </h3>
            <ul className="flex flex-col gap-1.5 text-sm text-white">
              <li>
                <a href="#projects" className="hover:text-accent-gold transition-colors">
                  {isBn ? "ক্ষুদ্র ঋণ ও সঞ্চয়" : "Microfinance & Savings"}
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-accent-gold transition-colors">
                  {isBn ? "স্কুল, কলেজ ও বিশ্ববিদ্যালয়" : "School, College & University"}
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-accent-gold transition-colors">
                  {isBn ? "মেডিকেল কলেজ ও হাসপাতাল" : "Medical College & Hospital"}
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-accent-gold transition-colors">
                  {isBn ? "রিয়েল এস্টেট ও ব্যাংক লোন সহায়তা" : "Real Estate & Bank Loan Support"}
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-accent-gold transition-colors">
                  {isBn ? "নারী ও শিশু আইনি সহায়তা" : "Women & Child Legal Aid"}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h3 className="font-headline text-lg font-semibold text-accent-gold">
              {isBn ? "যোগাযোগের তথ্য" : "Contact Information"}
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm text-white">
              <li className="flex items-start gap-2.5">
                <Icon
                  name="location_on"
                  className="w-4 h-4 text-accent-gold shrink-0 mt-0.5"
                />
                <span>{settings.contact.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Icon name="call" className="w-4 h-4 text-accent-gold shrink-0" />
                <span>{settings.contact.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Icon name="mail" className="w-4 h-4 text-accent-gold shrink-0" />
                <span>{settings.contact.email}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Icon
                  name="language"
                  className="w-4 h-4 text-accent-gold shrink-0"
                />
                <span>{settings.contact.website}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-light-gold">
          <p>{settings.copyrightText}</p>
          <p>{settings.portalTagline}</p>
        </div>
      </div>
    </footer>
  );
}
