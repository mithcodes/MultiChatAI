import { createPortal } from 'react-dom'

export function UpgradePlanModal({ onClose }) {
  const features = [
    '3,000,000 tokens/month',
    'All latest & premium AI models included',
    'Side-by-side comparison',
    'Instant prompt enhancement',
    'Image generation & Audio transcription',
    'Ultimate PromptBook',
    'Community Access',
    'Free future AI Model upgrades',
  ]

  const featuresYearly = [
    '36,000,000 tokens/year',
    'All latest & premium AI models included',
    'Side-by-side comparison',
    'Instant prompt enhancement',
    'Image generation & Audio transcription',
    'Ultimate PromptBook',
    'Community Access',
    'Free future AI Model upgrades',
  ]

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 px-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="w-full max-w-[700px] overflow-hidden rounded-[20px] border border-white/10 bg-[#18191c] shadow-[0_32px_100px_rgba(0,0,0,0.55)]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5">
          <h2 className="text-[22px] font-bold text-white">Upgrade your plan</h2>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/8 text-[#a0aab3] transition hover:bg-white/14 hover:text-white"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 gap-4 px-6 pb-6 sm:grid-cols-2">
          {/* Monthly */}
          <div className="rounded-[16px] border border-white/10 bg-[#1f2125] p-6">
            <div className="mb-1 text-[36px] font-extrabold leading-none text-white">
              ₹999 <span className="text-[16px] font-medium text-[#9aa3ac]">/month</span>
            </div>
            <div className="mb-5 text-sm text-[#9aa3ac]">Monthly billing</div>
            <ul className="mb-6 space-y-3">
              {features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-[14px] text-[#d8e2e8]">
                  <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 text-[#2ebb7f]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  {f}
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="w-full rounded-full bg-white py-3 text-[15px] font-semibold text-[#111317] transition hover:bg-[#e8edf0]"
            >
              Get monthly plan
            </button>
          </div>

          {/* Yearly */}
          <div className="rounded-[16px] border border-[#2ebb7f]/40 bg-[#1f2125] p-6">
            <div className="mb-1 text-[36px] font-extrabold leading-none text-white">
              ₹9,999 <span className="text-[16px] font-medium text-[#9aa3ac]">/year</span>
            </div>
            <div className="mb-5 text-sm font-medium text-[#2ebb7f]">Save ₹1,989 /year</div>
            <ul className="mb-6 space-y-3">
              {featuresYearly.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-[14px] text-[#d8e2e8]">
                  <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 text-[#2ebb7f]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  {f}
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="w-full rounded-full bg-white py-3 text-[15px] font-semibold text-[#111317] transition hover:bg-[#e8edf0]"
            >
              Get yearly plan
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}
