import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { serializeJsonLd } from "@/lib/jsonld";
import { SITE_URL } from "@/lib/siteUrl";
import { THEME_BOOT } from "@/lib/theme";

// Self-hosted by next/font: visitors' browsers never request Google Fonts.
const sans = Geist({ variable: "--font-geist", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const { title, description } = site.meta;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: site.person.name, type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#1e1e1e" },
    { media: "(prefers-color-scheme: light)", color: "#f2f2f0" },
  ],
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.person.name,
  jobTitle: site.person.role,
  description: site.person.summary,
  email: `mailto:${site.person.email}`,
  url: SITE_URL,
  address: { "@type": "PostalAddress", addressLocality: "Vadodara", addressCountry: "IN" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Parul University" },
  sameAs: [site.person.github, site.person.linkedin],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // data-theme is changed before paint by THEME_BOOT, so the server and client markup may differ on this attribute only.
    <html lang="en" data-theme="dark" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT }} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(personSchema) }} />
        {children}
      </body>
    </html>
  );
}
