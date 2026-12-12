import { useMemo, useState } from 'react'
import { CATEGORIES, downloadCSV, money, monthLabel } from '../utils.js'

const ALL_CATS = [...new Set([...CATEGORIES.expense, ...CATEGORIES.income])]

export default function Transactions({ items, month, onDelete, onClear }) {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')
  const [type, setType] = useState('all')
  const [scope, setScope] = useState('month')
  const [removing, setRemoving] = useState(null)

  const rows = useMemo(
    () =>
      items
        .filter((i) => (scope === 'all' ? true : i.date.startsWith(month)))
        .filter((i) => cat === 'All' || i.category === cat)
        .filter((i) => type === 'all' || i.type === type)
        .filter((i) => i.title.toLowerCase().includes(q.toLowerCase()))
        .sort((a, b) => b.date.localeCompare(a.date)),
    [items, q, cat, type, scope, month]
  )

  const del = (id) => {
    setRemoving(id)
    setTimeout(() => { onDelete(id); setRemoving(null) }, 300)
  }

  return (
    <div className="page">
      <h2 className="title">Transactions <small>({rows.length})</small></h2>

      <div className="glass card filters">
        <input placeholder="🔍 Search title..." value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={cat} onChange={(e) => setCat(e.target.value)}>
          <option>All</option>{ALL_CATS.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="all">All types</option><option value="expense">Expenses</option><option value="income">Income</option>
        </select>
        <select value={scope} onChange={(e) => setScope(e.target.value)}>
          <option value="month">{monthLabel(month)}</option><option value="all">All time</option>
        </select>
        <button className="primary" onClick={() => downloadCSV(rows)} disabled={!rows.length}>⬇ Export CSV</button>
        <button className="danger" onClick={onClear} disabled={!items.length}>Clear all</button>
      </div>

      <ul className="list">
        {rows.length === 0 && <li className="empty glass card">No transactions found.</li>}
        {rows.map((r, i) => (
          <li key={r.id} className={`glass item ${r.type} ${removing === r.id ? 'out' : ''}`} style={{ animationDelay: `${Math.min(i, 12) * 40}ms` }}>
            <div className="dot" />
            <div className="info"><strong>{r.title}</strong><small>{r.category} · {r.date}</small></div>
            <span className="amt">{r.type === 'income' ? '+' : '−'}{money(r.amount)}</span>
            <button className="x" onClick={() => del(r.id)} aria-label={`Delete ${r.title}`}>✕</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
