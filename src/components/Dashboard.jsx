import { useMemo } from 'react'
import {
  Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts'
import ExpenseForm from './ExpenseForm.jsx'
import { COLORS, money, monthLabel } from '../utils.js'

const sum = (a) => a.reduce((s, x) => s + x.amount, 0)
const tip = { contentStyle: { background: '#1b1840', border: '1px solid #ffffff22', borderRadius: 12, color: '#fff' }, formatter: (v) => money(v) }

function Stat({ icon, label, value, cls, delay }) {
  return (
    <div className={`glass card stat ${cls}`} style={{ animationDelay: `${delay}ms` }}>
      <span className="icon">{icon}</span>
      <div><small>{label}</small><strong>{value}</strong></div>
    </div>
  )
}

export default function Dashboard({ items, month, onAdd }) {
  const mi = useMemo(() => items.filter((i) => i.date.startsWith(month)), [items, month])
  const income = sum(mi.filter((i) => i.type === 'income'))
  const expense = sum(mi.filter((i) => i.type === 'expense'))
  const rate = income > 0 ? Math.max(0, Math.round(((income - expense) / income) * 100)) : 0

  const pie = useMemo(() => {
    const map = {}
    mi.filter((i) => i.type === 'expense').forEach((i) => (map[i.category] = (map[i.category] || 0) + i.amount))
    return Object.entries(map).map(([name, value]) => ({ name, value }))
  }, [mi])

  const bar = useMemo(() => {
    const [y, m] = month.split('-').map(Number)
    return Array.from({ length: 6 }, (_, k) => {
      const d = new Date(y, m - 1 - (5 - k), 1)
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
      const rows = items.filter((i) => i.date.startsWith(key))
      return {
        month: d.toLocaleString('en', { month: 'short' }),
        Income: sum(rows.filter((r) => r.type === 'income')),
        Expense: sum(rows.filter((r) => r.type === 'expense')),
      }
    })
  }, [items, month])

  const line = useMemo(() => {
    const [y, m] = month.split('-').map(Number)
    const days = new Date(y, m, 0).getDate()
    return Array.from({ length: days }, (_, k) => {
      const day = String(k + 1).padStart(2, '0')
      const amount = sum(mi.filter((i) => i.type === 'expense' && i.date.endsWith(`-${day}`)))
      return { day: k + 1, amount }
    })
  }, [mi, month])

  return (
    <div className="page">
      <h2 className="title">{monthLabel(month)} Summary</h2>
      <section className="stats">
        <Stat icon="📥" label="Income" value={money(income)} cls="inc" delay={0} />
        <Stat icon="📤" label="Expenses" value={money(expense)} cls="exp" delay={100} />
        <Stat icon="💰" label="Balance" value={money(income - expense)} cls={income - expense >= 0 ? 'inc' : 'exp'} delay={200} />
        <Stat icon="🎯" label="Savings Rate" value={`${rate}%`} cls="neutral" delay={300} />
      </section>

      <section className="grid">
        <ExpenseForm onAdd={onAdd} />

        <div className="glass card chart">
          <h3>Expenses by Category</h3>
          {pie.length === 0 ? <p className="empty">No expenses this month 🎉</p> : (
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={pie} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={3} animationDuration={900}>
                  {pie.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} stroke="none" />)}
                </Pie>
                <Tooltip {...tip} /><Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="glass card chart">
          <h3>Income vs Expense (6 months)</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={bar}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff18" />
              <XAxis dataKey="month" stroke="#b9b6e6" /><YAxis stroke="#b9b6e6" width={50} />
              <Tooltip {...tip} cursor={{ fill: '#ffffff0d' }} /><Legend />
              <Bar dataKey="Income" fill="#34d399" radius={[6, 6, 0, 0]} animationDuration={900} />
              <Bar dataKey="Expense" fill="#fb7185" radius={[6, 6, 0, 0]} animationDuration={900} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass card chart wide">
          <h3>Daily Expense Trend</h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={line}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff18" />
              <XAxis dataKey="day" stroke="#b9b6e6" /><YAxis stroke="#b9b6e6" width={50} />
              <Tooltip {...tip} labelFormatter={(d) => `Day ${d}`} />
              <Line type="monotone" dataKey="amount" name="Spent" stroke="#7c5cff" strokeWidth={3} dot={{ r: 3 }} animationDuration={1000} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  )
}
