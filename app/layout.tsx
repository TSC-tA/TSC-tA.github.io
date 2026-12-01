import type { Metadata, Viewport } from "next";
import { Saira_Condensed, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { profile, fullName } from "@/content/profile";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LightsOut from "@/components/LightsOut";

const display = Saira_Condensed({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--font-display", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

const description = `${fullName} — ${profile.headline}. Portfolio of engineering, logistics and supply chain projects, research, internships and experience.`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: `${fullName} — ${profile.headline}`, template: `%s · ${fullName}` },
  description,
  keywords: ["engineering portfolio", "logistics", "supply chain", "CAD", "research", "Formula 1", fullName],
  authors: [{ name: fullName }],
  alternates: { canonical: "/" },
  openGraph: { type: "website", title: `${fullName} — Portfolio`, description, url: "/", siteName: fullName },
  twitter: { card: "summary_large_image", title: `${fullName} — Portfolio`, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#f8f3ea", colorScheme: "light" };

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: fullName,
  jobTitle: profile.headline,
  url: profile.siteUrl,
  sameAs: [profile.linkedin, profile.github].filter(Boolean),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js');try{if(sessionStorage.getItem('lights-out'))document.documentElement.classList.add('lo-seen')}catch(e){}`,
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-racing focus:px-4 focus:py-2">
          Skip to content
        </a>
        <LightsOut />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
