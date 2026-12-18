import type { Metadata } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { siteProfile, siteUrl } from "@/data/portfolioData";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif-google",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-google",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono-google",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${siteProfile.name} — AI/ML Engineer, Data Analyst & Developer`,
  description: siteProfile.shortBio,
  keywords: [
    "Sri Kanth V",
    "AI/ML Engineer",
    "Data Analyst",
    "Software Developer",
    "Full-Stack Developer",
    "Power BI",
    "Next.js",
    "Python",
    "Machine Learning",
    "BharatAgri 360",
    "MY AI CLASS",
    "SJC Institute of Technology",
    "Doddaballapura",
  ],
  authors: [{ name: siteProfile.name, url: siteUrl }],
  creator: siteProfile.name,
  alternates: {
    canonical: siteUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: `${siteProfile.name} — AI/ML Engineer, Data Analyst & Developer`,
    description: siteProfile.shortBio,
    url: siteUrl,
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
    title: `${siteProfile.name} — AI/ML Engineer, Data Analyst & Developer`,
    description: siteProfile.shortBio,
    images: [siteProfile.portraitSrc],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteProfile.name,
  url: siteUrl,
  image: `${siteUrl}${siteProfile.portraitSrc}`,
  jobTitle: siteProfile.roleLine,
  description: siteProfile.shortBio,
  email: `mailto:${siteProfile.email}`,
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "SJC Institute of Technology",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Doddaballapura",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  sameAs: [siteProfile.socials.linkedin, siteProfile.socials.github],
};

const themeInitScript = `
  try {
    if (localStorage.getItem('theme') !== 'light') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#FAF9F6] font-sans text-[16px] leading-[1.6] text-[#111827] transition-colors duration-300 antialiased dark:bg-[#0B1120] dark:text-[#F8FAFC]">
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
