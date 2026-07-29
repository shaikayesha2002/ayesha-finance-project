import { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency } from '../utils/format';

const emptyForm = { name: '', amount: '' };

export default function Bills() {
  const { bills, addBill, updateBill, deleteBill } = useFinance();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (bill) => {
    setEditingId(bill.id);
    setForm({ name: bill.name, amount: bill.amount });
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.amount || Number(form.amount) <= 0) return;

    const payload = { name: form.name.trim(), amount: Number(form.amount) };
    if (editingId) {
      updateBill(editingId, payload);
    } else {
      addBill(payload);
    }
    closeForm();
  };

  return (
    <section className="card section-card">
      <div className="section-header">
        <h2>Bills</h2>
        <button className="btn btn-primary" onClick={openAddForm}>
          + Add Bill
        </button>
      </div>

      {showForm && (
        <form className="inline-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Bill name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            type="number"
            placeholder="Amount"
            value={form.amount}
            min="0"
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            required
          />
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {editingId ? 'Save Changes' : 'Add Bill'}
            </button>
            <button type="button" className="btn btn-ghost" onClick={closeForm}>
              Cancel
            </button>
          </div>
        </form>
      )}

      {bills.length === 0 ? (
        <p className="empty-state">No bills yet. Add your first recurring bill.</p>
      ) : (
        <ul className="list">
          {bills.map((bill) => (
            <li className="list-row" key={bill.id}>
              <span className="list-title">{bill.name}</span>
              <span className="list-amount">{formatCurrency(bill.amount)}</span>
              <span className="list-actions">
                <button className="btn btn-ghost btn-small" onClick={() => openEditForm(bill)}>
                  Edit
                </button>
                <button className="btn btn-danger btn-small" onClick={() => deleteBill(bill.id)}>
                  Delete
                </button>
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
