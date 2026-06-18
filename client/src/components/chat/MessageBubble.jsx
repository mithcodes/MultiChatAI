export function MessageBubble({ message, theme }) {
  const isAssistant = message.role === 'assistant'

  if (!isAssistant) {
    return (
      <div className="fade-up mb-6 flex justify-end px-1">
        <div
          className={`max-w-[85%] rounded-[22px] px-4 py-2.5 text-[14px] font-medium leading-7 sm:max-w-[70%] sm:px-5 sm:py-3 sm:text-[15px] ${
            theme === 'light'
              ? 'bg-[#e8edf0] text-[#1e2d37]'
              : 'bg-[#2a2e36] text-[#f0f5f8]'
          }`}
        >
          {message.content}
        </div>
      </div>
    )
  }

  return (
    <div className="fade-up mb-8 px-1">
      <div
        className={`whitespace-pre-wrap text-[15px] leading-8 ${
          theme === 'light' ? 'text-[#1e2d37]' : 'text-[#e0e8ee]'
        }`}
      >
        {message.content}
      </div>
      {message.imageUrl ? (
        <div className={`mt-4 overflow-hidden rounded-[22px] border ${theme === 'light' ? 'border-[#d6dde2] bg-white/70' : 'border-white/10 bg-black/20'}`}>
          <img
            src={message.imageUrl}
            alt={message.content || 'Generated image'}
            className="block h-auto w-full object-cover"
          />
        </div>
      ) : null}
    </div>
  )
}
