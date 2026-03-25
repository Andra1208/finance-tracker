import { useApp } from '../contexts/AppContext'
import { useLang } from '../contexts/LangContext'

export default function SearchBar() {
  const { searchQuery, setSearchQuery } = useApp()
  const { t } = useLang()
  return (
    <div className="relative">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">🔍</span>
      <input
        type="search"
        value={searchQuery}
        onChange={e => setSearchQuery(e.target.value)}
        placeholder={t('search')}
        className="input pl-8 pr-4 py-2 w-full max-w-xs text-sm"
      />
    </div>
  )
}
