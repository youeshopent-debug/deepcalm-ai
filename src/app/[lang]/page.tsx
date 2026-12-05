import ShortHome from "@/components/ShortHome"
import { homeCopy } from "@/lib/home-copy"
import type { Locale } from "@/types"

const ALL_LOCALES: Locale[] = ["zh", "en", "ms", "ja", "ko", "th", "es"]

export async function generateStaticParams() {
  return ALL_LOCALES.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const locale = (lang as Locale) || "zh"
  const copy = homeCopy[locale] ?? homeCopy.en
  const title = `${copy[13]} | DeepCalm AI`
  const description = copy[2]

  return {
    title,
    description,
    metadataBase: new URL("https://deepcalm-ai.com"),
    alternates: {
      canonical: `https://deepcalm-ai.com/${locale}`,
      languages: {
        zh: "https://deepcalm-ai.com/zh",
        "x-default": "https://deepcalm-ai.com/zh",
        en: "https://deepcalm-ai.com/en",
        ms: "https://deepcalm-ai.com/ms",
        ja: "https://deepcalm-ai.com/ja",
        ko: "https://deepcalm-ai.com/ko",
        th: "https://deepcalm-ai.com/th",
        es: "https://deepcalm-ai.com/es",
      },
    },
    openGraph: { title, description },
  }
}

export default function Home() {
  const journalAvailable = Boolean(process.env.JOURNAL_SUPABASE_URL && process.env.JOURNAL_SUPABASE_PUBLIC_KEY)
  return <ShortHome journalAvailable={journalAvailable} />
}
