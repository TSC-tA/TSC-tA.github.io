import type { Metadata, Viewport } from "next";
import { Pixelify_Sans, Space_Mono } from "next/font/google";
import "./globals.css";
import { profile } from "@/content/site";

const pixel = Pixelify_Sans({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-pixel", display: "swap" });
const mono = Space_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-mono", display: "swap" });

const description = `${profile.name} — ${profile.role}. Projects, research, data analysis and experience. Looking for internships in logistics.`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: `${profile.name} — Portfolio`,
  description,
  authors: [{ name: profile.name }],
  alternates: { canonical: "/" },
  openGraph: { type: "website", title: `${profile.name} — Portfolio`, description, url: "/", images: [profile.photo] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#f9a14a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${pixel.variable} ${mono.variable}`}>
      <body>
        {children}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.addEventListener('click',function(e){document.querySelectorAll('details[open]').forEach(function(d){if(!d.contains(e.target)||e.target.closest('nav a'))d.open=false})})`,
          }}
        />
      </body>
    </html>
  );
}
