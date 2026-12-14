// src/components/AddTransactionForm.jsx
import { useState } from 'react';
import { useTransactions } from '../context/TransactionContext';

const CATEGORIES = {
  expense: ['Food & Dining 🍔', 'Housing 🏠', 'Transport 🚌', 'Entertainment 🎮', 'Health 💊', 'Other 📦'],
  income:  ['Salary 💼', 'Freelance 💻', 'Investment 📈', 'Gift 🎁', 'Other 💰'],
};

function AddTransactionForm() {
  const { dispatch } = useTransactions();

  const [form, setForm] = useState({
    description: '',
    amount: '',
    type: 'expense',
    category: CATEGORIES.expense[0],
  });
  const [error, setError] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => {
      const updated = { ...prev, [name]: value };
      // Reset category when type changes
      if (name === 'type') {
        updated.category = CATEGORIES[value][0];
      }
      return updated;
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.description.trim()) { setError('Please enter a description.'); return; }
    if (!form.amount || Number(form.amount) <= 0) { setError('Please enter a valid amount.'); return; }

    setError('');

    dispatch({
      type: 'ADD_TRANSACTION',
      payload: {
        id:          Date.now(),
        description: form.description.trim(),
        amount:      Number(form.amount),
        type:        form.type,
        category:    form.category,
        date:        new Date().toLocaleDateString('en-IN'),
      },
    });

    // Reset form
    setForm({ description: '', amount: '', type: 'expense', category: CATEGORIES.expense[0] });
  }

  return (
    <div className="form-card">
      <h2>Add Transaction</h2>
      {error && <p className="form-error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <label>Description</label>
          <input
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="e.g. Groceries"
          />
        </div>

        <div className="form-row">
          <label>Amount (₹)</label>
          <input
            name="amount"
            type="number"
            value={form.amount}
            onChange={handleChange}
            placeholder="0"
            min="0"
          />
        </div>

        <div className="form-row type-row">
          <label>
            <input type="radio" name="type" value="income"  checked={form.type === 'income'}  onChange={handleChange} />
            Income
          </label>
          <label>
            <input type="radio" name="type" value="expense" checked={form.type === 'expense'} onChange={handleChange} />
            Expense
          </label>
        </div>

        <div className="form-row">
          <label>Category</label>
          <select name="category" value={form.category} onChange={handleChange}>
            {CATEGORIES[form.type].map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <button type="submit" className="submit-btn">
          + Add Transaction
        </button>
      </form>
    </div>
  );
}

export default AddTransactionForm;