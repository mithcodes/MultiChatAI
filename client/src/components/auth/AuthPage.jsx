import { useEffect, useRef, useState } from 'react'
import { API } from '../../config/api'

// ── Particle canvas background ────────────────────────────────────────────────
function ParticleBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const count = 120
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.4 + 0.3,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
      alpha: Math.random() * 0.5 + 0.15,
    }))

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(180,220,255,${p.alpha})`
        ctx.fill()
      })
      animId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0"
      style={{ zIndex: 0 }}
    />
  )
}

// ── Google "G" logo ───────────────────────────────────────────────────────────
function GoogleLogo() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
      <path fill="none" d="M0 0h48v48H0z" />
    </svg>
  )
}

// ── Lock icon ─────────────────────────────────────────────────────────────────
function LockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  )
}

// ── Sparkle logo ──────────────────────────────────────────────────────────────
function SparkleIcon() {
  return (
    <svg width="38" height="38" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2 L13.5 9 L20 10.5 L13.5 12 L12 19 L10.5 12 L4 10.5 L10.5 9 Z" fill="white" opacity="0.95" />
      <circle cx="18" cy="5" r="1.5" fill="white" opacity="0.7" />
      <circle cx="6" cy="18" r="1" fill="white" opacity="0.5" />
    </svg>
  )
}

// ── Eye toggle icon ───────────────────────────────────────────────────────────
function EyeIcon({ open }) {
  return open ? (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  )
}

// ── Password field with show/hide toggle ──────────────────────────────────────
function PasswordInput({ value, onChange, placeholder, autoComplete = 'current-password' }) {
  const [show, setShow] = useState(false)
  return (
    <div className="relative w-full">
      <input
        type={show ? 'text' : 'password'}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 pr-11 text-sm text-white placeholder-zinc-500 outline-none focus:border-teal-500 transition"
      />
      <button
        type="button"
        onClick={() => setShow((v) => !v)}
        style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', zIndex: 10 }}
        className="text-zinc-500 hover:text-zinc-300 transition"
        tabIndex={-1}
        aria-label={show ? 'Hide password' : 'Show password'}
      >
        <EyeIcon open={show} />
      </button>
    </div>
  )
}

// ── localStorage helpers ──────────────────────────────────────────────────────
const ACCOUNTS_KEY = 'aifiesta_accounts'

function getAccounts() {
  try { return JSON.parse(localStorage.getItem(ACCOUNTS_KEY)) || {} } catch { return {} }
}
function saveAccount(email, data) {
  const all = getAccounts()
  all[email] = data
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(all))
}



// ── Main AuthPage ─────────────────────────────────────────────────────────────
// Helper function to extract error message from various error formats
function getErrorMessage(errorData) {
  if (typeof errorData === 'string') return errorData
  if (errorData?.detail) {
    if (typeof errorData.detail === 'string') return errorData.detail
    if (Array.isArray(errorData.detail)) {
      return errorData.detail.map(e => typeof e === 'string' ? e : e?.msg || 'Unknown error').join(', ')
    }
  }
  if (errorData?.message) return errorData.message
  if (Array.isArray(errorData)) {
    return errorData.map(e => typeof e === 'string' ? e : e?.msg || 'Unknown error').join(', ')
  }
  return 'An error occurred. Please try again.'
}

export function AuthPage({ onAuth }) {
  const [mode, setMode] = useState('login') // 'login' | 'signup'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const googleButtonRef = useRef(null)

  const isSignup = mode === 'signup'

  // Initialize Google Sign-In button
  useEffect(() => {
    if (window.google && googleButtonRef.current) {
      window.google.accounts.id.initialize({
        client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID || 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com',
        callback: handleGoogleResponse,
      })
      
      window.google.accounts.id.renderButton(googleButtonRef.current, {
        theme: 'dark',
        size: 'large',
        width: '100%',
        text: 'signin_with',
      })
    }
  }, [])

  async function handleGoogleResponse(response) {
    setError('')
    setLoading(true)

    try {
      const res = await fetch(API.GOOGLE_AUTH, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: response.credential }),
      })
      
      const data = await res.json()
      
      if (!res.ok) {
        setError(getErrorMessage(data))
        setLoading(false)
        return
      }

      const user = {
        id: data.user?.id,
        email: data.user?.email,
        name: data.user?.username || data.user?.full_name,
        token: data.access_token,
        loginAt: Date.now(),
        provider: 'google',
      }
      
      localStorage.setItem('aifiesta_user', JSON.stringify(user))
      onAuth(user)
    } catch (err) {
      setError('Could not complete Google sign-in. Make sure the backend is running.')
    }
    
    setLoading(false)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    const trimEmail = email.trim().toLowerCase()
    const trimName = name.trim()

    if (!trimEmail) { setError('Please enter your email address.'); return }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimEmail)) { setError('Please enter a valid email address.'); return }
    if (!password) { setError('Please enter your password.'); return }

    if (isSignup) {
      if (!trimName) { setError('Please enter your full name.'); return }
      if (password.length < 6) { setError('Password must be at least 6 characters.'); return }
      if (password !== confirmPassword) { setError('Passwords do not match.'); return }

      setLoading(true)
      try {
        const res = await fetch(API.CREATE_ACCOUNT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            email: trimEmail, 
            password, 
            confirm_password: confirmPassword,
            full_name: trimName 
          }),
        })
        const data = await res.json()
        if (!res.ok) {
          setError(getErrorMessage(data))
          setLoading(false)
          return
        }
        const user = {
          id: data.user?.id,
          email: data.user?.email || trimEmail,
          name: data.user?.username || trimName,
          token: data.access_token,
          loginAt: Date.now(),
        }
        localStorage.setItem('aifiesta_user', JSON.stringify(user))
        onAuth(user)
      } catch {
        setError('Could not connect to server. Make sure the backend is running.')
      }
      setLoading(false)
    } else {
      setLoading(true)
      try {
        const res = await fetch(API.LOGIN, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: trimEmail, password }),
        })
        const data = await res.json()
        if (!res.ok) {
          setError(getErrorMessage(data))
          setLoading(false)
          return
        }
        const user = {
          id: data.user?.id,
          email: data.user?.email || trimEmail,
          name: data.user?.username || trimEmail,
          token: data.access_token,
          loginAt: Date.now(),
        }
        localStorage.setItem('aifiesta_user', JSON.stringify(user))
        onAuth(user)
      } catch {
        setError('Could not connect to server. Make sure the backend is running.')
      }
      setLoading(false)
    }
  }

  function switchMode(newMode) {
    setMode(newMode)
    setError('')
    setPassword('')
    setConfirmPassword('')
  }

  return (
    <div
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
      style={{ background: '#000000' }}
    >
      <ParticleBackground />

      {/* Teal glow top */}
      <div
        className="pointer-events-none absolute"
        style={{
          top: '-120px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '600px',
          height: '340px',
          background: 'radial-gradient(ellipse at center, rgba(167,139,250,0.18) 0%, transparent 70%)',
          zIndex: 1,
        }}
      />

      {/* Card */}
      <div className="relative z-10 flex w-full max-w-sm flex-col items-center px-6 py-10">
        {/* Logo */}
        <div
          className="mb-5 flex items-center justify-center rounded-2xl"
          style={{
            width: 72,
            height: 72,
            background: 'linear-gradient(135deg, #a78bfa 0%, #60a5fa 100%)',
            boxShadow: '0 0 32px rgba(167, 139, 250, 0.35)',
          }}
        >
          <SparkleIcon />
        </div>

        <h1 className="mb-1 text-center text-2xl font-bold tracking-tight text-white">
          Welcome to Softleo Ai
        </h1>
        <p className="mb-7 text-center text-sm text-zinc-400">
          {isSignup ? 'Create your account to get started' : 'Choose how you would like to sign in'}
        </p>

        {/* Google Sign-In Button */}
        <div ref={googleButtonRef} className="mb-4 w-full" style={{ display: 'flex', justifyContent: 'center' }} />

        {/* Divider */}
        <div className="mb-4 flex w-full items-center gap-3">
          <div className="h-px flex-1 bg-zinc-700" />
          <span className="text-xs font-medium tracking-widest text-zinc-500">OR CONTINUE WITH YOUR EMAIL</span>
          <div className="h-px flex-1 bg-zinc-700" />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="w-full space-y-3">
          {isSignup && (
            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-400">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => { setName(e.target.value); setError('') }}
                placeholder="Enter your full name"
                autoComplete="name"
                className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none focus:border-teal-500 transition"
                autoFocus
              />
            </div>
          )}

          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-400">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError('') }}
              placeholder="Enter your email address"
              autoComplete="email"
              className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none focus:border-teal-500 transition"
              autoFocus={!isSignup}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-400">Password</label>
            <PasswordInput
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError('') }}
              placeholder={isSignup ? 'Create a password (min. 6 chars)' : 'Enter your password'}
              autoComplete={isSignup ? 'new-password' : 'current-password'}
            />
          </div>

          {isSignup && (
            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-400">Confirm Password</label>
              <PasswordInput
                value={confirmPassword}
                onChange={(e) => { setConfirmPassword(e.target.value); setError('') }}
                placeholder="Re-enter your password"
                autoComplete="new-password"
              />
            </div>
          )}

          {error && <p className="text-xs text-red-400">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="mt-1 flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold text-white transition active:scale-[0.98] disabled:opacity-60"
            style={{
              background: 'linear-gradient(90deg, #a78bfa 0%, #60a5fa 100%)',
              boxShadow: '0 0 18px rgba(167, 139, 250, 0.25)',
            }}
          >
            {loading ? (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            ) : (
              <>
                <LockIcon />
                {isSignup ? 'Create Account' : 'Sign In'}
              </>
            )}
          </button>
        </form>

        <p className="mt-5 text-xs text-zinc-500">
          {isSignup ? 'Already have an account? ' : "Don't have an account? "}
          <button
            type="button"
            onClick={() => switchMode(isSignup ? 'login' : 'signup')}
            className="text-teal-400 hover:underline transition"
          >
            {isSignup ? 'Sign in' : 'Sign up'}
          </button>
        </p>

        <p className="mt-6 text-center text-xs leading-relaxed text-zinc-600">
          By continuing, you agree to our{' '}
          <a href="#" className="text-zinc-400 hover:underline">Terms of Service</a>
          {' '}and{' '}
          <a href="#" className="text-zinc-400 hover:underline">Privacy Policy</a>.
        </p>
      </div>
    </div>
  )
}
