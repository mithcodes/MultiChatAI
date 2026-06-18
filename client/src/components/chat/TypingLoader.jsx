export function TypingLoader() {
  return (
    <div className="fade-up mb-6 flex gap-4 px-1 py-2">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[18px] bg-gradient-to-br from-[#ff9b71] via-[#ffb86b] to-[#ffd166] text-sm font-semibold text-[#2f1b13] shadow-[0_14px_30px_rgba(0,0,0,0.18)]">
        A
      </div>
      <div className="rounded-[28px] border border-white/10 bg-white/[0.04] px-5 py-4">
        <div className="mb-2 text-sm font-medium text-[#f4e7da]">Softleo Ai</div>
        <div className="flex items-center gap-2 rounded-full bg-white/[0.04] px-4 py-3">
          <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-[#ffd166] [animation-delay:-0.3s]" />
          <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-[#ff9b71] [animation-delay:-0.15s]" />
          <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-[#7bdff2]" />
        </div>
      </div>
    </div>
  )
}
