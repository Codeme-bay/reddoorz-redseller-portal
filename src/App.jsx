import { useState, useMemo } from 'react'
import { ArrowRight, ArrowDown, Phone, ChevronRight } from 'lucide-react'
import { MOCK_DATA } from './data/mockData'
import { BrandTrustHeader } from './components/BrandTrustHeader'
import { HeroVerificationCard } from './components/HeroVerificationCard'
import { WeekendHighSeasonNoticeCard } from './components/WeekendHighSeasonNoticeCard'
import { AntiPhishingSection } from './components/AntiPhishingSection'
import { PaymentEcosystemSection } from './components/PaymentEcosystemSection'
import { SecurityFAQSection } from './components/SecurityFAQSection'
import { ResellerLinkGeneratorCard } from './components/ResellerLinkGeneratorCard'
import { CustomerPaymentLinkCard } from './components/CustomerPaymentLinkCard'

const DEFAULT_OFFICIAL_URL =
  'https://corporate.reddoorz.com/id-id/external/payments?signature=bd808d670ac5792ea9e30e2f7d7cf2032289f95c&currency=IDR'

export default function App() {
  const initialParams = useMemo(() => {
    const params = new URLSearchParams(window.location.search)
    const payParam = params.get('pay')
    const modeParam = params.get('mode')
    return {
      bookingId: params.get('bookingId') || MOCK_DATA.bookingContext.bookingId,
      officialUrl: payParam || DEFAULT_OFFICIAL_URL,
      viewMode: payParam || modeParam === 'customer' ? 'customer' : 'reseller',
      status: params.get('status') === 'suspicious' ? 'suspicious' : 'verified',
    }
  }, [])

  const [viewMode, setViewMode] = useState(initialParams.viewMode)
  const [demoState, setDemoState] = useState(initialParams.status)
  const [officialPaymentUrl, setOfficialPaymentUrl] = useState(initialParams.officialUrl)
  const [activeBookingId, setActiveBookingId] = useState(initialParams.bookingId)

  const bookingContext = useMemo(
    () => ({
      ...MOCK_DATA.bookingContext,
      bookingId: activeBookingId,
    }),
    [activeBookingId]
  )

  const isSuspicious = viewMode === 'customer' && demoState === 'suspicious'

  const handleSelectMode = (nextViewMode, nextDemoState) => {
    setViewMode(nextViewMode)
    setDemoState(nextDemoState)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handlePreviewCustomerFromGenerator = (pastedUrl, bookingCode) => {
    if (pastedUrl) {
      setOfficialPaymentUrl(
        pastedUrl.startsWith('http') ? pastedUrl : `https://${pastedUrl}`
      )
    }
    setActiveBookingId(bookingCode || MOCK_DATA.bookingContext.bookingId)
    setViewMode('customer')
    setDemoState('verified')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollToGenerator = () => {
    const el = document.getElementById('reseller-generator')
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleDirectPaymentRedirect = () => {
    if (isSuspicious) {
      alert(
        'Peringatan Keamanan: Tautan ini terdeteksi mencurigakan (Simulasi Phishing). Jangan lanjutkan pembayaran.'
      )
      return
    }
    if (officialPaymentUrl) {
      window.location.href = officialPaymentUrl
    }
  }

  return (
    <div className="min-h-dvh w-full bg-[#F5F6F8] flex justify-center">
      {/* Clean Mobile-First Container matching referensi.png */}
      <div className="relative w-full max-w-[460px] min-h-dvh flex flex-col bg-[#F5F6F8] md:border-x md:border-[#E5E7EB] md:shadow-xs">
        <BrandTrustHeader
          viewMode={viewMode}
          demoState={demoState}
          isSuspicious={isSuspicious}
          onSelectMode={handleSelectMode}
        />

        <main className="flex-1 pb-24 space-y-2.5">
          <HeroVerificationCard
            booking={bookingContext}
            viewMode={viewMode}
            isSuspicious={isSuspicious}
            officialPaymentUrl={officialPaymentUrl}
          />

          <PaymentEcosystemSection
            ecosystem={MOCK_DATA.paymentEcosystem}
            closingAssurance={MOCK_DATA.closingAssurance}
          />

          <WeekendHighSeasonNoticeCard advisory={MOCK_DATA.weekendAdvisory} />

          <AntiPhishingSection rules={MOCK_DATA.antiPhishingRules} />

          <SecurityFAQSection faqItems={MOCK_DATA.faqItems} />

          {viewMode === 'reseller' ? (
            <ResellerLinkGeneratorCard
              onPreviewCustomer={handlePreviewCustomerFromGenerator}
            />
          ) : (
            <CustomerPaymentLinkCard
              bookingId={bookingContext.bookingId}
              officialPaymentUrl={officialPaymentUrl}
              isSuspicious={isSuspicious}
              onProceed={handleDirectPaymentRedirect}
            />
          )}

          {/* Help Section matching referensi.png 1:1 */}
          <section className="bg-white border-y border-[#EFEFEF] px-4 pt-5 pb-4">
            <h2 className="text-[14px] font-bold text-[#111827]">
              Butuh bantuan?
            </h2>
            <p className="text-[12px] text-[#4B5563] mt-1 leading-relaxed">
              Jika Anda mengalami kendala pembayaran, silakan hubungi tim bantuan kami di bawah ini.
            </p>
            <a
              href="tel:+622180629666"
              className="mt-3 pt-3 border-t border-[#F0F1F3] flex items-center justify-between hover:opacity-80 transition"
            >
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#374151] stroke-[1.75]" />
                <span className="text-[14px] font-semibold text-[#111827]">
                  Hubungi kami di +62 21 80629666
                </span>
              </div>
              <ChevronRight className="h-4 w-4 text-[#9CA3AF]" />
            </a>
          </section>
        </main>

        {/* Clean Sticky Bottom Bar */}
        <footer className="sticky bottom-0 z-30 bg-white border-t border-[#EFEFEF] px-4 py-3 shadow-[0_-2px_10px_rgba(0,0,0,0.03)]">
          {viewMode === 'reseller' ? (
            <button
              type="button"
              onClick={scrollToGenerator}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#1F2937] hover:bg-gray-800 px-4 py-3 text-[13px] font-semibold text-white transition cursor-pointer"
            >
              <span>Tempel Link Payment & Generate</span>
              <ArrowDown className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleDirectPaymentRedirect}
              className={`w-full inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-[13px] font-semibold text-white transition cursor-pointer ${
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
          )}
        </footer>
      </div>
    </div>
  )
}
