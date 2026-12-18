import { libraryLocales } from "@/content/core-guides"
import type { Locale } from "@/types"
import { notFound, permanentRedirect } from "next/navigation"
export function generateStaticParams() { return libraryLocales.map(lang=>({lang})) }
export default async function SleepScienceRedirect({params}: {params: Promise<{lang:string}>}) {
  const {lang}=await params
  if(!libraryLocales.includes(lang as Locale)) notFound()
  permanentRedirect(`/${lang}/library/circadian_rhythm_deep`)
}
