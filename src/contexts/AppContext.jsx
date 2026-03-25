import { createContext, useContext, useEffect, useState } from 'react'
import { format } from 'date-fns'
import { supabase } from '../lib/supabase'
import { useAuth } from './AuthContext'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const { user } = useAuth()
  const now = new Date()
  const [selectedMonth, setSelectedMonth] = useState(format(now, 'yyyy-MM'))
  const [darkMode, setDarkMode] = useState(false)
  const [monthlyGoal, setMonthlyGoal] = useState(0)
  const [searchQuery, setSearchQuery] = useState('')
  const [settingsId, setSettingsId] = useState(null)

  // Load settings from Supabase
  useEffect(() => {
    if (!user) return
    supabase
      .from('settings')
      .select('*')
      .eq('user_id', user.id)
      .single()
      .then(({ data, error }) => {
        if (data) {
          setDarkMode(data.dark_mode)
          setMonthlyGoal(data.monthly_goal ?? 0)
          setSettingsId(data.id)
        } else if (error?.code === 'PGRST116') {
          // No row yet — create one
          supabase
            .from('settings')
            .insert({ user_id: user.id, dark_mode: false, monthly_goal: 0 })
            .select()
            .single()
            .then(({ data: newRow }) => {
              if (newRow) setSettingsId(newRow.id)
            })
        }
      })
  }, [user])

  // Persist dark mode changes
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    if (!user || !settingsId) return
    supabase
      .from('settings')
      .update({ dark_mode: darkMode })
      .eq('id', settingsId)
      .then()
  }, [darkMode, user, settingsId])

  async function saveMonthlyGoal(value) {
    setMonthlyGoal(value)
    if (!user) return
    if (settingsId) {
      await supabase.from('settings').update({ monthly_goal: value }).eq('id', settingsId)
    }
  }

  return (
    <AppContext.Provider value={{
      selectedMonth, setSelectedMonth,
      darkMode, setDarkMode,
      monthlyGoal, saveMonthlyGoal,
      searchQuery, setSearchQuery,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
