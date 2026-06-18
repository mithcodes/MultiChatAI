import { useEffect, useState } from 'react'
import { errorTracker } from '../../utils/errorTracker'
import { XIcon } from './Icons'

function formatTime(timestamp) {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }).format(new Date(timestamp))
  } catch {
    return ''
  }
}

export function ErrorTrackerPanel() {
  const [entries, setEntries] = useState(() => errorTracker.getEntries())
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => errorTracker.subscribe(setEntries), [])

  const latest = entries[0]

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-50 flex max-w-[380px] flex-col items-end gap-3">
      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        className={`pointer-events-auto rounded-full border px-4 py-2 text-sm font-medium shadow-[0_16px_45px_rgba(0,0,0,0.22)] ${
          latest
            ? 'border-red-400/30 bg-[#2a181b] text-[#ffd4d8]'
            : 'border-white/10 bg-[#171a1f] text-[#c6cfd6]'
        }`}
      >
        {latest ? `Errors (${entries.length})` : 'No errors'}
      </button>

      {isOpen ? (
        <div className="pointer-events-auto w-full overflow-hidden rounded-[22px] border border-white/10 bg-[#1a1f24] shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <div>
              <div className="text-sm font-semibold text-white">Error Tracker</div>
              <div className="mt-1 text-xs text-[#97a3ad]">
                Captures runtime errors and likely fixes.
              </div>
            </div>
            <div className="flex items-center gap-2">
              {entries.length > 0 ? (
                <button
                  type="button"
                  onClick={() => errorTracker.clear()}
                  className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-[#c6cfd6]"
                >
                  Clear
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#c6cfd6] hover:bg-white/[0.06]"
              >
                <XIcon className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="max-h-[420px] overflow-y-auto p-3">
            {entries.length === 0 ? (
              <div className="rounded-[18px] border border-white/10 bg-[#14181d] px-4 py-4 text-sm text-[#9aa5af]">
                No captured errors yet.
              </div>
            ) : (
              <div className="space-y-3">
                {entries.map((entry) => (
                  <div key={entry.id} className="rounded-[18px] border border-white/10 bg-[#14181d] p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-sm font-semibold text-white">{entry.name}</div>
                        <div className="mt-1 text-xs uppercase tracking-[0.16em] text-[#6ecf9a]">
                          {entry.source}
                        </div>
                      </div>
                      <div className="text-xs text-[#7f8a94]">{formatTime(entry.createdAt)}</div>
                    </div>
                    <div className="mt-3 text-sm text-[#d7dde2]">{entry.message}</div>
                    <div className="mt-3 rounded-[14px] bg-[#20262c] px-3 py-3 text-xs text-[#aeb8c0]">
                      Fix hint: {entry.fixHint}
                    </div>
                    {entry.stack ? (
                      <details className="mt-3">
                        <summary className="cursor-pointer text-xs text-[#8e99a3]">Stack trace</summary>
                        <pre className="mt-2 whitespace-pre-wrap rounded-[14px] bg-[#11151a] px-3 py-3 text-[11px] leading-5 text-[#93a0aa]">
                          {entry.stack}
                        </pre>
                      </details>
                    ) : null}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : null}
    </div>
  )
}
