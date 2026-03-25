import { useEffect, useState, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'

const DEFAULT_LOANS = [
  { name: 'Revolut', balance: 0, monthly_payment: 0, note: '' },
  { name: 'Raiffeisen', balance: 0, monthly_payment: 0, note: '' },
  { name: 'Card cumpărături', balance: 0, monthly_payment: 0, note: '' },
  { name: 'Mașină de spălat', balance: 0, monthly_payment: 0, note: '' },
]

export function useLoans(month) {
  const { user } = useAuth()
  const [loans, setLoans] = useState([])
  const [loanPayments, setLoanPayments] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchLoans = useCallback(async () => {
    if (!user) return
    setLoading(true)
    const { data } = await supabase
      .from('loans')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: true })

    if (data && data.length === 0) {
      // Seed default loans
      const toInsert = DEFAULT_LOANS.map(l => ({ ...l, user_id: user.id }))
      const { data: seeded } = await supabase.from('loans').insert(toInsert).select()
      setLoans(seeded ?? [])
    } else {
      setLoans(data ?? [])
    }
    setLoading(false)
  }, [user])

  const fetchLoanPayments = useCallback(async () => {
    if (!user || !month) return
    const { data } = await supabase
      .from('loan_payments')
      .select('*')
      .eq('user_id', user.id)
      .eq('month', month)
    setLoanPayments(data ?? [])
  }, [user, month])

  useEffect(() => {
    fetchLoans()
    fetchLoanPayments()
    if (!user) return
    const channel = supabase
      .channel(`loans-${user.id}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'loans', filter: `user_id=eq.${user.id}` }, fetchLoans)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'loan_payments', filter: `user_id=eq.${user.id}` }, fetchLoanPayments)
      .subscribe()
    return () => supabase.removeChannel(channel)
  }, [fetchLoans, fetchLoanPayments, user, month])

  async function updateLoan(id, updates) {
    const { error } = await supabase.from('loans').update(updates).eq('id', id)
    if (!error) setLoans(prev => prev.map(l => l.id === id ? { ...l, ...updates } : l))
    return { error }
  }

  async function toggleLoanPaid(loanId, currentlyPaid) {
    const existing = loanPayments.find(p => p.loan_id === loanId)
    if (existing) {
      const { error } = await supabase
        .from('loan_payments')
        .update({ paid: !currentlyPaid })
        .eq('id', existing.id)
      if (!error) fetchLoanPayments()
      return { error }
    } else {
      const { error } = await supabase
        .from('loan_payments')
        .insert({ user_id: user.id, loan_id: loanId, month, paid: true })
      if (!error) fetchLoanPayments()
      return { error }
    }
  }

  function isLoanPaid(loanId) {
    const p = loanPayments.find(p => p.loan_id === loanId)
    return p?.paid ?? false
  }

  return { loans, loanPayments, loading, updateLoan, toggleLoanPaid, isLoanPaid, refetch: fetchLoans }
}
