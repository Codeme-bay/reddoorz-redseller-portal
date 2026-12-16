import { Lock, Ban, KeyRound, CheckCircle2, XCircle, Shield } from 'lucide-react'
import { useState } from 'react'

const RULE_ICONS = {
  'rule-domain': Lock,
  'rule-account': Ban,
  'rule-otp': KeyRound,
}

export function AntiPhishingSection({ rules }) {
  const [compareMode, setCompareMode] = useState('official')

  return (
    <section className="bg-white border-y border-[#EFEFEF] px-4 py-4">
      <h2 className="text-[14px] font-bold text-[#111827]">
        Panduan Keamanan & Anti-Phishing
      </h2>
      <p className="text-[12px] text-[#6B7280] mt-0.5">
        Pastikan tautan dan tujuan pembayaran sesuai standar resmi RedDoorz.
      </p>

      {/* Clean Domain Comparator */}
      <div className="mt-3.5 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB] p-3">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span className="text-[12px] font-medium text-[#374151]">
            Contoh Perbandingan Tautan
          </span>
          <div className="inline-flex rounded-md bg-gray-200/80 p-0.5">
            <button
              type="button"
              onClick={() => setCompareMode('official')}
              className={`px-2.5 py-1 rounded text-[11px] font-medium transition cursor-pointer ${
                compareMode === 'official'
                  ? 'bg-white text-[#059669] shadow-2xs'
                  : 'text-[#6B7280]'
              }`}
            >
              Resmi
            </button>
            <button
              type="button"
              onClick={() => setCompareMode('phishing')}
              className={`px-2.5 py-1 rounded text-[11px] font-medium transition cursor-pointer ${
                compareMode === 'phishing'
                  ? 'bg-white text-[#E11D48] shadow-2xs'
                  : 'text-[#6B7280]'
              }`}
            >
              Palsu
            </button>
          </div>
        </div>

        {compareMode === 'official' ? (
          <div className="rounded-md bg-[#E5FAF3] px-3 py-2.5 flex items-start gap-2">
            <CheckCircle2 className="h-4 w-4 text-[#059669] shrink-0 mt-0.5" />
            <div className="min-w-0">
              <p className="font-mono text-[11px] font-medium text-[#065F46] truncate">
                https://corporate.reddoorz.com/id-id/external/payments?...
              </p>
              <p className="text-[11px] text-[#047857] mt-0.5">
                Menggunakan HTTPS terenkripsi dan domain resmi RedDoorz.
              </p>
            </div>
          </div>
        ) : (
          <div className="rounded-md bg-rose-50 px-3 py-2.5 flex items-start gap-2">
            <XCircle className="h-4 w-4 text-[#E11D48] shrink-0 mt-0.5" />
            <div className="min-w-0">
              <p className="font-mono text-[11px] font-medium text-rose-800 truncate">
                http://reddoorz-promo-bayar.xyz/link
              </p>
              <p className="text-[11px] text-rose-700 mt-0.5">
                Domain mencurigakan, tanpa HTTPS, bukan milik RedDoorz.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Three Golden Rules */}
      <div className="mt-3.5 divide-y divide-[#F0F1F3]">
        {rules.map((rule, idx) => {
          const Icon = RULE_ICONS[rule.id] || Shield
          return (
            <div
              key={rule.id}
              className="py-3 first:pt-1 last:pb-0 flex items-start gap-3"
            >
              <Icon className="h-4 w-4 text-[#4B5563] shrink-0 mt-0.5 stroke-[1.75]" />
              <div className="min-w-0 flex-1">
                <h3 className="text-[13px] font-medium text-[#1F2937]">
                  {idx + 1}. {rule.title}
                </h3>
                <p className="mt-0.5 text-[12px] leading-relaxed text-[#6B7280]">
                  {rule.description}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
