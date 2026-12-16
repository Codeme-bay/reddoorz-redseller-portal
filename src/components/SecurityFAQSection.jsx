import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

const CATEGORIES = ['Semua', 'Pembayaran Aman', 'MFA', 'Pemulihan Akun']

export function SecurityFAQSection({ faqItems }) {
  const [selectedCategory, setSelectedCategory] = useState('Semua')
  const [openId, setOpenId] = useState(null)

  const filteredItems =
    selectedCategory === 'Semua'
      ? faqItems
      : faqItems.filter((item) => item.category === selectedCategory)

  return (
    <section className="bg-white border-y border-[#EFEFEF]">
      <div className="px-4 pt-4 pb-2.5">
        <h2 className="text-[14px] font-bold text-[#111827]">
          Pertanyaan Umum & Keamanan (FAQ)
        </h2>

        {/* Clean Category Filter Pills */}
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pt-2.5 pb-1">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-3 py-1 text-[11px] font-medium whitespace-nowrap transition cursor-pointer shrink-0 ${
                  active
                    ? 'bg-[#1F2937] text-white'
                    : 'bg-[#F3F4F6] text-[#4B5563] hover:bg-gray-200/80'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>
      </div>

      {/* Full-Width Clean Accordion Rows matching referensi.png */}
      <div className="divide-y divide-[#F0F1F3] border-t border-[#F0F1F3]">
        {filteredItems.map((item) => {
          const isOpen = openId === item.id
          return (
            <div key={item.id}>
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#FAFAFB] transition cursor-pointer"
              >
                <p className="text-[13px] font-normal text-[#1F2937] leading-snug">
                  {item.question}
                </p>
                <ChevronDown
                  className={`h-4 w-4 text-[#9CA3AF] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#374151]' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-4 pb-3.5 pt-2 text-[12px] leading-relaxed text-[#4B5563] bg-[#FAFAFB] border-t border-[#F0F1F3]">
                  {item.answer}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
