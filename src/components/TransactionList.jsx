// src/components/TransactionList.jsx
import { useTransactions } from '../context/TransactionContext';
import TransactionItem from './TransactionItem';

function TransactionList() {
  const { state } = useTransactions();
  const { transactions } = state;

  if (transactions.length === 0) {
    return (
      <div className="list-card">
        <h2>Recent Transactions</h2>
        <p className="empty-msg">No transactions yet. Add one above! 👆</p>
      </div>
    );
  }

  return (
    <div className="list-card">
      <h2>Recent Transactions</h2>
      <ul className="transaction-list">
        {transactions.map(t => (
          <TransactionItem key={t.id} transaction={t} />
        ))}
      </ul>
    </div>
  );
}

export default TransactionList;