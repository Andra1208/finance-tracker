import { useEffect, useState, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'

export function useIncome(month) {
  const { user } = useAuth()
  const [income, setIncome] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchIncome = useCallback(async () => {
    if (!user || !month) return
    setLoading(true)
    const start = `${month}-01`
    const end = `${month}-31`
    const { data } = await supabase
      .from('income')
      .select('*')
      .eq('user_id', user.id)
      .gte('date', start)
      .lte('date', end)
      .order('date', { ascending: false })
    setIncome(data ?? [])
    setLoading(false)
  }, [user, month])

  useEffect(() => {
    fetchIncome()
    if (!user) return
    const channel = supabase
      .channel(`income-${user.id}-${month}`)
      .on('postgres_changes', {
        event: '*', schema: 'public', table: 'income',
        filter: `user_id=eq.${user.id}`,
      }, fetchIncome)
      .subscribe()
    return () => supabase.removeChannel(channel)
  }, [fetchIncome, user, month])

  async function addIncome(entry) {
    const { error } = await supabase.from('income').insert({ ...entry, user_id: user.id })
    if (!error) fetchIncome()
    return { error }
  }

  async function deleteIncome(id) {
    const { error } = await supabase.from('income').delete().eq('id', id)
    if (!error) setIncome(prev => prev.filter(i => i.id !== id))
    return { error }
  }

  return { income, loading, addIncome, deleteIncome, refetch: fetchIncome }
}
