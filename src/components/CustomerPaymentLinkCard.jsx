import { CheckSquare, Square, Lock, ArrowRight } from 'lucide-react'
import { useState } from 'react'

export function CustomerPaymentLinkCard({
  bookingId,
  officialPaymentUrl,
  isSuspicious,
  onProceed,
}) {
  const checklistItems = [
    {
      id: 'chk-https',
      label: 'Alamat situs sudah sesuai dan berikon gembok (https://)',
    },
    {
      id: 'chk-booking',
      label:
        bookingId && bookingId !== '.........'
          ? `Nomor Booking (${bookingId}) sudah sesuai pesanan saya`
          : 'Detail pesanan pada halaman pembayaran sesuai pesanan saya',
    },
    {
      id: 'chk-otp',
      label: 'Saya memahami untuk tidak membagikan kode OTP kepada siapa pun',
    },
  ]

  const [checked, setChecked] = useState({
    'chk-https': false,
    'chk-booking': false,
    'chk-otp': false,
  })

  const toggleItem = (id) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <section className="bg-white border-y border-[#EFEFEF] px-4 py-4 space-y-3.5">
      <div>
        <h2 className="text-[14px] font-bold text-[#111827]">
          Tautan Pembayaran Resmi RedDoorz
        </h2>
        <p className="text-[12px] text-[#6B7280] mt-0.5">
          Konfirmasi singkat sebelum masuk ke halaman pembayaran resmi.
        </p>
      </div>

      {/* Lightweight Checklist */}
      <div className="space-y-2">
        {checklistItems.map((item) => {
          const isChecked = checked[item.id]
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleItem(item.id)}
              className={`w-full flex items-start gap-2.5 rounded-lg p-2.5 text-left transition cursor-pointer border ${
                isChecked
                  ? 'bg-[#E5FAF3]/60 border-[#BCEFD8] text-[#111827]'
                  : 'bg-[#FAFAFB] border-[#EFEFEF] text-[#4B5563] hover:bg-gray-50'
              }`}
            >
              {isChecked ? (
                <CheckSquare className="h-4 w-4 text-[#059669] shrink-0 mt-0.5" />
              ) : (
                <Square className="h-4 w-4 text-gray-400 shrink-0 mt-0.5" />
              )}
              <span className="text-[12px] leading-snug">{item.label}</span>
            </button>
          )
        })}
      </div>

      {/* Embedded Official Payment Link Box */}
      <div className="rounded-lg bg-[#F9FAFB] border border-[#E5E7EB] p-3 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium text-[#6B7280]">
            Tujuan Tautan Pembayaran
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#059669]">
            <Lock className="h-3 w-3" />
            <span>HTTPS Aman</span>
          </span>
        </div>

        <div className="rounded-md bg-white border border-[#E5E7EB] px-3 py-2 font-mono text-[11px] text-[#1F2937] break-all">
          {isSuspicious
            ? 'http://reddoorz-promo-bayar.xyz/link'
            : officialPaymentUrl}
        </div>

        <button
          type="button"
          onClick={onProceed}
          className={`w-full inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-[13px] font-semibold text-white transition cursor-pointer ${
            isSuspicious
              ? 'bg-rose-700 hover:bg-rose-800'
              : 'bg-[#D11920] hover:bg-[#B01319]'
          }`}
        >
          <span>
            {isSuspicious
              ? 'Tautan Diblokir (Simulasi Phishing)'
              : 'Lanjut ke Pembayaran Resmi'}
          </span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  )
}
