import { useMemo, useState } from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { useIncome } from '../hooks/useIncome'
import { useBills } from '../hooks/useBills'
import { useExpenses } from '../hooks/useExpenses'
import { useLoans } from '../hooks/useLoans'
import { useApp } from '../contexts/AppContext'
import { useLang } from '../contexts/LangContext'
import { formatRON, sumAmounts, sumByGroup, isOverdue, monthLabel } from '../lib/utils'
import { format, subMonths, parseISO } from 'date-fns'

function MetricCard({ label, amount, accent, emoji }) {
  const colorMap = {
    green:  'text-income-700 dark:text-income-300',
    amber:  'text-bill-700 dark:text-bill-300',
    pink:   'text-expense-700 dark:text-expense-300',
    purple: 'text-loan-700 dark:text-loan-300',
    blue:   'text-overview-700 dark:text-overview-300',
  }
  return (
    <div className={`card card-accent-${accent} flex flex-col gap-1`}>
      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">{label}</span>
      <span className={`text-xl font-extrabold tabular-nums ${colorMap[accent]}`}>{formatRON(amount)}</span>
      <span className="text-lg">{emoji}</span>
    </div>
  )
}

function BreakdownBar({ items, colorClass }) {
  const { t } = useLang()
  const total = items.reduce((a, i) => a + i.total, 0)
  if (!total) return <p className="text-sm text-slate-400 dark:text-slate-500">{t('noEntries')}</p>
  return (
    <div className="space-y-2">
      {items.map(item => (
        <div key={item.name} className="flex items-center gap-2">
          <span className="text-sm text-slate-600 dark:text-slate-300 w-32 truncate">{item.name}</span>
          <div className="flex-1 bg-slate-100 dark:bg-slate-700 rounded-full h-2">
            <div className={`h-2 rounded-full ${colorClass}`} style={{ width: `${Math.min((item.total / total) * 100, 100)}%` }} />
          </div>
          <span className="text-sm font-semibold tabular-nums text-slate-700 dark:text-slate-200 w-24 text-right">{formatRON(item.total)}</span>
        </div>
      ))}
    </div>
  )
}

export default function Overview() {
  const { selectedMonth, monthlyGoal, saveMonthlyGoal } = useApp()
  const { t } = useLang()
  const [editGoal, setEditGoal] = useState(false)
  const [goalInput, setGoalInput] = useState('')

  const { income } = useIncome(selectedMonth)
  const { bills } = useBills(selectedMonth)
  const { expenses } = useExpenses(selectedMonth)
  const { loans } = useLoans(selectedMonth)

  const totalIncome   = sumAmounts(income)
  const totalBills    = sumAmounts(bills)
  const totalExpenses = sumAmounts(expenses)
  const totalLoans    = loans.reduce((a, l) => a + Number(l.monthly_payment ?? 0), 0)
  const netBalance    = totalIncome - totalBills - totalExpenses - totalLoans

  const overdueBills    = bills.filter(b => isOverdue(b.due_date, b.paid))
  const incomeBySource  = sumByGroup(income, 'source')
  const expByCategory   = sumByGroup(expenses, 'category')

  const goalPct = monthlyGoal > 0 ? Math.min((totalIncome / monthlyGoal) * 100, 100) : 0

  function handleGoalSave() {
    const v = parseFloat(goalInput)
    if (!isNaN(v) && v >= 0) saveMonthlyGoal(v)
    setEditGoal(false)
  }

  return (
    <div className="space-y-5 pb-20 sm:pb-6">
      <h2 className="text-xl font-extrabold text-slate-800 dark:text-white">
        {t('overviewTitle')} — <span className="capitalize">{monthLabel(selectedMonth)}</span>
      </h2>

      {/* Metric cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        <MetricCard label={t('totalIncome')}   amount={totalIncome}   accent="green"  emoji="💚" />
        <MetricCard label={t('totalBills')}    amount={totalBills}    accent="amber"  emoji="🧾" />
        <MetricCard label={t('totalExpenses')} amount={totalExpenses} accent="pink"   emoji="🛒" />
        <MetricCard label={t('totalLoans')}    amount={totalLoans}    accent="purple" emoji="🏦" />
        <MetricCard label={t('netBalance')}    amount={netBalance}    accent="blue"   emoji={netBalance >= 0 ? '✅' : '⚠️'} />
      </div>

      {/* Monthly goal */}
      <div className="card card-accent-green">
        <div className="flex items-center justify-between mb-2">
          <span className="font-bold text-slate-700 dark:text-slate-100">🎯 {t('monthlyGoal')}</span>
          <button onClick={() => { setGoalInput(String(monthlyGoal)); setEditGoal(true) }} className="btn-ghost text-xs px-2 py-1">{t('edit')}</button>
        </div>
        {editGoal ? (
          <div className="flex gap-2 items-center">
            <input type="number" value={goalInput} onChange={e => setGoalInput(e.target.value)}
              className="input w-32" min="0" step="100" />
            <button onClick={handleGoalSave} className="btn-success text-sm px-3 py-1.5">{t('save')}</button>
            <button onClick={() => setEditGoal(false)} className="btn-ghost text-sm px-3 py-1.5">{t('cancel')}</button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between text-sm mb-1 text-slate-500 dark:text-slate-400">
              <span>{formatRON(totalIncome)} {t('goalOf')} {formatRON(monthlyGoal)}</span>
              <span className="font-semibold text-income-600 dark:text-income-400">{goalPct.toFixed(0)}%</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-3">
              <div className="h-3 rounded-full bg-income-400 transition-all duration-500" style={{ width: `${goalPct}%` }} />
            </div>
          </>
        )}
      </div>

      {/* Overdue bills alert */}
      {overdueBills.length > 0 && (
        <div className="rounded-2xl border border-red-200 dark:border-red-700 bg-red-50 dark:bg-red-900/20 p-4">
          <h3 className="font-bold text-red-700 dark:text-red-400 mb-2">⚠️ {t('overdueBills')} ({overdueBills.length})</h3>
          <div className="space-y-1">
            {overdueBills.map(b => (
              <div key={b.id} className="flex items-center justify-between text-sm text-red-700 dark:text-red-300">
                <span>{b.name}</span>
                <span className="font-semibold tabular-nums">{formatRON(b.amount)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Breakdowns */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="card">
          <h3 className="font-bold text-slate-700 dark:text-slate-100 mb-3">💚 {t('incomeBySource')}</h3>
          <BreakdownBar items={incomeBySource} colorClass="bg-income-400" />
        </div>
        <div className="card">
          <h3 className="font-bold text-slate-700 dark:text-slate-100 mb-3">🛒 {t('expensesByCategory')}</h3>
          <BreakdownBar items={expByCategory} colorClass="bg-expense-400" />
        </div>
      </div>

      <TrendChart selectedMonth={selectedMonth} />
    </div>
  )
}

function TrendChart({ selectedMonth }) {
  const { t } = useLang()
  const months = useMemo(() => (
    Array.from({ length: 6 }, (_, i) => {
      const m = format(subMonths(parseISO(`${selectedMonth}-01`), 5 - i), 'yyyy-MM')
      const label = new Intl.DateTimeFormat('ro-RO', { month: 'short' }).format(parseISO(`${m}-01`))
      return { month: m, label }
    })
  ), [selectedMonth])

  const { income: inc0 } = useIncome(months[0].month)
  const { income: inc1 } = useIncome(months[1].month)
  const { income: inc2 } = useIncome(months[2].month)
  const { income: inc3 } = useIncome(months[3].month)
  const { income: inc4 } = useIncome(months[4].month)
  const { income: inc5 } = useIncome(months[5].month)
  const { bills: b0 } = useBills(months[0].month)
  const { bills: b1 } = useBills(months[1].month)
  const { bills: b2 } = useBills(months[2].month)
  const { bills: b3 } = useBills(months[3].month)
  const { bills: b4 } = useBills(months[4].month)
  const { bills: b5 } = useBills(months[5].month)
  const { expenses: e0 } = useExpenses(months[0].month)
  const { expenses: e1 } = useExpenses(months[1].month)
  const { expenses: e2 } = useExpenses(months[2].month)
  const { expenses: e3 } = useExpenses(months[3].month)
  const { expenses: e4 } = useExpenses(months[4].month)
  const { expenses: e5 } = useExpenses(months[5].month)

  const allIncome   = [inc0, inc1, inc2, inc3, inc4, inc5]
  const allBills    = [b0, b1, b2, b3, b4, b5]
  const allExpenses = [e0, e1, e2, e3, e4, e5]

  const chartData = months.map((m, i) => ({
    name: m.label,
    net: Math.round(sumAmounts(allIncome[i]) - sumAmounts(allBills[i]) - sumAmounts(allExpenses[i])),
    venituri: Math.round(sumAmounts(allIncome[i])),
  }))

  return (
    <div className="card">
      <h3 className="font-bold text-slate-700 dark:text-slate-100 mb-4">📈 {t('trendChart')}</h3>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" strokeOpacity={0.4} />
          <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94a3b8' }} />
          <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
          <Tooltip
            formatter={(v, name) => [formatRON(v), name === 'net' ? t('net_legend') : t('income_legend')]}
            contentStyle={{ fontSize: 12, borderRadius: 12, border: 'none', boxShadow: '0 4px 24px rgba(0,0,0,0.1)' }}
          />
          <Line type="monotone" dataKey="venituri" stroke="#4ade80" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="net" stroke="#60a5fa" strokeWidth={2.5} dot={{ r: 3, fill: '#60a5fa' }} />
        </LineChart>
      </ResponsiveContainer>
      <div className="flex gap-4 mt-2 text-xs text-slate-400">
        <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-income-400 inline-block rounded" /> {t('income_legend')}</span>
        <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-overview-400 inline-block rounded" /> {t('net_legend')}</span>
      </div>
    </div>
  )
}
