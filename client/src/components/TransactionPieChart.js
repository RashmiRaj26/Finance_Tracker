import React from 'react';
import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from 'recharts';

const COLORS = ['#4caf50', '#e53935'];

const TransactionPieChart = ({ transactions }) => {
  // Calculate total income and expense
  let income = 0, expense = 0;
  transactions.forEach(txn => {
    const amt = Number(txn.amount) || 0;
    if (txn.type === 'income') income += amt;
    else if (txn.type === 'expenditure' || txn.type === 'expense') expense += amt;
  });
  const data = [
    { name: 'Income', value: income },
    { name: 'Expense', value: expense }
  ];
  return (
    <div style={{ width: '100%', height: 260, background: '#fff', borderRadius: 12, boxShadow: '0 2px 12px #eee', marginBottom: 24, padding: 16 }}>
      <h4 style={{ textAlign: 'center', marginBottom: 12 }}>Income vs Expense</h4>
      <ResponsiveContainer width="100%" height={180}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={60} label>
            {data.map((entry, idx) => (
              <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TransactionPieChart;
