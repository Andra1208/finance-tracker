import { useState } from 'react'
import { useBills } from '../hooks/useBills'
import { useApp } from '../contexts/AppContext'
import { useLang } from '../contexts/LangContext'
import { formatRON, formatDate, sumAmounts, isOverdue, monthLabel } from '../lib/utils'
import { format } from 'date-fns'

export default function Bills() {
  const { selectedMonth, searchQuery } = useApp()
  const { t } = useLang()
  const { bills, loading, addBill, deleteBill, togglePaid, propagateRecurring } = useBills(selectedMonth)

  const CATEGORIES = [t('catGas'), t('catLight'), t('catWater'), t('catDigi'), t('catKindergarten'), t('catKindergartenFood'), t('catSubscriptions'), t('catOther')]
  const EMPTY_FORM = { name: '', amount: '', due_date: format(new Date(), 'yyyy-MM-dd'), category: CATEGORIES[CATEGORIES.length - 1], paid: false, recurring: false, note: '', tag: '' }

  const [form, setForm] = useState(EMPTY_FORM)
  const [showForm, setShowForm] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)
  const [propagated, setPropagated] = useState(false)

  const total = sumAmounts(bills)
  const paidAmt = sumAmounts(bills.filter(b => b.paid))
  const unpaidAmt = total - paidAmt

  const filtered = bills.filter(b =>
    !searchQuery || [b.name, b.note, b.tag, b.category].some(f => f?.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    setError(null)
    const { error } = await addBill({ ...form, amount: parseFloat(form.amount) })
    if (error) setError(error.message)
    else { setForm(EMPTY_FORM); setShowForm(false) }
    setSaving(false)
  }

  async function handlePropagate() {
    await propagateRecurring()
    setPropagated(true)
    setTimeout(() => setPropagated(false), 3000)
  }

  return (
    <div className="space-y-4 pb-20 sm:pb-6">
      {/* Summary bar */}
      <div className="rounded-2xl bg-bill-50 dark:bg-bill-900/20 border border-bill-200 dark:border-bill-800 p-4">
        <div className="flex items-center justify-between mb-2">
          <div>
            <p className="text-xs font-semibold text-bill-700 dark:text-bill-400 uppercase tracking-wide">{t('totalBillsLabel')}</p>
            <p className="text-2xl font-extrabold text-bill-700 dark:text-bill-300 tabular-nums">{formatRON(total)}</p>
            <p className="text-xs text-bill-600 dark:text-bill-400 capitalize">{monthLabel(selectedMonth)}</p>
          </div>
          <div className="flex gap-2">
            <button onClick={handlePropagate} className="btn text-xs bg-bill-100 dark:bg-bill-800/50 text-bill-700 dark:text-bill-300 hover:bg-bill-200 dark:hover:bg-bill-800">
              {propagated ? t('propagated') : t('propagateRecurring')}
            </button>
            <button onClick={() => setShowForm(!showForm)} className="btn bg-bill-500 hover:bg-bill-600 text-white shadow-sm">
              {showForm ? '✕' : `+ ${t('add')}`}
            </button>
          </div>
        </div>
        <div className="flex gap-4 text-xs">
          <span className="text-income-600 dark:text-income-400 font-semibold">✅ {t('paid')}: {formatRON(paidAmt)}</span>
          <span className="text-red-500 dark:text-red-400 font-semibold">⏳ {t('unpaid')}: {formatRON(unpaidAmt)}</span>
        </div>
      </div>

      {/* Add form */}
      {showForm && (
        <div className="card">
          <h3 className="font-bold text-slate-700 dark:text-slate-100 mb-3">{t('newBill')}</h3>
          <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="label">{t('billName')}</label>
              <input type="text" required className="input" value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder={t('billNamePlaceholder')} />
            </div>
            <div>
              <label className="label">{t('amount')}</label>
              <input type="number" required min="0" step="0.01" className="input" value={form.amount}
                onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} placeholder="0.00" />
            </div>
            <div>
              <label className="label">{t('dueDate')}</label>
              <input type="date" required className="input" value={form.due_date}
                onChange={e => setForm(f => ({ ...f, due_date: e.target.value }))} />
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
                onChange={e => setForm(f => ({ ...f, tag: e.target.value }))} placeholder="#utilities" />
            </div>
            <div>
              <label className="label">{t('note')}</label>
              <input type="text" className="input" value={form.note}
                onChange={e => setForm(f => ({ ...f, note: e.target.value }))} placeholder={t('noteDetails')} />
            </div>
            <div className="sm:col-span-2 flex items-center gap-2">
              <label className="flex items-center gap-2 cursor-pointer text-sm font-semibold text-slate-600 dark:text-slate-300">
                <input type="checkbox" checked={form.recurring}
                  onChange={e => setForm(f => ({ ...f, recurring: e.target.checked }))}
                  className="rounded accent-bill-500" />
                {t('recurring')}
              </label>
            </div>
            {error && <p className="sm:col-span-2 text-sm text-red-500">{error}</p>}
            <div className="sm:col-span-2 flex gap-2 justify-end">
              <button type="button" className="btn-ghost" onClick={() => setShowForm(false)}>{t('cancel')}</button>
              <button type="submit" disabled={saving} className="btn bg-bill-500 hover:bg-bill-600 text-white shadow-sm">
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
          <p className="text-4xl mb-2">🧾</p>
          <p>{searchQuery ? t('noResults') : t('noBillsThisMonth')}</p>
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map(bill => {
            const overdue = isOverdue(bill.due_date, bill.paid)
            return (
              <div key={bill.id} className={`card flex items-start justify-between gap-3 transition-all ${
                overdue
                  ? 'border-red-300 dark:border-red-700 bg-red-50/50 dark:bg-red-900/10 border-l-4 border-l-red-400'
                  : bill.paid ? 'card-accent-green opacity-70'
                  : 'card-accent-amber'
              }`}>
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <input type="checkbox" checked={bill.paid}
                    onChange={() => togglePaid(bill.id, bill.paid)}
                    className="mt-1 h-4 w-4 rounded cursor-pointer accent-income-500"
                    title={bill.paid ? t('markUnpaid') : t('markPaid')}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`font-bold text-base ${bill.paid ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-800 dark:text-slate-100'}`}>
                        {bill.name}
                      </span>
                      <span className="badge bg-bill-100 dark:bg-bill-900/40 text-bill-700 dark:text-bill-300">{bill.category}</span>
                      {bill.recurring && <span className="badge bg-overview-100 dark:bg-overview-900/30 text-overview-700 dark:text-overview-300">🔁</span>}
                      {overdue && <span className="badge bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400">{t('overdue')}</span>}
                      {bill.tag && <span className="badge bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">{bill.tag}</span>}
                    </div>
                    <div className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                      {t('dueOn')} {formatDate(bill.due_date)}{bill.note && ` · ${bill.note}`}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className={`font-extrabold tabular-nums text-lg ${bill.paid ? 'text-slate-400 line-through' : overdue ? 'text-red-600 dark:text-red-400' : 'text-bill-700 dark:text-bill-300'}`}>
                    {formatRON(bill.amount)}
                  </span>
                  <button onClick={() => deleteBill(bill.id)} className="btn-danger p-1.5 text-xs" title={t('delete')}>🗑️</button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
