import { ShieldCheck, ShieldAlert, Info, Link2 } from 'lucide-react'

function extractDomain(url) {
  try {
    return new URL(url).hostname
  } catch {
    return 'corporate.reddoorz.com'
  }
}

export function HeroVerificationCard({
  booking,
  viewMode,
  isSuspicious,
  officialPaymentUrl,
}) {
  const verifiedDomain = extractDomain(officialPaymentUrl)

  return (
    <section>
      {/* Top White Summary Block (1:1 visual rhythm with referensi.png) */}
      <div className="bg-white px-4 pt-4 pb-4 border-b border-[#EFEFEF]">
        {viewMode === 'reseller' && (
          <div className="mb-3 rounded-lg bg-[#1F2937] px-3.5 py-2.5 text-white flex items-start gap-2.5">
            <Link2 className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
            <p className="text-[12px] leading-relaxed text-gray-100">
              <span className="font-semibold text-white">Mode Mitra RedSeller:</span>{' '}
              Scroll ke bagian bawah halaman untuk menempelkan link payment resmi dan membuat tautan baru untuk customer.
            </p>
          </div>
        )}

        {isSuspicious && (
          <div className="mb-3 rounded-lg bg-rose-600 px-3.5 py-3 text-white flex items-start gap-2.5">
            <ShieldAlert className="h-4 w-4 text-white shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-semibold">
                Tautan Pembayaran Tidak Terverifikasi
              </p>
              <p className="mt-0.5 text-[11px] text-rose-50 leading-relaxed">
                Domain tautan tidak cocok dengan ekosistem resmi reddoorz.com. Jangan lanjutkan pembayaran atau membagikan kode OTP Anda.
              </p>
            </div>
          </div>
        )}

        {/* Mint Green Top Banner matching referensi.png ("Jumlah yang harus dibayar") */}
        <div
          className={`rounded-lg px-4 py-3 flex items-center justify-between gap-3 ${
            isSuspicious ? 'bg-rose-50' : 'bg-[#E5FAF3]'
          }`}
        >
          <div>
            <span className="text-[12px] font-normal text-[#374151] block">
              Jumlah yang harus dibayar
            </span>
            <p className="text-[17px] font-bold text-[#111827] mt-0.5 tracking-tight">
              {booking.totalAmountFormatted}
            </p>
          </div>

          <div
            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold shrink-0 ${
              isSuspicious
                ? 'bg-rose-100 text-rose-700'
                : 'bg-white/80 text-[#059669]'
            }`}
          >
            {isSuspicious ? (
              <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
            ) : (
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
            )}
            <span>{isSuspicious ? 'Tidak Resmi' : 'Tautan Resmi'}</span>
          </div>
        </div>

        {/* Property Row matching referensi.png */}
        <div className="mt-3.5 flex items-center gap-3 pb-3.5 border-b border-[#F3F4F6]">
          <div className="h-10 w-10 rounded-lg bg-gray-100 border border-gray-200/70 flex items-center justify-center overflow-hidden shrink-0">
            <img
              src="/logos/reddoorz-square.png"
              alt="RedDoorz Property"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className="text-[13px] font-medium text-[#1F2937] truncate">
              {booking.propertyName === '.........'
                ? 'Properti RedDoorz (.........)'
                : booking.propertyName}
            </p>
            <p className="text-[11px] text-[#6B7280] mt-0.5 truncate">
              {booking.checkInDateRange} · {booking.roomType}
            </p>
          </div>
        </div>

        {/* 2-Column Guest & Verification Info matching referensi.png */}
        <div className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-3">
          <div className="min-w-0">
            <span className="text-[12px] font-medium text-[#374151] block">
              Nama Tamu
            </span>
            <span className="text-[12px] text-[#6B7280] mt-0.5 block truncate">
              {booking.guestNameMasked}
            </span>
          </div>

          <div className="min-w-0">
            <span className="text-[12px] font-medium text-[#374151] block">
              Domain Pembayaran
            </span>
            <span
              className={`text-[12px] font-medium mt-0.5 block truncate ${
                isSuspicious ? 'text-rose-600 line-through' : 'text-[#059669]'
              }`}
            >
              {isSuspicious ? 'reddoorz-promo.xyz' : verifiedDomain}
            </span>
          </div>

          <div className="min-w-0">
            <span className="text-[12px] font-medium text-[#374151] block">
              Kode Booking
            </span>
            <span className="text-[12px] text-[#6B7280] mt-0.5 block truncate">
              {booking.bookingId}
            </span>
          </div>

          <div className="min-w-0">
            <span className="text-[12px] font-medium text-[#374151] block">
              Saluran Pemesanan
            </span>
            <span className="text-[12px] text-[#6B7280] mt-0.5 block truncate">
              {booking.resellerPartner}
            </span>
          </div>
        </div>
      </div>

      {/* Subtle Gray Info Bar matching referensi.png ("(i) Silakan pilih salah satu opsi pembayaran di bawah ini") */}
      <div className="bg-[#F5F6F8] px-4 py-3 flex items-start gap-2">
        <Info className="h-4 w-4 text-[#6B7280] shrink-0 mt-0.5 stroke-[1.75]" />
        <p className="text-[12px] leading-relaxed text-[#4B5563]">
          Terima kasih sudah memesan untuk menginap di RedDoorz melalui sales resmi. Silakan pelajari panduan metode pembayaran & keamanan berikut sebelum melanjutkan.
        </p>
      </div>
    </section>
  )
}
