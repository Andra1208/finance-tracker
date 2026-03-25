import { useEffect, useState, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'
import { format, addMonths, parseISO } from 'date-fns'

export function useBills(month) {
  const { user } = useAuth()
  const [bills, setBills] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchBills = useCallback(async () => {
    if (!user || !month) return
    setLoading(true)
    const start = `${month}-01`
    const end = `${month}-31`
    const { data } = await supabase
      .from('bills')
      .select('*')
      .eq('user_id', user.id)
      .gte('due_date', start)
      .lte('due_date', end)
      .order('due_date', { ascending: true })
    setBills(data ?? [])
    setLoading(false)
  }, [user, month])

  useEffect(() => {
    fetchBills()
    if (!user) return
    const channel = supabase
      .channel(`bills-${user.id}-${month}`)
      .on('postgres_changes', {
        event: '*', schema: 'public', table: 'bills',
        filter: `user_id=eq.${user.id}`,
      }, fetchBills)
      .subscribe()
    return () => supabase.removeChannel(channel)
  }, [fetchBills, user, month])

  async function addBill(entry) {
    const { error } = await supabase.from('bills').insert({ ...entry, user_id: user.id })
    if (!error) fetchBills()
    return { error }
  }

  async function updateBill(id, updates) {
    const { error } = await supabase.from('bills').update(updates).eq('id', id)
    if (!error) setBills(prev => prev.map(b => b.id === id ? { ...b, ...updates } : b))
    return { error }
  }

  async function deleteBill(id) {
    const { error } = await supabase.from('bills').delete().eq('id', id)
    if (!error) setBills(prev => prev.filter(b => b.id !== id))
    return { error }
  }

  async function togglePaid(id, current) {
    return updateBill(id, { paid: !current })
  }

  // Copy all recurring bills from current month to next month if not already there
  async function propagateRecurring() {
    const recurring = bills.filter(b => b.recurring)
    if (!recurring.length) return
    const nextMonth = format(addMonths(new Date(`${month}-01`), 1), 'yyyy-MM')
    const nextStart = `${nextMonth}-01`
    const nextEnd = `${nextMonth}-31`
    const { data: existing } = await supabase
      .from('bills')
      .select('name')
      .eq('user_id', user.id)
      .gte('due_date', nextStart)
      .lte('due_date', nextEnd)
    const existingNames = new Set((existing ?? []).map(b => b.name))
    const toInsert = recurring
      .filter(b => !existingNames.has(b.name))
      .map(b => {
        const originalDay = parseISO(b.due_date).getDate()
        const newDate = format(addMonths(parseISO(b.due_date), 1), 'yyyy-MM') + `-${String(originalDay).padStart(2, '0')}`
        return {
          user_id: user.id,
          name: b.name,
          amount: b.amount,
          due_date: newDate,
          category: b.category,
          paid: false,
          recurring: true,
          note: b.note,
          tag: b.tag,
        }
      })
    if (toInsert.length) {
      await supabase.from('bills').insert(toInsert)
    }
  }

  return { bills, loading, addBill, updateBill, deleteBill, togglePaid, propagateRecurring, refetch: fetchBills }
}
