import { getAllSlugs, getTopicBySlug } from "@/content/topics"
import { libraryLocales } from "@/content/core-guides"
import type { Locale } from "@/types"
import { notFound, permanentRedirect } from "next/navigation"

export function generateStaticParams() {
  return libraryLocales.flatMap(lang => getAllSlugs().map(slug => ({lang,slug})))
}
export default async function TopicRedirect({params}: {params: Promise<{lang:string;slug:string}>}) {
  const {lang,slug}=await params
  if(!libraryLocales.includes(lang as Locale) || !getTopicBySlug(slug,lang as Locale)) notFound()
  permanentRedirect(`/${lang}/library/${slug}`)
}
