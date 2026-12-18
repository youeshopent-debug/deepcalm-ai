import { findEditorialGuide, guideLabels, hasLibraryEdition, libraryLocales } from "@/content/core-guides"
import { getAllSlugs, getTopicBySlug } from "@/content/topics"
import { insomniaNotes } from "@/content/insomnia-localized"
import { sleepHygieneGuide } from "@/content/sleep-hygiene-localized"
import { mindfulnessGuides } from "@/content/mindfulness-guides"
import { getLocalizedJournaling, journalPageCopy } from "@/content/journaling-localized"
import type { Locale } from "@/types"
import { notFound, redirect } from "next/navigation"
export const dynamic = "force-static"
export function generateStaticParams() {
  return libraryLocales.flatMap(lang=>getAllSlugs().map(slug=>({lang,slug})))
}
export async function generateMetadata({params}: {params:Promise<{lang:string;slug:string}>}) {
  const {lang,slug}=await params
  return {title:"DeepCalm AI — Printable guide",robots:{index:false,follow:true},alternates:{canonical:`https://deepcalm-ai.com/${lang}/library/${slug}`}}
}
type Section={title?:string; text:string}
export default async function LibraryPrintPage({params}: {params:Promise<{lang:string;slug:string}>}) {
  const {lang,slug}=await params
  const locale=lang as Locale
  if(!libraryLocales.includes(locale)||!getTopicBySlug(slug,locale)) notFound()
  if(!hasLibraryEdition(locale,slug)) {
    if(locale!=="en" && hasLibraryEdition("en",slug)) redirect(`/en/library/${slug}/print`)
    notFound()
  }
  let title="", intro="", sections:Section[]=[], sourceLabel="",source=""
  const edit=findEditorialGuide(locale,slug)
  if(edit) {
    const [t,summary,action,example,limit]=edit.copy
    title=t;intro=summary;sections=[{title:guideLabels[locale][0],text:action},{title:guideLabels[locale][1],text:example},{text:limit}]
    sourceLabel=edit.source[0];source=edit.source[1]
  } else if(slug==="insomnia") {
    const c=insomniaNotes[locale]
    title=c[0];intro=c[1];sections=[{title:c[2],text:c[3]+"\n"+c[4]},{title:c[5],text:c[6]},{title:c[7],text:c[8]}]
    sourceLabel=c[10];source="https://www.nhlbi.nih.gov/health/insomnia/diagnosis"
  } else if(slug==="sleep-hygiene") {
    const c=sleepHygieneGuide[locale]
    title=c[0];intro=c[1];sections=[{title:c[2],text:[c[3],c[4],c[5]].join("\n")},{title:c[6],text:c[7]}]
    sourceLabel=c[8];source="https://www.nhlbi.nih.gov/health/insomnia/treatment"
  } else if(slug==="journaling") {
    const c=getLocalizedJournaling(locale) ?? ((locale === "zh" || locale === "en") ? mindfulnessGuides.journaling[locale] : undefined)
    if(!c) notFound()
    title=journalPageCopy[locale][0];intro=c.science;sections=c.fitnessGuide.split("\n").map(line=>line.startsWith("## ")?{title:line.slice(3),text:""}:{text:line})
    sourceLabel="PubMed";source="https://pubmed.ncbi.nlm.nih.gov/35304431/"
  } else notFound()
  return <main data-ambient-in-flow className="relative z-10 mx-auto max-w-3xl px-4 pb-12 pt-24 sm:px-6 print:p-0">
    <article className="rounded-2xl bg-white p-5 text-black sm:p-9 print:p-0">
      <p className="mb-3 text-sm">DeepCalm AI</p>
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="mt-3 whitespace-pre-wrap leading-relaxed">{intro}</p>
      {sections.map((s,i)=><section key={i} className="mt-4 break-inside-avoid">{s.title&&<h2 className="font-bold">{s.title}</h2>}<p className="whitespace-pre-wrap leading-relaxed">{s.text}</p></section>)}
      <p className="mt-5 text-sm"><a href={source} className="break-all underline">{sourceLabel}: {source}</a></p>
      <a className="mt-4 inline-block underline print:hidden" href={`/${locale}/library/${slug}`}>DeepCalm AI →</a>
    </article>
  </main>
}
