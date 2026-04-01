import { useApp } from '../contexts/AppContext';
import { useMemo } from 'react';

function Card({ title, value, color }) {
  return (
    <div className={`p-6 rounded-xl text-white shadow-md hover:shadow-lg transition-shadow ${color}`}>
      <p className="text-sm opacity-90 font-medium">{title}</p>
      <h2 className="text-3xl font-bold mt-3">{value}</h2>
    </div>
  );
}

export default function Cards() {
  const { transactions } = useApp();

  const summary = useMemo(() => {
    const totalIncome = transactions
      .filter(t => t.type === 'Income')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = transactions
      .filter(t => t.type === 'Expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const balance = totalIncome - totalExpenses;

    return {
      balance: balance,
      income: totalIncome,
      expenses: totalExpenses
    };
  }, [transactions]);

  return (
    <div className="grid grid-cols-3 gap-5">
      <Card title="Balance" value={`₹${summary.balance.toLocaleString()}`} color="bg-gradient-to-r from-indigo-500 to-blue-500" />
      <Card title="Income" value={`₹${summary.income.toLocaleString()}`} color="bg-gradient-to-r from-green-500 to-emerald-500" />
      <Card title="Expenses" value={`₹${summary.expenses.toLocaleString()}`} color="bg-gradient-to-r from-red-500 to-pink-500" />
    </div>
  );
}

export { Card as SummaryCard };