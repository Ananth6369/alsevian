import { NavItem, SiteConfig } from "@/types";

export const SITE_CONFIG: SiteConfig = {
  name: "Alsevian",
  tagline: "Independent Luxury Editorial & Horology Research",
  description:
    "Alsevian is an independent luxury editorial publication helping readers discover, understand and compare watches, fashion, accessories and thoughtfully selected luxury products.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://alsevian-3lsp.vercel.app",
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
  { label: "Explore Luxury", href: "/luxury" },
  { label: "Guides & Research", href: "/guides" },
  { label: "Comparisons", href: "/comparisons" },
  { label: "Brands", href: "/brands" },
  { label: "Luxury Watches", href: "/watches" },
];

export const FOOTER_NAVIGATION = {
  editorial: [
    { label: "Luxury Platform", href: "/luxury" },
    { label: "Watch Guides", href: "/guides" },
    { label: "Comparisons", href: "/comparisons" },
    { label: "Education & Mechanics", href: "/education" },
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
    { label: "Research Methodology", href: "/about/editorial-methodology" },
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
