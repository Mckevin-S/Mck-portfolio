import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Inter, JetBrains_Mono } from "next/font/google";
import { cookies } from "next/headers";
import "./globals.css";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import ThemeProvider from "../components/ui/ThemeProvider";
import KineticBackground from "../components/ui/KineticBackground";
import { LanguageProvider } from "../lib/language-context";
import { getLang, LANG_COOKIE } from "../lib/i18n";
import {
  SITE_AUTHOR,
  SITE_DESCRIPTION,
  SITE_TITLE,
  SITE_URL,
} from "../lib/constants";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "stage développeur full-stack",
    "développeur full-stack",
    "Java",
    "Spring Boot",
    "React",
    "Next.js",
    "DevOps",
    "Limoges",
  ],
  authors: [{ name: SITE_AUTHOR }],
  alternates: { canonical: "/" },
  icons: {
    icon: "/images/logo.svg",
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
    type: "website",
    locale: "fr_FR",
  },
  twitter: { card: "summary_large_image" },
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const cookieStore = await cookies();
  const lang = getLang(cookieStore.get(LANG_COOKIE)?.value);

  return (
    <html
      lang={lang}
      suppressHydrationWarning
      className={`${geist.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme:dark)').matches))document.documentElement.classList.add('dark')}catch(e){}})()`,
          }}
        />
      </head>
      <body className="relative flex min-h-screen flex-col">
        <KineticBackground />
        <ThemeProvider>
          <LanguageProvider initialLang={lang}>
            <Navbar />
            <div className="flex-1">{children}</div>
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
