import { useState } from 'react'
import { CATEGORIES, todayStr } from '../utils.js'

export default function ExpenseForm({ onAdd }) {
  const [f, setF] = useState({ type: 'expense', title: '', amount: '', category: 'Food', date: todayStr() })
  const [error, setError] = useState('')
  const set = (k, v) => setF((p) => ({ ...p, [k]: v }))

  const switchType = (type) => setF((p) => ({ ...p, type, category: CATEGORIES[type][0] }))

  const submit = (e) => {
    e.preventDefault()
    const amount = parseFloat(f.amount)
    if (!f.title.trim()) return setError('Please enter a title.')
    if (!amount || amount <= 0) return setError('Amount must be greater than 0.')
    if (!f.date) return setError('Please pick a date.')
    onAdd({ ...f, title: f.title.trim(), amount })
    setError('')
    setF((p) => ({ ...p, title: '', amount: '' }))
  }

  return (
    <form className="glass card form" onSubmit={submit}>
      <h3>Add Transaction</h3>
      <div className="toggle">
        <button type="button" className={f.type === 'expense' ? 'active exp' : ''} onClick={() => switchType('expense')}>Expense</button>
        <button type="button" className={f.type === 'income' ? 'active inc' : ''} onClick={() => switchType('income')}>Income</button>
      </div>
      <input placeholder="Title (e.g. Groceries)" value={f.title} onChange={(e) => set('title', e.target.value)} />
      <div className="row">
        <input type="number" min="0" step="0.01" placeholder="Amount (₹)" value={f.amount} onChange={(e) => set('amount', e.target.value)} />
        <input type="date" value={f.date} onChange={(e) => set('date', e.target.value)} />
      </div>
      <select value={f.category} onChange={(e) => set('category', e.target.value)}>
        {CATEGORIES[f.type].map((c) => <option key={c}>{c}</option>)}
      </select>
      {error && <p className="error">{error}</p>}
      <button className="primary" type="submit">+ Add</button>
    </form>
  )
}
