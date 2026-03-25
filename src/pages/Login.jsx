import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useLang } from '../contexts/LangContext'

const LANG_OPTIONS = [
  { code: 'ro', flag: '🇷🇴', label: 'Română' },
  { code: 'en', flag: '🇬🇧', label: 'English' },
]

export default function Login() {
  const { signInWithMagicLink, signInWithPassword, signUpWithPassword } = useAuth()
  const { t, lang, switchLang } = useLang()
  const [mode, setMode] = useState('magic')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [status, setStatus] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const hash = window.location.hash
    if (!hash) return
    const params = new URLSearchParams(hash.replace('#', ''))
    const errorCode = params.get('error_code')
    const errorDesc = params.get('error_description')
    if (errorCode || errorDesc) {
      const msg = errorCode === 'otp_expired' ? t('otpExpired')
        : errorCode === 'access_denied' ? t('accessDenied')
        : decodeURIComponent((errorDesc ?? '').replace(/\+/g, ' '))
      setStatus({ type: 'error', msg })
      window.history.replaceState(null, '', window.location.pathname)
    }
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setStatus(null)

    let result
    if (mode === 'magic') {
      result = await signInWithMagicLink(email)
      if (!result.error) setStatus({ type: 'success', msg: t('magicLinkSent') })
    } else if (mode === 'password') {
      result = await signInWithPassword(email, password)
    } else {
      result = await signUpWithPassword(email, password)
      if (!result.error) setStatus({ type: 'success', msg: t('accountCreated') })
    }

    if (result?.error) setStatus({ type: 'error', msg: result.error.message })
    setLoading(false)
  }

  return (
    <div className="min-h-dvh flex items-center justify-center bg-gradient-to-br from-overview-50 via-income-50 to-loan-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 p-4">
      <div className="fixed top-10 left-10 w-48 h-48 bg-income-200 rounded-full opacity-20 blur-3xl pointer-events-none" />
      <div className="fixed bottom-10 right-10 w-64 h-64 bg-loan-200 rounded-full opacity-20 blur-3xl pointer-events-none" />
      <div className="fixed top-1/2 right-20 w-32 h-32 bg-expense-200 rounded-full opacity-15 blur-2xl pointer-events-none" />

      {/* Language switcher */}
      <div className="fixed top-4 right-4 flex gap-1">
        {LANG_OPTIONS.map(opt => (
          <button
            key={opt.code}
            onClick={() => switchLang(opt.code)}
            className={`px-2.5 py-1.5 rounded-xl text-sm font-semibold transition-colors ${
              lang === opt.code
                ? 'bg-overview-500 text-white'
                : 'bg-white/70 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700'
            }`}
          >
            {opt.flag} {opt.label}
          </button>
        ))}
      </div>

      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">💰</div>
          <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white">{t('appName')}</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">{t('appTagline')}</p>
        </div>

        <div className="card shadow-xl">
          {/* Mode tabs */}
          <div className="flex gap-1 mb-6 bg-slate-100 dark:bg-slate-700 p-1 rounded-xl">
            {['magic', 'password', 'signup'].map(m => (
              <button
                key={m}
                className={`flex-1 py-1.5 text-sm font-semibold rounded-lg transition-all ${
                  mode === m
                    ? 'bg-white dark:bg-slate-600 shadow text-slate-800 dark:text-white'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
                onClick={() => setMode(m)}
              >
                {m === 'magic' ? t('magicLink') : m === 'password' ? t('password') : t('newAccount')}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label">{t('email')}</label>
              <input
                type="email" required value={email}
                onChange={e => setEmail(e.target.value)}
                className="input" placeholder={t('emailPlaceholder')}
                autoComplete="email"
              />
            </div>

            {(mode === 'password' || mode === 'signup') && (
              <div>
                <label className="label">{t('password')}</label>
                <input
                  type="password" required value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="input" placeholder={t('passwordPlaceholder')}
                  autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                  minLength={6}
                />
              </div>
            )}

            {status && (
              <div className={`rounded-xl p-3 text-sm ${
                status.type === 'success'
                  ? 'bg-income-50 dark:bg-income-900/30 text-income-700 dark:text-income-300 border border-income-200 dark:border-income-700'
                  : 'bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-700'
              }`}>
                {status.msg}
              </div>
            )}

            <button type="submit" disabled={loading} className="btn-primary w-full py-3 text-base">
              {loading ? '...' : mode === 'magic' ? t('sendMagicLink') : mode === 'password' ? t('signIn') : t('createAccount')}
            </button>
          </form>

          {mode === 'magic' && (
            <p className="text-xs text-slate-400 dark:text-slate-500 text-center mt-4">
              {t('magicLinkHint')}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
