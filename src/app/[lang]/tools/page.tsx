import HealingToolbox from "@/components/HealingToolbox"
import { getDict, tt } from "@/lib/getDict"
import type { Locale } from "@/types"

const ZH_TOOLS_TITLE = "睡眠计算器：明早几点起，今晚几点上床？"
const ZH_TOOLS_DESCRIPTION = "选择明早的起床时间，立即查看预留 7、8 或 9 小时在床的上床时间。计算的是在床时长，不是实际睡眠时长。无需登录。"

export function generateMetadata({ params }: { params: { lang: Locale } }) {
  return {
    title: `${params.lang === "zh" ? ZH_TOOLS_TITLE : tt(getDict(params.lang), "sleepCalculator.title")} | DeepCalm AI`,
    ...(params.lang === "zh" ? { description: ZH_TOOLS_DESCRIPTION } : {}),
    alternates: {
      canonical: `/${params.lang}/tools`,
      languages: {
        ...Object.fromEntries(["zh", "en", "ms", "ja", "ko", "th", "es"].map(lang => [lang, `/${lang}/tools`])),
        "x-default": "/en/tools",
      },
    },
  }
}

export default function ToolsPage({ params, searchParams }: { params: { lang: Locale }; searchParams: { tool?: string } }) {
  const isChineseCalculator = params.lang === "zh" && searchParams.tool !== "checkin"
  return (
    <main className="relative z-10 bg-[#f2f7f3] pb-8 pt-20 [[data-cookie-notice]+&]:pt-1">
      {isChineseCalculator ? (
        <header className="mx-auto max-w-6xl px-4 pt-3 sm:px-6">
          <h1 className="max-w-2xl text-balance text-[1.55rem] font-bold leading-tight text-[#17352a] sm:text-3xl">{ZH_TOOLS_TITLE}</h1>
          <p className="mt-2 text-sm leading-relaxed text-[#375e4e]">选起床时间，直接看 7、8、9 小时在床对应的上床时间。</p>
        </header>
      ) : (
        <h1 className="sr-only">{tt(getDict(params.lang), "sleepCalculator.title")}</h1>
      )}
      <HealingToolbox initialTab={searchParams.tool === "checkin" ? "checkin" : "sleep"} />
    </main>
  )
}
