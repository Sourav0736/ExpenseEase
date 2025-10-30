import React, { useEffect, useState } from "react";
import API from "../api";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await API.get("/expenses", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setExpenses(res.data);
        const totalAmt = res.data.reduce((acc, exp) => acc + exp.amount, 0);
        setTotal(totalAmt);
      } catch (err) {
        console.error(err);
      }
    };
    fetchExpenses();
  }, []);

  const categoryData = Object.values(
    expenses.reduce((acc, exp) => {
      acc[exp.category] = acc[exp.category] || { name: exp.category, value: 0 };
      acc[exp.category].value += exp.amount;
      return acc;
    }, {})
  );

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#B28DFF"];

  return (
    <div className="container mt-4">
      <h3 className="text-center mb-3">Expense Dashboard</h3>
      <h5 className="text-center mb-4">Total Spent: ₹{total}</h5>

      <div className="d-flex justify-content-center mb-4">
        <PieChart width={400} height={300}>
          <Pie
            data={categoryData}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={120}
            fill="#8884d8"
            dataKey="value"
          >
            {categoryData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </div>

      <h5>Recent Expenses</h5>
      <table className="table table-striped table-bordered">
        <thead className="table-dark">
          <tr>
            <th>Title</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {expenses.slice(-5).reverse().map((exp) => (
            <tr key={exp._id}>
              <td>{exp.title}</td>
              <td>₹{exp.amount}</td>
              <td>{exp.category}</td>
              <td>{new Date(exp.date).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;
