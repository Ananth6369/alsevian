import type { Metadata } from "next";
import { Cormorant_Garamond, Geist } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import { constructMetadata } from "@/lib/seo/metadata";
import { buildWebSiteSchema } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { AppShell } from "@/components/layout/AppShell";

// Display Serif Font for Editorial Headings
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-serif-display",
});

// Body & UI Modern Sans-Serif Font
const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans-body",
});

export const metadata: Metadata = constructMetadata({
  title: "Alsevian — Premium Watch Discovery & Editorial Horology",
  description:
    "A sophisticated digital publication for fine timepieces, editorial watch research, buying guides, and objective comparative analysis.",
  verification: {
    google: "9JYehPx1-4EesJEe5pKZSE2GsPAOrgtVJGmc0zrAfWY",
  },
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const websiteSchema = buildWebSiteSchema();

  return (
    <html lang="en" suppressHydrationWarning className={`${cormorant.variable} ${geist.variable}`}>
      <head>
        <JsonLd data={websiteSchema} />
      </head>
      <body className="bg-[var(--bg-ivory)] text-[var(--fg-charcoal)] antialiased min-h-screen flex flex-col selection:bg-[var(--accent-aubergine)] selection:text-white">
        {/* Accessibility Skip-to-content Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[var(--accent-aubergine)] focus:text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
        >
          Skip to main content
        </a>

        {/* Global Application Shell Wrapping All Pages */}
        <AppShell>{children}</AppShell>
      </body>
      <GoogleAnalytics gaId="G-4QEFEHYZLE" />
    </html>
  );
}
