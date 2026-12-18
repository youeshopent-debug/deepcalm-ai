import { notFound, permanentRedirect } from "next/navigation"
import { libraryLocales } from "@/content/core-guides"
import type { Locale } from "@/types"
export function generateStaticParams() { return libraryLocales.map(lang=>({lang})) }
export default async function ScienceTrustRedirect({params}: {params: Promise<{lang:string}>}) {
  const {lang}=await params
  if(!libraryLocales.includes(lang as Locale)) notFound()
  permanentRedirect(`/${lang}/editorial-policy`)
}
