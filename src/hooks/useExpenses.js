import { useEffect, useState, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'

export function useExpenses(month) {
  const { user } = useAuth()
  const [expenses, setExpenses] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchExpenses = useCallback(async () => {
    if (!user || !month) return
    setLoading(true)
    const start = `${month}-01`
    const end = `${month}-31`
    const { data } = await supabase
      .from('expenses')
      .select('*')
      .eq('user_id', user.id)
      .gte('date', start)
      .lte('date', end)
      .order('date', { ascending: false })
    setExpenses(data ?? [])
    setLoading(false)
  }, [user, month])

  useEffect(() => {
    fetchExpenses()
    if (!user) return
    const channel = supabase
      .channel(`expenses-${user.id}-${month}`)
      .on('postgres_changes', {
        event: '*', schema: 'public', table: 'expenses',
        filter: `user_id=eq.${user.id}`,
      }, fetchExpenses)
      .subscribe()
    return () => supabase.removeChannel(channel)
  }, [fetchExpenses, user, month])

  async function addExpense(entry) {
    const { error } = await supabase.from('expenses').insert({ ...entry, user_id: user.id })
    if (!error) fetchExpenses()
    return { error }
  }

  async function deleteExpense(id) {
    const { error } = await supabase.from('expenses').delete().eq('id', id)
    if (!error) setExpenses(prev => prev.filter(e => e.id !== id))
    return { error }
  }

  return { expenses, loading, addExpense, deleteExpense, refetch: fetchExpenses }
}
