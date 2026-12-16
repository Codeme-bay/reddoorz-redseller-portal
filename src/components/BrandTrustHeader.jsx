import {
  Lock,
  ShieldAlert,
  ChevronDown,
  Link2,
  ShieldCheck,
} from 'lucide-react'
import { useState, useRef, useEffect } from 'react'

export function BrandTrustHeader({
  viewMode,
  demoState,
  isSuspicious,
  onSelectMode,
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const modeLabel =
    viewMode === 'reseller'
      ? 'Mode Mitra'
      : demoState === 'suspicious'
        ? 'Demo Phishing'
        : 'Terenkripsi'

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#EFEFEF] px-4 py-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <img
            src="/logos/reddoorz-logo.png"
            alt="RedDoorz"
            className="h-6 w-auto object-contain shrink-0"
          />
          <span className="text-[11px] font-medium text-[#6B7280] border-l border-gray-200 pl-2 whitespace-nowrap">
            RedSeller Resmi
          </span>
        </div>

        {/* Clean Integrated Status / Prototype Mode Switcher */}
        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium border transition cursor-pointer ${
              isSuspicious
                ? 'bg-rose-50 text-rose-700 border-rose-200'
                : viewMode === 'reseller'
                  ? 'bg-gray-100 text-[#1F2937] border-gray-200 hover:bg-gray-200/70'
                  : 'bg-[#E5FAF3] text-[#059669] border-[#C5F0DF]'
            }`}
            title="Ganti Mode Prototype"
          >
            {isSuspicious ? (
              <ShieldAlert className="h-3 w-3 shrink-0" />
            ) : viewMode === 'reseller' ? (
              <Link2 className="h-3 w-3 shrink-0 text-[#D11920]" />
            ) : (
              <Lock className="h-3 w-3 shrink-0" />
            )}
            <span>{modeLabel}</span>
            <ChevronDown className="h-3 w-3 opacity-70" />
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-1.5 w-60 rounded-xl bg-white p-1.5 shadow-lg border border-gray-200 z-50">
              <p className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                Tampilan Prototype
              </p>
              <button
                type="button"
                onClick={() => {
                  onSelectMode('reseller', 'verified')
                  setMenuOpen(false)
                }}
                className={`w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-left transition cursor-pointer ${
                  viewMode === 'reseller'
                    ? 'bg-rose-50 text-[#D11920]'
                    : 'text-[#374151] hover:bg-gray-50'
                }`}
              >
                <Link2 className="h-3.5 w-3.5 shrink-0" />
                <span>Tampilan 1: Mitra (Generator)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onSelectMode('customer', 'verified')
                  setMenuOpen(false)
                }}
                className={`w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-left transition cursor-pointer ${
                  viewMode === 'customer' && demoState === 'verified'
                    ? 'bg-emerald-50 text-[#059669]'
                    : 'text-[#374151] hover:bg-gray-50'
                }`}
              >
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                <span>Tampilan 2: Customer (Aman)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onSelectMode('customer', 'suspicious')
                  setMenuOpen(false)
                }}
                className={`w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-left transition cursor-pointer ${
                  viewMode === 'customer' && demoState === 'suspicious'
                    ? 'bg-rose-50 text-rose-700'
                    : 'text-[#374151] hover:bg-gray-50'
                }`}
              >
                <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
                <span>Tampilan 2: Customer (Phishing)</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
