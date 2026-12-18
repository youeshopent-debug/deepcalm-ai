import { libraryLocales } from "@/content/core-guides"
import type { Locale } from "@/types"
import { notFound, permanentRedirect } from "next/navigation"
const scenarios: Record<string,string> = {
  "workplace-burnout":"burnout", "student-exam":"exam-nerves", "public-speaking":"social-anxiety",
  "social-anxiety":"social-anxiety", "health-anxiety":"health-anxiety", "impostor-syndrome":"impostor-syndrome"
}
export function generateStaticParams() {
  return libraryLocales.flatMap(lang=>Object.keys(scenarios).map(slug=>({lang,slug})))
}
export default async function AnxietyRedirect({params}: {params: Promise<{lang:string;slug:string}>}) {
  const {lang,slug}=await params
  const topic=scenarios[slug]
  if(!libraryLocales.includes(lang as Locale)||!Object.prototype.hasOwnProperty.call(scenarios,slug)) notFound()
  permanentRedirect(`/${lang}/library/${topic}`)
}
