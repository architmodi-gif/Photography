import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, LogOut, UserRound } from 'lucide-react'
import { useAuth } from '../context/authContextValue'

export default function AuthPage() {
  const { user, signIn, signUp, signOut, isSupabaseConfigured, profileError } = useAuth()
  const navigate = useNavigate()
  const [mode, setMode] = useState('login')
  const [displayName, setDisplayName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setBusy(true)
    setError('')
    setNotice('')

    const result = mode === 'login'
      ? await signIn({ email: email.trim(), password })
      : await signUp({ email: email.trim(), password, displayName: displayName.trim() })

    setBusy(false)
    if (result.error) {
      setError(result.error.message || 'Unable to authenticate. Please try again.')
      return
    }

    if (mode === 'signup' && !result.data?.session) {
      setNotice('Check your email for a confirmation link. Your profile and progress will sync after you sign in.')
      return
    }

    navigate('/dashboard', { replace: true })
  }

  const handleSignOut = async () => {
    setBusy(true)
    setError('')
    const result = await signOut()
    setBusy(false)
    if (result.error) setError(result.error.message || 'Unable to sign out. Please try again.')
    else setNotice('You are signed out. Your guest learning progress remains available on this device.')
  }

  return (
    <section className="max-w-xl mx-auto py-6 sm:py-12 space-y-6">
      <Link to="/dashboard" className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#6E675D] hover:text-[#242321]">
        <ArrowLeft className="w-4 h-4 text-[#C77B43]" />
        <span>Back to dashboard</span>
      </Link>

      <div className="bg-[#E8E0D0] border border-[#DCD3C4] rounded-xl p-5 sm:p-8 space-y-6">
        <header className="space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-[#C77B43]">Your learning account</span>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#242321]">
            {user ? 'Account' : mode === 'login' ? 'Welcome back' : 'Create an account'}
          </h1>
          <p className="text-sm text-[#6E675D] leading-relaxed">
            Sign in to sync course progress across devices, or continue learning as a guest.
          </p>
        </header>

        {!isSupabaseConfigured && (
          <div role="alert" className="rounded-lg border border-[#991B1B]/40 bg-[#FEE2E2] p-3 text-sm text-[#7F1D1D]">
            Account services are unavailable because Supabase is not configured. Guest learning is still available.
          </div>
        )}

        {error && <div role="alert" className="rounded-lg border border-[#991B1B]/40 bg-[#FEE2E2] p-3 text-sm text-[#7F1D1D]">{error}</div>}
        {notice && <div role="status" className="rounded-lg border border-[#166534]/40 bg-[#DCFCE7] p-3 text-sm text-[#14532D]">{notice}</div>}
        {profileError && <div role="alert" className="rounded-lg border border-[#C77B43]/40 bg-[#F2EBDD] p-3 text-sm text-[#6E675D]">Signed in, but profile sync failed: {profileError}</div>}

        {user ? (
          <div className="space-y-5">
            <div className="flex items-center gap-3 rounded-lg border border-[#DCD3C4] bg-[#F2EBDD] p-4">
              <span className="w-10 h-10 rounded-full bg-[#E8E0D0] border border-[#DCD3C4] flex items-center justify-center">
                <UserRound className="w-5 h-5 text-[#C77B43]" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-mono uppercase text-[#6E675D]">Signed in</p>
                <p className="text-sm text-[#242321] break-all">{user.email}</p>
              </div>
            </div>
            <button type="button" disabled={busy} onClick={handleSignOut} className="w-full btn-primary-orange px-5 py-3 rounded-lg text-xs font-mono uppercase tracking-wider disabled:opacity-60">
              <LogOut className="inline w-4 h-4 mr-2" />
              {busy ? 'Signing out…' : 'Sign out'}
            </button>
          </div>
        ) : (
          <>
            <div className="flex rounded-lg border border-[#DCD3C4] p-1 bg-[#F2EBDD]" aria-label="Account action">
              <button type="button" aria-pressed={mode === 'login'} onClick={() => { setMode('login'); setError(''); setNotice('') }} className={`flex-1 rounded-md py-2 text-xs font-mono uppercase ${mode === 'login' ? 'bg-[#242321] text-[#F2EBDD]' : 'text-[#6E675D]'}`}>
                Log in
              </button>
              <button type="button" aria-pressed={mode === 'signup'} onClick={() => { setMode('signup'); setError(''); setNotice('') }} className={`flex-1 rounded-md py-2 text-xs font-mono uppercase ${mode === 'signup' ? 'bg-[#242321] text-[#F2EBDD]' : 'text-[#6E675D]'}`}>
                Sign up
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'signup' && (
                <label className="block space-y-1.5">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#6E675D]">Display name <span className="normal-case">(optional)</span></span>
                  <input value={displayName} onChange={(event) => setDisplayName(event.target.value)} autoComplete="name" maxLength={80} className="w-full rounded-lg border border-[#DCD3C4] bg-[#F2EBDD] px-3 py-2.5 text-sm text-[#242321] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C77B43]" />
                </label>
              )}
              <label className="block space-y-1.5">
                <span className="text-xs font-mono uppercase tracking-wider text-[#6E675D]">Email</span>
                <input type="email" required autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} className="w-full rounded-lg border border-[#DCD3C4] bg-[#F2EBDD] px-3 py-2.5 text-sm text-[#242321] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C77B43]" />
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs font-mono uppercase tracking-wider text-[#6E675D]">Password</span>
                <input type="password" required minLength={8} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} value={password} onChange={(event) => setPassword(event.target.value)} className="w-full rounded-lg border border-[#DCD3C4] bg-[#F2EBDD] px-3 py-2.5 text-sm text-[#242321] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C77B43]" />
                {mode === 'signup' && <span className="block text-[11px] text-[#6E675D]">Use at least 8 characters.</span>}
              </label>
              <button type="submit" disabled={busy || !isSupabaseConfigured} className="w-full btn-primary-orange px-5 py-3 rounded-lg text-xs font-mono uppercase tracking-wider disabled:opacity-60">
                {busy ? 'Please wait…' : mode === 'login' ? 'Log in' : 'Create account'}
              </button>
            </form>
          </>
        )}

        <p className="text-center text-xs text-[#6E675D]">
          <Link to="/learn" className="underline underline-offset-2 hover:text-[#242321]">Continue as a guest</Link>
        </p>
      </div>
    </section>
  )
}
