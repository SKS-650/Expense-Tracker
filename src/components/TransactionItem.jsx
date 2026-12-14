// src/components/TransactionItem.jsx
import { useTransactions } from '../context/TransactionContext';

function TransactionItem({ transaction }) {
  const { dispatch } = useTransactions();
  const { id, description, amount, type, category, date } = transaction;

  const sign = type === 'income' ? '+' : '-';
  const amountClass = type === 'income' ? 'amount-income' : 'amount-expense';
  const fmt = (n) => `₹${n.toLocaleString('en-IN')}`;

  return (
    <li className="transaction-item">
      <div className="transaction-info">
        <span className="transaction-desc">{description}</span>
        <span className="transaction-meta">{category} · {date}</span>
      </div>
      <span className={`transaction-amount ${amountClass}`}>
        {sign}{fmt(amount)}
      </span>
      <button
        className="delete-btn"
        onClick={() => dispatch({ type: 'DELETE_TRANSACTION', payload: id })}
        aria-label="Delete transaction"
      >
        🗑️
      </button>
    </li>
  );
}

export default TransactionItem;