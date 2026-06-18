import { useState } from 'react'
import {
  AsterMark,
  GamepadIcon,
  IconButton,
  ImageIcon,
  LayersIcon,
  MenuIcon,
  MoonIcon,
  PencilIcon,
  PenSquareIcon,
  PlusIcon,
  SearchIcon,
  SunIcon,
  TrashIcon,
  XIcon,
} from '../ui/Icons'
import { UpgradePlanModal } from '../ui/UpgradePlanModal'

export function SidebarContent({
  groups,
  recentSearches = [],
  onRecentSearchSelect,
  onClose,
  onNewChat,
  isDesktop,
  onOpenSearch,
  theme,
  onToggleTheme,
  totalMessages = 0,
  isOpen = true,
  user,
  onLogout,
}) {
  const [isUpgradeOpen, setIsUpgradeOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const MAX_MESSAGES = 10
  const usedPct = Math.min(100, Math.round((totalMessages / MAX_MESSAGES) * 100))

  const primaryItems = [
    { label: 'New chat', icon: PenSquareIcon, onClick: onNewChat },
    { label: 'Image Studio', icon: ImageIcon, onClick: () => setIsUpgradeOpen(true) },
  ]

  const collections = [
    { label: 'Avatars', icon: MenuIcon },
    { label: 'Projects', icon: LayersIcon },
    { label: 'Games', icon: GamepadIcon },
  ]

  if (!isOpen) {
    return (
      <div className={`flex h-full w-[60px] flex-col items-center py-4 gap-1 ${
        theme === 'light' ? 'bg-[#f2f1f4]' : 'bg-[#18191e]'
      }`}>
        {/* Logo icon */}
        <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#3ac98d] to-[#2cae7c] text-white">
          <AsterMark className="h-4 w-4" />
        </div>

        {/* Search */}
        <button type="button" onClick={onOpenSearch} title="Search"
          className={`flex h-9 w-9 items-center justify-center rounded-lg transition ${
            theme === 'light' ? 'text-[#6d7783] hover:bg-black/[0.06]' : 'text-[#9ea8b1] hover:bg-white/[0.06]'
          }`}>
          <SearchIcon className="h-4 w-4" />
        </button>

        {/* New chat */}
        <button type="button" onClick={onNewChat} title="New chat"
          className={`flex h-9 w-9 items-center justify-center rounded-lg transition ${
            theme === 'light' ? 'text-[#6d7783] hover:bg-black/[0.06]' : 'text-[#9ea8b1] hover:bg-white/[0.06]'
          }`}>
          <PenSquareIcon className="h-4 w-4" />
        </button>

        {/* Image Studio */}
        <button type="button" onClick={() => {}} title="Image Studio"
          className={`flex h-9 w-9 items-center justify-center rounded-lg transition ${
            theme === 'light' ? 'text-[#6d7783] hover:bg-black/[0.06]' : 'text-[#9ea8b1] hover:bg-white/[0.06]'
          }`}>
          <ImageIcon className="h-4 w-4" />
        </button>

        <div className={`my-2 w-7 h-px ${theme === 'light' ? 'bg-[#d8d8de]' : 'bg-white/10'}`} />

        {/* Games */}
        <button type="button" title="Games"
          className={`flex h-9 w-9 items-center justify-center rounded-lg transition ${
            theme === 'light' ? 'text-[#6d7783] hover:bg-black/[0.06]' : 'text-[#9ea8b1] hover:bg-white/[0.06]'
          }`}>
          <GamepadIcon className="h-4 w-4" />
        </button>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Theme toggle */}
        <button type="button" onClick={onToggleTheme} title="Toggle theme"
          className={`flex h-9 w-9 items-center justify-center rounded-lg transition ${
            theme === 'light' ? 'text-[#6d7783] hover:bg-black/[0.06]' : 'text-[#9ea8b1] hover:bg-white/[0.06]'
          }`}>
          {theme === 'light' ? <MoonIcon className="h-4 w-4" /> : <SunIcon className="h-4 w-4" />}
        </button>

        {/* User avatar */}
        <div className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ${
          theme === 'light' ? 'bg-[#eaebef] text-[#4e5964]' : 'bg-[#2b2e35] text-white'
        }`}>M</div>

        {/* Expand button */}
        <button type="button" onClick={onClose} title="Expand sidebar"
          className={`mt-1 flex h-9 w-9 items-center justify-center rounded-lg transition ${
            theme === 'light' ? 'text-[#6d7783] hover:bg-black/[0.06]' : 'text-[#9ea8b1] hover:bg-white/[0.06]'
          }`}>
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    )
  }

  return (
    <>
    <div
      className={`flex h-full min-h-0 flex-col px-4 py-5 ${
        theme === 'light' ? 'bg-[#f2f1f4] text-[#17232d]' : 'text-white'
      }`}
      style={{
        background: theme === 'light' 
          ? '#f2f1f4'
          : 'linear-gradient(180deg, rgba(20, 20, 28, 0.95) 0%, rgba(15, 10, 25, 1) 100%)',
      }}
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#3ac98d] to-[#2cae7c] text-white shadow-[0_12px_30px_rgba(46,184,126,0.28)]">
            <AsterMark className="h-5 w-5" />
          </div>
          <div className="text-[17px] font-semibold tracking-[-0.02em]">Softleo Ai</div>
        </div>

        <div className="flex items-center gap-2">
          <IconButton onClick={onToggleTheme} className={`h-9 w-9 rounded-xl ${theme === 'light' ? 'text-[#4f5b67]' : 'text-[#9ea8b1]'}`}>
            {theme === 'light' ? <MoonIcon className="h-4 w-4" /> : <SunIcon className="h-4 w-4" />}
          </IconButton>
          {!isDesktop ? (
            <IconButton onClick={onClose} className={`h-9 w-9 rounded-xl ${theme === 'light' ? 'text-[#4f5b67]' : 'text-[#9ea8b1]'}`}>
              <XIcon className="h-4 w-4" />
            </IconButton>
          ) : null}
        </div>
      </div>

      <button
        type="button"
        onClick={onOpenSearch}
        className={`mb-3 flex w-full items-center gap-2.5 rounded-full px-4 py-2 text-left text-[14px] font-medium transition ${
          theme === 'light'
            ? 'bg-[#e8e8ed] text-[#6d7783] hover:bg-[#dcdce2]'
            : 'text-[#9aa3ac] hover:bg-[rgba(167,139,250,0.08)]'
        }`}
        style={theme !== 'light' ? {
          border: '1px solid rgba(167, 139, 250, 0.15)',
          background: 'rgba(38, 40, 46, 0.6)'
        } : {}}
      >
        <SearchIcon className="h-[15px] w-[15px] shrink-0 opacity-60" />
        <span>Search</span>
      </button>

      <div className={`space-y-1 border-b pb-3 ${theme === 'light' ? 'border-[#d8d8de]' : 'border-[rgba(167,139,250,0.1)]'}`}>
        {primaryItems.map((item) => {
          const ItemIcon = item.icon

          return (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className={`flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left text-[15px] font-medium transition ${
                theme === 'light' ? 'text-[#101820] hover:bg-black/[0.03]' : 'text-white hover:bg-[rgba(167,139,250,0.1)]'
              }`}
              style={theme !== 'light' ? {
                border: '1px solid rgba(167, 139, 250, 0.08)',
              } : {}}
            >
              <ItemIcon className={`h-4 w-4 ${theme === 'light' ? 'text-[#2d3742]' : 'text-[rgba(167,139,250,0.6)]'}`} />
              <span>{item.label}</span>
            </button>
          )
        })}
      </div>

      <div className={`border-b py-2 ${theme === 'light' ? 'border-[#d8d8de]' : 'border-[rgba(167,139,250,0.1)]'}`}>
        {collections.map((item) => {
          const ItemIcon = item.icon

          return (
            <button
              key={item.label}
              type="button"
              className={`flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left text-[15px] ${
                theme === 'light' ? 'text-[#586473] hover:bg-black/[0.03]' : 'text-[#d2d8de] hover:bg-white/[0.04]'
              }`}
            >
              <ItemIcon className={`h-4 w-4 shrink-0 ${theme === 'light' ? 'text-[#6c7783]' : 'text-[#a6b0b8]'}`} />
              <span className="flex-1">{item.label}</span>
              <span className={`flex items-center gap-3 ${theme === 'light' ? 'text-[#6c7783]' : 'text-[#a6b0b8]'}`}>
                <PlusIcon className="h-4 w-4" />
                <span className="text-base leading-none">{'>'}</span>
              </span>
            </button>
          )
        })}
      </div>

      <div className="mt-4 flex min-h-0 flex-1 flex-col">
        {/* Recent chats header */}
        <div className={`mb-2 flex shrink-0 items-center justify-between px-2 ${theme === 'light' ? 'text-[#9aa3ae]' : 'text-[#6b7580]'}`}>
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em]">Recent</span>
          <button
            type="button"
            onClick={onNewChat}
            title="New chat"
            className={`flex h-6 w-6 items-center justify-center rounded-lg transition hover:scale-110 ${theme === 'light' ? 'hover:bg-black/[0.06] text-[#6d7783]' : 'hover:bg-white/[0.08] text-[#9ea8b1]'}`}
          >
            <PenSquareIcon className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="chatgpt-sidebar-scroll min-h-0 flex-1 overflow-y-auto">
          {groups.length === 0 ? (
            /* Empty state */
            <div className={`mt-4 flex flex-col items-center gap-3 rounded-2xl border px-4 py-6 text-center ${theme === 'light' ? 'border-[#e0e2e8] bg-[#f5f5f8] text-[#8e99a4]' : 'border-white/8 bg-white/[0.025] text-[#6b7580]'}`}>
              <div className={`flex h-10 w-10 items-center justify-center rounded-full ${theme === 'light' ? 'bg-[#eaebef]' : 'bg-white/[0.06]'}`}>
                <PenSquareIcon className={`h-5 w-5 ${theme === 'light' ? 'text-[#8a949f]' : 'text-[#9ea8b1]'}`} />
              </div>
              <div>
                <p className={`text-[13px] font-semibold ${theme === 'light' ? 'text-[#3d4a55]' : 'text-[#c8d1d7]'}`}>No chats yet</p>
                <p className={`mt-1 text-[12px] ${theme === 'light' ? 'text-[#9aa3ae]' : 'text-[#6b7580]'}`}>Start a conversation to see your history here.</p>
              </div>
              <button
                type="button"
                onClick={onNewChat}
                className="mt-1 rounded-full bg-emerald-500/20 px-4 py-1.5 text-[12px] font-semibold text-emerald-400 transition hover:bg-emerald-500/30"
              >
                New chat
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {groups.map((group) => (
                <div key={group.title}>
                  <div className={`mb-1.5 px-2 text-[11px] font-semibold uppercase tracking-[0.18em] ${theme === 'light' ? 'text-[#9aa3ae]' : 'text-[#73808a]'}`}>
                    {group.title}
                  </div>
                  <div className="space-y-0.5">
                    {group.items.map((item) => (
                      <div
                        key={item.id}
                        className={`group relative rounded-xl transition-colors ${
                          item.active
                            ? theme === 'light'
                              ? 'bg-white shadow-[0_2px_12px_rgba(15,23,42,0.07)]'
                              : 'bg-white/[0.08]'
                            : theme === 'light'
                              ? 'hover:bg-black/[0.04]'
                              : 'hover:bg-white/[0.05]'
                        }`}
                      >
                        <div className="flex items-center">
                          {/* Left accent bar for active */}
                          {item.active ? (
                            <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-full bg-emerald-500" />
                          ) : null}

                          <button
                            type="button"
                            onClick={() => item.onClick?.()}
                            className={`min-w-0 flex-1 rounded-xl py-2.5 pl-4 pr-2 text-left text-[13.5px] transition ${
                              item.active
                                ? theme === 'light'
                                  ? 'font-semibold text-[#101820]'
                                  : 'font-semibold text-white'
                                : theme === 'light'
                                  ? 'font-medium text-[#556371]'
                                  : 'font-medium text-[#b0bcc5]'
                            }`}
                          >
                            <span className="flex items-center gap-2.5">
                              <svg viewBox="0 0 24 24" className={`h-3.5 w-3.5 shrink-0 ${item.active ? 'text-emerald-500' : theme === 'light' ? 'text-[#9aa6b1]' : 'text-[#566370]'}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                              </svg>
                              <span className="block truncate">{item.label}</span>
                            </span>
                          </button>

                          {/* Rename + delete — appear on hover */}
                          <div className="mr-1.5 flex shrink-0 items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
                            <button
                              type="button"
                              aria-label="Rename chat"
                              onClick={(e) => { e.stopPropagation(); item.onRename?.() }}
                              className={`flex h-6 w-6 items-center justify-center rounded-lg transition ${
                                theme === 'light' ? 'text-[#6d7783] hover:bg-black/[0.06]' : 'text-[#9ea8b1] hover:bg-white/[0.08]'
                              }`}
                            >
                              <PencilIcon className="h-3 w-3" />
                            </button>
                            <button
                              type="button"
                              aria-label="Delete chat"
                              onClick={(e) => { e.stopPropagation(); item.onDelete?.() }}
                              className={`flex h-6 w-6 items-center justify-center rounded-lg transition ${
                                theme === 'light' ? 'text-[#b55252] hover:bg-[#b55252]/10' : 'text-[#ef8d8d] hover:bg-[#ef8d8d]/10'
                              }`}
                            >
                              <TrashIcon className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className={`mt-3 shrink-0 border-t pt-3 ${theme === 'light' ? 'border-[#d8d8de]' : 'border-white/8'}`}>
        <div className="relative">
          {/* Click-outside overlay */}
          {profileOpen && (
            <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} />
          )}
          {/* Profile dropdown */}
          {profileOpen && (
            <div
              className={`absolute bottom-full left-0 right-0 mb-2 rounded-2xl border shadow-xl overflow-hidden z-50 ${
                theme === 'light'
                  ? 'bg-white border-[#e5e7eb] shadow-black/10'
                  : 'bg-[#1e2028] border-white/10 shadow-black/40'
              }`}
            >
              {/* User info */}
              <div className={`flex items-center gap-3 px-4 py-4 border-b ${
                theme === 'light' ? 'border-[#f0f0f2]' : 'border-white/8'
              }`}>
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                  theme === 'light' ? 'bg-[#eaebef] text-[#4e5964]' : 'bg-[#2b2e35] text-white'
                }`}>
                  {(user?.name || user?.email || 'U')[0].toUpperCase()}
                </div>
                <div className="min-w-0">
                  <div className={`truncate text-sm font-semibold ${
                    theme === 'light' ? 'text-[#17232d]' : 'text-white'
                  }`}>{user?.name || 'User'}</div>
                  <div className={`truncate text-xs ${
                    theme === 'light' ? 'text-[#8a949f]' : 'text-[#9ea8b1]'
                  }`}>{user?.email || ''}</div>
                </div>
              </div>
              {/* Logout */}
              <button
                type="button"
                onClick={() => { setProfileOpen(false); onLogout?.() }}
                className={`flex w-full items-center gap-3 px-4 py-3 text-sm font-medium transition ${
                  theme === 'light'
                    ? 'text-red-500 hover:bg-red-50'
                    : 'text-[#f07070] hover:bg-white/[0.06]'
                }`}
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v1" />
                </svg>
                Logout
              </button>
            </div>
          )}

          {/* Profile trigger row */}
          <div className="flex items-center justify-between px-1">
            <button
              type="button"
              onClick={() => setProfileOpen((v) => !v)}
              className={`flex min-w-0 flex-1 items-center gap-3 rounded-xl px-2 py-1.5 transition ${
                theme === 'light' ? 'hover:bg-black/[0.05]' : 'hover:bg-white/[0.07]'
              }`}
            >
              <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                theme === 'light' ? 'bg-[#eaebef] text-[#4e5964]' : 'bg-[#2b2e35] text-white'
              }`}>
                {(user?.name || user?.email || 'U')[0].toUpperCase()}
              </div>
              <div className={`truncate text-sm font-medium ${
                theme === 'light' ? 'text-[#17232d]' : 'text-white'
              }`}>{user?.name || user?.email || 'User'}</div>
            </button>
            <button
              type="button"
              onClick={onClose}
              title="Collapse sidebar"
              className={`flex h-8 w-8 items-center justify-center rounded-lg transition hover:scale-105 ${
                theme === 'light' ? 'text-[#8a949f] hover:bg-black/[0.06]' : 'text-[#9ea8b1] hover:bg-white/[0.08]'
              }`}
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7M19 19l-7-7 7-7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>

    {isUpgradeOpen ? <UpgradePlanModal onClose={() => setIsUpgradeOpen(false)} /> : null}
    </>
  )
}