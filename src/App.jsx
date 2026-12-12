import { useEffect, useMemo, useState } from 'react'
import { NavLink, Navigate, Route, Routes } from 'react-router-dom'
import Dashboard from './components/Dashboard.jsx'
import Transactions from './components/Transactions.jsx'
import { monthLabel, seed, todayStr, uid } from './utils.js'

function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const s = localStorage.getItem(key)
      return s ? JSON.parse(s) : initial()
    } catch {
      return initial()
    }
  })
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* storage full/blocked */ }
  }, [key, value])
  return [value, setValue]
}

export default function App() {
  const [items, setItems] = useLocalStorage('spendwise-v1', seed)
  const [month, setMonth] = useState(todayStr().slice(0, 7))

  const months = useMemo(() => {
    const set = new Set(items.map((i) => i.date.slice(0, 7)))
    set.add(todayStr().slice(0, 7))
    return [...set].sort().reverse()
  }, [items])

  const add = (t) => setItems((p) => [{ ...t, id: uid() }, ...p])
  const remove = (id) => setItems((p) => p.filter((i) => i.id !== id))
  const clearAll = () => window.confirm('Delete ALL transactions?') && setItems([])

  return (
    <div className="app">
      <div className="blob b1" /><div className="blob b2" /><div className="blob b3" />
      <header className="header glass">
        <div className="brand">💸 Spend<span>Wise</span></div>
        <nav>
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/transactions">Transactions</NavLink>
        </nav>
        <select value={month} onChange={(e) => setMonth(e.target.value)} aria-label="Select month">
          {months.map((m) => <option key={m} value={m}>{monthLabel(m)}</option>)}
        </select>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Dashboard items={items} month={month} onAdd={add} />} />
          <Route path="/transactions" element={<Transactions items={items} month={month} onDelete={remove} onClear={clearAll} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer>Built with React · Data saved in your browser (localStorage)</footer>
    </div>
  )
}
