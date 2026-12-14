// src/components/CategoryBreakdown.jsx
import { useTransactions } from '../context/TransactionContext';
import { useMemo } from 'react';

function CategoryBreakdown({ totalExpenses }) {
  const { state } = useTransactions();

  // Calculate spending per category
  const breakdown = useMemo(() => {
    const map = {};
    state.transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        map[t.category] = (map[t.category] || 0) + t.amount;
      });

    return Object.entries(map)
      .map(([category, amount]) => ({ category, amount }))
      .sort((a, b) => b.amount - a.amount); // highest first
  }, [state.transactions]);

  if (breakdown.length === 0) return null;

  const fmt = (n) => `₹${n.toLocaleString('en-IN')}`;

  return (
    <div className="breakdown-card">
      <h2>Spending by Category</h2>
      <div className="breakdown-list">
        {breakdown.map(({ category, amount }) => {
          const percent = totalExpenses > 0
            ? Math.round((amount / totalExpenses) * 100)
            : 0;

          return (
            <div key={category} className="breakdown-item">
              <div className="breakdown-header">
                <span>{category}</span>
                <span>{fmt(amount)} ({percent}%)</span>
              </div>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default CategoryBreakdown;