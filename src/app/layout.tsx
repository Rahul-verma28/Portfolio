import type { Metadata, Viewport } from "next";
import { Big_Shoulders_Display, Inter, JetBrains_Mono, Mrs_Saint_Delafield } from "next/font/google";
import { site } from "@/data/portfolio";
import "./globals.css";

// Self-hosted by next/font (no request to Google at runtime, no layout shift).
const display = Big_Shoulders_Display({ subsets: ["latin"], weight: ["700", "800", "900"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-body", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-mono", display: "swap" });
const sign = Mrs_Saint_Delafield({ subsets: ["latin"], weight: "400", variable: "--font-sign", display: "swap" });

const title = `${site.name} — Software Engineer | Full-Stack Developer (Next.js, Node.js)`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  keywords: [
    "Rahul Verma",
    "Software Engineer",
    "Full Stack Developer",
    "Next.js Developer",
    "React.js Developer",
    "Node.js Developer",
    "TypeScript Developer",
    "MERN Stack Developer",
    "JWT Authentication",
    "RBAC",
    "Docker",
    "Delhi",
    "Portfolio",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    locale: "en_IN",
    url: site.url,
    title,
    description: site.description,
    siteName: `${site.name} Portfolio`,
    firstName: site.firstName,
    lastName: site.lastName,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: "#0e0f0b",
  colorScheme: "dark",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  image: `${site.url}/images/rahul-cutout.webp`,
  jobTitle: "Software Engineer",
  worksFor: { "@type": "Organization", name: site.company },
  address: { "@type": "PostalAddress", addressLocality: "New Delhi", addressCountry: "IN" },
  email: `mailto:${site.email}`,
  sameAs: [site.linkedin, site.github],
  alumniOf: { "@type": "CollegeOrUniversity", name: "Galgotias University" },
  knowsAbout: [
    "Next.js", "React.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "PostgreSQL", "Redis",
    "JWT Authentication", "Role-Based Access Control", "Docker", "AWS EC2", "LLM Integrations",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable} ${sign.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {/* without JavaScript, skip the intro loader so the content is readable */}
        <noscript>
          <style>{`.loader,.cursor{display:none!important}body{overflow:auto!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
