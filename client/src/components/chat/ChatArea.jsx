import { useEffect, useRef, useState } from 'react'
import { MessageBubble } from './MessageBubble'
import { TypingLoader } from './TypingLoader'
import { ChatInput } from './ChatInput'
import { AsterMark, GlobeIcon, ImageIcon, SearchIcon } from '../ui/Icons'

// ── Simple markdown renderer ──────────────────────────────────────────────────
function renderInline(text) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**'))
      return <strong key={i}>{part.slice(2, -2)}</strong>
    if (part.startsWith('*') && part.endsWith('*'))
      return <em key={i}>{part.slice(1, -1)}</em>
    return part
  })
}

function MarkdownContent({ text, theme }) {
  if (!text) return null
  const lines = text.split('\n')
  const elements = []
  let listItems = []
  let key = 0

  const flushList = () => {
    if (!listItems.length) return
    elements.push(
      <ul key={`ul-${key++}`} className="my-2 space-y-1.5 pl-1">
        {listItems.map((item, idx) => (
          <li key={idx} className="flex items-start gap-2.5">
            <span className={`mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full ${theme === 'light' ? 'bg-emerald-500' : 'bg-emerald-400'}`} />
            <span>{renderInline(item)}</span>
          </li>
        ))}
      </ul>
    )
    listItems = []
  }

  for (const line of lines) {
    const t = line.trim()
    if (t.startsWith('### ')) {
      flushList()
      elements.push(<h3 key={key++} className="mb-1 mt-4 text-[15px] font-bold">{renderInline(t.slice(4))}</h3>)
    } else if (t.startsWith('## ')) {
      flushList()
      elements.push(<h2 key={key++} className="mb-1 mt-4 text-[16px] font-bold">{renderInline(t.slice(3))}</h2>)
    } else if (t.startsWith('# ')) {
      flushList()
      elements.push(<h1 key={key++} className="mb-2 mt-4 text-[17px] font-bold">{renderInline(t.slice(2))}</h1>)
    } else if (t.startsWith('- ') || t.startsWith('* ') || t.startsWith('• ')) {
      listItems.push(t.slice(2))
    } else if (t === '') {
      flushList()
      elements.push(<div key={key++} className="h-1.5" />)
    } else {
      flushList()
      elements.push(<p key={key++} className="text-[15px] leading-7">{renderInline(t)}</p>)
    }
  }
  flushList()
  return <>{elements}</>
}

// ── Per-model header icon ─────────────────────────────────────────────────────
function ModelHeaderIcon({ id }) {
  if (id === 'chatgpt') return (
    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-black text-white">
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
        <path d="M22.28 9.27a5.85 5.85 0 0 0-.52-4.84 6.05 6.05 0 0 0-6.5-2.9A5.85 5.85 0 0 0 10.83 0a6.04 6.04 0 0 0-5.76 4.19 5.86 5.86 0 0 0-3.91 2.84 6.06 6.06 0 0 0 .74 7.1 5.86 5.86 0 0 0 .52 4.84 6.05 6.05 0 0 0 6.5 2.9A5.85 5.85 0 0 0 13.17 24a6.05 6.05 0 0 0 5.77-4.2 5.86 5.86 0 0 0 3.91-2.83 6.06 6.06 0 0 0-.57-7.7zM13.17 22.5a4.5 4.5 0 0 1-2.89-1.05l.14-.08 4.8-2.77a.78.78 0 0 0 .4-.68v-6.77l2.03 1.17a.07.07 0 0 1 .04.06v5.6a4.52 4.52 0 0 1-4.52 4.52zm-9.7-4.14a4.5 4.5 0 0 1-.54-3.03l.14.09 4.8 2.77a.79.79 0 0 0 .79 0l5.86-3.38v2.34a.08.08 0 0 1-.03.06L9.6 20.01a4.52 4.52 0 0 1-6.13-1.65zm-1.26-9.9a4.5 4.5 0 0 1 2.35-1.98v5.7a.77.77 0 0 0 .39.67l5.84 3.37-2.03 1.17a.08.08 0 0 1-.07 0L4.1 14.7a4.52 4.52 0 0 1-1.9-6.24zm16.66 3.88L13 8.96 15.03 7.8a.08.08 0 0 1 .07 0l4.57 2.64a4.51 4.51 0 0 1-.7 8.14V12.9a.78.78 0 0 0-.4-.66zm2.02-3.04-.14-.09-4.79-2.8a.79.79 0 0 0-.79 0L9.31 10.8V8.46a.07.07 0 0 1 .03-.06l4.57-2.64a4.52 4.52 0 0 1 6.98 4.68v-.04zm-12.7 4.18-2.03-1.17a.08.08 0 0 1-.04-.06V6.63a4.52 4.52 0 0 1 7.41-3.46l-.14.08-4.8 2.77a.78.78 0 0 0-.4.67v6.75zm1.1-2.37 2.61-1.5 2.61 1.5v3l-2.6 1.5-2.6-1.5V11z"/>
      </svg>
    </div>
  )
  if (id === 'gemini') return (
    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#4f8ef7] to-[#8b5cf6]">
      <svg viewBox="0 0 24 24" className="h-4 w-4 text-white" fill="currentColor">
        <path d="M12 2L9.5 9.5 2 12l7.5 2.5L12 22l2.5-7.5L22 12l-7.5-2.5L12 2z"/>
      </svg>
    </div>
  )
  if (id === 'deepseek') return (
    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1a1f6e]">
      <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#4f7fff]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M4.5 12.5c2.2-4.7 7.7-7 12.7-5.5-1.1 1.8-2.8 3.3-4.8 4.2 1.9.2 3.7.9 5.1 2.1-2.3 2.6-5.7 4.1-9.2 4.1-1.4 0-2.7-.2-3.8-.7 1.3-1.5 3-2.7 5-3.3-1.8-.1-3.5-.5-5-1z"/>
      </svg>
    </div>
  )
  if (id === 'perplexity') return (
    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0d1a1a]">
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="#20c4b8" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v18M3 8l9-5 9 5M3 16l9 5 9-5M3 8v8M21 8v8"/>
      </svg>
    </div>
  )
  if (id === 'anthropic') return (
    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#c96442]">
      <svg viewBox="0 0 24 24" className="h-4 w-4 text-white" fill="currentColor">
        <path d="M13.5 3h-3L4 21h3.3l1.5-4h6.4l1.5 4H20L13.5 3zm-3.8 11 2.3-6.4L14.3 14H9.7z"/>
      </svg>
    </div>
  )
  if (id === 'xai') return (
    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-black">
      <svg viewBox="0 0 24 24" className="h-4 w-4 text-white" fill="currentColor">
        <path d="M17.4 3H21L13.8 12.1 21.5 21h-3.7l-5.2-6.5-5.9 6.5H3l7.7-8.5L3 3h3.8l4.7 5.9L17.4 3z"/>
      </svg>
    </div>
  )
  if (id === 'bytedance') return (
    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#111]">
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
        <rect x="3" y="8" width="3" height="10" rx="1" fill="#4f7cff"/>
        <rect x="7.5" y="5" width="3" height="13" rx="1" fill="#23c6ff"/>
        <rect x="12" y="3" width="3" height="15" rx="1" fill="#6f59ff"/>
        <rect x="16.5" y="6" width="3" height="12" rx="1" fill="#69d46d"/>
      </svg>
    </div>
  )
  if (id === 'moonshot') return (
    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0c0e13]">
      <svg viewBox="0 0 24 24" className="h-4 w-4 text-white" fill="currentColor">
        <path d="M12 3.5c-4.7 0-8.5 3.8-8.5 8.5 0 3.8 2.5 7 6 8.1-.9-1.4-1.4-3-1.4-4.8 0-4.7 3.8-8.5 8.5-8.5.6 0 1.2.1 1.8.2A8.5 8.5 0 0 0 12 3.5z"/>
        <path d="M15 5.8a7.2 7.2 0 1 0 3.3 13.2A7.2 7.2 0 0 1 15 5.8z" opacity="0.6"/>
      </svg>
    </div>
  )
  if (id === 'mistral') return (
    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1a1200]">
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
        <rect x="3" y="5" width="4" height="4" fill="#ff7000"/>
        <rect x="8" y="5" width="4" height="4" fill="#ffb300"/>
        <rect x="13" y="5" width="4" height="4" fill="#ff7000"/>
        <rect x="3" y="10" width="4" height="4" fill="#ffb300"/>
        <rect x="13" y="10" width="4" height="4" fill="#ff9a00"/>
        <rect x="18" y="10" width="3" height="4" fill="#ff5c00"/>
        <rect x="3" y="15" width="4" height="4" fill="#ff5000"/>
        <rect x="8" y="15" width="4" height="4" fill="#ff7000"/>
        <rect x="13" y="15" width="4" height="4" fill="#ffb300"/>
      </svg>
    </div>
  )
  if (id === 'qwen') return (
    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#5b21b6]">
      <svg viewBox="0 0 24 24" className="h-4 w-4 text-white" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3.8l3.3 1.9v3.8L12 11.4 8.7 9.5V5.7L12 3.8z"/>
        <path d="M8.7 9.5v4L12 15.4l3.3-1.9v-4"/>
        <path d="M8.8 13.4L6 18.2l4.2 2.4 2.8-4.8M15.2 13.4l2.8 4.8-4.2 2.4-2.8-4.8"/>
      </svg>
    </div>
  )
  if (id === 'meta') return (
    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#0668E1] to-[#0080FB]">
      <svg viewBox="0 0 24 24" className="h-4 w-4 text-white" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M4 15.5c0-4 2-7 4.4-7 1.7 0 2.8 1.2 3.6 3 1-2 2.2-3 3.8-3 2.5 0 4.2 2.9 4.2 6.4 0 2.6-1.3 4.1-3.1 4.1-2 0-3.4-1.5-4.9-4-1.4 2.5-2.8 4-4.8 4-1.9 0-3.2-1.3-3.2-3.5z"/>
      </svg>
    </div>
  )
  return (
    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#2a2d35] text-[#d3d8de]">
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="4"/></svg>
    </div>
  )
}

// ── Multi chat board ──────────────────────────────────────────────────────────
function MultiChatColumn({ model, messages, isTyping, theme, isCollapsed, onToggleCollapse, idx, totalCols, isFocused, isSoloMode, onFocusSolo }) {
  const bodyRef = useRef(null)
  const isDark = theme === 'dark' || !theme || theme === 'undefined'
  const isOn = !isCollapsed

  // Build turns: pair user messages with this model's replies using turnId
  const userMessages = messages.filter(
    (m) => m.role === 'user' && (!m.soloTarget || m.soloTarget === model.id),
  )
  const modelReplies = messages.filter(
    (m) => m.role === 'assistant' && m.providerName === model.name,
  )
  // Map turnId → reply for O(1) lookup
  const replyByTurnId = Object.fromEntries(
    modelReplies.map((r) => [r.turnId, r])
  )

  // modelHasReplied = every user turn has a reply from this model
  const modelHasReplied = userMessages.length > 0 &&
    userMessages.every((um) => replyByTurnId[um.turnId])

  // Auto-scroll to bottom whenever content changes
  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight
    }
  }, [messages, isTyping])

  return (
    <section
      className={`flex flex-col transition-all duration-300 flex-shrink-0 h-full ${
        isCollapsed
          ? isSoloMode ? 'w-[44px]' : 'w-[48px] sm:w-[56px]'
          : isFocused ? 'flex-1 min-w-[280px] sm:min-w-[340px]' : 'w-[280px] sm:w-[340px]'
      } ${
        idx < totalCols - 1
          ? isDark ? 'border-r border-white/8' : 'border-r border-[#d6dde2]'
          : ''
      } ${isDark ? 'bg-[#0f1114]' : 'bg-white'}`}
    >
      {/* Column header */}
      <div className={`flex shrink-0 items-center justify-between px-3 py-3 ${
        isDark ? 'border-b border-white/8' : 'border-b border-[#e5e9ec]'
      }`}>
        {isCollapsed ? (
          <div className="flex w-full flex-col items-center gap-2 py-1">
            <ModelHeaderIcon id={model.id} />
            {/* Focus/solo button — in slim strip when soloed */}
            <button
              type="button"
              onClick={onFocusSolo}
              title={isFocused ? 'Exit focus mode' : `Focus on ${model.name}`}
              className={`flex h-6 w-6 items-center justify-center rounded-md transition ${
                isFocused
                  ? 'text-emerald-400 hover:text-emerald-300'
                  : isDark ? 'text-[#8e99a3] hover:text-white' : 'text-[#8e99a3] hover:text-[#1a2632]'
              }`}
            >
              {isFocused ? (
                /* Exit focus: X in circle */
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9"/>
                  <path d="M15 9l-6 6M9 9l6 6"/>
                </svg>
              ) : (
                /* Focus: crosshair */
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="3"/>
                  <path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>
                </svg>
              )}
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2.5">
              <ModelHeaderIcon id={model.id} />
              <span className={`text-[14px] font-semibold ${isDark ? 'text-white' : 'text-[#1a2632]'}`}>
                {model.selected}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {/* Focus/solo button — adjacent to toggle */}
              <button
                type="button"
                onClick={onFocusSolo}
                title={isFocused ? 'Exit focus mode — show all models' : `Focus on ${model.name} only`}
                className={`flex h-7 w-7 items-center justify-center rounded-md transition ${
                  isFocused
                    ? 'text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20'
                    : isDark ? 'text-[#8e99a3] hover:text-white hover:bg-white/6' : 'text-[#8e99a3] hover:text-[#1a2632]'
                }`}
              >
                {isFocused ? (
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="9"/>
                    <path d="M15 9l-6 6M9 9l6 6"/>
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="3"/>
                    <path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>
                  </svg>
                )}
              </button>
              <button
                type="button"
                onClick={onToggleCollapse}
                className={`relative h-6 w-11 rounded-full transition-colors duration-200 ${isOn ? 'bg-emerald-500' : isDark ? 'bg-[#2a2e35]' : 'bg-[#d1d5db]'}`}
              >
                <span className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all duration-200 ${isOn ? 'left-6' : 'left-1'}`} />
              </button>
            </div>
          </>
        )}
      </div>

      {/* Scrollable conversation body */}
      {!isCollapsed ? (
        <div ref={bodyRef} className="chatgpt-sidebar-scroll flex-1 overflow-y-auto px-4 py-4 space-y-5">
          {userMessages.length === 0 ? (
            <div className={`text-sm ${isDark ? 'text-[#6b7580]' : 'text-[#9aa3ac]'}`}>
              Ask a question to get started…
            </div>
          ) : null}

          {userMessages.map((userMsg, i) => {
            const reply = replyByTurnId[userMsg.turnId]
            // This turn is still loading if it's the last user message and model hasn't replied yet
            const isLastTurn = i === userMessages.length - 1
            const isLoadingThisTurn = isLastTurn && isTyping && !reply

            return (
              <div key={userMsg.id} className="space-y-3">
                {/* User bubble */}
                <div className="flex justify-end">
                  <div className={`max-w-[85%] rounded-[18px] px-4 py-2.5 text-[13.5px] font-medium leading-6 ${
                    isDark ? 'bg-[#23272e] text-[#f0f5f8]' : 'bg-[#edf2f5] text-[#22313a]'
                  }`}>
                    {userMsg.content}
                  </div>
                </div>

                {/* AI reply or loading */}
                {reply ? (
                  <div>
                    {reply.isError ? (
                      <div className="rounded-[12px] border border-red-500/30 bg-red-500/10 px-3 py-2 text-[13px] text-red-300">
                        {reply.content}
                      </div>
                    ) : (
                      <div className={`text-[14px] leading-7 ${isDark ? 'text-[#d8e2e8]' : 'text-[#1e2d37]'}`}>
                        <MarkdownContent text={reply.content} theme={theme} />
                      </div>
                    )}
                    {!reply.isError ? (
                      <div className={`mt-2 flex items-center gap-0.5 ${isDark ? 'text-[#4a5560]' : 'text-[#b0bcc5]'}`}>
                        <button
                          type="button"
                          onClick={() => navigator.clipboard?.writeText(reply.content)}
                          className="flex h-7 w-7 items-center justify-center rounded-md hover:bg-white/6 hover:text-white transition"
                          title="Copy"
                        >
                          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                        </button>
                        <button type="button" className="flex h-7 w-7 items-center justify-center rounded-md hover:bg-white/6 hover:text-white transition" title="Thumbs up">
                          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14z"/><path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg>
                        </button>
                        <button type="button" className="flex h-7 w-7 items-center justify-center rounded-md hover:bg-white/6 hover:text-white transition" title="Thumbs down">
                          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3H10z"/><path d="M17 2h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17"/></svg>
                        </button>
                      </div>
                    ) : null}
                  </div>
                ) : isLoadingThisTurn ? (
                  <div className="flex items-center gap-1.5 pt-1">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-emerald-400 [animation-delay:0ms]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-emerald-400 [animation-delay:150ms]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-emerald-400 [animation-delay:300ms]" />
                  </div>
                ) : (
                  <div className={`text-[13px] ${isDark ? 'text-[#5a6670]' : 'text-[#b4bcc4]'}`}>Waiting…</div>
                )}

                {/* Divider between turns (not after last) */}
                {i < userMessages.length - 1 ? (
                  <div className={`border-t ${isDark ? 'border-white/5' : 'border-[#edf0f2]'}`} />
                ) : null}
              </div>
            )
          })}
        </div>
      ) : null}
    </section>
  )
}

function MultiChatBoard({ theme, messages, modelPreferences, isTyping, soloModelId, onSoloModelChange }) {
  const enabledModels = modelPreferences.filter((item) => item.enabled)
  const [collapsed, setCollapsed] = useState({})

  const toggleCollapse = (id) => {
    // If in solo mode and this is the focused column, exit solo instead
    if (soloModelId === id) {
      onSoloModelChange?.(null)
      return
    }
    setCollapsed((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const handleFocusSolo = (id) => {
    // Toggle solo mode: click same model to exit, click different to switch
    onSoloModelChange?.(soloModelId === id ? null : id)
  }

  const totalCols = enabledModels.length

  return (
    <div
      className="flex h-full"
      style={{ minWidth: soloModelId ? '280px' : `${totalCols * 280}px` }}
    >
      {enabledModels.map((model, idx) => {
        const isSoloed = soloModelId !== null && soloModelId !== model.id
        const isFocused = soloModelId === model.id
        return (
          <MultiChatColumn
            key={model.id}
            model={model}
            messages={messages}
            isTyping={isTyping}
            theme={theme}
            isCollapsed={!!collapsed[model.id] || isSoloed}
            onToggleCollapse={() => toggleCollapse(model.id)}
            isFocused={isFocused}
            isSoloMode={soloModelId !== null}
            onFocusSolo={() => handleFocusSolo(model.id)}
            idx={idx}
            totalCols={totalCols}
          />
        )
      })}
    </div>
  )
}

export function ChatArea({
  theme,
  user,
  messages,
  isTyping,
  error,
  quickPrompts,
  onPromptSelect,
  scrollRef,
  isSearchOpen,
  searchQuery,
  onSearchQueryChange,
  onSearchSubmit,
  onCloseSearch,
  searchResults,
  hasActiveSearch,
  voiceTranscript,
  voiceStatus,
  isListening,
  isSpeakingReply,
  inputValue,
  onInputChange,
  onSend,
  onVoiceSend,
  inputDisabled,
  onVoiceStateChange,
  voiceLanguage,
  isImageMode,
  onToggleImageMode,
  chatMode,
  modelPreferences,
  onToggleModelPreference,
  soloModelId,
  onSoloModelChange,
}) {
  // Only messages sent in multi-chat mode — never bleed single-chat history
  const multiMessages = messages.filter((m) => m.mode === 'multi')
  const isMultiMode = chatMode === 'multi'

  return (
    <>
    {isSearchOpen ? (
      <div className="fixed inset-0 z-50 flex items-center justify-center px-4" onClick={onCloseSearch}>
        <div className="absolute inset-0" />
            <div
              className={`fade-up relative w-full max-w-[480px] overflow-hidden rounded-2xl border shadow-2xl ${
                theme === 'light'
                  ? 'bg-white border-[#e5e7eb] shadow-[0_20px_60px_rgba(0,0,0,0.15)]'
                  : 'bg-[#1c2030] border-[#2d3550] shadow-[0_20px_60px_rgba(0,0,0,0.6)]'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Search Header */}
              <div className={`flex items-center gap-3 px-4 py-3.5 ${
                theme === 'light' ? 'border-b border-[#e5e7eb]' : 'border-b border-[#2d3550]'
              }`}>
                <SearchIcon className={`h-5 w-5 shrink-0 ${theme === 'light' ? 'text-[#9ca3af]' : 'text-[#9ca3af]'}`} />
                <input
                  autoFocus
                  value={searchQuery}
                  onChange={(event) => onSearchQueryChange(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Escape') onCloseSearch()
                    if (event.key === 'Enter') onSearchSubmit?.(searchQuery)
                  }}
                  placeholder="Type a command or search..."
                  className={`flex-1 bg-transparent text-[15px] outline-none ${
                    theme === 'light' ? 'text-[#111827] placeholder:text-[#9ca3af]' : 'text-white placeholder:text-[#6b7280]'
                  }`}
                />
                <button
                  onClick={onCloseSearch}
                  className={`flex h-7 w-7 items-center justify-center rounded-lg transition ${
                    theme === 'light' ? 'text-[#9ca3af] hover:bg-gray-100 hover:text-[#374151]' : 'text-[#6b7280] hover:bg-[#2d3550] hover:text-white'
                  }`}
                  type="button"
                >
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Results */}
              <div className="chatgpt-sidebar-scroll max-h-[60vh] overflow-y-auto">
                {searchResults.length > 0 ? (
                  <div className="py-2">
                    {/* Section label */}
                    <div className={`px-4 py-1.5 text-[11px] font-semibold uppercase tracking-widest ${
                      theme === 'light' ? 'text-[#9ca3af]' : 'text-[#6b7280]'
                    }`}>
                      Chats
                    </div>

                    {searchResults.map((item) => {
                      const dateStr = item.updatedAt
                        ? new Date(item.updatedAt).toDateString() === new Date().toDateString()
                          ? 'Today'
                          : new Date(item.updatedAt).toLocaleDateString()
                        : ''

                      const highlightText = (text, query) => {
                        if (!query || !text) return text
                        const parts = text.split(new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'))
                        return parts.map((part, idx) =>
                          part.toLowerCase() === query.toLowerCase()
                            ? <strong key={idx}>{part}</strong>
                            : part
                        )
                      }

                      return (
                        <div key={item.id} className={`mx-2 mb-1 rounded-lg overflow-hidden ${
                          theme === 'light' ? '' : ''
                        }`}>
                          {/* Conversation title row */}
                          <button
                            type="button"
                            onClick={() => { onSearchSubmit?.(item.label); item.onClick?.() }}
                            className={`w-full text-left px-3 py-2.5 transition ${
                              theme === 'light' ? 'hover:bg-gray-50' : 'hover:bg-[#252b3d]'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className={`text-[14px] font-semibold truncate ${
                                theme === 'light' ? 'text-[#111827]' : 'text-white'
                              }`}>
                                {highlightText(item.label, searchQuery)}
                              </span>
                              {item.matchCount > 0 && (
                                <span className={`text-[11px] shrink-0 ${
                                  theme === 'light' ? 'text-[#9ca3af]' : 'text-[#6b7280]'
                                }`}>
                                  {item.matchCount} {item.matchCount === 1 ? 'match' : 'matches'}
                                </span>
                              )}
                            </div>
                          </button>

                          {/* Sub-items: matching messages */}
                          {item.matchingMessages && item.matchingMessages.length > 0 ? (
                            item.matchingMessages.map((msg, idx) => (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => { onSearchSubmit?.(item.label); item.onClick?.() }}
                                className={`w-full text-left px-3 py-2 flex items-start gap-2.5 transition ${
                                  theme === 'light' ? 'hover:bg-gray-50' : 'hover:bg-[#252b3d]'
                                }`}
                              >
                                {/* AI icon */}
                                <div className={`mt-0.5 h-5 w-5 shrink-0 rounded-full flex items-center justify-center ${
                                  msg.role === 'user'
                                    ? theme === 'light' ? 'bg-blue-100' : 'bg-blue-900/40'
                                    : theme === 'light' ? 'bg-emerald-100' : 'bg-emerald-900/30'
                                }`}>
                                  <svg className={`h-3 w-3 ${
                                    msg.role === 'user'
                                      ? theme === 'light' ? 'text-blue-600' : 'text-blue-400'
                                      : theme === 'light' ? 'text-emerald-600' : 'text-emerald-400'
                                  }`} fill="currentColor" viewBox="0 0 24 24">
                                    {msg.role === 'user'
                                      ? <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
                                      : <path d="M12 2L9.5 9.5 2 12l7.5 2.5L12 22l2.5-7.5L22 12l-7.5-2.5L12 2z"/>
                                    }
                                  </svg>
                                </div>
                                {/* Message label */}
                                <div className="flex-1 min-w-0">
                                  <div className={`text-[11px] font-semibold uppercase tracking-wider mb-0.5 ${
                                    theme === 'light' ? 'text-[#9ca3af]' : 'text-[#6b7280]'
                                  }`}>
                                    {msg.role === 'user' ? 'You' : (msg.modelName || 'Assistant')}
                                  </div>
                                  <div className={`text-[13px] leading-snug line-clamp-2 ${
                                    theme === 'light' ? 'text-[#6b7280]' : 'text-[#a0aab5]'
                                  }`}>
                                    {highlightText(msg.content, searchQuery)}
                                  </div>
                                </div>
                                {/* Date */}
                                <span className={`text-[11px] shrink-0 mt-0.5 ${
                                  theme === 'light' ? 'text-[#9ca3af]' : 'text-[#6b7280]'
                                }`}>{dateStr}</span>
                              </button>
                            ))
                          ) : (
                            /* Recent chats (no query) - single sub row */
                            <button
                              type="button"
                              onClick={() => { onSearchSubmit?.(item.label); item.onClick?.() }}
                              className={`w-full text-left px-3 py-2 flex items-center gap-2.5 transition ${
                                theme === 'light' ? 'hover:bg-gray-50' : 'hover:bg-[#252b3d]'
                              }`}
                            >
                              <div className={`h-5 w-5 shrink-0 rounded-full flex items-center justify-center bg-emerald-500/20`}>
                                <svg className="h-3 w-3 text-emerald-400" fill="currentColor" viewBox="0 0 24 24">
                                  <path d="M12 2L9.5 9.5 2 12l7.5 2.5L12 22l2.5-7.5L22 12l-7.5-2.5L12 2z"/>
                                </svg>
                              </div>
                              <div className={`flex-1 min-w-0 text-[13px] truncate ${
                                theme === 'light' ? 'text-[#6b7280]' : 'text-[#a0aab5]'
                              }`}>{item.preview}</div>
                              <span className={`text-[11px] shrink-0 ${
                                theme === 'light' ? 'text-[#9ca3af]' : 'text-[#6b7280]'
                              }`}>{dateStr}</span>
                            </button>
                          )}

                          {/* Divider */}
                          <div className={`mx-1 h-px ${
                            theme === 'light' ? 'bg-[#f3f4f6]' : 'bg-[#2d3550]'
                          }`} />
                        </div>
                      )
                    })}
                  </div>
                ) : (
                  <div className={`px-4 py-12 text-center ${
                    theme === 'light' ? 'text-[#9ca3af]' : 'text-[#6b7280]'
                  }`}>
                    <div className="text-[14px]">
                      {hasActiveSearch ? 'No matching chats found.' : 'No chats yet. Start a conversation!'}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
    ) : null}

    <main 
      ref={scrollRef} 
      className={`flex-1 ${
        isMultiMode
          ? 'overflow-hidden h-full'
          : messages.length === 0 ? 'overflow-hidden' : 'overflow-y-auto'
      }`}
      style={{
        background: 'linear-gradient(135deg, rgba(15, 10, 25, 1) 0%, rgba(20, 20, 35, 1) 50%, rgba(10, 10, 20, 1) 100%)',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className={`flex w-full flex-col ${
        isMultiMode ? 'h-full max-w-full px-0 pb-0 pt-14' : 'mx-auto min-h-full max-w-[1200px] px-3 pb-6 pt-16 sm:px-6 sm:pb-8 sm:pt-20'
      }`}>

        {isMultiMode ? (
          multiMessages.length === 0 ? (
            /* No messages yet — show hero + input like single chat */
            <div className="flex flex-1 flex-col items-center justify-center px-4 pb-6 pt-6 text-center sm:pb-10 sm:pt-10">
              <div className="hero-mark mb-5 flex h-20 w-20 items-center justify-center rounded-full sm:mb-7 sm:h-28 sm:w-28">
                <AsterMark className="h-10 w-10 text-[#2ebb7f] sm:h-16 sm:w-16" />
              </div>
              <h1 className={`text-[28px] font-semibold tracking-[-0.04em] sm:text-[44px] lg:text-[60px] ${theme === 'light' ? 'text-[#202a33]' : 'text-white'}`}>
                Hii, {user?.name || 'there'}!
              </h1>
              <p className={`mt-2 text-[14px] font-semibold sm:mt-3 sm:text-[16px] ${theme === 'light' ? 'text-[#71808b]' : 'text-[#a4b1b9]'}`}>How can I assist you today?</p>
              <ChatInput
                className="mt-6 sm:mt-8"
                theme={theme}
                hasMessages={false}
                variant="hero"
                chatMode={chatMode}
                modelPreferences={modelPreferences}
                onToggleModelPreference={onToggleModelPreference}
                value={inputValue}
                onChange={onInputChange}
                onSend={onSend}
                onVoiceSend={onVoiceSend}
                disabled={inputDisabled}
                onVoiceStateChange={onVoiceStateChange}
                voiceLanguage={voiceLanguage}
                isImageMode={isImageMode}
                onToggleImageMode={onToggleImageMode}
              />
            </div>
          ) : (
            /* Messages exist — show the columns board */
            <div className="flex h-full flex-col overflow-hidden">
              {error ? (
                <div className={`mx-4 mt-2 rounded-[16px] border px-4 py-2 text-sm ${theme === 'light' ? 'border-red-300 bg-red-50 text-red-700' : 'border-red-500/30 bg-red-500/10 text-red-200'}`}>
                  {error}
                </div>
              ) : null}
              <div className="multi-board-scroll min-h-0 flex-1" style={{overflowX: 'auto', overflowY: 'hidden'}}>
                <MultiChatBoard
                  theme={theme}
                  messages={multiMessages}
                  modelPreferences={modelPreferences}
                  isTyping={isTyping}
                  soloModelId={soloModelId}
                  onSoloModelChange={onSoloModelChange}
                />
              </div>
              <div className={`shrink-0 px-4 pb-4 pt-2 border-t ${theme === 'light' ? 'border-[#e5e9ec] bg-white/95' : 'border-white/8 bg-[#0f1114]/95'}`}>
                <ChatInput
                  theme={theme}
                  hasMessages
                  chatMode={chatMode}
                  modelPreferences={modelPreferences}
                  onToggleModelPreference={onToggleModelPreference}
                  value={inputValue}
                  onChange={onInputChange}
                  onSend={onSend}
                  onVoiceSend={onVoiceSend}
                  disabled={inputDisabled}
                  onVoiceStateChange={onVoiceStateChange}
                  voiceLanguage={voiceLanguage}
                  isImageMode={isImageMode}
                  onToggleImageMode={onToggleImageMode}
                />
              </div>
            </div>
          )
        ) : null}

        {!isMultiMode ? (
        <section className={`mx-auto flex w-full flex-1 flex-col ${chatMode === 'multi' ? 'max-w-[1240px]' : 'max-w-[960px]'}`}>
          {messages.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center px-4 pb-6 pt-6 text-center sm:pb-10 sm:pt-10">
              <div className="hero-mark mb-5 flex h-20 w-20 items-center justify-center rounded-full sm:mb-7 sm:h-28 sm:w-28">
                <AsterMark className="h-10 w-10 text-[#2ebb7f] sm:h-16 sm:w-16" />
              </div>
              <h1 className={`text-[28px] font-semibold tracking-[-0.04em] sm:text-[44px] lg:text-[60px] ${theme === 'light' ? 'text-[#202a33]' : 'text-white'}`}>
                Hii, {user?.name || 'there'}!
              </h1>
              <p className={`mt-2 text-[14px] font-semibold sm:mt-3 sm:text-[16px] ${theme === 'light' ? 'text-[#71808b]' : 'text-[#a4b1b9]'}`}>How can I assist you today?</p>

              {(voiceStatus || voiceTranscript || isListening || isSpeakingReply) ? (
                <div className={`mt-8 w-full max-w-[720px] rounded-[24px] border px-5 py-4 text-left text-sm ${theme === 'light' ? 'border-[#d7e1e3] bg-[rgba(255,255,255,0.78)] text-[#74828d]' : 'border-white/10 bg-black/20 text-[#a7b3bb]'}`}>
                  <div>{voiceStatus || (isListening ? 'Listening...' : isSpeakingReply ? 'Speaking reply...' : 'Voice ready')}</div>
                  {voiceTranscript ? <div className={`mt-2 ${theme === 'light' ? 'text-[#22313a]' : 'text-white'}`}>{voiceTranscript}</div> : null}
                </div>
              ) : null}

              <ChatInput
                className="mt-4 sm:mt-6"
                theme={theme}
                hasMessages={false}
                variant="hero"
                chatMode={chatMode}
                modelPreferences={modelPreferences}
                onToggleModelPreference={onToggleModelPreference}
                value={inputValue}
                onChange={onInputChange}
                onSend={onSend}
                onVoiceSend={onVoiceSend}
                disabled={inputDisabled}
                onVoiceStateChange={onVoiceStateChange}
                voiceLanguage={voiceLanguage}
                isImageMode={isImageMode}
                onToggleImageMode={onToggleImageMode}
              />

              <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:mt-4 sm:gap-3">
                <button
                  type="button"
                  onClick={() => onPromptSelect('Search the web for the latest AI news')}
                  className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-medium shadow-[0_10px_30px_rgba(0,0,0,0.08)] sm:px-6 sm:py-3 sm:text-[15px] ${theme === 'light' ? 'bg-white text-[#2b3943]' : 'bg-[#15171b] text-white'}`}
                >
                  <GlobeIcon className={`h-4 w-4 ${theme === 'light' ? 'text-[#53616e]' : 'text-[#c8d1d7]'}`} />
                  <span>Web Search</span>
                </button>
                <button
                  type="button"
                  onClick={() => onPromptSelect('Generate an image of a futuristic festival stage')}
                  className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-medium shadow-[0_10px_30px_rgba(0,0,0,0.08)] sm:px-6 sm:py-3 sm:text-[15px] ${theme === 'light' ? 'bg-white text-[#2b3943]' : 'bg-[#15171b] text-white'}`}
                >
                  <ImageIcon className={`h-4 w-4 ${theme === 'light' ? 'text-[#53616e]' : 'text-[#c8d1d7]'}`} />
                  <span>Generate Image</span>
                </button>
              </div>
            </div>
          ) : null}

          {error ? (
            <div className={`mb-4 rounded-[24px] border px-4 py-3 text-sm ${theme === 'light' ? 'border-red-300 bg-red-50 text-red-700' : 'border-red-500/30 bg-red-500/10 text-red-200'}`}>
              {error}
            </div>
          ) : null}

          {messages.length > 0 ? (
            <div className="mx-auto w-full max-w-[760px] px-2 pt-10">
              {messages.map((message) => (
                <MessageBubble key={message.id} message={message} theme={theme} />
              ))}
              {isTyping ? <TypingLoader /> : null}
            </div>
          ) : null}
        </section>
        ) : null}
      </div>
    </main>
    </>
  )
}
