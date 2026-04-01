import { useApp } from '../contexts/AppContext';
import { useMemo } from 'react';

export default function Insights() {
  const { transactions } = useApp();

  const insights = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'Expense');
    const incomes = transactions.filter(t => t.type === 'Income');

    const totalIncome = incomes.reduce((sum, t) => sum + t.amount, 0);
    const totalExpenses = expenses.reduce((sum, t) => sum + t.amount, 0);

    const categoryTotals = {};
    expenses.forEach(t => {
      categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
    });

    const highestSpendingCategory = Object.keys(categoryTotals).reduce((a, b) =>
      categoryTotals[a] > categoryTotals[b] ? a : b, '');

    const monthlyData = {};
    transactions.forEach(t => {
      const month = t.date.substring(0, 7);
      if (!monthlyData[month]) monthlyData[month] = { income: 0, expense: 0 };
      if (t.type === 'Income') monthlyData[month].income += t.amount;
      else monthlyData[month].expense += t.amount;
    });

    const months = Object.keys(monthlyData).sort();
    const latestMonth = months[months.length - 1];
    const previousMonth = months[months.length - 2];

    let growth = 0;
    if (previousMonth && latestMonth) {
      const prevBalance = monthlyData[previousMonth].income - monthlyData[previousMonth].expense;
      const currBalance = monthlyData[latestMonth].income - monthlyData[latestMonth].expense;
      growth = ((currBalance - prevBalance) / prevBalance * 100).toFixed(1);
    }

    const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome * 100).toFixed(1) : 0;

    return {
      highestSpending: highestSpendingCategory,
      highestAmount: categoryTotals[highestSpendingCategory] || 0,
      growth: growth,
      savingsRate: savingsRate
    };
  }, [transactions]);

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h3 className="text-xl font-bold text-gray-900 mb-4">Insights</h3>

      <div className="space-y-3">
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-900 font-medium">🔥 Highest Spending: <span className="font-bold">{insights.highestSpending}</span></p>
          <p className="text-red-700 text-sm">₹{insights.highestAmount}</p>
        </div>

        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-900 font-medium">📈 Monthly Growth</p>
          <p className="text-green-700 text-sm font-bold">{insights.growth}%</p>
        </div>

        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-blue-900 font-medium">💰 Savings Rate</p>
          <p className="text-blue-700 text-sm font-bold">{insights.savingsRate}%</p>
        </div>

        <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
          <p className="text-purple-900 font-medium">📊 Total Transactions</p>
          <p className="text-purple-700 text-sm font-bold">{transactions.length}</p>
        </div>

        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-yellow-900 font-medium">🎯 Net Balance</p>
          <p className="text-yellow-700 text-sm font-bold">₹{transactions.reduce((sum, t) => sum + (t.type === 'Income' ? t.amount : -t.amount), 0)}</p>
        </div>
      </div>
    </div>
  );
}