import { useState, useRef, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useApp } from '../contexts/AppContext'
import { useLang } from '../contexts/LangContext'
import Background from './Background'
import MonthSelector from './MonthSelector'
import SearchBar from './SearchBar'

const TAB_IDS = ['overview', 'income', 'bills', 'expenses', 'loans']

const TAB_EMOJI = { overview: '📊', income: '💚', bills: '🧾', expenses: '🛒', loans: '🏦' }
const TAB_COLOR = { overview: 'overview', income: 'income', bills: 'bill', expenses: 'expense', loans: 'loan' }

const TAB_PILL_ACTIVE = {
  overview: 'bg-overview-500 text-white',
  income:   'bg-income-500 text-white',
  bill:     'bg-bill-500 text-white',
  expense:  'bg-expense-500 text-white',
  loan:     'bg-loan-500 text-white',
}
const TAB_PILL_INACTIVE = 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'

const LANG_OPTIONS = [
  { code: 'ro', flag: '🇷🇴', label: 'Română' },
  { code: 'en', flag: '🇬🇧', label: 'English' },
]

function LangDropdown() {
  const { lang, switchLang } = useLang()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const current = LANG_OPTIONS.find(l => l.code === lang) ?? LANG_OPTIONS[0]

  useEffect(() => {
    function onClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-sm font-semibold bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
      >
        <span>{current.flag}</span>
        <span className="hidden sm:block">{current.label}</span>
        <span className="text-xs text-slate-400">▾</span>
      </button>
      {open && (
        <div className="absolute left-0 top-full mt-1 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 overflow-hidden z-50 min-w-[130px]">
          {LANG_OPTIONS.map(opt => (
            <button
              key={opt.code}
              onClick={() => { switchLang(opt.code); setOpen(false) }}
              className={`w-full flex items-center gap-2 px-3 py-2 text-sm font-semibold transition-colors ${
                lang === opt.code
                  ? 'bg-overview-50 dark:bg-overview-900/20 text-overview-700 dark:text-overview-300'
                  : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              <span>{opt.flag}</span>
              <span>{opt.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Layout({ children, activeTab, onTabChange }) {
  const { signOut } = useAuth()
  const { darkMode, setDarkMode, selectedMonth, setSelectedMonth } = useApp()
  const { t } = useLang()

  const tabs = TAB_IDS.map(id => ({
    id,
    label: t(`tab${id.charAt(0).toUpperCase() + id.slice(1)}`),
    emoji: TAB_EMOJI[id],
    color: TAB_COLOR[id],
  }))

  return (
    <div className="relative min-h-dvh flex flex-col">
      <Background tab={activeTab} />

      {/* Header */}
      <header className="relative z-10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-slate-100 dark:border-slate-700 sticky top-0">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between gap-3">

          {/* Left: Language + Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <LangDropdown />
            <span className="font-extrabold text-slate-800 dark:text-white hidden lg:block">💰 Finance</span>
          </div>

          {/* Center: Month selector */}
          <MonthSelector value={selectedMonth} onChange={setSelectedMonth} />

          {/* Right: Search + Dark mode + Sign out */}
          <div className="flex items-center gap-1.5">
            <div className="hidden md:block">
              <SearchBar />
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="btn-ghost p-2 rounded-full text-xl"
              title={darkMode ? t('lightMode') : t('darkMode')}
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
            <button
              onClick={signOut}
              className="btn-ghost p-2 rounded-full text-sm"
              title={t('signOut')}
            >
              🚪
            </button>
          </div>
        </div>

        {/* Search – mobile */}
        <div className="md:hidden px-4 pb-2">
          <SearchBar />
        </div>

        {/* Tab navigation */}
        <nav className="max-w-4xl mx-auto px-4 pb-2">
          <div className="flex gap-1 overflow-x-auto scrollbar-none">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`tab-pill ${activeTab === tab.id
                  ? TAB_PILL_ACTIVE[tab.color]
                  : TAB_PILL_INACTIVE
                }`}
              >
                <span className="mr-1">{tab.emoji}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </nav>
      </header>

      {/* Main content */}
      <main className="relative z-10 flex-1 max-w-4xl mx-auto w-full px-4 py-6">
        {children}
      </main>

      {/* Bottom nav – mobile */}
      <nav className="relative z-10 sm:hidden fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm border-t border-slate-100 dark:border-slate-700 flex">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex-1 flex flex-col items-center py-2 text-xs font-semibold transition-colors ${
              activeTab === tab.id
                ? 'text-overview-600 dark:text-overview-300'
                : 'text-slate-400 dark:text-slate-500'
            }`}
          >
            <span className="text-lg">{tab.emoji}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}
