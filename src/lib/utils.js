// Format as Romanian Lei
export function formatRON(amount) {
  return new Intl.NumberFormat('ro-RO', {
    style: 'currency',
    currency: 'RON',
    minimumFractionDigits: 2,
  }).format(amount ?? 0)
}

// Format date to Romanian locale
export function formatDate(dateStr) {
  if (!dateStr) return ''
  return new Intl.DateTimeFormat('ro-RO', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(dateStr))
}

// Sum amounts from an array of records
export function sumAmounts(records) {
  return records.reduce((acc, r) => acc + Number(r.amount ?? 0), 0)
}

// Group array by a key, returning { key: [items] }
export function groupBy(arr, key) {
  return arr.reduce((acc, item) => {
    const k = item[key] ?? 'Other'
    if (!acc[k]) acc[k] = []
    acc[k].push(item)
    return acc
  }, {})
}

// Sum by group key
export function sumByGroup(arr, key) {
  const groups = groupBy(arr, key)
  return Object.entries(groups).map(([name, items]) => ({
    name,
    total: sumAmounts(items),
  })).sort((a, b) => b.total - a.total)
}

// Export records to CSV
export function exportToCSV(filename, rows) {
  if (!rows.length) return
  const headers = Object.keys(rows[0])
  const csv = [
    headers.join(','),
    ...rows.map(row =>
      headers.map(h => {
        const v = row[h] ?? ''
        return typeof v === 'string' && (v.includes(',') || v.includes('"'))
          ? `"${v.replace(/"/g, '""')}"`
          : v
      }).join(',')
    ),
  ].join('\n')
  const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

// Check if a date is overdue (before today and not paid)
export function isOverdue(dateStr, paid) {
  if (paid) return false
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return new Date(dateStr) < today
}

// Month label (e.g. "Martie 2025")
export function monthLabel(yyyyMM) {
  const [year, month] = yyyyMM.split('-')
  return new Intl.DateTimeFormat('ro-RO', { month: 'long', year: 'numeric' })
    .format(new Date(Number(year), Number(month) - 1, 1))
}
