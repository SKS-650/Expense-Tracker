// src/components/SummaryCards.jsx
function SummaryCards({ balance, income, expenses }) {
  const fmt = (n) => `₹${n.toLocaleString('en-IN')}`;

  return (
    <div className="summary-cards">
      <div className={`card balance ${balance >= 0 ? 'positive' : 'negative'}`}>
        <p className="card-label">Balance</p>
        <p className="card-value">{fmt(balance)}</p>
      </div>
      <div className="card income">
        <p className="card-label">📈 Income</p>
        <p className="card-value green">{fmt(income)}</p>
      </div>
      <div className="card expense">
        <p className="card-label">📉 Expenses</p>
        <p className="card-value red">{fmt(expenses)}</p>
      </div>
    </div>
  );
}

export default SummaryCards;