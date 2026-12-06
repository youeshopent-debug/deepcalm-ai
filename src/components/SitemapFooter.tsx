"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useLanguage } from "@/context/LanguageContext"
import { getTopicBySlug } from "@/content/topics"

const CATEGORY_KEYS: { i18nKey: string; items: string[] }[] = [
  { i18nKey: "sitemap.categories.sleep",      items: ["insomnia","deep-sleep","sleep-anxiety","nightmare","circadian-rhythm","sleep-hygiene","rem-sleep","napping"] },
  { i18nKey: "sitemap.categories.anxiety",    items: ["stress-relief","panic-attack","social-anxiety","generalized-anxiety","health-anxiety","work-stress","exam-nerves"] },
  { i18nKey: "sitemap.categories.grief_loss", items: ["loss","bereavement","pet-loss","divorce","long-distance"] },
  { i18nKey: "sitemap.categories.loneliness", items: ["solitude","isolation","friendship","social-skills","belonging"] },
  { i18nKey: "sitemap.categories.self_worth", items: ["self-esteem","impostor-syndrome","perfectionism","body-image","comparison","self-compassion"] },
  { i18nKey: "sitemap.categories.relationships", items: ["break-up","communication","trust","co-dependency","boundaries","parenting","family-conflict"] },
  { i18nKey: "sitemap.categories.identity",   items: ["purpose","career-change","quarter-life-crisis","midlife-crisis","cultural-identity"] },
  { i18nKey: "sitemap.categories.mindfulness", items: ["meditation","body-scan","breathwork","gratitude","journaling"] },
  { i18nKey: "sitemap.categories.emotional_health", items: ["anger-management","emotional-regulation","mood-tracking","burnout","resilience"] },
];

const utilityLabels = {
  zh: ["心灵庇护所", "编辑政策"],
  en: ["Sanctuary", "Editorial policy"],
  ms: ["Ruang Tenang", "Dasar editorial"],
  ja: ["くつろぎの空間", "編集方針"],
  ko: ["마음 쉼터", "편집 정책"],
  th: ["พื้นที่พักใจ", "นโยบายบรรณาธิการ"],
  es: ["Refugio", "Política editorial"],
} as const

const browseLabels = {
  zh: "查看全部主题", en: "Browse all topics", ms: "Lihat semua topik",
  ja: "すべてのテーマを見る", ko: "모든 주제 보기", th: "ดูทุกหัวข้อ", es: "Ver todos los temas",
} as const

const linkStyle = "inline-flex min-h-9 items-center rounded-sm py-1 text-sm leading-snug text-[#e2eee8] underline-offset-4 hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c2f4df]"

export default function SitemapFooter() {
  const { tt, locale } = useLanguage();

  const pathname = usePathname().replace(/\/$/, "")
  const compact = [`/${locale}`, `/${locale}/tools`, `/${locale}/support`].includes(pathname)

  return (
    <footer className="relative z-10 w-full border-t border-[#53746b] bg-[#132723] text-[#f4faf6]">
      <div className={`mx-auto max-w-6xl px-4 sm:px-6 ${compact ? "py-3" : "py-8 sm:py-12"}`}>
        {!compact && (
          <nav aria-label={tt("nav.library")} className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-1">
              <h2 className="text-xl font-semibold tracking-tight">{tt("nav.library")}</h2>
              <Link href={`/${locale}/library`} className={`${linkStyle} gap-2 text-[#c2f4df]`}>
                {browseLabels[locale]} <span aria-hidden="true">→</span>
              </Link>
            </div>
            <ul className="flex flex-wrap gap-2">
              {["sleep-hygiene", "stress-relief", "breathwork", "journaling"].map(slug => (
                <li key={slug}>
                  <Link href={`/${locale}/library/${slug}`} className={`${linkStyle} min-h-11 rounded-full border border-[#53746b] bg-[#203b33] px-4`}>
                    {getTopicBySlug(slug, locale)?.title || slug.replace(/-/g, " ")}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="grid gap-x-7 sm:grid-cols-2 lg:grid-cols-3 lg:items-start">
              {CATEGORY_KEYS.map(cat => (
                <details key={cat.i18nKey} className="group min-w-0 border-b border-[#53746b]">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-sm py-2 text-sm font-semibold text-[#e2eee8] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c2f4df] [&::-webkit-details-marker]:hidden">
                    <span>{tt(cat.i18nKey)}</span>
                    <span aria-hidden="true" className="px-1 text-[#c2f4df] group-open:hidden">+</span>
                    <span aria-hidden="true" className="hidden px-1 text-[#c2f4df] group-open:inline">−</span>
                  </summary>
                  <ul className="grid gap-x-4 pb-2 min-[390px]:grid-cols-2">
                    {cat.items.map(slug => (
                      <li key={slug} className="min-w-0">
                        <Link href={`/${locale}/library/${slug}`} className={linkStyle}>
                          <span className="min-w-0 break-words">{getTopicBySlug(slug, locale)?.title || slug.replace(/-/g, " ")}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </nav>
        )}

        <div className={`flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm text-[#d6e8df] ${compact ? "" : "mt-7 border-t border-[#53746b] pt-4"}`}>
          <span>&copy; {new Date().getFullYear()} DeepCalm AI &middot; Midnight Sanctuary</span>
          <div className="flex flex-wrap gap-x-4">
            <Link href={`/${locale}`} className={linkStyle}>{tt("sitemap.home")}</Link>
            <Link href={`/${locale}/tools?tool=checkin#healing-toolbox`} className={linkStyle}>{tt("sitemap.dailyCheckin")}</Link>
            {compact && <Link href={`/${locale}/sanctuary`} className={linkStyle}>{utilityLabels[locale][0]}</Link>}
            <Link href={`/${locale}/editorial-policy`} className={linkStyle}>{utilityLabels[locale][1]}</Link>
            <Link href={`/${locale}/privacy`} className={linkStyle}>{tt("sitemap.privacy")}</Link>
            <Link href={`/${locale}/terms`} className={linkStyle}>{tt("sitemap.terms")}</Link>
            <Link href={`/${locale}/about`} className={linkStyle}>{locale === "ms" ? "Tentang Kami" : tt("sitemap.about")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
