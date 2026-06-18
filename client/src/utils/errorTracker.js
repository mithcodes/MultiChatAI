const MAX_ERROR_LOGS = 25

function normalizeText(value) {
  return typeof value === 'string' ? value.trim() : ''
}

function inferFixHint(message = '') {
  const lower = message.toLowerCase()

  if (lower.includes('failed to fetch') || lower.includes('networkerror')) {
    return 'Check your API server, internet connection, and the configured API base URL.'
  }

  if (lower.includes('permission') || lower.includes('notallowederror')) {
    return 'Check browser permissions. The browser may be blocking microphone or other device access.'
  }

  if (lower.includes('microphone') || lower.includes('audio-capture')) {
    return 'Check that a working microphone is connected and selected in your browser and Windows sound settings.'
  }

  if (lower.includes('openrouter') || lower.includes('api key') || lower.includes('401') || lower.includes('403')) {
    return 'Check that your API key is valid and loaded correctly from the environment.'
  }

  if (lower.includes('cannot read') || lower.includes('undefined') || lower.includes('null')) {
    return 'A value was missing at runtime. Check the component props, API response shape, or optional chaining around this code path.'
  }

  if (lower.includes('json') || lower.includes('unexpected token')) {
    return 'The server may be returning invalid JSON or HTML instead of the expected API response.'
  }

  return 'Open the browser console for the full stack trace, then check the component or API flow mentioned in this error.'
}

function buildEntry(source, errorLike, metadata = {}) {
  const error =
    errorLike instanceof Error
      ? errorLike
      : new Error(typeof errorLike === 'string' ? errorLike : 'Unknown error')

  const message = normalizeText(error.message) || 'Unknown error'

  return {
    id: crypto.randomUUID(),
    source,
    message,
    name: normalizeText(error.name) || 'Error',
    stack: normalizeText(error.stack),
    createdAt: Date.now(),
    fixHint: inferFixHint(message),
    metadata,
  }
}

class ErrorTrackerStore {
  constructor() {
    this.entries = []
    this.listeners = new Set()
  }

  subscribe(listener) {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  notify() {
    for (const listener of this.listeners) {
      listener(this.entries)
    }
  }

  capture(source, errorLike, metadata = {}) {
    const entry = buildEntry(source, errorLike, metadata)
    this.entries = [entry, ...this.entries].slice(0, MAX_ERROR_LOGS)
    console.error(`[${source}] ${entry.name}: ${entry.message}`, {
      stack: entry.stack,
      fixHint: entry.fixHint,
      metadata: entry.metadata,
    })
    this.notify()
    return entry
  }

  clear() {
    this.entries = []
    this.notify()
  }

  getEntries() {
    return this.entries
  }
}

export const errorTracker = new ErrorTrackerStore()

export function captureError(source, errorLike, metadata = {}) {
  return errorTracker.capture(source, errorLike, metadata)
}
