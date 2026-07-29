import { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency } from '../utils/format';

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function emptyForm() {
  return { category: 'Food', amount: '', notes: '', date: todayISO() };
}

export default function Expenses() {
  const { expenses, addExpense, deleteExpense, CATEGORIES } = useFinance();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm());

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.amount || Number(form.amount) <= 0 || !form.date) return;

    addExpense({ ...form, amount: Number(form.amount) });
    setForm(emptyForm());
    setShowForm(false);
  };

  const sorted = [...expenses].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <section className="card section-card">
      <div className="section-header">
        <h2>Expenses</h2>
        <button className="btn btn-primary" onClick={() => setShowForm((s) => !s)}>
          {showForm ? 'Close' : '+ Add Expense'}
        </button>
      </div>

      {showForm && (
        <form className="inline-form expense-form" onSubmit={handleSubmit}>
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <input
            type="number"
            placeholder="Amount"
            value={form.amount}
            min="0"
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Notes (optional)"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
          />
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            required
          />
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              Add Expense
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => setShowForm(false)}>
              Cancel
            </button>
          </div>
        </form>
      )}

      {sorted.length === 0 ? (
        <p className="empty-state">No expenses logged yet.</p>
      ) : (
        <ul className="list expense-list">
          {sorted.map((exp) => (
            <li className="list-row expense-row" key={exp.id}>
              <span className="expense-category-tag">{exp.category}</span>
              <span className="list-title">{exp.notes || '—'}</span>
              <span className="expense-date">
                {new Date(exp.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
              </span>
              <span className="list-amount">{formatCurrency(exp.amount)}</span>
              <button className="btn btn-danger btn-small" onClick={() => deleteExpense(exp.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
