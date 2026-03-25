import { format, addMonths, subMonths, parseISO } from 'date-fns'
import { monthLabel } from '../lib/utils'

export default function MonthSelector({ value, onChange }) {
  function prev() {
    const d = parseISO(`${value}-01`)
    onChange(format(subMonths(d, 1), 'yyyy-MM'))
  }
  function next() {
    const d = parseISO(`${value}-01`)
    const next = addMonths(d, 1)
    if (next <= new Date()) onChange(format(next, 'yyyy-MM'))
  }
  const isCurrentMonth = value === format(new Date(), 'yyyy-MM')

  return (
    <div className="flex items-center gap-2">
      <button onClick={prev} className="btn-ghost p-2 rounded-full text-lg leading-none" title="Luna anterioară">‹</button>
      <span className="font-semibold text-sm capitalize min-w-[130px] text-center text-slate-700 dark:text-slate-200">
        {monthLabel(value)}
      </span>
      <button
        onClick={next}
        disabled={isCurrentMonth}
        className={`btn-ghost p-2 rounded-full text-lg leading-none ${isCurrentMonth ? 'opacity-30 cursor-not-allowed' : ''}`}
        title="Luna următoare"
      >›</button>
    </div>
  )
}
