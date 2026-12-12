export const CATEGORIES = {
  expense: ['Food', 'Transport', 'Shopping', 'Bills', 'Health', 'Entertainment', 'Education', 'Other'],
  income: ['Salary', 'Freelance', 'Gift', 'Investment', 'Other'],
}
export const COLORS = ['#7c5cff', '#22d3ee', '#f472b6', '#fbbf24', '#34d399', '#fb7185', '#60a5fa', '#a3e635']

export const money = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n || 0)

export const todayStr = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
export const monthLabel = (key) => {
  const [y, m] = key.split('-')
  return new Date(+y, +m - 1, 1).toLocaleString('en', { month: 'long', year: 'numeric' })
}
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8)

export const seed = () => {
  const m = todayStr().slice(0, 7)
  const rows = [
    ['income', 'Monthly Salary', 60000, 'Salary', '01'],
    ['income', 'Freelance Project', 12000, 'Freelance', '09'],
    ['expense', 'Rent', 15000, 'Bills', '02'],
    ['expense', 'Groceries', 3200, 'Food', '04'],
    ['expense', 'Metro Card', 800, 'Transport', '05'],
    ['expense', 'Movie Night', 900, 'Entertainment', '07'],
    ['expense', 'Online Course', 2500, 'Education', '08'],
    ['expense', 'Dinner Out', 1400, 'Food', '10'],
    ['expense', 'Shoes', 3500, 'Shopping', '12'],
  ]
  return rows.map(([type, title, amount, category, d]) => ({ id: uid(), type, title, amount, category, date: `${m}-${d}` }))
}

export const toCSV = (rows) => {
  const esc = (v) => `"${String(v).replace(/"/g, '""')}"`
  const head = ['Date', 'Type', 'Title', 'Category', 'Amount']
  return [head, ...rows.map((r) => [r.date, r.type, r.title, r.category, r.amount])].map((r) => r.map(esc).join(',')).join('\n')
}
export const downloadCSV = (rows) => {
  const blob = new Blob([toCSV(rows)], { type: 'text/csv;charset=utf-8;' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = `expenses-${todayStr()}.csv`
  a.click()
  URL.revokeObjectURL(a.href)
}
