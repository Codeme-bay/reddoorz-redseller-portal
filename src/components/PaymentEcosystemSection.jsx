import {
  QrCode,
  Store,
  Landmark,
  CreditCard,
  CalendarClock,
  ChevronDown,
  ShieldCheck,
} from 'lucide-react'
import { useState } from 'react'

const ROW_CONFIG = [
  { key: 'qris', icon: QrCode, badge: 'Baru' },
  { key: 'store', icon: Store },
  { key: 'paylater', icon: CalendarClock },
  { key: 'bank', icon: Landmark },
  { key: 'cc', icon: CreditCard },
]

function ProviderBadge({ provider }) {
  return (
    <div className="inline-flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1.5 border border-[#E5E7EB]">
      <img
        src={provider.logo}
        alt={provider.name}
        className="h-4 w-auto max-w-[54px] object-contain"
      />
      <span className="text-[11px] font-medium text-[#374151] whitespace-nowrap">
        {provider.name}
      </span>
    </div>
  )
}

export function PaymentEcosystemSection({ ecosystem, closingAssurance }) {
  const [openKey, setOpenKey] = useState(null)

  return (
    <section>
      {/* Full-width White Payment Accordion Rows (matching referensi.png 1:1) */}
      <div className="bg-white divide-y divide-[#F0F1F3] border-y border-[#EFEFEF]">
        {ROW_CONFIG.map(({ key, icon: Icon, badge }) => {
          const item = ecosystem[key]
          const isOpen = openKey === key
          return (
            <div key={key}>
              <button
                type="button"
                onClick={() => setOpenKey(isOpen ? null : key)}
                className="w-full px-4 py-4 flex items-center justify-between gap-3 text-left hover:bg-[#FAFAFB] transition cursor-pointer"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <Icon className="h-5 w-5 text-[#374151] shrink-0 stroke-[1.6]" />
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-[14px] font-normal text-[#1F2937] truncate">
                      {item.label}
                    </span>
                    {badge && (
                      <span className="rounded bg-[#E5195E] px-1.5 py-0.5 text-[10px] font-semibold text-white leading-none">
                        {badge}
                      </span>
                    )}
                  </div>
                </div>
                <ChevronDown
                  className={`h-4 w-4 text-[#9CA3AF] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#374151]' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-4 pb-4 pt-3 bg-[#FAFAFB] border-t border-[#F0F1F3]">
                  <p className="text-[12px] text-[#6B7280] mb-3">
                    {item.subtitle}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-3.5">
                    {item.providers.map((provider) => (
                      <ProviderBadge key={provider.name} provider={provider} />
                    ))}
                  </div>

                  <ol className="space-y-2">
                    {item.steps.map((step, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2.5 text-[12px] text-[#374151]"
                      >
                        <span className="h-4 w-4 rounded-full bg-gray-200/80 text-[#1F2937] font-semibold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                          {index + 1}
                        </span>
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Subtle Official Account Assurance Strip */}
      <div className="bg-white px-4 py-3 border-b border-[#EFEFEF] flex items-start gap-2">
        <ShieldCheck className="h-4 w-4 text-[#059669] shrink-0 mt-0.5" />
        <p className="text-[12px] text-[#065F46] leading-relaxed">
          {closingAssurance.highlight}
        </p>
      </div>
    </section>
  )
}
