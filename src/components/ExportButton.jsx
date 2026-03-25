import { useIncome } from '../hooks/useIncome'
import { useBills } from '../hooks/useBills'
import { useExpenses } from '../hooks/useExpenses'
import { useLoans } from '../hooks/useLoans'
import { useApp } from '../contexts/AppContext'
import { useLang } from '../contexts/LangContext'
import { exportToCSV } from '../lib/utils'

export default function ExportButton() {
  const { selectedMonth } = useApp()
  const { t } = useLang()
  const { income } = useIncome(selectedMonth)
  const { bills } = useBills(selectedMonth)
  const { expenses } = useExpenses(selectedMonth)
  const { loans } = useLoans(selectedMonth)

  function handleExport() {
    const rows = [
      ...income.map(r => ({ type: t('tabIncome'), name: r.source, amount: r.amount, date: r.date, category: '', note: r.note ?? '', tag: r.tag ?? '' })),
      ...bills.map(r => ({ type: t('tabBills'), name: r.name, amount: r.amount, date: r.due_date, category: r.category, note: r.note ?? '', tag: r.tag ?? '' })),
      ...expenses.map(r => ({ type: t('tabExpenses'), name: r.category, amount: r.amount, date: r.date, category: r.category, note: r.note ?? '', tag: r.tag ?? '' })),
      ...loans.map(r => ({ type: t('tabLoans'), name: r.name, amount: r.monthly_payment, date: selectedMonth, category: '', note: r.note ?? '', tag: '' })),
    ]
    if (!rows.length) { alert('No data to export for this month.'); return }
    exportToCSV(`finance-${selectedMonth}.csv`, rows)
  }

  return (
    <button onClick={handleExport} className="btn-ghost text-sm gap-1.5">
      📥 {t('exportCsv')}
    </button>
  )
}
