import { useEffect, useRef, useState } from 'react'
import { AsterMark, ChevronDownIcon, FilterIcon, IconButton, MenuIcon, MessageSquareIcon, PanelIcon, SearchIcon, XIcon } from '../ui/Icons'

function ModeBadges() {
  return (
    <div className="flex items-center -space-x-2">
      <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-[#f3f4f6] text-[10px] font-semibold text-[#111827]">AI</span>
      <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-[#dbeafe] text-[10px] font-semibold text-[#2563eb]">ML</span>
      <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white text-xs font-semibold text-[#111827]">+9</span>
    </div>
  )
}

export function Header({ onOpenSidebar, isDesktopSidebarOpen, theme, chatMode, onChatModeChange, hasMessages, isTyping }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isModelsOpen, setIsModelsOpen] = useState(false)
  const [modelSearch, setModelSearch] = useState('')
  const menuRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!menuRef.current?.contains(event.target)) {
        setIsMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const isMulti = chatMode === 'multi'

  const modelChips = ['All', 'Thinking', 'Document Generation', 'Image Generation', 'Web Search', 'Deep Research']
  const modelCards = [
    'GPT-5.4 nano',
    'GPT-5.4 mini',
    'GPT-5 mini',
    'GPT-5 nano',
    'GPT-4.1 nano',
    'GPT-4o mini',
    'GPT-5.4',
    'GPT-5.2',
    'GPT-5.1',
    'GPT-5',
    'GPT-4.1 mini',
    'o4 mini',
    'Gemini 3.1 Flash Lite',
    'Gemini 3 Flash',
    'Gemini 2.5 Lite',
  ]
  const filteredModelCards = modelCards.filter((card) =>
    card.toLowerCase().includes(modelSearch.trim().toLowerCase()),
  )

  return (
    <header className="absolute left-0 right-0 top-0 z-20 px-4 py-3 sm:px-6">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between">
        <div className="flex items-center gap-3">
          <IconButton
            onClick={onOpenSidebar}
            className={`h-10 w-10 rounded-xl border ${theme === 'light' ? 'border-[#d5dde2] bg-white text-[#31404c]' : 'border-white/10 bg-[#1f2328] text-white'} lg:hidden`}
          >
            <MenuIcon className="h-5 w-5" />
          </IconButton>
          <div ref={menuRef} className="relative">
            <button
              type="button"
              onClick={() => !isTyping && setIsMenuOpen((current) => !current)}
              disabled={isTyping}
              title={isTyping ? 'Wait for the response to finish before switching modes' : undefined}
              className={`flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-semibold backdrop-blur-sm transition ${
                isTyping ? 'cursor-not-allowed opacity-50' : ''
              } ${
                theme === 'light'
                  ? 'border-[#d5dde2] bg-white/8 text-[#25313a]'
                  : 'border-white/10 bg-white/[0.02] text-white'
              }`}
            >
              {isMulti ? (
                <PanelIcon className="h-4 w-4 text-[#d4dbe0]" />
              ) : (
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                  <AsterMark className="h-3.5 w-3.5" />
                </span>
              )}
              <span>{isMulti ? 'Multi Chat' : 'Softleo Ai'}</span>
              <ChevronDownIcon className={`h-4 w-4 transition ${isMenuOpen ? 'rotate-180' : ''} ${theme === 'light' ? 'text-[#79858f]' : 'text-[#97a3ad]'}`} />
            </button>

            {isMenuOpen ? (
              <div className={`absolute left-0 top-[calc(100%+10px)] z-30 w-[280px] rounded-[20px] border p-3 shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:w-[320px] ${
                theme === 'light' ? 'border-[#d7e1e3] bg-[#f8fbfb]' : 'border-white/10 bg-[#23262b]'
              }`}>
                <button
                  type="button"
                  onClick={() => {
                    onChatModeChange?.('single')
                    setIsMenuOpen(false)
                  }}
                  className="flex w-full items-center gap-3 rounded-2xl bg-[#264a39] px-4 py-3 text-left text-white"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                    <AsterMark className="h-4 w-4" />
                  </span>
                  <span className="flex-1 text-base font-semibold">Softleo Ai</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onChatModeChange?.('multi')
                    setIsMenuOpen(false)
                  }}
                  className={`mt-3 flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left ${
                    chatMode === 'multi'
                      ? 'bg-[#264a39] text-white'
                      : theme === 'light'
                        ? 'text-[#22313a] hover:bg-black/[0.03]'
                        : 'text-white hover:bg-white/[0.04]'
                  }`}
                >
                  <PanelIcon className="h-5 w-5 text-[#d4dbe0]" />
                  <span className="flex-1 text-[15px] font-semibold">Multi Chat</span>
                  <ModeBadges />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onChatModeChange?.('single')
                    setIsMenuOpen(false)
                    setIsModelsOpen(true)
                  }}
                  className={`mt-1 flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left ${
                    chatMode === 'single'
                      ? 'bg-[#264a39] text-white'
                      : theme === 'light'
                        ? 'text-[#22313a] hover:bg-black/[0.03]'
                        : 'text-white hover:bg-white/[0.04]'
                  }`}
                >
                  <MessageSquareIcon className="h-5 w-5 text-[#d4dbe0]" />
                  <span className="flex-1 text-[15px] font-semibold">Single chat</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-[#f3f4f6] text-[10px] font-semibold text-[#111827]">AI</span>
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {isModelsOpen ? (
        <div className="fixed inset-0 z-40 flex items-start justify-center bg-transparent px-3 py-4 sm:px-4 sm:py-6">
          <div className="flex max-h-[calc(100vh-32px)] w-full max-w-[820px] flex-col overflow-hidden rounded-[20px] border border-white/10 bg-[#24262b] shadow-[0_30px_90px_rgba(0,0,0,0.45)] sm:max-h-[calc(100vh-48px)]">
            <div className="flex items-start justify-between border-b border-white/10 px-4 py-3 sm:px-5 sm:py-4">
              <div>
                <div className="text-[22px] font-semibold text-white sm:text-[30px]">All AI Models</div>
                <div className="mt-1 text-sm text-[#a8b0b7]">Chat with any AI of your wish</div>
              </div>
              <button
                type="button"
                onClick={() => setIsModelsOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#b8c0c7] hover:bg-white/[0.06]"
              >
                <XIcon className="h-4 w-4" />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto px-3 py-3 sm:px-4 sm:py-4">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
                <div className="flex flex-1 items-center gap-3 rounded-full bg-[#34363c] px-4 py-3 text-[#9da7b0]">
                  <SearchIcon className="h-[15px] w-[15px] shrink-0 opacity-80" />
                  <input
                    type="text"
                    value={modelSearch}
                    onChange={(event) => setModelSearch(event.target.value)}
                    placeholder="Search"
                    className="w-full bg-transparent text-sm text-white outline-none placeholder:text-[#9da7b0]"
                  />
                </div>
                <button
                  type="button"
                  className="flex items-center gap-2 rounded-full bg-[#34363c] px-4 py-3 text-sm font-medium text-white"
                >
                  <FilterIcon className="h-4 w-4" />
                  <span>Filter</span>
                </button>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5 sm:mt-4 sm:gap-2">
                {modelChips.map((chip, index) => (
                  <button
                    key={chip}
                    type="button"
                    className={`rounded-full px-4 py-2 text-sm font-medium ${
                      index === 0 ? 'bg-white text-[#1f2328]' : 'bg-[#2d3036] text-[#d4dbe0]'
                    }`}
                  >
                    {chip}
                  </button>
                ))}
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 sm:mt-4 sm:grid-cols-3 sm:gap-3 lg:grid-cols-5">
                {filteredModelCards.map((card, index) => (
                  <button
                    key={card}
                    type="button"
                    className={`rounded-[14px] border px-3 py-4 text-center ${
                      index === 2 ? 'border-white bg-[#2b2f35] text-white' : 'border-white/10 bg-[#2a2d33] text-[#d6dde3]'
                    }`}
                  >
                    <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-full text-white">
                      <AsterMark className="h-5 w-5" />
                    </div>
                    <div className="mt-4 text-sm font-semibold">{card}</div>
                    <div className="mt-3 flex items-center justify-center gap-2 text-[10px] text-[#69b8ff]">
                      <span>AI</span>
                      <span>ML</span>
                    </div>
                  </button>
                ))}
              </div>

              {filteredModelCards.length === 0 ? (
                <div className="mt-4 rounded-[14px] border border-white/10 bg-[#2a2d33] px-4 py-6 text-center text-sm text-[#b2bac2]">
                  No models found.
                </div>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </header>
  )
}
