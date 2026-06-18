import { useEffect, useRef, useState } from 'react'
import { AuthPage } from './components/auth/AuthPage'
import { ChatArea } from './components/chat/ChatArea'
import { ChatInput } from './components/chat/ChatInput'
import { Header } from './components/layout/Header'
import { MobileSidebar } from './components/layout/MobileSidebar'
import { Sidebar } from './components/layout/Sidebar'
import { LandingPage } from './components/layout/LandingPage'
import { createNewConversation, quickPrompts } from './data/chat'
import { captureError } from './utils/errorTracker'

const STORAGE_KEY = 'chatgpt-clone-conversations'
const SEARCH_HISTORY_KEY = 'chatgpt-clone-search-history'
const THEME_STORAGE_KEY = 'chatgpt-clone-theme'
const API_PORT_CANDIDATES = [3001, 3002, 3003, 3004, 3005]
const DEPLOYED_API_BASE = import.meta.env.VITE_API_BASE_URL?.trim() || ''
const DEFAULT_MODEL_PREFERENCES = [
  { id: 'chatgpt',   name: 'ChatGPT',   selected: 'GPT-4o mini',       modelId: 'openai/gpt-4o-mini',              enabled: true, locked: false },
  { id: 'gemini',    name: 'Gemini',    selected: 'Gemini 2.5 Lite',   modelId: 'google/gemini-2.5-flash-lite',    enabled: true, locked: false },
  { id: 'deepseek',  name: 'DeepSeek',  selected: 'DeepSeek Chat',     modelId: 'deepseek/deepseek-chat-v3-0324',  enabled: true, locked: false },
  { id: 'perplexity',name: 'Perplexity',selected: 'Perplexity Sonar',  modelId: 'perplexity/sonar',                enabled: true, locked: false },
  { id: 'anthropic', name: 'Anthropic', selected: 'Claude Haiku 4.5',  modelId: 'anthropic/claude-haiku-4-5',            enabled: true, locked: false },
  { id: 'xai',       name: 'xAI',       selected: 'Grok 3 Mini',       modelId: 'x-ai/grok-3-mini',                enabled: true, locked: false },
  { id: 'bytedance', name: 'ByteDance', selected: 'Seed 2.0 Mini',     modelId: 'microsoft/phi-4',                 enabled: true, locked: false },
  { id: 'moonshot',  name: 'Moonshot',  selected: 'Kimi-k2',           modelId: 'moonshotai/kimi-k2',              enabled: true, locked: false },
  { id: 'mistral',   name: 'Mistral',   selected: 'Mistral 7B',        modelId: 'mistralai/mistral-7b-instruct-v0.3',     enabled: true, locked: false },
  { id: 'qwen',      name: 'Qwen',      selected: 'Qwen 2.5 7B',       modelId: 'qwen/qwen-2.5-7b-instruct',           enabled: true, locked: false },
  { id: 'meta',      name: 'Meta',      selected: 'Llama 4 Scout',     modelId: 'meta-llama/llama-4-scout',        enabled: true, locked: false },
]

function formatChatTitle(text) {
  const normalized = text.replace(/\s+/g, ' ').trim()
  if (!normalized) return 'New chat'
  return normalized.length > 34 ? `${normalized.slice(0, 34)}...` : normalized
}

function normalizeSearchText(text) {
  return text.toLowerCase().replace(/\s+/g, ' ').trim()
}

function startOfDay(timestamp) {
  const date = new Date(timestamp)
  date.setHours(0, 0, 0, 0)
  return date.getTime()
}

function getConversationGroupLabel(updatedAt) {
  const todayStart = startOfDay(Date.now())
  const updatedDayStart = startOfDay(updatedAt)
  const diffDays = Math.floor((todayStart - updatedDayStart) / (24 * 60 * 60 * 1000))

  if (diffDays <= 0) return 'Today'
  if (diffDays === 1) return 'Yesterday'
  if (diffDays <= 7) return 'Previous 7 Days'
  if (diffDays <= 30) return 'Previous 30 Days'
  return 'Older'
}

function buildSidebarGroups(
  conversations,
  activeConversationId,
  onSelectConversation,
  onRenameConversation,
  onDeleteConversation,
) {
  const grouped = new Map()

  conversations
    .filter((conversation) => conversation.messages.some((message) => message.role === 'user'))
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .forEach((conversation) => {
      const groupLabel = getConversationGroupLabel(conversation.updatedAt)
      const items = grouped.get(groupLabel) || []

      items.push({
        id: conversation.id,
        label: conversation.title || 'New chat',
        active: conversation.id === activeConversationId,
        onClick: () => onSelectConversation(conversation.id),
        onRename: () => onRenameConversation(conversation.id),
        onDelete: () => onDeleteConversation(conversation.id),
      })

      grouped.set(groupLabel, items)
    })

  return ['Today', 'Yesterday', 'Previous 7 Days', 'Previous 30 Days', 'Older']
    .filter((title) => grouped.has(title))
    .map((title) => ({
      title,
      items: grouped.get(title),
    }))
}

function buildSearchPreview(conversation, query) {
  const trimmedQuery = query.trim()
  const fallback =
    conversation.messages.find((message) => message.role === 'user')?.content || 'No messages yet'

  if (!trimmedQuery) return fallback

  const normalizedQuery = trimmedQuery.toLowerCase()
  const matchingMessage = conversation.messages.find((message) =>
    message.content.toLowerCase().includes(normalizedQuery),
  )

  if (!matchingMessage) return fallback

  const content = matchingMessage.content.replace(/\s+/g, ' ').trim()
  const index = content.toLowerCase().indexOf(normalizedQuery)

  if (index < 0) return content

  const start = Math.max(0, index - 36)
  const end = Math.min(content.length, index + trimmedQuery.length + 60)
  const prefix = start > 0 ? '...' : ''
  const suffix = end < content.length ? '...' : ''
  return `${prefix}${content.slice(start, end)}${suffix}`
}

function getSearchScore(conversation, query) {
  const normalizedQuery = normalizeSearchText(query)
  if (!normalizedQuery) return 1

  const title = normalizeSearchText(conversation.title || '')
  const userMessages = conversation.messages
    .filter((message) => message.role === 'user')
    .map((message) => normalizeSearchText(message.content))
  const assistantMessages = conversation.messages
    .filter((message) => message.role === 'assistant')
    .map((message) => normalizeSearchText(message.content))

  let score = 0

  if (title === normalizedQuery) score += 120
  else if (title.startsWith(normalizedQuery)) score += 90
  else if (title.includes(normalizedQuery)) score += 60

  for (const message of userMessages) {
    if (message === normalizedQuery) score += 80
    else if (message.startsWith(normalizedQuery)) score += 55
    else if (message.includes(normalizedQuery)) score += 35
  }

  for (const message of assistantMessages) {
    if (message.includes(normalizedQuery)) score += 15
  }

  return score
}

async function parseJsonSafely(response) {
  const text = await response.text()

  try {
    return text ? JSON.parse(text) : {}
  } catch {
    return {
      error: text || 'The server returned an invalid response.',
    }
  }
}

function ChatApp({ user, onLogout }) {
  const [conversations, setConversations] = useState(() => {
    if (typeof window === 'undefined') return [createNewConversation()]

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (!saved) return [createNewConversation()]

      const parsed = JSON.parse(saved)
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : [createNewConversation()]
    } catch {
      return [createNewConversation()]
    }
  })
  const [activeConversationId, setActiveConversationId] = useState(() => {
    if (typeof window === 'undefined') return null

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      const parsed = JSON.parse(saved)
      return Array.isArray(parsed) && parsed[0]?.id ? parsed[0].id : null
    } catch {
      return null
    }
  })
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isDesktopSidebarOpen, setIsDesktopSidebarOpen] = useState(true)
  const [isChatSearchOpen, setIsChatSearchOpen] = useState(false)
  const [chatSearchQuery, setChatSearchQuery] = useState('')
  const [recentSearches, setRecentSearches] = useState(() => {
    if (typeof window === 'undefined') return []

    try {
      const saved = window.localStorage.getItem(SEARCH_HISTORY_KEY)
      const parsed = JSON.parse(saved)
      return Array.isArray(parsed) ? parsed.slice(0, 8) : []
    } catch {
      return []
    }
  })
  const [error, setError] = useState('')
  const [healthStatus, setHealthStatus] = useState('checking')
  const [apiBase, setApiBase] = useState('')
  const [isImageMode, setIsImageMode] = useState(false)
  const [shouldSpeakReply, setShouldSpeakReply] = useState(false)
  const [isSpeakingReply, setIsSpeakingReply] = useState(false)
  const [voiceState, setVoiceState] = useState({
    transcript: '',
    status: '',
    isListening: false,
  })
  const [voiceLanguage, setVoiceLanguage] = useState('en-US')
  const [chatMode, setChatMode] = useState('single')
  const [modelPreferences, setModelPreferences] = useState(DEFAULT_MODEL_PREFERENCES)
  const [soloModelId, setSoloModelId] = useState(null)
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark'
    return window.localStorage.getItem(THEME_STORAGE_KEY) || 'dark'
  })
  const scrollRef = useRef(null)
  const messages =
    conversations.find((conversation) => conversation.id === activeConversationId)?.messages ??
    conversations[0]?.messages ??
    []

  useEffect(() => {
    const container = scrollRef.current
    if (!container) return

    container.scrollTo({
      top: container.scrollHeight,
      behavior: 'smooth',
    })
  }, [messages, isTyping])

  useEffect(() => {
    if (!activeConversationId && conversations[0]?.id) {
      setActiveConversationId(conversations[0].id)
    }
  }, [activeConversationId, conversations])

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations))
  }, [conversations])

  useEffect(() => {
    window.localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(recentSearches))
  }, [recentSearches])

  useEffect(() => {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    document.documentElement.style.setProperty(
      '--sidebar-w',
      isDesktopSidebarOpen ? '278px' : '60px',
    )
  }, [isDesktopSidebarOpen])

  useEffect(() => {
    const handleWindowError = (event) => {
      captureError('window-error', event.error || event.message || 'Unknown window error', {
        filename: event.filename,
        line: event.lineno,
        column: event.colno,
      })
    }

    const handleUnhandledRejection = (event) => {
      const reason =
        event.reason instanceof Error
          ? event.reason
          : new Error(typeof event.reason === 'string' ? event.reason : 'Unhandled promise rejection')

      captureError('unhandled-rejection', reason)
    }

    window.addEventListener('error', handleWindowError)
    window.addEventListener('unhandledrejection', handleUnhandledRejection)
    return () => {
      window.removeEventListener('error', handleWindowError)
      window.removeEventListener('unhandledrejection', handleUnhandledRejection)
    }
  }, [])

  useEffect(() => {
    const checkHealth = async () => {
      const isLocalhost =
        typeof window !== 'undefined' &&
        ['localhost', '127.0.0.1'].includes(window.location.hostname)
      const directCandidates = isLocalhost
        ? API_PORT_CANDIDATES.map((port) => `http://localhost:${port}`)
        : []
      const candidates = DEPLOYED_API_BASE
        ? [DEPLOYED_API_BASE]
        : ['', ...directCandidates]

      try {
        for (const candidate of candidates) {
          const response = await fetch(`${candidate}/api/health`)
          if (!response.ok) {
            continue
          }

          const data = await response.json()
          setApiBase(candidate)
          setHealthStatus(data.configured ? 'configured' : 'missing-key')
          return
        }

        throw new Error('Health check failed')
      } catch {
        setHealthStatus('server-offline')
      }
    }

    checkHealth()

    const intervalId = window.setInterval(checkHealth, 8000)
    return () => window.clearInterval(intervalId)
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setIsChatSearchOpen(true)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    if (!shouldSpeakReply || typeof window === 'undefined' || !window.speechSynthesis) return

    const activeConversation =
      conversations.find((conversation) => conversation.id === activeConversationId) ?? conversations[0]
    const assistantReply = [...(activeConversation?.messages ?? [])]
      .reverse()
      .find((message) => message.role === 'assistant')

    if (!assistantReply?.content) return

    const utterance = new SpeechSynthesisUtterance(assistantReply.content)
    utterance.rate = 1
    utterance.pitch = 1
    utterance.lang = voiceLanguage
    utterance.onstart = () => setIsSpeakingReply(true)
    utterance.onend = () => setIsSpeakingReply(false)
    utterance.onerror = () => setIsSpeakingReply(false)
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utterance)
    setShouldSpeakReply(false)
  }, [activeConversationId, conversations, shouldSpeakReply, voiceLanguage])

  const handlePromptSelect = (prompt) => {
    setInput(prompt)
  }

  const toggleModelPreference = (id) => {
    setModelPreferences((current) =>
      current.map((item) =>
        item.id === id && !item.locked ? { ...item, enabled: !item.enabled } : item,
      ),
    )
  }

  const updateActiveConversation = (updater) => {
    setConversations((current) =>
      current.map((conversation) => {
        if (conversation.id !== activeConversationId) return conversation
        return updater(conversation)
      }),
    )
  }

  const createConversation = () => {
    const newConversation = createNewConversation()
    setConversations((current) => [newConversation, ...current])
    setActiveConversationId(newConversation.id)
    setInput('')
    setError('')
    setIsImageMode(false)
    setIsChatSearchOpen(false)
    setChatSearchQuery('')
  }

  const renameConversation = (conversationId) => {
    const conversation = conversations.find((item) => item.id === conversationId)
    if (!conversation) return

    const currentTitle = conversation.title || 'New chat'
    const nextTitle = window.prompt('Rename chat', currentTitle)
    if (nextTitle === null) return

    const trimmedTitle = nextTitle.trim()
    if (!trimmedTitle) return

    setConversations((current) =>
      current.map((item) =>
        item.id === conversationId
          ? {
              ...item,
              title: formatChatTitle(trimmedTitle),
              updatedAt: item.updatedAt || Date.now(),
            }
          : item,
      ),
    )
  }

  const deleteConversation = (conversationId) => {
    const conversation = conversations.find((item) => item.id === conversationId)
    if (!conversation) return

    const confirmed = window.confirm(`Delete "${conversation.title || 'New chat'}"?`)
    if (!confirmed) return

    const remainingConversations = conversations.filter((item) => item.id !== conversationId)
    const nextConversations =
      remainingConversations.length > 0 ? remainingConversations : [createNewConversation()]

    setConversations(nextConversations)

    if (activeConversationId === conversationId) {
      setActiveConversationId(nextConversations[0].id)
    }
  }

  const saveRecentSearch = (query) => {
    const trimmed = query.trim()
    if (!trimmed) return

    setRecentSearches((current) => [
      trimmed,
      ...current.filter((item) => item.toLowerCase() !== trimmed.toLowerCase()),
    ].slice(0, 8))
  }

  const sendMessage = async (rawValue) => {
    const trimmed = rawValue.trim()
    if (!trimmed || isTyping || !activeConversationId) return

    // turnId links this user message to every model's reply for this turn
    const turnId = crypto.randomUUID()

    const userMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: trimmed,
      mode: chatMode === 'multi' ? 'multi' : isImageMode ? 'image' : 'chat',
      turnId,
      ...(chatMode === 'multi' && soloModelId ? { soloTarget: soloModelId } : {}),
    }
    const nextMessages = [...messages, userMessage]
    const nextTitle =
      messages.length === 0
        ? formatChatTitle(trimmed)
        : conversations.find((item) => item.id === activeConversationId)?.title

    updateActiveConversation((conversation) => ({
      ...conversation,
      title: nextTitle,
      mode: chatMode,
      updatedAt: Date.now(),
      messages: [...conversation.messages, userMessage],
    }))
    saveRecentSearch(trimmed)
    setInput('')
    setIsTyping(true)
    setError('')

    try {
      if (isImageMode) {
        const response = await fetch(`${apiBase}/api/image`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            prompt: trimmed,
          }),
        })

        const data = await parseJsonSafely(response)

        if (!response.ok) {
          throw new Error(data.error || 'Image request failed')
        }

        const imageSrc = data.imageUrl || (data.b64Json ? `data:image/png;base64,${data.b64Json}` : '')

        updateActiveConversation((conversation) => ({
          ...conversation,
          updatedAt: Date.now(),
          messages: [
            ...conversation.messages,
            {
              id: crypto.randomUUID(),
              role: 'assistant',
              content: data.revisedPrompt || 'Image generated successfully.',
              imageUrl: imageSrc,
              mode: 'image',
            },
          ],
        }))
        setIsImageMode(false)
      } else {
        if (chatMode === 'multi') {
          const allEnabled = modelPreferences.filter((item) => item.enabled)
          const enabledModels = soloModelId
            ? allEnabled.filter((item) => item.id === soloModelId)
            : allEnabled

          if (enabledModels.length === 0) {
            throw new Error('Enable at least one model in Multi Chat before sending a message.')
          }

          // Build clean message history for multi-chat
          const existingMultiMsgs = messages.filter((m) => m.mode === 'multi')
          
          // Fire one streaming request per model in parallel
          await Promise.allSettled(
            enabledModels.map(async (modelItem) => {
              // Build clean alternating context for this specific model
              const modelContext = []
              existingMultiMsgs.forEach((m) => {
                if (m.role === 'user') {
                  modelContext.push({ role: 'user', content: m.content })
                } else if (m.role === 'assistant' && m.providerName === modelItem.name) {
                  modelContext.push({ role: 'assistant', content: m.content })
                }
              })
              // Append the current user message
              modelContext.push({ role: 'user', content: trimmed })

              const msgId = crypto.randomUUID()

              // Add empty placeholder so the column appears immediately
              updateActiveConversation((conversation) => ({
                ...conversation,
                updatedAt: Date.now(),
                messages: [
                  ...conversation.messages,
                  {
                    id: msgId,
                    role: 'assistant',
                    content: '',
                    providerName: modelItem.name,
                    modelLabel: modelItem.selected,
                    modelId: modelItem.modelId,
                    mode: 'multi',
                    turnId,
                    isError: false,
                  },
                ],
              }))

              try {
                const response = await fetch(`${apiBase}/api/chat`, {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    modelId: modelItem.modelId,
                    messages: modelContext,
                    stream: true,
                  }),
                })

                if (!response.ok) {
                  const data = await parseJsonSafely(response)
                  const errText = `Error: ${data.error || 'Request failed'}`
                  updateActiveConversation((conversation) => ({
                    ...conversation,
                    messages: conversation.messages.map((m) =>
                      m.id === msgId ? { ...m, content: errText, isError: true } : m,
                    ),
                  }))
                  return
                }

                const reader = response.body.getReader()
                const decoder = new TextDecoder()
                let fullContent = ''
                let buffer = ''

                while (true) {
                  const { done, value } = await reader.read()
                  if (done) break
                  buffer += decoder.decode(value, { stream: true })
                  const lines = buffer.split('\n')
                  buffer = lines.pop() ?? ''

                  for (const line of lines) {
                    if (!line.startsWith('data: ')) continue
                    const raw = line.slice(6).trim()
                    if (raw === '[DONE]') continue
                    let parsed
                    try { parsed = JSON.parse(raw) } catch { continue }
                    if (parsed.error) {
                      const errMsg = typeof parsed.error === 'object' ? parsed.error.message : parsed.error
                      updateActiveConversation((conversation) => ({
                        ...conversation,
                        messages: conversation.messages.map((m) =>
                          m.id === msgId ? { ...m, content: `Error: ${errMsg}`, isError: true } : m,
                        ),
                      }))
                      break
                    }
                    const delta = parsed.choices?.[0]?.delta?.content ?? ''
                    if (delta) {
                      fullContent += delta
                      updateActiveConversation((conversation) => ({
                        ...conversation,
                        messages: conversation.messages.map((m) =>
                          m.id === msgId ? { ...m, content: fullContent } : m,
                        ),
                      }))
                    }
                  }
                }
              } catch (modelError) {
                updateActiveConversation((conversation) => ({
                  ...conversation,
                  messages: conversation.messages.map((m) =>
                    m.id === msgId
                      ? { ...m, content: `Error: ${modelError.message || 'Could not reach this model.'}`, isError: true }
                      : m,
                  ),
                }))
              }
            }),
          )
        } else {
          // Streaming single chat — tokens appear immediately like ChatGPT
          const assistantMsgId = crypto.randomUUID()

          // Add empty placeholder message so something appears right away
          updateActiveConversation((conversation) => ({
            ...conversation,
            updatedAt: Date.now(),
            messages: [
              ...conversation.messages,
              { id: assistantMsgId, role: 'assistant', content: '' },
            ],
          }))

          const response = await fetch(`${apiBase}/api/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              messages: nextMessages.map((m) => ({ role: m.role, content: m.content })),
              stream: true,
            }),
          })

          if (!response.ok) {
            const data = await parseJsonSafely(response)
            throw new Error(data.error || 'Request failed')
          }

          const reader = response.body.getReader()
          const decoder = new TextDecoder()
          let fullContent = ''
          let buffer = ''
          let firstChunk = true

          while (true) {
            const { done, value } = await reader.read()
            if (done) break
            buffer += decoder.decode(value, { stream: true })
            const lines = buffer.split('\n')
            buffer = lines.pop() ?? ''

            for (const line of lines) {
              if (!line.startsWith('data: ')) continue
              const raw = line.slice(6).trim()
              if (raw === '[DONE]') continue
              let parsed
              try { parsed = JSON.parse(raw) } catch { continue }
              if (parsed.error) {
                const errMsg = typeof parsed.error === 'object' ? parsed.error.message : parsed.error
                setError(errMsg)
                updateActiveConversation((conversation) => ({
                  ...conversation,
                  messages: conversation.messages.map((m) =>
                    m.id === assistantMsgId ? { ...m, content: `Error: ${errMsg}` } : m
                  ),
                }))
                break
              }
              const delta = parsed.choices?.[0]?.delta?.content ?? ''
              if (delta) {
                if (firstChunk) { setIsTyping(false); firstChunk = false }
                fullContent += delta
                updateActiveConversation((conversation) => ({
                  ...conversation,
                  messages: conversation.messages.map((m) =>
                    m.id === assistantMsgId ? { ...m, content: fullContent } : m
                  ),
                }))
              }
            }
          }
        }
      }
    } catch (requestError) {
      captureError('send-message', requestError, {
        mode: isImageMode ? 'image' : 'chat',
      })
      setError(requestError.message || 'Unable to fetch a response right now.')
      updateActiveConversation((conversation) => ({
        ...conversation,
        updatedAt: Date.now(),
        messages: [
          ...conversation.messages,
          {
            id: crypto.randomUUID(),
            role: 'assistant',
            content: 'I could not reach the API right now. Check your server, API key, and network, then try again.',
          },
        ],
      }))
    } finally {
      setIsTyping(false)
    }
  }

  const handleSend = async () => {
    await sendMessage(input)
  }

  const handleVoiceSend = async (transcript) => {
    setInput(transcript)
    setShouldSpeakReply(true)
    await sendMessage(transcript)
  }

  const groups = buildSidebarGroups(
    conversations,
    activeConversationId,
    (conversationId) => {
      const conv = conversations.find((c) => c.id === conversationId)
      setActiveConversationId(conversationId)
      setIsSidebarOpen(false)
      if (conv?.mode) setChatMode(conv.mode)
    },
    renameConversation,
    deleteConversation,
  )

  const normalizedSearchQuery = normalizeSearchText(chatSearchQuery)

  const matchedSearchResults = [...conversations]
    .map((conversation) => ({
      conversation,
      score: getSearchScore(conversation, normalizedSearchQuery),
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score
      return b.conversation.updatedAt - a.conversation.updatedAt
    })
    .map(({ conversation }) => {
      const q = normalizedSearchQuery
      const matchingMessages = conversation.messages
        .filter((m) => m.content.toLowerCase().includes(q))
        .slice(0, 3)
        .map((m) => ({
          role: m.role,
          content: buildSearchPreview(conversation, chatSearchQuery),
          modelId: m.modelId || null,
          modelName: m.modelName || null,
        }))
      return {
        id: conversation.id,
        label: conversation.title,
        matchCount: conversation.messages.filter((m) => m.content.toLowerCase().includes(q)).length,
        matchingMessages,
        updatedAt: conversation.updatedAt,
        preview: buildSearchPreview(conversation, chatSearchQuery),
        onClick: () => {
          setActiveConversationId(conversation.id)
          setIsSidebarOpen(false)
          setIsChatSearchOpen(false)
        },
      }
    })

  // When no query — show all recent conversations sorted by newest
  const recentConversationResults = [...conversations]
    .filter((c) => c.messages.some((m) => m.role === 'user'))
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .map((conversation) => ({
      id: conversation.id,
      label: conversation.title || 'New chat',
      matchCount: 0,
      matchingMessages: [],
      updatedAt: conversation.updatedAt,
      preview: conversation.messages.find((m) => m.role === 'user')?.content || '',
      onClick: () => {
        setActiveConversationId(conversation.id)
        setIsSidebarOpen(false)
        setIsChatSearchOpen(false)
      },
    }))

  const searchResults = normalizedSearchQuery
    ? matchedSearchResults
    : recentConversationResults

  const totalMessages = conversations.reduce(
    (sum, conv) => sum + conv.messages.filter((m) => m.role === 'user').length,
    0,
  )

  return (
    <div className={`aurora-shell flex h-full ${theme === 'light' ? 'text-[#1f2a33]' : 'text-white'}`}>
      <Sidebar
        isOpen={isDesktopSidebarOpen}
        groups={groups}
        recentSearches={recentSearches}
        onRecentSearchSelect={(query) => setInput(query)}
        onNewChat={createConversation}
        onClose={() => setIsDesktopSidebarOpen((v) => !v)}
        isDesktop
        onOpenSearch={() => setIsChatSearchOpen(true)}
        theme={theme}
        onToggleTheme={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
        totalMessages={totalMessages}
        user={user}
        onLogout={onLogout}
      />
      <MobileSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onNewChat={() => {
          createConversation()
          setIsSidebarOpen(false)
        }}
        groups={groups}
        recentSearches={recentSearches}
        onRecentSearchSelect={(query) => setInput(query)}
        onOpenSearch={() => {
          setIsChatSearchOpen(true)
          setIsSidebarOpen(false)
        }}
        theme={theme}
        onToggleTheme={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
        totalMessages={totalMessages}
        user={user}
        onLogout={onLogout}
      />

      <div className="relative flex h-full min-w-0 flex-1 flex-col overflow-hidden">
        <Header
          chatMode={chatMode}
          isTyping={isTyping}
          onChatModeChange={(mode) => {
            setChatMode(mode)
            // Cancel any in-progress typing state so the input and layout don't break
            setIsTyping(false)
            setError('')
          }}
          theme={theme}
          isDesktopSidebarOpen={isDesktopSidebarOpen}
          hasMessages={messages.length > 0}
          onOpenSidebar={() => {
            if (window.innerWidth >= 1024) {
              setIsDesktopSidebarOpen(true)
            } else {
              setIsSidebarOpen(true)
            }
          }}
        />

        {healthStatus === 'missing-key' ? (
          <div className="mx-4 mt-4 rounded-[24px] border border-amber-500/20 bg-amber-500/10 px-4 py-3 text-sm text-amber-100 sm:mx-6">
            OpenRouter is not configured yet. Add `OPENROUTER_API_KEY` to `.env`, then run `npm.cmd run server` and `npm.cmd run dev`.
          </div>
        ) : null}

        {healthStatus === 'server-offline' ? (
          <div className="mx-4 mt-4 rounded-[24px] border border-amber-500/20 bg-amber-500/10 px-4 py-3 text-sm text-amber-100 sm:mx-6">
            The API server is not reachable. Start it with `npm.cmd run server`, then keep `npm.cmd run dev` running for the frontend.
          </div>
        ) : null}

        <ChatArea
          theme={theme}
          user={user}
          messages={messages}
          isTyping={isTyping}
          error={error}
          quickPrompts={quickPrompts}
          onPromptSelect={handlePromptSelect}
          scrollRef={scrollRef}
          isSearchOpen={isChatSearchOpen}
          searchQuery={chatSearchQuery}
          onSearchQueryChange={setChatSearchQuery}
          onCloseSearch={() => {
            setIsChatSearchOpen(false)
            setChatSearchQuery('')
          }}
          onSearchSubmit={saveRecentSearch}
          searchResults={searchResults}
          hasActiveSearch={Boolean(normalizedSearchQuery)}
          voiceTranscript={voiceState.transcript}
          voiceStatus={voiceState.status}
          isListening={voiceState.isListening}
          isSpeakingReply={isSpeakingReply}
          inputValue={input}
          onInputChange={setInput}
          onSend={handleSend}
          onVoiceSend={handleVoiceSend}
          inputDisabled={isTyping}
          onVoiceStateChange={setVoiceState}
          voiceLanguage={voiceLanguage}
          isImageMode={isImageMode}
          onToggleImageMode={() => setIsImageMode((current) => !current)}
          chatMode={chatMode}
          modelPreferences={modelPreferences}
          onToggleModelPreference={toggleModelPreference}
          soloModelId={soloModelId}
          onSoloModelChange={setSoloModelId}
        />

        {messages.length > 0 && chatMode !== 'multi' ? (
          <ChatInput
            theme={theme}
            hasMessages
            chatMode={chatMode}
            modelPreferences={modelPreferences}
            onToggleModelPreference={toggleModelPreference}
            value={input}
            onChange={setInput}
            onSend={handleSend}
            onVoiceSend={handleVoiceSend}
            disabled={isTyping}
            onVoiceStateChange={setVoiceState}
            voiceLanguage={voiceLanguage}
            isImageMode={isImageMode}
            onToggleImageMode={() => setIsImageMode((current) => !current)}
          />
        ) : null}
      </div>
    </div>
  )
}

export default function App() {
  const [user, setUser] = useState(() => {
    try {
      const saved = window.localStorage.getItem('aifiesta_user')
      return saved ? JSON.parse(saved) : null
    } catch {
      return null
    }
  })

  const [showLanding, setShowLanding] = useState(true)

  if (!user) {
    return (
      <>
        {showLanding ? (
          <LandingPage onGetStarted={() => setShowLanding(false)} />
        ) : (
          <AuthPage onAuth={(u) => {
            setUser(u)
            setShowLanding(false)
          }} />
        )}
      </>
    )
  }

  return (
    <ChatApp
      user={user}
      onLogout={() => {
        window.localStorage.removeItem('aifiesta_user')
        setUser(null)
        setShowLanding(true)
      }}
    />
  )
}
