import React from 'react';

const TransactionList = ({ transactions, onDelete }) => {
  // Sort transactions by date ascending
  const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
  let balance = 0;
  const rows = sorted.map((txn, idx) => {
    const amt = Number(txn.amount) || 0;
    if (txn.type === 'income') balance += amt;
    else if (txn.type === 'expenditure' || txn.type === 'expense') balance -= amt;
    // Format date for table (YYYY-MM-DD)
    let dateStr = 'Unknown';
    if (txn.date) {
      const d = new Date(txn.date);
      dateStr = d.toISOString().slice(0, 10);
    }
    return { ...txn, balance: balance, dateStr };
  });
  return (
    <div className="transaction-list" style={{ background: '#fff', borderRadius: 12, boxShadow: '0 2px 12px #eee', padding: 16 }}>
      <h4 style={{ textAlign: 'center', marginBottom: 12 }}>All Transactions</h4>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f5ebff' }}>
              <th style={{ padding: 8 }}>Date</th>
              <th style={{ padding: 8 }}>Type</th>
              <th style={{ padding: 8 }}>Category</th>
              <th style={{ padding: 8 }}>Amount</th>
              <th style={{ padding: 8 }}>Description</th>
              <th style={{ padding: 8 }}>Remaining Balance</th>
              <th style={{ padding: 8 }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr><td colSpan="6" style={{ textAlign: 'center', padding: 16 }}>No transactions found.</td></tr>
            ) : (
              rows.map((txn, idx) => (
                <tr key={idx}>
                  <td style={{ padding: 8 }}>{txn.dateStr}</td>
                  <td style={{ padding: 8 }}>{txn.type}</td>
                  <td style={{ padding: 8 }}>{txn.category}</td>
                  <td style={{ padding: 8, color: txn.type === 'income' ? 'green' : 'red', fontWeight: 600 }}>
                    {txn.amount}
                  </td>
                  <td style={{ padding: 8 }}>{txn.description}</td>
                  <td style={{ padding: 8, fontWeight: 600, color: txn.balance >= 0 ? 'green' : 'red' }}>{txn.balance}</td>
                  <td style={{ padding: 8 }}>
                    <button onClick={() => onDelete && onDelete(txn._id)} style={{ background: '#e53935', color: '#fff', border: 'none', borderRadius: 4, padding: '4px 10px', cursor: 'pointer', fontWeight: 600 }}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionList;
