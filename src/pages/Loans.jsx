import { useState } from 'react'
import { useLoans } from '../hooks/useLoans'
import { useApp } from '../contexts/AppContext'
import { useLang } from '../contexts/LangContext'
import { formatRON, monthLabel } from '../lib/utils'

export default function Loans() {
  const { selectedMonth } = useApp()
  const { t } = useLang()
  const { loans, loading, updateLoan, toggleLoanPaid, isLoanPaid } = useLoans(selectedMonth)
  const [editId, setEditId] = useState(null)
  const [editForm, setEditForm] = useState({})
  const [saving, setSaving] = useState(false)

  const totalMonthly = loans.reduce((a, l) => a + Number(l.monthly_payment ?? 0), 0)
  const totalBalance  = loans.reduce((a, l) => a + Number(l.balance ?? 0), 0)

  function startEdit(loan) {
    setEditId(loan.id)
    setEditForm({ balance: loan.balance, monthly_payment: loan.monthly_payment, note: loan.note ?? '' })
  }

  async function handleSave(id) {
    setSaving(true)
    await updateLoan(id, {
      balance: parseFloat(editForm.balance) || 0,
      monthly_payment: parseFloat(editForm.monthly_payment) || 0,
      note: editForm.note,
    })
    setEditId(null)
    setSaving(false)
  }

  return (
    <div className="space-y-4 pb-20 sm:pb-6">
      {/* Summary bar */}
      <div className="rounded-2xl bg-loan-50 dark:bg-loan-900/20 border border-loan-200 dark:border-loan-800 p-4">
        <p className="text-xs font-semibold text-loan-700 dark:text-loan-400 uppercase tracking-wide mb-1">{t('loansActive')}</p>
        <div className="flex flex-wrap gap-6">
          <div>
            <p className="text-xs text-loan-600 dark:text-loan-400">{t('totalMonthlyPayment')}</p>
            <p className="text-2xl font-extrabold text-loan-700 dark:text-loan-300 tabular-nums">{formatRON(totalMonthly)}</p>
          </div>
          <div>
            <p className="text-xs text-loan-600 dark:text-loan-400">{t('totalRemainingBalance')}</p>
            <p className="text-2xl font-extrabold text-loan-700 dark:text-loan-300 tabular-nums">{formatRON(totalBalance)}</p>
          </div>
        </div>
        <p className="text-xs text-loan-600 dark:text-loan-400 capitalize mt-1">{monthLabel(selectedMonth)}</p>
      </div>

      {loading ? (
        <div className="text-center py-8 text-slate-400 dark:text-slate-500">{t('loading')}</div>
      ) : (
        <div className="space-y-3">
          {loans.map(loan => {
            const paid = isLoanPaid(loan.id)
            const isEditing = editId === loan.id

            return (
              <div key={loan.id} className={`card card-accent-purple transition-all ${paid ? 'opacity-75' : ''}`}>
                {isEditing ? (
                  <div className="space-y-3">
                    <h3 className="font-bold text-loan-700 dark:text-loan-300 text-lg">{loan.name}</h3>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <label className="label">{t('remainingBalance')}</label>
                        <input type="number" min="0" step="0.01" className="input" value={editForm.balance}
                          onChange={e => setEditForm(f => ({ ...f, balance: e.target.value }))} />
                      </div>
                      <div>
                        <label className="label">{t('monthlyPayment')}</label>
                        <input type="number" min="0" step="0.01" className="input" value={editForm.monthly_payment}
                          onChange={e => setEditForm(f => ({ ...f, monthly_payment: e.target.value }))} />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="label">{t('note')}</label>
                        <input type="text" className="input" value={editForm.note}
                          onChange={e => setEditForm(f => ({ ...f, note: e.target.value }))} placeholder={t('noteDetails')} />
                      </div>
                    </div>
                    <div className="flex gap-2 justify-end">
                      <button className="btn-ghost" onClick={() => setEditId(null)}>{t('cancel')}</button>
                      <button className="btn bg-loan-500 hover:bg-loan-600 text-white shadow-sm" onClick={() => handleSave(loan.id)} disabled={saving}>
                        {saving ? '...' : t('save')}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <input
                        type="checkbox" checked={paid}
                        onChange={() => toggleLoanPaid(loan.id, paid)}
                        className="mt-1 h-4 w-4 rounded cursor-pointer accent-loan-500"
                        title={paid ? t('markLoanUnpaid') : t('markLoanPaid')}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`font-bold text-base ${paid ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-800 dark:text-slate-100'}`}>
                            {loan.name}
                          </span>
                          {paid && <span className="badge bg-income-100 dark:bg-income-900/30 text-income-700 dark:text-income-300">{t('loanPaid')}</span>}
                        </div>
                        <div className="flex gap-4 mt-1 text-sm flex-wrap">
                          <span className="text-slate-500 dark:text-slate-400">
                            {t('rate')} <span className="font-semibold text-loan-600 dark:text-loan-300 tabular-nums">{formatRON(loan.monthly_payment)}</span>{t('perMonth')}
                          </span>
                          <span className="text-slate-500 dark:text-slate-400">
                            {t('balance')} <span className="font-semibold text-slate-700 dark:text-slate-200 tabular-nums">{formatRON(loan.balance)}</span>
                          </span>
                        </div>
                        {loan.note && <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{loan.note}</p>}
                      </div>
                    </div>
                    <button onClick={() => startEdit(loan)} className="btn-ghost p-1.5 text-sm shrink-0" title={t('edit')}>✏️</button>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
