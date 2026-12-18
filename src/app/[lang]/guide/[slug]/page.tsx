import type { Locale } from "@/types"
import { getDict } from "@/lib/getDict"
import { getGuideBySlug, getGuides, guideLocales, guideLabels, getGuideLocale } from "@/content/guides"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { notFound, permanentRedirect } from "next/navigation"

export async function generateStaticParams() {
  return guideLocales.flatMap(lang => getGuides(lang).map(guide => ({ lang, slug: guide.slug })))
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params
  const locale = getGuideLocale(lang)
  const guide = getGuideBySlug(slug, locale)
  if (!guide) return {}
  const canonical = `https://deepcalm-ai.com/${locale}/guide/${slug}`
  return {
    title: `${guide.title} - DeepCalm AI`,
    description: guide.description,
    metadataBase: new URL("https://deepcalm-ai.com"),
    alternates: {
      canonical,
      languages: Object.fromEntries(guideLocales.map(language => [language, `https://deepcalm-ai.com/${language}/guide/${slug}`])),
    },
    openGraph: { title: `${guide.title} - DeepCalm AI`, description: guide.description },
  }
}

export default async function GuideDetailPage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params
  const locale = getGuideLocale(lang)
  const guide = getGuideBySlug(slug, locale)
  if (!guide) notFound()
  // This legacy guide collection has three genuine translations. Do not serve
  // English copies under unrelated hreflang tags and indexable localized URLs.
  if (lang !== locale) permanentRedirect(`/${locale}/guide/${slug}`)
  const dict = getDict(locale as Locale)
  const labels = guideLabels[locale]
  return (
    <main data-ambient-in-flow className="relative z-10 min-h-screen px-4 pb-12 pt-24 sm:px-6">
      <article className="mx-auto max-w-3xl break-words rounded-3xl border border-[#bacfc3] bg-[#f8fcf9] p-5 shadow-lg sm:p-9">
        <Link href={`/${lang}/guide`} className="inline-flex items-center gap-2 text-blue-700 hover:text-blue-800 mb-8">
          <ArrowLeft className="w-4 h-4" /> {dict.guide.backToList}
        </Link>
        <h1 className="text-3xl sm:text-4xl font-bold text-blue-900 mt-2 mb-4">{guide.title}</h1>
        <p className="text-slate-700 mb-3">{guide.description}</p>
        <p className="text-sm text-slate-600 mb-8">{labels.publisher}: DeepCalm AI · {labels.updated}: <time dateTime="2026-12-18">2026-12-18</time></p>
        <div className="space-y-7 text-slate-800">
          {guide.sections.map(section => (
            <section key={section.heading}>
              <h2 className="text-xl font-bold text-blue-900 mb-2">{section.heading}</h2>
              <p className="leading-relaxed">{section.content}</p>
            </section>
          ))}
        </div>
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5">
          <Link href={`/${locale}/${guide.relatedPath}`} className="font-semibold text-blue-800 underline underline-offset-4">{labels.related} →</Link>
        </div>
        <section className="mt-8 border-t border-slate-200 pt-5">
          <h2 className="text-xl font-bold text-blue-900 mb-3">{labels.references}</h2>
          <ul className="space-y-2">
            {guide.references.map(ref => <li key={ref.url}><a className="text-blue-800 underline underline-offset-4" href={ref.url}>{ref.label}</a></li>)}
          </ul>
        </section>
      </article>
    </main>
  )
}
