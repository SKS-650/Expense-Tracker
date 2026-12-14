// src/context/TransactionContext.jsx
import { createContext, useContext, useReducer, useEffect } from 'react';

// ── Reducer ────────────────────────────────────────────────
function transactionReducer(state, action) {
  switch (action.type) {

    case 'ADD_TRANSACTION':
      return {
        ...state,
        transactions: [action.payload, ...state.transactions], // newest first
      };

    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter(t => t.id !== action.payload),
      };

    case 'LOAD_TRANSACTIONS':
      return { ...state, transactions: action.payload };

    default:
      return state;
  }
}

// ── Initial State ──────────────────────────────────────────
const initialState = { transactions: [] };

// ── Context ────────────────────────────────────────────────
const TransactionContext = createContext(null);

// ── Provider ───────────────────────────────────────────────
export function TransactionProvider({ children }) {
  const [state, dispatch] = useReducer(transactionReducer, initialState);

  // Load from localStorage on first mount
  useEffect(() => {
    const saved = localStorage.getItem('transactions');
    if (saved) {
      dispatch({ type: 'LOAD_TRANSACTIONS', payload: JSON.parse(saved) });
    }
  }, []);

  // Save to localStorage whenever transactions change
  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(state.transactions));
  }, [state.transactions]);

  return (
    <TransactionContext.Provider value={{ state, dispatch }}>
      {children}
    </TransactionContext.Provider>
  );
}

// ── Custom Hook ────────────────────────────────────────────
export function useTransactions() {
  const context = useContext(TransactionContext);
  if (!context) throw new Error('useTransactions must be used within TransactionProvider');
  return context;
}