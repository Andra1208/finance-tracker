import { useState } from 'react'
import { useAuth } from './contexts/AuthContext'
import Layout from './components/Layout'
import ExportButton from './components/ExportButton'
import Login from './pages/Login'
import Overview from './pages/Overview'
import Income from './pages/Income'
import Bills from './pages/Bills'
import Expenses from './pages/Expenses'
import Loans from './pages/Loans'

function AppInner() {
  const { user, loading } = useAuth()
  const [activeTab, setActiveTab] = useState('overview')

  if (loading) {
    return (
      <div className="min-h-dvh flex items-center justify-center bg-slate-50 dark:bg-slate-900">
        <div className="text-center">
          <div className="text-5xl mb-3">💰</div>
          <p className="text-slate-400 dark:text-slate-500 animate-pulse">Se incarca...</p>
        </div>
      </div>
    )
  }

  if (!user) return <Login />

  const pages = {
    overview: <Overview />,
    income:   <Income />,
    bills:    <Bills />,
    expenses: <Expenses />,
    loans:    <Loans />,
  }

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      <div className="flex justify-end mb-2">
        <ExportButton />
      </div>
      {pages[activeTab] ?? <Overview />}
    </Layout>
  )
}

export default function App() {
  return <AppInner />
}
