import Link from "next/link"
import type { Metadata } from "next"
import type { Locale } from "@/types"
import { windDownCopy } from "@/lib/wind-down-copy"
import { homeCopy } from "@/lib/home-copy"
import WindDownStart from "@/components/WindDownStart"
import { notFound } from "next/navigation"

const locales = Object.keys(windDownCopy) as Locale[]
export function generateStaticParams() { return locales.map(lang => ({ lang })) }

export function generateMetadata({ params: {lang} }: { params: { lang: Locale } }): Metadata {
  const copy = windDownCopy[lang]
  if (!copy) notFound()
  const title = `${copy[0]} | DeepCalm AI`
  const description = copy[1]
  return {
    title, description,
    alternates: {
      canonical: `/${lang}/wind-down`,
      languages: { ...Object.fromEntries(locales.map(l => [l, `/${l}/wind-down`])), "x-default": "/en/wind-down" },
    },
    openGraph: { title, description },
  }
}

export default function WindDownPage({ params: {lang} }: { params: {lang: Locale} }) {
  const copy = windDownCopy[lang]
  if (!copy) notFound()
  const [title, intro, how, comfort, journal] = copy
  return (
    <main className="relative z-10 mx-auto min-h-[68vh] max-w-3xl px-4 pb-12 pt-20 sm:px-6">
      <section className="rounded-3xl border border-[#719486] bg-[#132723] p-6 text-[#f4faf6] sm:p-10">
        <h1 className="max-w-2xl text-balance text-3xl font-bold sm:text-5xl">{title}</h1>
        <p className="mt-3 text-base leading-relaxed text-[#e0efe7]">{intro}</p>
        <WindDownStart buttonLabel={homeCopy[lang][3]} />
        <h2 className="mt-7 text-lg font-semibold">{how}</h2>
        <p className="mt-2 text-sm leading-relaxed text-[#e0efe7]">{comfort}</p>
        <Link href={`/${lang}/library/journaling`} className="mt-6 inline-block font-semibold text-[#c9f0d3] underline underline-offset-4">{journal}</Link>
      </section>
    </main>
  )
}
