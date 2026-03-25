import { useState } from 'react'
import { useExpenses } from '../hooks/useExpenses'
import { useApp } from '../contexts/AppContext'
import { useLang } from '../contexts/LangContext'
import { formatRON, formatDate, sumAmounts, monthLabel } from '../lib/utils'
import { format } from 'date-fns'

export default function Expenses() {
  const { selectedMonth, searchQuery } = useApp()
  const { t } = useLang()
  const { expenses, loading, addExpense, deleteExpense } = useExpenses(selectedMonth)

  const CATEGORIES = [t('catGroceries'), t('catErik'), t('catOther')]
  const EMPTY_FORM = { amount: '', date: format(new Date(), 'yyyy-MM-dd'), category: CATEGORIES[CATEGORIES.length - 1], note: '', tag: '' }

  const [form, setForm] = useState(EMPTY_FORM)
  const [showForm, setShowForm] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  const total = sumAmounts(expenses)
  const filtered = expenses.filter(e =>
    !searchQuery || [e.category, e.note, e.tag].some(f => f?.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    setError(null)
    const { error } = await addExpense({ ...form, amount: parseFloat(form.amount) })
    if (error) setError(error.message)
    else { setForm(EMPTY_FORM); setShowForm(false) }
    setSaving(false)
  }

  return (
    <div className="space-y-4 pb-20 sm:pb-6">
      {/* Summary bar */}
      <div className="rounded-2xl bg-expense-50 dark:bg-expense-900/20 border border-expense-200 dark:border-expense-800 p-4 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold text-expense-700 dark:text-expense-400 uppercase tracking-wide">{t('totalExpensesLabel')}</p>
          <p className="text-2xl font-extrabold text-expense-700 dark:text-expense-300 tabular-nums">{formatRON(total)}</p>
          <p className="text-xs text-expense-600 dark:text-expense-400 capitalize">{monthLabel(selectedMonth)}</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="btn bg-expense-500 hover:bg-expense-600 text-white shadow-sm">
          {showForm ? `✕ ${t('cancel')}` : `+ ${t('add')}`}
        </button>
      </div>

      {/* Add form */}
      {showForm && (
        <div className="card">
          <h3 className="font-bold text-slate-700 dark:text-slate-100 mb-3">{t('newExpense')}</h3>
          <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="label">{t('amount')}</label>
              <input type="number" required min="0" step="0.01" className="input" value={form.amount}
                onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} placeholder="0.00" />
            </div>
            <div>
              <label className="label">{t('date')}</label>
              <input type="date" required className="input" value={form.date}
                onChange={e => setForm(f => ({ ...f, date: e.target.value }))} />
            </div>
            <div>
              <label className="label">{t('category')}</label>
              <select className="input" value={form.category}
                onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="label">{t('tag')}</label>
              <input type="text" className="input" value={form.tag}
                onChange={e => setForm(f => ({ ...f, tag: e.target.value }))} placeholder="#weekend" />
            </div>
            <div className="sm:col-span-2">
              <label className="label">{t('note')}</label>
              <input type="text" className="input" value={form.note}
                onChange={e => setForm(f => ({ ...f, note: e.target.value }))} placeholder={t('noteDetails')} />
            </div>
            {error && <p className="sm:col-span-2 text-sm text-red-500">{error}</p>}
            <div className="sm:col-span-2 flex gap-2 justify-end">
              <button type="button" className="btn-ghost" onClick={() => setShowForm(false)}>{t('cancel')}</button>
              <button type="submit" disabled={saving} className="btn bg-expense-500 hover:bg-expense-600 text-white shadow-sm">
                {saving ? '...' : t('save')}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* List */}
      {loading ? (
        <div className="text-center py-8 text-slate-400 dark:text-slate-500">{t('loading')}</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-10 text-slate-400 dark:text-slate-500">
          <p className="text-4xl mb-2">🛒</p>
          <p>{searchQuery ? t('noResults') : t('noExpensesThisMonth')}</p>
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map(item => (
            <div key={item.id} className="card card-accent-pink flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold text-expense-600 dark:text-expense-300 text-lg tabular-nums">{formatRON(item.amount)}</span>
                  <span className="badge bg-expense-100 dark:bg-expense-900/40 text-expense-700 dark:text-expense-300">{item.category}</span>
                  {item.tag && <span className="badge bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">{item.tag}</span>}
                </div>
                <div className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                  {formatDate(item.date)}{item.note && ` · ${item.note}`}
                </div>
              </div>
              <button onClick={() => deleteExpense(item.id)} className="btn-danger p-1.5 text-xs shrink-0" title={t('delete')}>🗑️</button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
