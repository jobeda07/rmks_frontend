"use client";

import Image from "next/image";
import Link from "next/link";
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
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={settings.socialLinks.facebook || "#contact"}
                aria-label="RMKS Facebook"
                className="w-9 h-9 rounded-full border border-accent-gold/60 flex items-center justify-center text-accent-gold hover:bg-accent-gold hover:text-on-accent-gold hover:border-accent-gold transition-colors duration-150"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 fill-current"
                  aria-hidden="true"
                >
                  <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.2-1.5 1.5-1.5h1.7V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2V11H7.6v3h2.7v8h3.2z" />
                </svg>
              </a>
              <a
                href={settings.socialLinks.youtube || "#contact"}
                aria-label="RMKS YouTube"
                className="w-9 h-9 rounded-full border border-accent-gold/60 flex items-center justify-center text-accent-gold hover:bg-accent-gold hover:text-on-accent-gold hover:border-accent-gold transition-colors duration-150"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 fill-current"
                  aria-hidden="true"
                >
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                </svg>
              </a>
              <a
                href={settings.socialLinks.linkedin || "#contact"}
                aria-label="RMKS LinkedIn"
                className="w-9 h-9 rounded-full border border-accent-gold/60 flex items-center justify-center text-accent-gold hover:bg-accent-gold hover:text-on-accent-gold hover:border-accent-gold transition-colors duration-150"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 fill-current"
                  aria-hidden="true"
                >
                  <path d="M6.9 8.5H3.6V19h3.3V8.5zM5.2 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM20.4 13c0-3-1.6-4.7-4-4.7-1.8 0-2.7 1-3.1 1.7V8.5H10V19h3.3v-5.5c0-1.5.3-2.9 2.1-2.9s1.8 1.7 1.8 3V19h3.3V13z" />
                </svg>
              </a>
              <a
                href={settings.socialLinks.instagram || "#contact"}
                aria-label="RMKS Instagram"
                className="w-9 h-9 rounded-full border border-accent-gold/60 flex items-center justify-center text-accent-gold hover:bg-accent-gold hover:text-on-accent-gold hover:border-accent-gold transition-colors duration-150"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 fill-current"
                  aria-hidden="true"
                >
                  <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4H7.8zm9.6 1.5a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
                </svg>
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
                <Link href="/branches" className="hover:text-accent-gold transition-colors">
                  {isBn ? "শাখাসমূহ" : "Branches"}
                </Link>
              </li>
              <li>
                <Link href="/finance" className="hover:text-accent-gold transition-colors">
                  {isBn ? "ফাইন্যান্স" : "Finance"}
                </Link>
              </li>
              <li>
                <Link href="/our-project-and-service" className="hover:text-accent-gold transition-colors">
                  {isBn ? "আমাদের প্রকল্প" : "Our Projects"}
                </Link>
              </li>
              <li>
                <Link href="/jica-japanese" className="hover:text-accent-gold transition-colors">
                  {isBn ? "JICA জাপানিজ" : "JICA Japanese"}
                </Link>
              </li>
              <li>
                <Link href="/notices" className="hover:text-accent-gold transition-colors">
                  {isBn ? "নোটিশ" : "Notice"}
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-accent-gold transition-colors">
                  {isBn ? "গ্যালারি" : "Gallery"}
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

          {/* Offices & License */}
          <div className="md:col-span-6 flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {/* Head Office */}
              <div className="flex flex-col gap-3">
                <h3 className="font-headline text-lg font-semibold text-accent-gold">
                  {isBn ? "প্রধান কার্যালয়" : "Head Office"}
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
                </ul>
              </div>

              {/* Corporate Office */}
              <div className="flex flex-col gap-3">
                <h3 className="font-headline text-lg font-semibold text-accent-gold">
                  {isBn ? "কর্পোরেট অফিস" : "Corporate Office"}
                </h3>
                <ul className="flex flex-col gap-2.5 text-sm text-white">
                  <li className="flex items-start gap-2.5">
                    <Icon
                      name="location_on"
                      className="w-4 h-4 text-accent-gold shrink-0 mt-0.5"
                    />
                    <span>
                      {settings.contact.corporateAddress ||
                        settings.contact.address}
                    </span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Icon name="call" className="w-4 h-4 text-accent-gold shrink-0" />
                    <span>{settings.contact.phone}</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Icon name="mail" className="w-4 h-4 text-accent-gold shrink-0" />
                    <span>{settings.contact.email}</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* License Certificates */}
            <div className="pt-4 border-t border-primary-brand/40 flex flex-col sm:flex-row sm:items-center gap-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-accent-gold shrink-0">
                {isBn ? "নিবন্ধন ও লাইসেন্স:" : "Licensed & Registered:"}
              </span>
              <div className="flex items-center gap-4">
                <div className="bg-white rounded-md p-1.5 shadow-sm select-none">
                  <Image
                    src="/images/licence_organize/certificate2.jpeg"
                    alt={
                      isBn
                        ? "সংস্থার নিবন্ধন সনদ ১"
                        : "Organization License Certificate 1"
                    }
                    width={140}
                    height={100}
                    draggable={false}
                    className="h-20 sm:h-24 w-auto object-contain pointer-events-none select-none"
                  />
                </div>
                <div className="bg-white rounded-md p-1.5 shadow-sm select-none">
                  <Image
                    src="/images/licence_organize/certificate3.jpeg"
                    alt={
                      isBn
                        ? "সংস্থার নিবন্ধন সনদ ২"
                        : "Organization License Certificate 2"
                    }
                    width={140}
                    height={100}
                    draggable={false}
                    className="h-20 sm:h-24 w-auto object-contain pointer-events-none select-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-light-gold">
          <p>{settings.copyrightText}</p>
          <p>{settings.portalTagline}</p>
        </div>
      </div>
    </footer>
  );
}
