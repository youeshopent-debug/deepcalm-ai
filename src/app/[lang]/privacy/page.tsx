import type { Locale } from "@/types"
import { getDict } from "@/lib/getDict"
import { privacyCopy } from "@/lib/privacy-copy"
import { notFound } from "next/navigation"
import { Shield } from "lucide-react"

const locales: Locale[] = ["zh", "en", "ms", "ja", "ko", "th", "es"];

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!locales.includes(lang as Locale)) notFound()
  const dict = getDict(lang as Locale)
  return {
    title: dict.privacy.meta_title,
    description: privacyCopy[lang as Locale].intro,
    metadataBase: new URL("https://deepcalm-ai.com"),
    alternates: {
      canonical: `https://deepcalm-ai.com/${lang}/privacy`,
      languages: {
        zh: "https://deepcalm-ai.com/zh/privacy",
        en: "https://deepcalm-ai.com/en/privacy",
        ms: "https://deepcalm-ai.com/ms/privacy",
        ja: "https://deepcalm-ai.com/ja/privacy",
        ko: "https://deepcalm-ai.com/ko/privacy",
        th: "https://deepcalm-ai.com/th/privacy",
        es: "https://deepcalm-ai.com/es/privacy",
      },
    },
    openGraph: {
      title: dict.privacy.meta_title,
      description: privacyCopy[lang as Locale].intro,
    },
  }
}

export default async function PrivacyPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!locales.includes(lang as Locale)) notFound()
  const p = getDict(lang as Locale).privacy
  const c = privacyCopy[lang as Locale]
  const sections = [
    { id: "ai-chat", title: c.chat[0], desc: c.chat[1], link: ["https://developers.openai.com/api/docs/guides/your-data", "OpenAI API"] },
    { id: "browser-data", title: c.browser[0], desc: c.browser[1] },
    { id: "mood-journal", title: c.journal[0], desc: c.journal[1] },
    { id: "advertising", title: c.ads[0], desc: c.ads[1], link: ["https://policies.google.com/technologies/partner-sites", c.ads[2]] },
    { id: "contact", title: c.contact[0], desc: c.contact[1], link: ["mailto:youeshopent@gmail.com", "youeshopent@gmail.com"] },
  ]
  return (
    <main data-ambient-in-flow className="relative z-10 min-h-screen px-4 pb-12 pt-24 sm:px-6">
      <div className="mx-auto max-w-4xl overflow-hidden rounded-[2rem] border border-[#c9d9d0] bg-[#f8fcf9] text-[#172a24] shadow-xl">
        <header className="bg-gradient-to-br from-[#143a30] to-[#224e43] px-6 py-8 text-[#f5fcf7] sm:px-12 sm:py-12">
          <div className="mb-5 inline-flex rounded-2xl border border-[#77a898] bg-[#285548] p-3 text-[#daf5e7]">
            <Shield aria-hidden="true" className="h-7 w-7" />
          </div>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">{p.title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#ecf7ef]">{c.intro}</p>
        </header>
        <div className="divide-y divide-[#d6e3db] px-6 sm:px-12">
          {sections.map(({ id, title, desc, link }) => (
            <section key={id} id={id} className="scroll-mt-20 py-6 sm:py-8">
              <h2 className="text-lg font-semibold sm:text-xl">{title}</h2>
              <p className="mt-2 whitespace-pre-line text-base leading-relaxed text-[#354c42]">{desc}</p>
              {link && <a className="mt-3 inline-block break-all font-semibold text-[#214b3a] underline underline-offset-4" href={link[0]}>{link[1]}</a>}
            </section>
          ))}
        </div>
      </div>
    </main>
  )
}
