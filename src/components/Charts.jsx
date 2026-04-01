import {
  LineChart, Line, XAxis, YAxis, Tooltip,
  PieChart, Pie, Cell, ResponsiveContainer
} from "recharts";
import { useApp } from '../contexts/AppContext';
import { useMemo } from 'react';

export default function Charts() {
  const { transactions } = useApp();

  const lineData = useMemo(() => {
    const monthlyData = {};
    transactions.forEach(t => {
      const month = t.date.substring(0, 7); // YYYY-MM
      if (!monthlyData[month]) {
        monthlyData[month] = { income: 0, expense: 0 };
      }
      if (t.type === 'Income') {
        monthlyData[month].income += t.amount;
      } else {
        monthlyData[month].expense += t.amount;
      }
    });

    return Object.keys(monthlyData).sort().map(month => ({
      name: month,
      value: monthlyData[month].income - monthlyData[month].expense
    }));
  }, [transactions]);

  const pieData = useMemo(() => {
    const categoryTotals = {};
    transactions.filter(t => t.type === 'Expense').forEach(t => {
      categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
    });

    return Object.keys(categoryTotals).map(category => ({
      name: category,
      value: categoryTotals[category]
    }));
  }, [transactions]);

  return (
    <div className="grid grid-cols-2 gap-5">
      
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h3 className="font-bold text-gray-900 mb-4">Balance Trend</h3>
        {lineData.length > 0 ? (
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={lineData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line dataKey="value" stroke="#6366f1" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-64 flex items-center justify-center text-gray-400">No data available</div>
        )}
      </div>

      <div className="bg-white p-6 rounded-xl shadow-md">
        <h3 className="font-bold text-gray-900 mb-4">Spending Breakdown</h3>
        {pieData.length > 0 ? (
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} dataKey="value" outerRadius={90} label>
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={['#6366f1', '#22c55e', '#f97316', '#8b5cf6', '#ef4444', '#06b6d4'][index % 6]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-64 flex items-center justify-center text-gray-400">No expense data available</div>
        )}
      </div>
    </div>
  );
}