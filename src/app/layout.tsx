import type { Metadata } from "next";
import { Orbitron, Plus_Jakarta_Sans, Caveat, Playpen_Sans_Arabic, Vibes } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const playpenArabic = Playpen_Sans_Arabic({
  variable: "--font-playpen-arabic",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
});

const vibesArabic = Vibes({
  variable: "--font-vibes-arabic",
  subsets: ["arabic", "latin"],
  weight: ["400"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://ali-mo7amed-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Ali Mohamed Ali | علي محمد علي (ابن حلوان) — Programmer & Designer",
    template: "%s | Ali Mohamed Ali",
  },
  description:
    "الموقع الرسمي للمبرمج والمصمم علي محمد علي (Ali Mohamed Ali — ابن حلوان / abnihelwan). مطور Full Stack ومؤسس مشاريع برمجية وأنظمة POS ومواقع ويب احترافية في القاهرة وحلوان.",
  keywords: [
    "Ali Mohamed Ali",
    "علي محمد علي",
    "ابن حلوان",
    "abnihelwan",
    "Ali Mohamed",
    "ASAS Software Solutions",
    "Full Stack Developer Egypt",
    "Helwan Developer",
    "مبرمج حلوان",
    "مصمم مواقع القاهرة",
    "ElJoker Print",
  ],
  authors: [{ name: "Ali Mohamed Ali (ابن حلوان)" }],
  creator: "Ali Mohamed Ali",
  publisher: "Ali Mohamed Ali",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    locale: "ar_EG",
    alternateLocale: ["en_US"],
    title: "Ali Mohamed Ali | علي محمد علي (ابن حلوان) — Programmer & Designer",
    description:
      "البورتفوليو الرسمي للمبرمج والمصمم علي محمد علي (ابن حلوان) — مواقع ويب، أنظمة كاشير POS، وتطبيقات متكاملة.",
    siteName: "Ali Mohamed Ali Portfolio",
    images: [
      {
        url: "/images/ali-profile.png",
        width: 1200,
        height: 1200,
        alt: "Ali Mohamed Ali — ابن حلوان",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ali Mohamed Ali | علي محمد علي (ابن حلوان)",
    description:
      "Full Stack Developer & Designer — C#, .NET, React, Next.js, Firebase.",
    images: ["/images/ali-profile.png"],
  },
};

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ali Mohamed Ali",
  alternateName: ["علي محمد علي", "ابن حلوان", "abnihelwan"],
  birthDate: "2005-09-05",
  jobTitle: "Full Stack Developer & UI/UX Designer",
  homeLocation: {
    "@type": "Place",
    name: "Helwan, Cairo, Egypt",
  },
  sameAs: [
    "https://www.facebook.com/ABNIHeLwAn",
    "https://www.instagram.com/abnihelwan?evlk=ajM2czBnYmhmaGRs",
    "https://www.linkedin.com/in/ali-mohamed-113bb242b/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${jakarta.variable} ${playpenArabic.variable} ${vibesArabic.variable} ${caveat.variable} dark scroll-smooth`}
    >
      <body className="min-h-screen bg-[#040711] text-slate-100 font-sans antialiased selection:bg-sky-500/30 selection:text-sky-200 overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
