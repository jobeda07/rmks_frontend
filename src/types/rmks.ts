export type IconName =
  | "account_balance"
  | "school"
  | "volunteer_activism"
  | "work"
  | "flag"
  | "visibility"
  | "diversity_3"
  | "hub"
  | "verified"
  | "shield_with_heart"
  | "eco"
  | "location_on"
  | "call"
  | "mail"
  | "language";

export interface NavSubItem {
  label: string;
  description: string;
  href: string;
  imageSrc?: string;
  imageAlt?: string;
  disabled?: boolean;
}

export interface NavMegaMenu {
  title: string;
  description: string;
  ctaLabel?: string;
  items: NavSubItem[];
  featured: {
    badge: string;
    title: string;
    href: string;
    imageSrc: string;
    imageAlt: string;
  };
}

export interface NavDropdownItem {
  label: string;
  href: string;
  description?: string;
  disabled?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
  megaMenu?: NavMegaMenu;
  dropdownItems?: NavDropdownItem[];
}

export interface HeroHighlight {
  icon: IconName;
  label: string;
}

export interface ImageAsset {
  src: string;
  alt: string;
}

export interface HeroData {
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  highlights: HeroHighlight[];
  mosaic: {
    main: ImageAsset;
    topRight: ImageAsset;
    bottomRight: ImageAsset;
  };
}

export interface AboutData {
  eyebrow: string;
  title: string;
  description: string;
  image: ImageAsset;
  mission: {
    title: string;
    description: string;
  };
  vision: {
    title: string;
    description: string;
  };
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

export interface FocusArea {
  id: string | number;
  icon: IconName;
  title: string;
  description: string;
  accentTone: "primary" | "gold";
}

export interface PartnerItem {
  id: string | number;
  name: string;
  logoUrl: string;
}

export interface ProjectItem {
  id: string | number;
  slug: string;
  title: string;
  bengaliTitle: string;
  description: string;
  image: ImageAsset;
  href: string;
  featured?: boolean;
}

export interface WhyRmksItem {
  id: string | number;
  icon: IconName;
  title: string;
  description: string;
  accentTone?: "primary" | "gold";
  wide?: boolean;
}

export interface ImpactMetric {
  id: string | number;
  value: string;
  label: string;
  description?: string;
}

export interface GalleryData {
  eyebrow: string;
  title: string;
  description: string;
  featured: ImageAsset;
  grid: ImageAsset[];
}

export interface NewsArticle {
  id: string | number;
  slug: string;
  category: string;
  categoryTone: "gold" | "primary";
  publishedAt: string;
  title: string;
  excerpt: string;
  image: ImageAsset;
  href: string;
}

export interface ContactInfo {
  address: string;
  corporateAddress?: string;
  phone: string;
  email: string;
  website: string;
}

export interface SiteSettings {
  organizationName: string;
  shortName: string;
  logoUrl: string;
  footerDescription: string;
  copyrightText: string;
  portalTagline: string;
  contact: ContactInfo;
  socialLinks: {
    facebook?: string;
    youtube?: string;
    linkedin?: string;
    instagram?: string;
    email?: string;
  };
}

export interface HomePageData {
  settings: SiteSettings;
  navigation: NavItem[];
  hero: HeroData;
  about: AboutData;
  focusAreas: FocusArea[];
  partners: PartnerItem[];
  projects: ProjectItem[];
  whyRmks: WhyRmksItem[];
  impact: ImpactMetric[];
  gallery: GalleryData;
  news: NewsArticle[];
}

export interface ContactFormPayload {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
