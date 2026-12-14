// src/App.jsx
import SummaryCards         from './components/SummaryCards';
import AddTransactionForm   from './components/AddTransactionForm';
import TransactionList      from './components/TransactionList';
import CategoryBreakdown    from './components/CategoryBreakdown';
import { useTransactions }  from './context/TransactionContext';
import { useMemo }          from 'react';
import './App.css';

function App() {
  const { state } = useTransactions();
  const { transactions } = state;

  // ── Derived values (calculated, not stored in state) ──
  const income = useMemo(
    () => transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0),
    [transactions]
  );

  const expenses = useMemo(
    () => transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0),
    [transactions]
  );

  const balance = income - expenses;

  return (
    <div className="app">
      <h1>💰 Expense Tracker</h1>

      <SummaryCards balance={balance} income={income} expenses={expenses} />

      <AddTransactionForm />

      <TransactionList />

      <CategoryBreakdown totalExpenses={expenses} />
    </div>
  );
}

export default App;