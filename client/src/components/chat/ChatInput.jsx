import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  AsterMark,
  ArrowUpIcon,
  GripVerticalIcon,
  LockIcon,
  MicIcon,
  PlusIcon,
  RefreshIcon,
  SlidersIcon,
  XIcon,
} from '../ui/Icons'
import { captureError } from '../../utils/errorTracker'
import { UpgradePlanModal } from '../ui/UpgradePlanModal'

function ProviderLogo({ id }) {
  if (id === 'chatgpt') {
    return (
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.04] text-white">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M12.1 3.5a4.3 4.3 0 0 1 4 2.5 4 4 0 0 1 4.3 6 4.3 4.3 0 0 1-1.4 6 4.1 4.1 0 0 1-6.2 2.2 4.2 4.2 0 0 1-6.8-3.1 4 4 0 0 1-1.3-6.8 4.1 4.1 0 0 1 5.3-5.3 4.2 4.2 0 0 1 2.1-1.5z" />
          <path d="M9.4 5.8l5 2.9v5.7l-5 2.9-5-2.9V8.7l5-2.9z" />
        </svg>
      </div>
    )
  }

  if (id === 'gemini') {
    return (
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.04] text-[#8db6ff]">
        <AsterMark className="h-5 w-5" />
      </div>
    )
  }

  if (id === 'deepseek') {
    return (
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.04] text-[#6f7dff]">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M4.5 12.5c2.2-4.7 7.7-7 12.7-5.5-1.1 1.8-2.8 3.3-4.8 4.2 1.9.2 3.7.9 5.1 2.1-2.3 2.6-5.7 4.1-9.2 4.1-1.4 0-2.7-.2-3.8-.7 1.3-1.5 3-2.7 5-3.3-1.8-.1-3.5-.5-5-1z" />
          <path d="M13.5 10.2c1.7.4 3 1.3 4 2.5" />
        </svg>
      </div>
    )
  }

  if (id === 'bytedance') {
    return (
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.04]">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <rect x="3" y="6" width="3.2" height="12" rx="1.2" fill="#4f7cff" />
          <rect x="8.1" y="9" width="3.2" height="9" rx="1.2" fill="#6f59ff" />
          <rect x="13.2" y="5" width="3.2" height="13" rx="1.2" fill="#23c6ff" />
          <rect x="18.3" y="8" width="3.2" height="10" rx="1.2" fill="#69d46d" />
        </svg>
      </div>
    )
  }

  if (id === 'moonshot') {
    return (
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.04] text-white">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
          <path d="M12 3.5c-4.5 0-8.2 3.7-8.2 8.2 0 3.7 2.5 6.8 5.9 7.8-.8-1.3-1.3-2.8-1.3-4.5 0-4.5 3.7-8.2 8.2-8.2.6 0 1.2.1 1.7.2A8.15 8.15 0 0 0 12 3.5z" />
          <path d="M14.5 5.6a7 7 0 1 0 4 12.7 7 7 0 0 1-4-12.7z" opacity="0.72" />
        </svg>
      </div>
    )
  }

  if (id === 'mistral') {
    return (
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.04]">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <rect x="3" y="5" width="5" height="5" fill="#ffb300" />
          <rect x="8" y="5" width="5" height="5" fill="#ff7a00" />
          <rect x="13" y="5" width="5" height="5" fill="#ffd54a" />
          <rect x="3" y="10" width="5" height="5" fill="#ffcf33" />
          <rect x="13" y="10" width="5" height="5" fill="#ff9a00" />
          <rect x="18" y="10" width="3" height="5" fill="#ff5c33" />
          <rect x="3" y="15" width="5" height="4" fill="#ff4d00" />
          <rect x="8" y="15" width="5" height="4" fill="#ff3d00" />
          <rect x="13" y="15" width="5" height="4" fill="#ffb300" />
        </svg>
      </div>
    )
  }

  if (id === 'qwen') {
    return (
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.04] text-[#6f59ff]">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3.8l3.3 1.9v3.8L12 11.4 8.7 9.5V5.7L12 3.8z" />
          <path d="M8.7 9.5v4L12 15.4l3.3-1.9v-4" />
          <path d="M5.5 11.3l3.2 1.8" />
          <path d="M15.3 13.1l3.2-1.8" />
          <path d="M8.8 13.4L6 18.2l4.2 2.4 2.8-4.8" />
          <path d="M15.2 13.4l2.8 4.8-4.2 2.4-2.8-4.8" />
        </svg>
      </div>
    )
  }

  if (id === 'meta') {
    return (
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.04] text-[#0a84ff]">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 15.5c0-4 2-7 4.4-7 1.7 0 2.8 1.2 3.6 3 1-2 2.2-3 3.8-3 2.5 0 4.2 2.9 4.2 6.4 0 2.6-1.3 4.1-3.1 4.1-2 0-3.4-1.5-4.9-4-1.4 2.5-2.8 4-4.8 4-1.9 0-3.2-1.3-3.2-3.5z" />
        </svg>
      </div>
    )
  }

  if (id === 'perplexity') {
    return (
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0d1a1a]">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="#20c4b8" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3v18M3 8l9-5 9 5M3 16l9 5 9-5M3 8v8M21 8v8" />
        </svg>
      </div>
    )
  }

  if (id === 'anthropic') {
    return (
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#c96442]">
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="currentColor">
          <path d="M13.5 3h-3L4 21h3.3l1.5-4h6.4l1.5 4H20L13.5 3zm-3.8 11 2.3-6.4L14.3 14H9.7z" />
        </svg>
      </div>
    )
  }

  if (id === 'xai') {
    return (
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-black">
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="currentColor">
          <path d="M17.4 3H21L13.8 12.1 21.5 21h-3.7l-5.2-6.5-5.9 6.5H3l7.7-8.5L3 3h3.8l4.7 5.9L17.4 3z" />
        </svg>
      </div>
    )
  }

  return (
    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.04] text-[#d3d8de]">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M6 6l12 12" />
        <path d="M18 6L6 18" />
        <path d="M9 4h6" />
        <path d="M9 20h6" />
      </svg>
    </div>
  )
}

// Tiny model icon for the input bar chips
function ModelSmallIcon({ id }) {
  if (id === 'chatgpt') return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
      <path d="M22.28 9.27a5.85 5.85 0 0 0-.52-4.84 6.05 6.05 0 0 0-6.5-2.9A5.85 5.85 0 0 0 10.83 0a6.04 6.04 0 0 0-5.76 4.19 5.86 5.86 0 0 0-3.91 2.84 6.06 6.06 0 0 0 .74 7.1 5.86 5.86 0 0 0 .52 4.84 6.05 6.05 0 0 0 6.5 2.9A5.85 5.85 0 0 0 13.17 24a6.05 6.05 0 0 0 5.77-4.2 5.86 5.86 0 0 0 3.91-2.83 6.06 6.06 0 0 0-.57-7.7zM13.17 22.5a4.5 4.5 0 0 1-2.89-1.05l.14-.08 4.8-2.77a.78.78 0 0 0 .4-.68v-6.77l2.03 1.17a.07.07 0 0 1 .04.06v5.6a4.52 4.52 0 0 1-4.52 4.52zm-9.7-4.14a4.5 4.5 0 0 1-.54-3.03l.14.09 4.8 2.77a.79.79 0 0 0 .79 0l5.86-3.38v2.34a.08.08 0 0 1-.03.06L9.6 20.01a4.52 4.52 0 0 1-6.13-1.65zm-1.26-9.9a4.5 4.5 0 0 1 2.35-1.98v5.7a.77.77 0 0 0 .39.67l5.84 3.37-2.03 1.17a.08.08 0 0 1-.07 0L4.1 14.7a4.52 4.52 0 0 1-1.9-6.24zm16.66 3.88L13 8.96 15.03 7.8a.08.08 0 0 1 .07 0l4.57 2.64a4.51 4.51 0 0 1-.7 8.14V12.9a.78.78 0 0 0-.4-.66zm2.02-3.04-.14-.09-4.79-2.8a.79.79 0 0 0-.79 0L9.31 10.8V8.46a.07.07 0 0 1 .03-.06l4.57-2.64a4.52 4.52 0 0 1 6.98 4.68v-.04zm-12.7 4.18-2.03-1.17a.08.08 0 0 1-.04-.06V6.63a4.52 4.52 0 0 1 7.41-3.46l-.14.08-4.8 2.77a.78.78 0 0 0-.4.67v6.75zm1.1-2.37 2.61-1.5 2.61 1.5v3l-2.6 1.5-2.6-1.5V11z"/>
    </svg>
  )
  if (id === 'gemini') return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-[#8db6ff]" fill="currentColor">
      <path d="M12 2L9.5 9.5 2 12l7.5 2.5L12 22l2.5-7.5L22 12l-7.5-2.5L12 2z"/>
    </svg>
  )
  if (id === 'deepseek') return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-[#6f7dff]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M4.5 12.5c2.2-4.7 7.7-7 12.7-5.5-1.1 1.8-2.8 3.3-4.8 4.2 1.9.2 3.7.9 5.1 2.1-2.3 2.6-5.7 4.1-9.2 4.1-1.4 0-2.7-.2-3.8-.7 1.3-1.5 3-2.7 5-3.3-1.8-.1-3.5-.5-5-1z"/>
    </svg>
  )
  if (id === 'anthropic') return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-[#ff996a]" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 4.5l6.8 15h-2.8l-1.4-3.3H9.4L8 19.5H5.2L12 4.5z"/>
    </svg>
  )
  if (id === 'xai') return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
      <path d="M17.4 3H21L13.8 12.1 21.5 21h-3.7l-5.2-6.5-5.9 6.5H3l7.7-8.5L3 3h3.8l4.7 5.9L17.4 3z"/>
    </svg>
  )
  if (id === 'perplexity') return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="#20c4b8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v18M3 8l9-5 9 5M3 16l9 5 9-5M3 8v8M21 8v8"/>
    </svg>
  )
  if (id === 'bytedance') return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none">
      <rect x="3" y="9" width="2.5" height="8" rx="0.8" fill="#4f7cff"/>
      <rect x="7" y="6" width="2.5" height="11" rx="0.8" fill="#23c6ff"/>
      <rect x="11" y="4" width="2.5" height="13" rx="0.8" fill="#6f59ff"/>
      <rect x="15" y="7" width="2.5" height="10" rx="0.8" fill="#69d46d"/>
    </svg>
  )
  if (id === 'moonshot') return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-white" fill="currentColor">
      <path d="M12 3.5c-4.7 0-8.5 3.8-8.5 8.5 0 3.8 2.5 7 6 8.1-.9-1.4-1.4-3-1.4-4.8 0-4.7 3.8-8.5 8.5-8.5.6 0 1.2.1 1.8.2A8.5 8.5 0 0 0 12 3.5z"/>
    </svg>
  )
  if (id === 'mistral') return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none">
      <rect x="3" y="5" width="3.5" height="3.5" fill="#ff7000"/>
      <rect x="7.5" y="5" width="3.5" height="3.5" fill="#ffb300"/>
      <rect x="12" y="5" width="3.5" height="3.5" fill="#ff7000"/>
      <rect x="3" y="9.5" width="3.5" height="3.5" fill="#ffb300"/>
      <rect x="12" y="9.5" width="3.5" height="3.5" fill="#ff5000"/>
      <rect x="3" y="14" width="3.5" height="3.5" fill="#ff5000"/>
      <rect x="7.5" y="14" width="3.5" height="3.5" fill="#ff7000"/>
      <rect x="12" y="14" width="3.5" height="3.5" fill="#ffb300"/>
    </svg>
  )
  if (id === 'qwen') return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-[#a78bfa]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3.8l3.3 1.9v3.8L12 11.4 8.7 9.5V5.7L12 3.8z"/>
      <path d="M8.7 9.5v4L12 15.4l3.3-1.9v-4"/>
    </svg>
  )
  if (id === 'meta') return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-[#0668E1]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M4 15.5c0-4 2-7 4.4-7 1.7 0 2.8 1.2 3.6 3 1-2 2.2-3 3.8-3 2.5 0 4.2 2.9 4.2 6.4 0 2.6-1.3 4.1-3.1 4.1-2 0-3.4-1.5-4.9-4-1.4 2.5-2.8 4-4.8 4-1.9 0-3.2-1.3-3.2-3.5z"/>
    </svg>
  )
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 opacity-60" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"/></svg>
  )
}

export function ChatInput({
  theme,
  hasMessages,
  variant = 'bottom',
  className = '',
  value,
  onChange,
  onSend,
  onVoiceSend,
  onPromptSelect,
  disabled,
  onVoiceStateChange,
  voiceLanguage,
  isImageMode,
  onToggleImageMode,
  chatMode = 'single',
  modelPreferences = [],
  onToggleModelPreference,
}) {
  const textareaRef = useRef(null)
  const menuRef = useRef(null)
  const recognitionRef = useRef(null)
  const silenceTimeoutRef = useRef(null)
  const hasProcessedVoiceRef = useRef(false)
  const transcriptRef = useRef('')
  const autoStopReasonRef = useRef('')
  const listeningStartedAtRef = useRef(0)
  const mediaStreamRef = useRef(null)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false)
  const [isUpgradeOpen, setIsUpgradeOpen] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [voiceStatus, setVoiceStatus] = useState('')
  const [voiceTranscript, setVoiceTranscript] = useState('')
  const [micPermission, setMicPermission] = useState('unknown')

  useEffect(() => {
    const textarea = textareaRef.current
    if (!textarea) return

    textarea.style.height = '0px'
    textarea.style.height = `${Math.min(textarea.scrollHeight, 220)}px`
  }, [value])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!menuRef.current?.contains(event.target)) {
        setIsMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  useEffect(() => {
    return () => {
      window.clearTimeout(silenceTimeoutRef.current)
      recognitionRef.current?.stop?.()
      mediaStreamRef.current?.getTracks?.().forEach((track) => track.stop())
    }
  }, [])

  useEffect(() => {
    transcriptRef.current = voiceTranscript
  }, [voiceTranscript])

  useEffect(() => {
    const checkMicPermission = async () => {
      if (typeof navigator === 'undefined' || !navigator.permissions?.query) return

      try {
        const permissionStatus = await navigator.permissions.query({ name: 'microphone' })
        setMicPermission(permissionStatus.state)

        permissionStatus.onchange = () => {
          setMicPermission(permissionStatus.state)
        }
      } catch {
        setMicPermission('unknown')
      }
    }

    checkMicPermission()
  }, [])

  useEffect(() => {
    onVoiceStateChange?.({
      transcript: voiceTranscript,
      status: voiceStatus,
      isListening,
    })
  }, [isListening, onVoiceStateChange, voiceStatus, voiceTranscript])

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      onSend()
    }
  }

  const menuItems = [{ label: 'Create image', onClick: onToggleImageMode }]
  const stopListening = (status = 'Voice captured.') => {
    window.clearTimeout(silenceTimeoutRef.current)
    autoStopReasonRef.current = status
    recognitionRef.current?.stop?.()
    setIsListening(false)
    if (status !== 'No speech detected.') {
      setVoiceStatus(status)
    }
  }

  const processTranscript = async (transcript) => {
    const finalTranscript = transcript.trim()
    if (hasProcessedVoiceRef.current) return
    hasProcessedVoiceRef.current = true

    if (!finalTranscript) {
      setVoiceStatus('')
      return
    }

    transcriptRef.current = finalTranscript
    onChange(finalTranscript)
    setVoiceStatus('Processing voice prompt...')

    if (onVoiceSend) {
      await onVoiceSend(finalTranscript)
      setVoiceStatus('Voice prompt sent.')
      return
    }

    onSend()
    setVoiceStatus('Voice prompt sent.')
  }

  const handleMicClick = async () => {
    if (disabled) return

    const SpeechRecognition =
      typeof window !== 'undefined' &&
      (window.SpeechRecognition || window.webkitSpeechRecognition)

    if (!SpeechRecognition) {
      captureError('voice-input', 'Voice input is not supported in this browser.')
      setVoiceStatus('Voice input is not supported here. Use Chrome or Edge on localhost.')
      return
    }

    if (micPermission === 'denied') {
      captureError('voice-input', 'Microphone access is blocked by browser permissions.')
      setVoiceStatus('Microphone access is blocked. Allow mic permission in your browser settings.')
      return
    }

    if (isListening) {
      const elapsed = Date.now() - listeningStartedAtRef.current
      if (elapsed < 1200) {
        setVoiceStatus('Mic is live. Start speaking...')
        return
      }

      stopListening(transcriptRef.current.trim() ? 'Voice input stopped. Sending...' : 'Voice input stopped.')
      return
    }

    if (!navigator.mediaDevices?.getUserMedia) {
      captureError('voice-input', 'Microphone capture API is unavailable in this browser.')
      setVoiceStatus('Microphone capture is not available in this browser.')
      return
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      })

      mediaStreamRef.current?.getTracks?.().forEach((track) => track.stop())
      mediaStreamRef.current = stream
    } catch (error) {
      captureError('voice-input', error)
      setVoiceStatus(
        error?.name === 'NotAllowedError'
          ? 'Microphone permission denied. Allow mic access and reload.'
          : error?.name === 'NotFoundError'
            ? 'No microphone device found on this system.'
            : 'Could not access your microphone.',
      )
      return
    }

    const recognition = new SpeechRecognition()
    recognition.lang = voiceLanguage || (typeof navigator !== 'undefined' && navigator.language ? navigator.language : 'en-US')
    recognition.interimResults = true
    recognition.continuous = true
    recognition.maxAlternatives = 1
    let finalTranscript = ''

    recognition.onstart = () => {
      hasProcessedVoiceRef.current = false
      autoStopReasonRef.current = ''
      listeningStartedAtRef.current = Date.now()
      setIsListening(true)
      setVoiceStatus('Mic is live. Start speaking...')
      setVoiceTranscript('')
      transcriptRef.current = ''
      setMicPermission('granted')
    }

    recognition.onresult = (event) => {
      let combinedTranscript = finalTranscript

      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        const result = event.results[index]
        const transcript = result[0]?.transcript || ''

        if (result.isFinal) {
          finalTranscript = `${finalTranscript} ${transcript}`.trim()
        } else {
          combinedTranscript = `${finalTranscript} ${transcript}`.trim()
        }
      }

      const nextTranscript = (combinedTranscript || finalTranscript).trim()
      setVoiceTranscript(nextTranscript)
      transcriptRef.current = nextTranscript
      onChange(nextTranscript)
      setVoiceStatus(nextTranscript ? 'Listening...' : 'Mic is live. Start speaking...')

      window.clearTimeout(silenceTimeoutRef.current)
      silenceTimeoutRef.current = window.setTimeout(() => {
        stopListening('Silence detected. Sending...')
      }, 1600)
    }

    recognition.onerror = (event) => {
      window.clearTimeout(silenceTimeoutRef.current)
      setIsListening(false)
      if (event.error === 'aborted') return
      if (event.error === 'no-speech') {
        setVoiceStatus('')
        recognitionRef.current = null
        return
      }
      captureError('voice-recognition', `Speech recognition failed: ${event.error}`)
      setVoiceStatus(
        event.error === 'not-allowed'
          ? 'Microphone permission denied. Click the lock icon in the browser and allow mic access.'
          : event.error === 'audio-capture'
            ? 'No microphone was found. Check your device input settings.'
            : `Voice input failed: ${event.error}.`,
      )
    }

    recognition.onend = async () => {
      window.clearTimeout(silenceTimeoutRef.current)
      setIsListening(false)
      const latestTranscript = (finalTranscript || transcriptRef.current || '').trim()

      if (latestTranscript) {
        if (autoStopReasonRef.current) {
          setVoiceStatus(autoStopReasonRef.current)
        }
        await processTranscript(latestTranscript)
      } else if (!autoStopReasonRef.current) {
        setVoiceStatus('')
      }

      recognitionRef.current = null
      autoStopReasonRef.current = ''
      listeningStartedAtRef.current = 0
      mediaStreamRef.current?.getTracks?.().forEach((track) => track.stop())
      mediaStreamRef.current = null
    }

    recognitionRef.current = recognition
    recognition.start()
  }

  const isHero = variant === 'hero'
  const isMulti = chatMode === 'multi'

  const enabledModels = modelPreferences.filter((m) => m.enabled)
  const visibleModelIcons = enabledModels.slice(0, 3)
  const extraCount = enabledModels.length - visibleModelIcons.length

  return (
    <div className={`${isHero ? 'w-full' : hasMessages ? 'sticky bottom-0 px-3 pb-3 pt-2 sm:px-6 sm:pb-4' : 'px-3 pb-3 pt-2 sm:px-6 sm:pb-4'} ${className}`.trim()}>
      <div className={`mx-auto ${isHero ? 'max-w-[720px]' : hasMessages ? 'max-w-[820px]' : 'max-w-[720px]'}`}>
        <div
          className={`fade-up flex items-center gap-2 rounded-full border backdrop-blur-xl sm:gap-3 transition-all duration-300 ${
            hasMessages && !isHero
              ? /* chat-active style — compact, dark, subtle */
                theme === 'light'
                  ? 'border-[#d9e3e5] bg-[rgba(255,255,255,0.96)] px-3 py-2 shadow-[0_2px_16px_rgba(0,0,0,0.08)] sm:px-4 sm:py-2.5'
                  : 'border-[rgba(167,139,250,0.25)] bg-[linear-gradient(135deg,rgba(26,29,34,0.9)_0%,rgba(30,25,40,0.9)_100%)] px-3 py-2 shadow-[0_0_30px_rgba(167,139,250,0.15),0_0_60px_rgba(96,165,250,0.08)] sm:px-4 sm:py-2.5'
              : /* hero style — glowing green border */
                theme === 'light'
                  ? 'border-[#cfe1df] bg-[rgba(255,255,255,0.92)] px-3 py-2.5 shadow-[0_8px_40px_rgba(0,0,0,0.28)] sm:px-4 sm:py-3'
                  : 'border-[rgba(167,139,250,0.35)] bg-[linear-gradient(135deg,rgba(30,25,40,0.95)_0%,rgba(26,29,34,0.95)_100%)] px-3 py-2.5 shadow-[0_0_0_1px_rgba(167,139,250,0.2),0_8px_40px_rgba(167,139,250,0.15)] sm:px-4 sm:py-3'
          }`}
        >
          {/* + button inline */}
          <div ref={menuRef} className="relative shrink-0">
            <button
              type="button"
              onClick={() => setIsMenuOpen((c) => !c)}
              className={`flex h-8 w-8 items-center justify-center rounded-full text-lg font-light transition ${
                theme === 'light' ? 'text-[#30404b] hover:bg-black/5' : 'text-[#9aa3ac] hover:bg-white/8'
              }`}
            >
              <PlusIcon className="h-4 w-4" />
            </button>
            {isMenuOpen ? (
              <div className={`absolute bottom-12 left-0 z-30 w-[230px] overflow-hidden rounded-[18px] border py-2 shadow-[0_24px_60px_rgba(0,0,0,0.32)] ${theme === 'light' ? 'border-[#d7e1e3] bg-white' : 'border-white/10 bg-[#1e2126]'}`}>
                <button type="button" onClick={() => setIsMenuOpen(false)} className={`flex w-full items-center gap-3 px-4 py-2.5 text-left text-[14px] font-medium ${theme === 'light' ? 'text-[#22313a] hover:bg-black/[0.04]' : 'text-white hover:bg-white/[0.06]'}`}>
                  <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 opacity-70" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66L9.42 16.41a2 2 0 0 1-2.83-2.83l8.49-8.48" /></svg>
                  Attach Files
                </button>
                <div className={`px-4 pb-1 pt-2.5 text-[11px] font-semibold uppercase tracking-widest ${theme === 'light' ? 'text-[#9aa3ac]' : 'text-[#6b7580]'}`}>Generate</div>
                <button type="button" onClick={() => { onToggleImageMode?.(); setIsMenuOpen(false) }} className={`flex w-full items-center gap-3 px-4 py-2.5 text-left text-[14px] font-medium ${theme === 'light' ? 'text-[#22313a] hover:bg-black/[0.04]' : 'text-white hover:bg-white/[0.06]'}`}>
                  <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 opacity-70" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="3" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="M21 15l-5-5L5 21" /></svg>
                  Image
                </button>
                <button type="button" onClick={() => setIsMenuOpen(false)} className={`flex w-full items-center gap-3 px-4 py-2.5 text-left text-[14px] font-medium ${theme === 'light' ? 'text-[#22313a] hover:bg-black/[0.04]' : 'text-white hover:bg-white/[0.06]'}`}>
                  <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 opacity-70" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" /></svg>
                  Document
                </button>
                <div className={`my-1.5 mx-3 border-t ${theme === 'light' ? 'border-[#e8edf0]' : 'border-white/8'}`} />
                <button type="button" onClick={() => { setIsMenuOpen(false); setIsUpgradeOpen(true) }} className={`flex w-full items-center gap-3 px-4 py-2.5 text-left text-[14px] font-medium ${theme === 'light' ? 'text-[#22313a] hover:bg-black/[0.04]' : 'text-white hover:bg-white/[0.06]'}`}>
                  <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 opacity-70" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
                  Web Search
                </button>
                <button type="button" onClick={() => { setIsMenuOpen(false); setIsUpgradeOpen(true) }} className={`flex w-full items-center gap-3 px-4 py-2.5 text-left text-[14px] font-medium ${theme === 'light' ? 'text-[#22313a] hover:bg-black/[0.04]' : 'text-white hover:bg-white/[0.06]'}`}>
                  <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 opacity-70" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35M11 8v6M8 11h6" /></svg>
                  <span className="flex-1">Deep Research</span>
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 opacity-40" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M7 7h10v10" /></svg>
                </button>
              </div>
            ) : null}
          </div>

          {/* multi-chat model icons + filter button shown inline when multi mode is active */}
          {isMulti ? (
            <div className="flex shrink-0 items-center gap-1.5">
              {enabledModels.length > 0 ? (
                <button
                  type="button"
                  onClick={() => setIsPreferencesOpen(true)}
                  className="flex items-center hover:opacity-80 transition-opacity"
                  title="Manage AI models"
                >
                  <span className="flex items-center -space-x-2">
                    {visibleModelIcons.map((model) => (
                      <span
                        key={model.id}
                        className={`flex h-7 w-7 items-center justify-center rounded-full border-2 shrink-0 ${
                          theme === 'light'
                            ? 'border-white bg-[#e8edf2] text-[#2b3943]'
                            : 'border-[#1a1d22] bg-[#2a2d35] text-white'
                        }`}
                      >
                        <ModelSmallIcon id={model.id} />
                      </span>
                    ))}
                    {extraCount > 0 ? (
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-full border-2 text-[10px] font-semibold shrink-0 ${
                          theme === 'light'
                            ? 'border-white bg-[#e8edf2] text-[#2b3943]'
                            : 'border-[#1a1d22] bg-[#2a2d35] text-[#c8d1d8]'
                        }`}
                      >
                        +{extraCount}
                      </span>
                    ) : null}
                  </span>
                </button>
              ) : null}
              {/* Sliders / filter button — opens model preferences */}
              <button
                type="button"
                onClick={() => setIsPreferencesOpen(true)}
                className={`flex h-8 w-8 items-center justify-center rounded-full transition ${
                  theme === 'light' ? 'text-[#30404b] hover:bg-black/5' : 'text-[#9aa3ac] hover:bg-white/8'
                }`}
                title="AI model preferences"
              >
                <SlidersIcon className="h-4 w-4" />
              </button>
            </div>
          ) : null}

          {/* textarea grows in middle */}
          <textarea
              ref={textareaRef}
              rows={1}
              value={value}
              onChange={(event) => onChange(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={isImageMode ? 'Describe the image you want to create...' : 'Ask me anything...'}
              className={`max-h-[160px] min-h-[24px] flex-1 resize-none bg-transparent py-0 text-[15px] leading-6 outline-none ${
                theme === 'light'
                  ? 'text-[#25313a] placeholder:text-[#9aa3ac]'
                  : 'text-white placeholder:text-[#6b7580]'
              }`}
            />

          {/* right side: mic + send */}
          <div className="flex shrink-0 items-center gap-2">
            {value.trim() ? (
              <button
                type="button"
                onClick={onSend}
                disabled={disabled || !value.trim()}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white shadow-[0_4px_16px_rgba(46,187,127,0.4)] disabled:opacity-40"
              >
                <ArrowUpIcon className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setIsUpgradeOpen(true)}
                className={`relative flex h-8 w-8 items-center justify-center rounded-full transition ${
                  isListening
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : theme === 'light' ? 'text-[#30404b] hover:bg-black/5' : 'text-[#9aa3ac] hover:bg-white/8'
                }`}
              >
                {isListening ? <span className="absolute h-8 w-8 animate-ping rounded-full bg-emerald-500/20" /> : null}
                <MicIcon className="relative z-10 h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {isUpgradeOpen ? <UpgradePlanModal onClose={() => setIsUpgradeOpen(false)} /> : null}

      {isMulti && isPreferencesOpen ? createPortal(
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 px-3 py-4 backdrop-blur-sm sm:px-4 sm:py-6"
          onClick={(e) => { if (e.target === e.currentTarget) setIsPreferencesOpen(false) }}
        >
          <div className="w-full max-w-[580px] overflow-hidden rounded-[20px] border border-white/10 bg-[#25272c] shadow-[0_30px_90px_rgba(0,0,0,0.42)] sm:rounded-[24px]">
            <div className="flex items-start justify-between border-b border-white/10 px-4 py-3 sm:px-5 sm:py-4">
              <div>
                <div className="text-[16px] font-semibold text-white sm:text-[18px]">AI model preferences</div>
                <div className="mt-1 text-sm text-[#a7b0b8]">Manage and reorder your AI models</div>
              </div>
              <button
                type="button"
                onClick={() => setIsPreferencesOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#c1c9d0] hover:bg-white/[0.05]"
              >
                <XIcon className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[55vh] space-y-2 overflow-y-auto px-3 py-3 sm:max-h-[62vh] sm:space-y-3 sm:px-4 sm:py-4">
              {modelPreferences.map((model) => (
                <div
                  key={model.id}
                  className="flex items-center gap-2 rounded-[14px] border border-white/10 bg-[#1d1f23] px-3 py-2.5 sm:gap-3 sm:rounded-[18px] sm:px-4 sm:py-3"
                >
                  <GripVerticalIcon className="h-5 w-5 text-[#8f9aa3]" />
                  <ProviderLogo id={model.id} />
                  <div className="min-w-0 flex-1">
                    <div className="text-[15px] font-semibold text-white">{model.name}</div>
                  </div>
                  <button
                    type="button"
                    className="rounded-full bg-[#34373d] px-3 py-1.5 text-sm text-[#d5dde3]"
                  >
                    {model.selected}
                  </button>
                  {model.locked ? <LockIcon className="h-4 w-4 text-[#98a2ab]" /> : null}
                  <button
                    type="button"
                    onClick={() => onToggleModelPreference?.(model.id)}
                    disabled={model.locked}
                    className={`relative h-8 w-14 rounded-full transition ${
                      model.enabled ? 'bg-[#39c183]' : 'bg-white/20'
                    } ${model.locked ? 'cursor-not-allowed opacity-70' : ''}`}
                  >
                    <span
                      className={`absolute top-1 h-6 w-6 rounded-full bg-white transition ${
                        model.enabled ? 'left-7' : 'left-1'
                      }`}
                    />
                  </button>
                </div>
              ))}

              <div className="rounded-[14px] border border-white/10 bg-[#1d1f23] px-3 py-3 sm:rounded-[18px] sm:px-4 sm:py-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#d7dee4]">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M12 18h.01" />
                      <path d="M9.5 14.5A4 4 0 1 1 16 11.4c-.8.8-1.7 1.4-2.3 2.2-.4.5-.7 1-.7 1.9" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-[15px] font-semibold text-white">Tips:</div>
                    <div className="mt-1 text-sm leading-6 text-[#a7b0b8]">
                      Try not to use every AI model for smaller queries. This helps conserve tokens and ensures more meaningful results.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between px-3 pb-3 pt-1 sm:px-4 sm:pb-4">
              <button
                type="button"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#1d1f23] text-[#d7dee4] sm:h-11 sm:w-11"
              >
                <RefreshIcon className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={() => setIsPreferencesOpen(false)}
                  className="rounded-full bg-[#3a3d43] px-4 py-2.5 text-[13px] font-medium text-white sm:px-5 sm:py-3 sm:text-sm"
                >
                  Apply for this chat
                </button>
                <button
                  type="button"
                  onClick={() => setIsPreferencesOpen(false)}
                  className="rounded-full bg-white px-4 py-2.5 text-[13px] font-medium text-[#161a1f] sm:px-5 sm:py-3 sm:text-sm"
                >
                  Save as default
                </button>
              </div>
            </div>
          </div>
        </div>
      , document.body) : null}
    </div>
  )
}
