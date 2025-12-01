import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
import { message, Modal, Form, Input, Select } from "antd";

import Layouts from "../components/Layout/Layouts";
import Loadspinner from "../components/Loadspinner";
import TransactionGraph from "../components/TransactionGraph";
import TransactionList from "../components/TransactionList";
import TransactionPieChart from "../components/TransactionPieChart";

const HomePage = () => {
  const [Loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [transactions, setTransactions] = useState([]);

  // Fetch all transactions for the user
  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const user = JSON.parse(localStorage.getItem("user"));
      const { data } = await axios.post("/transactions/get-transaction", {
        userid: user._id,
      });
      setTransactions(data || []);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      message.error("Failed to fetch transactions");
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  // Prepare data for the graph (running net balance over time)
  const graphData = useMemo(() => {
    const sorted = [...transactions].sort(
      (a, b) => new Date(a.date) - new Date(b.date)
    );
    let balance = 0;
    return sorted.map((txn) => {
      const amt = Number(txn.amount) || 0;
      if (txn.type === "income") balance += amt;
      else if (txn.type === "expenditure" || txn.type === "expense")
        balance -= amt;

      let dateStr = "Unknown";
      if (txn.date) {
        const d = new Date(txn.date);
        dateStr = d.toISOString().slice(0, 10);
      }
      return { date: dateStr, balance };
    });
  }, [transactions]);

  // Add transaction handler
  const handleSubmit = async (values) => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      setLoading(true);
      const payload = { ...values, userid: user._id };
      if (payload.date) payload.date = new Date(payload.date).toISOString();

      await axios.post("/transactions/add-transaction", payload);
      setLoading(false);
      message.success("Transaction added successfully");
      setShowModal(false);
      fetchTransactions();
    } catch (error) {
      setLoading(false);
      message.error("Failed to add transaction");
    }
  };

  // Delete transaction handler
  const handleDelete = async (id) => {
    try {
      setLoading(true);
      await axios.post("/transactions/delete-transaction", { id });
      setLoading(false);
      message.success("Transaction deleted");
      fetchTransactions();
    } catch (error) {
      setLoading(false);
      message.error("Failed to delete transaction");
    }
  };

  return (
    <Layouts>
      {Loading && <Loadspinner />}
      <div className="filters">
        <div>
          <button
            className="btn btn-primary"
            onClick={() => setShowModal(true)}
          >
           Click to Add new Transactions
          </button>
        </div>
      </div>

      <div
        className="dashboard-content"
        style={{
          maxWidth: 1100,
          margin: "32px auto 0 auto",
          padding: "0 12px",
          display: "flex",
          gap: 24,
        }}
      >
        <div style={{ flex: 2, minWidth: 0 }}>
          <TransactionGraph data={graphData} />
          <TransactionList transactions={transactions} onDelete={handleDelete} />
        </div>
        <div style={{ flex: 1, minWidth: 260, maxWidth: 340 }}>
          <TransactionPieChart transactions={transactions} />
        </div>
      </div>

      <Modal
        title="Add Your Transaction"
        open={showModal}
        onCancel={() => setShowModal(false)}
        footer={false}
      >
        <Form layout="vertical" onFinish={handleSubmit}>
          <Form.Item label="Amount" name="amount">
            <Input type="number" />
          </Form.Item>

          <Form.Item label="Type" name="type">
            <Select>
              <Select.Option value="income">Income</Select.Option>
              <Select.Option value="expenditure">Expense</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item label="Category" name="category">
            <Select>
              <Select.Option value="salary">Salary</Select.Option>
              <Select.Option value="project">Project</Select.Option>
              <Select.Option value="outings">Outings</Select.Option>
              <Select.Option value="food">Food</Select.Option>
              <Select.Option value="grocery">Grocery</Select.Option>
              <Select.Option value="home">Home Essentials</Select.Option>
              <Select.Option value="makeup">Makeup & Skincare</Select.Option>
              <Select.Option value="educational">Educational Expenses</Select.Option>
              <Select.Option value="bills">Bills & Recharge</Select.Option>
              <Select.Option value="clothes">Clothes</Select.Option>
              <Select.Option value="tip">Tip</Select.Option>
              <Select.Option value="medical">Medical</Select.Option>
              <Select.Option value="other">Others</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item label="Date" name="date">
            <Input type="date" />
          </Form.Item>

          <Form.Item label="Description" name="description">
            <Input type="text" />
          </Form.Item>

          <div className="d-flex justify-content-end">
            <button type="submit" className="btn btn-primary">
              SAVE
            </button>
          </div>
        </Form>
      </Modal>
    </Layouts>
  );
};

export default HomePage;
