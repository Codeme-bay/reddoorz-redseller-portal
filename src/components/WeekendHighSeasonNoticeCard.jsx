import { AlertCircle } from 'lucide-react'

export function WeekendHighSeasonNoticeCard({ advisory }) {
  return (
    <section className="bg-white px-4 py-3.5 border-y border-[#EFEFEF]">
      <div className="rounded-lg bg-[#FFFBEB] border border-[#FDE68A] px-3.5 py-3 flex items-start gap-2.5">
        <AlertCircle className="h-4 w-4 text-[#D97706] shrink-0 mt-0.5" />
        <div className="min-w-0">
          <h2 className="text-[12px] font-semibold text-[#92400E]">
            {advisory.title}
          </h2>
          <p className="mt-1 text-[12px] leading-relaxed text-[#78350F]/90">
            {advisory.message}
          </p>
        </div>
      </div>
    </section>
  )
}
