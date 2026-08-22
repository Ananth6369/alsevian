import { NavItem, SiteConfig } from "@/types";

export const SITE_CONFIG: SiteConfig = {
  name: "Alsevian",
  tagline: "The Art & Intelligence of Luxury Horology",
  description:
    "A refined digital publication and discovery platform dedicated to fine timepieces, editorial watch research, horological insights, and objective comparative analysis.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://alsevian.com",
  ogImage: "/images/og-default.jpg",
  publisher: {
    name: "Alsevian Editorial Media",
    logoUrl: "/images/alsevian-logo.svg",
  },
  social: {
    twitter: "https://twitter.com/alsevian",
    instagram: "https://instagram.com/alsevian",
  },
};

export const MAIN_NAVIGATION: NavItem[] = [
  { label: "Guides & Research", href: "/guides" },
  { label: "Buying Guides", href: "/buying-guides" },
  { label: "Comparisons", href: "/comparisons" },
  { label: "Brands", href: "/brands" },
  { label: "Luxury Watches", href: "/watches" },
];

export const FOOTER_NAVIGATION = {
  editorial: [
    { label: "Watch Guides", href: "/guides" },
    { label: "Buying Guides", href: "/buying-guides" },
    { label: "Horological Insights", href: "/insights" },
    { label: "Comparisons", href: "/comparisons" },
  ],
  brands: [
    { label: "Rolex", href: "/brands/rolex" },
    { label: "Patek Philippe", href: "/brands/patek-philippe" },
    { label: "Audemars Piguet", href: "/brands/audemars-piguet" },
    { label: "Vacheron Constantin", href: "/brands/vacheron-constantin" },
    { label: "A. Lange & Söhne", href: "/brands/a-lange-soehne" },
    { label: "Omega", href: "/brands/omega" },
  ],
  company: [
    { label: "Editorial Standards", href: "/editorial-standards" },
    { label: "About Alsevian", href: "/about" },
    { label: "Affiliate Disclosure", href: "/affiliate-disclosure" },
    { label: "Contact & Inquiries", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Sitemap", href: "/sitemap.xml" },
  ],
};
