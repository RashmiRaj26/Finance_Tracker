import React from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';



// Expects data: [{date, balance}]
const TransactionGraph = ({ data }) => {
  return (
    <div style={{ width: '100%', height: 300, background: '#fff', borderRadius: 12, boxShadow: '0 2px 12px #eee', marginBottom: 32, padding: 16 }}>
      <h4 style={{ textAlign: 'center', marginBottom: 12 }}>Transactions Over Time</h4>
      <ResponsiveContainer width="100%" height={240}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="balance" stroke="#764ba2" strokeWidth={2} dot={false} name="Balance" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TransactionGraph;
