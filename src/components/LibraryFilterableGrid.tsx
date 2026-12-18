"use client"

import { useState, useMemo } from "react"
import type { Topic } from "@/content/topics"
import type { Locale } from "@/types"
import LibraryCard from "@/components/LibraryCard"
import LibrarySearchBar from "@/components/LibrarySearchBar"
import CategoryTagCloud from "@/components/CategoryTagCloud"
import MeditationController from "@/components/MeditationController"
import AiCounselor from "@/components/AiCounselor"
import type { CategoryInfo } from "@/components/CategoryTagCloud"
import { CATEGORY_NAMES, CATEGORY_INTROS, categoryIcon } from "@/lib/library-constants"

interface LibraryFilterableGridProps {
  categories: CategoryInfo[]
  allTopics: Topic[]
  categoriesWithTopics: Array<{ cat: string; topics: Topic[] }>
  locale: Locale
  articleLocales?: Record<string, Locale>
}

export default function LibraryFilterableGrid({
  categories,
  allTopics,
  categoriesWithTopics,
  locale,
  articleLocales = {},
}: LibraryFilterableGridProps) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [meditatingSlug, setMeditatingSlug] = useState<string | null>(null)
  const [meditatingEmotion, setMeditatingEmotion] = useState<string>("")
  const [counselingSlug, setCounselingSlug] = useState<string | null>(null)
  const [counselingTitle, setCounselingTitle] = useState<string>("")

  const filteredSections = useMemo(() => {
    if (activeCategory === null) return categoriesWithTopics
    return categoriesWithTopics.filter(({ cat }) => cat === activeCategory)
  }, [activeCategory, categoriesWithTopics])

  const handleStartMeditation = (slug: string, emotion: string) => {
    setMeditatingSlug(slug)
    setMeditatingEmotion(emotion)
  }

  const handleCloseMeditation = () => {
    setMeditatingSlug(null)
    setMeditatingEmotion("")
  }

  const handleStartCounseling = (slug: string, title: string) => {
    setCounselingSlug(slug)
    setCounselingTitle(title)
  }

  const handleCloseCounseling = () => {
    setCounselingSlug(null)
    setCounselingTitle("")
  }

  return (
    <>
      <LibrarySearchBar topics={allTopics} locale={locale} />

      <CategoryTagCloud
        categories={categories}
        activeCategory={activeCategory}
        onChange={setActiveCategory}
        locale={locale}
      />

      <div className="space-y-16">
        {filteredSections.map(({ cat, topics }) => {
          const icon = categoryIcon[cat] || "📖"
          const catName = CATEGORY_NAMES[cat]?.[locale] || cat
          const intro = CATEGORY_INTROS[cat]?.[locale] || ""
          return (
            <div key={cat} id={`cat-${cat}`}>
              <header className="mb-5 rounded-xl bg-[#11251e] px-4 py-3 text-[#e7f0eb] sm:px-5">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="text-xl">{icon}</span>
                  <h2 className="text-xl font-bold text-white">{catName}</h2>
                  <span className="text-xs font-mono">({topics.length})</span>
                </div>
                {intro && (
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed">{intro}</p>
                )}
              </header>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {topics.map((topic) => (
                  <LibraryCard
                    key={topic.slug}
                    slug={topic.slug}
                    title={topic.title}
                    hook={topic.hook}
                    description={topic.description}
                    category={topic.category}
                    locale={locale}
                    articleLocale={articleLocales[topic.slug] ?? locale}
                    onStartMeditation={handleStartMeditation}
                    onStartCounseling={handleStartCounseling}
                  />
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {/* Meditation overlay */}
      {meditatingSlug && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={handleCloseMeditation}
          />
          <div className="relative z-10 w-full max-w-lg mx-4">
            <MeditationController
              onClose={handleCloseMeditation}
              initialEmotion={meditatingEmotion}
              duration="micro"
            />
          </div>
        </div>
      )}

      {/* AiCounselor overlay — 针对话题的 AI 导师咨询 */}
      {counselingSlug && (
        <div className="fixed inset-0 z-40">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={handleCloseCounseling}
          />
          <div className="relative z-10 h-full">
            <AiCounselor
              initialPrompt={counselingTitle}
              onClose={handleCloseCounseling}
            />
          </div>
        </div>
      )}
    </>
  )
}
