import "../globals.css";
import { OrganizationJsonLd, WebsiteJsonLd } from "@/components/JsonLd";
import AudioFloatingTray from "@/components/AudioFloatingTray";
import BackgroundLayer from "@/components/BackgroundLayer";
import FloatingCounselor from "@/components/FloatingCounselor";
import Header from "@/components/Header";
import MedicalDisclaimer from "@/components/MedicalDisclaimer";
import SitemapFooter from "@/components/SitemapFooter";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import { LanguageProvider } from "@/context/LanguageContext";
import { ThemeProvider } from "@/context/ThemeContext";
import type { Locale } from "@/types";
import type { Metadata } from "next";

export function generateMetadata({ params: { lang } }: { params: { lang: string } }): Metadata {
  return {
    title: "DeepCalm AI — Midnight Sanctuary",
    description:
      "Find your calm in the quiet hours. AI-powered emotional support, sleep guidance, and a community that breathes with you.",
    metadataBase: new URL("https://deepcalm-ai.com"),
    alternates: {
      canonical: `/${lang}`,
      languages: {
        "zh": "/zh",
        "en": "/en",
        "ms": "/ms",
        "ja": "/ja",
        "ko": "/ko",
        "th": "/th",
        "es": "/es",
        "x-default": "/en",
      },
    },
  }
}

const VALID_LOCALES: Locale[] = ['zh', 'en', 'ms', 'ja', 'ko', 'th', 'es']

export default function LangLayout({
  children,
  params: { lang },
}: {
  children: React.ReactNode
  params: { lang: string }
}) {
  const safeLocale: Locale = VALID_LOCALES.includes(lang as Locale) ? (lang as Locale) : 'zh'
  return (
    <html lang={safeLocale}>
      <head>
        <meta name="google-adsense-account" content="ca-pub-9587418043365530" />
        <WebsiteJsonLd />
        <OrganizationJsonLd />
      </head>
      <body className="min-h-screen flex flex-col">
    <LanguageProvider initialLocale={safeLocale} key={lang}>
      <ThemeProvider>
        <div lang={safeLocale} className="dark min-h-screen bg-white/90 text-gray-900 has-[>main.short-home]:flex has-[>main.short-home]:min-h-dvh has-[>main.short-home]:flex-col [&:has([data-chat-expanded])_.chat-page-floaters]:hidden">
          <BackgroundLayer />
          <Header />
          {children}
          <div className="chat-page-floaters">
            <FloatingCounselor />
            <ThemeSwitcher />
            <AudioFloatingTray />
          </div>
          <SitemapFooter />
          <MedicalDisclaimer locale={safeLocale} />
        </div>
      </ThemeProvider>
    </LanguageProvider>
      </body>
    </html>
  )
}
