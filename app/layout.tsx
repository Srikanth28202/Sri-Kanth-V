import type { Metadata } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import { siteProfile } from "@/data/portfolioData";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif-google",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-google",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://sri-kanth-v.vercel.app"
  ),
  title: `${siteProfile.name} — AI/ML Engineer, Data Analyst & Developer`,
  description: siteProfile.shortBio,
  keywords: [
    "Sri Kanth V",
    "AI/ML Engineer",
    "Data Analyst",
    "Software Developer",
    "Power BI",
    "Next.js",
    "Python",
    "SJC Institute of Technology",
  ],
  authors: [{ name: siteProfile.name }],
  openGraph: {
    title: `${siteProfile.name} — Portfolio`,
    description: siteProfile.shortBio,
    type: "website",
    locale: "en_IN",
    siteName: siteProfile.name,
    images: [
      {
        url: siteProfile.portraitSrc,
        width: 960,
        height: 1080,
        alt: siteProfile.portraitAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteProfile.name} — Portfolio`,
    description: siteProfile.shortBio,
    images: [siteProfile.portraitSrc],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-screen bg-[#FAF9F6] text-[#111827] antialiased">
        {children}
      </body>
    </html>
  );
}
