import JournalPage from "@/components/JournalPage"

export const dynamic = "force-dynamic"

export default function Journal({ params }: { params: { lang: string } }) {
  const previewOnly = process.env.VERCEL_ENV === "preview" &&
    (!process.env.JOURNAL_SUPABASE_URL || !process.env.JOURNAL_SUPABASE_PUBLIC_KEY)
  return <JournalPage params={params} previewOnly={previewOnly} />
}
