export function PromptGrid({ prompts, onPromptSelect }) {
  return (
    <section className="mx-auto mt-5 w-full max-w-[470px]">
      <div className="space-y-3">
        {prompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => onPromptSelect(prompt)}
            className="block w-full rounded-3xl border border-white/10 bg-[#2a2a2a] p-4 text-left transition hover:bg-[#323232]"
          >
            <div className="text-sm font-semibold text-[#9ca3af]">Writing</div>
            <div className="mt-4 text-[15px] leading-7 text-white">{prompt}</div>
          </button>
        ))}
      </div>
    </section>
  )
}
