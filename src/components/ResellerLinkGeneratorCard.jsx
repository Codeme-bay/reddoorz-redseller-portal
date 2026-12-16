import { useState } from 'react'
import {
  Link2,
  Copy,
  Check,
  ExternalLink,
  AlertCircle,
  MessageCircle,
} from 'lucide-react'

const SAMPLE_OFFICIAL_URL =
  'https://corporate.reddoorz.com/id-id/external/payments?signature=bd808d670ac5792ea9e30e2f7d7cf2032289f95c&currency=IDR'

export function ResellerLinkGeneratorCard({ onPreviewCustomer }) {
  const [rawUrl, setRawUrl] = useState('')
  const [bookingCode, setBookingCode] = useState('')
  const [generatedUrl, setGeneratedUrl] = useState('')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const handleGenerate = (e) => {
    e.preventDefault()
    const trimmed = rawUrl.trim()

    if (!trimmed) {
      setError('Silakan tempel link payment resmi dari aplikasi RedSeller terlebih dahulu.')
      return
    }

    let parsed
    try {
      parsed = new URL(trimmed.startsWith('http') ? trimmed : `https://${trimmed}`)
    } catch {
      setError('Format tautan tidak valid. Pastikan link diawali https://')
      return
    }

    setError('')
    const origin = window.location.origin
    const cleanBooking = bookingCode.trim()
    const bookingQuery = cleanBooking ? `&bookingId=${encodeURIComponent(cleanBooking)}` : ''
    const finalLink = `${origin}/?pay=${encodeURIComponent(parsed.toString())}${bookingQuery}`
    setGeneratedUrl(finalLink)
    setCopied(false)
  }

  const handleCopy = () => {
    if (!generatedUrl) return
    navigator.clipboard?.writeText(generatedUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleWhatsAppShare = () => {
    if (!generatedUrl) return
    const text = `Halo Kak, berikut link verifikasi & pembayaran resmi RedDoorz untuk pesanan Anda. Di dalamnya tersedia panduan keamanan anti-phishing dan cara bayar sebelum masuk ke halaman pembayaran resmi RedDoorz:\n\n${generatedUrl}`
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <section
      id="reseller-generator"
      className="bg-white border-y border-[#EFEFEF] px-4 py-4"
    >
      <div className="flex items-center gap-2">
        <Link2 className="h-4 w-4 text-[#D11920] shrink-0" />
        <h2 className="text-[14px] font-bold text-[#111827]">
          Buat Link Kepercayaan Customer
        </h2>
      </div>
      <p className="text-[12px] text-[#6B7280] mt-1">
        Tempel link payment resmi RedDoorz hasil bookingan Anda untuk membuat tautan edukasi yang siap dikirim ke customer.
      </p>

      <form onSubmit={handleGenerate} className="space-y-3 mt-3.5">
        <div>
          <div className="flex items-center justify-between mb-1">
            <label
              htmlFor="official-payment-url"
              className="text-[12px] font-medium text-[#374151]"
            >
              Link Payment Resmi RedDoorz
            </label>
            <button
              type="button"
              onClick={() => {
                setRawUrl(SAMPLE_OFFICIAL_URL)
                setError('')
              }}
              className="text-[11px] font-medium text-[#D11920] hover:underline cursor-pointer"
            >
              Isi Contoh Link
            </button>
          </div>
          <input
            id="official-payment-url"
            type="text"
            value={rawUrl}
            onChange={(e) => {
              setRawUrl(e.target.value)
              if (error) setError('')
            }}
            placeholder="https://corporate.reddoorz.com/id-id/external/payments?..."
            className="w-full rounded-lg bg-white border border-[#D1D5DB] px-3 py-2.5 text-[12px] text-[#111827] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D11920]/20 focus:border-[#D11920]"
          />
        </div>

        <div>
          <label
            htmlFor="booking-id-input"
            className="block text-[12px] font-medium text-[#374151] mb-1"
          >
            Kode Booking (Opsional)
          </label>
          <input
            id="booking-id-input"
            type="text"
            value={bookingCode}
            onChange={(e) => setBookingCode(e.target.value)}
            placeholder="Kosongkan untuk tampil sebagai ........."
            className="w-full rounded-lg bg-white border border-[#D1D5DB] px-3 py-2 text-[12px] text-[#111827] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D11920]/20 focus:border-[#D11920]"
          />
        </div>

        {error && (
          <div className="flex items-center gap-1.5 rounded-lg bg-rose-50 border border-rose-200 px-3 py-2 text-[12px] text-rose-700">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <button
          type="submit"
          className="w-full rounded-lg bg-[#D11920] hover:bg-[#B01319] px-4 py-2.5 text-[13px] font-semibold text-white transition cursor-pointer"
        >
          Generate Link untuk Customer
        </button>
      </form>

      {generatedUrl && (
        <div className="mt-4 rounded-lg bg-[#E5FAF3] p-3.5 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-semibold text-[#065F46]">
              Link Baru Siap Dikirim ke Customer
            </span>
          </div>

          <div className="rounded-md bg-white border border-[#BCEFD8] p-2.5 font-mono text-[11px] text-[#111827] break-all select-all">
            {generatedUrl}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#1F2937] hover:bg-gray-800 px-3 py-2 text-[12px] font-medium text-white transition cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Salin Link</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleWhatsAppShare}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#059669] hover:bg-emerald-700 px-3 py-2 text-[12px] font-medium text-white transition cursor-pointer"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Kirim via WA</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => onPreviewCustomer(rawUrl.trim(), bookingCode.trim())}
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-white border border-gray-200 px-3 py-2 text-[12px] font-medium text-[#1F2937] hover:bg-gray-50 transition cursor-pointer"
          >
            <ExternalLink className="h-3.5 w-3.5 text-[#D11920]" />
            <span>Lihat Tampilan yang Dibuka Customer</span>
          </button>
        </div>
      )}
    </section>
  )
}
