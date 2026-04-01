import { useState, useMemo } from "react";
import { useApp } from '../contexts/AppContext';

export default function Transactions() {
  const { transactions, role, addTransaction, updateTransaction, deleteTransaction } = useApp();
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("date");
  const [sortOrder, setSortOrder] = useState("desc");
  const [filterType, setFilterType] = useState("all");
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    date: '',
    category: '',
    amount: '',
    type: 'Expense'
  });

  const filteredAndSorted = useMemo(() => {
    let filtered = transactions.filter(t => {
      const matchesSearch = t.category.toLowerCase().includes(search.toLowerCase()) ||
                           t.amount.toString().includes(search) ||
                           t.date.includes(search);
      const matchesType = filterType === "all" || t.type.toLowerCase() === filterType;
      return matchesSearch && matchesType;
    });

    filtered.sort((a, b) => {
      let aVal, bVal;
      switch (sortBy) {
        case "date":
          aVal = new Date(a.date);
          bVal = new Date(b.date);
          break;
        case "amount":
          aVal = a.amount;
          bVal = b.amount;
          break;
        case "category":
          aVal = a.category;
          bVal = b.category;
          break;
        default:
          return 0;
      }
      if (sortOrder === "asc") {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });

    return filtered;
  }, [transactions, search, sortBy, sortOrder, filterType]);

  const handleNewest = () => {
    setSortBy("date");
    setSortOrder("desc");
  };

  const handleOldest = () => {
    setSortBy("date");
    setSortOrder("asc");
  };

  const handleAdd = () => {
    if (formData.date && formData.category && formData.amount) {
      addTransaction({
        date: formData.date,
        category: formData.category,
        amount: parseFloat(formData.amount),
        type: formData.type
      });
      setFormData({ date: '', category: '', amount: '', type: 'Expense' });
      setShowAddForm(false);
    }
  };

  const handleEdit = (transaction) => {
    setEditingId(transaction.id);
    setFormData({
      date: transaction.date,
      category: transaction.category,
      amount: transaction.amount.toString(),
      type: transaction.type
    });
  };

  const handleUpdate = () => {
    if (formData.date && formData.category && formData.amount) {
      updateTransaction(editingId, {
        date: formData.date,
        category: formData.category,
        amount: parseFloat(formData.amount),
        type: formData.type
      });
      setEditingId(null);
      setFormData({ date: '', category: '', amount: '', type: 'Expense' });
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      deleteTransaction(id);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md mt-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-gray-900">Transactions</h3>
        {role === 'admin' && (
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            {showAddForm ? '✕ Cancel' : '+ Add Transaction'}
          </button>
        )}
      </div>

      {showAddForm && role === 'admin' && (
        <div className="mb-4 p-5 border border-blue-200 rounded-lg bg-blue-50">
          <h4 className="font-semibold text-gray-900 mb-4">Add New Transaction</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="date"
              placeholder="Date"
              value={formData.date}
              onChange={(e) => setFormData({...formData, date: e.target.value})}
              className="border border-gray-300 p-2 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
            <input
              placeholder="Category"
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
              className="border border-gray-300 p-2 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
            <input
              type="number"
              placeholder="Amount"
              value={formData.amount}
              onChange={(e) => setFormData({...formData, amount: e.target.value})}
              className="border border-gray-300 p-2 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
            <select
              value={formData.type}
              onChange={(e) => setFormData({...formData, type: e.target.value})}
              className="border border-gray-300 p-2 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            >
              <option value="Expense">Expense</option>
              <option value="Income">Income</option>
            </select>
          </div>
          <button
            onClick={handleAdd}
            className="mt-4 bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition-colors font-medium"
          >
            Add Transaction
          </button>
        </div>
      )}

      {editingId && role === 'admin' && (
        <div className="mb-4 p-5 border border-amber-200 rounded-lg bg-amber-50">
          <h4 className="font-semibold text-gray-900 mb-4">Edit Transaction</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({...formData, date: e.target.value})}
              className="border border-gray-300 p-2 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
            <input
              placeholder="Category"
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
              className="border border-gray-300 p-2 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
            <input
              type="number"
              value={formData.amount}
              onChange={(e) => setFormData({...formData, amount: e.target.value})}
              className="border border-gray-300 p-2 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
            <select
              value={formData.type}
              onChange={(e) => setFormData({...formData, type: e.target.value})}
              className="border border-gray-300 p-2 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            >
              <option value="Expense">Expense</option>
              <option value="Income">Income</option>
            </select>
          </div>
          <div className="mt-4 flex gap-2">
            <button
              onClick={handleUpdate}
              className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition-colors font-medium"
            >
              Update
            </button>
            <button
              onClick={() => setEditingId(null)}
              className="bg-gray-400 text-white px-6 py-2 rounded-lg hover:bg-gray-500 transition-colors font-medium"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-3 mb-6">
        <input
          className="border border-gray-300 px-4 py-2 rounded-lg flex-1 min-w-48 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          placeholder="Search by category, amount, or date..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border border-gray-300 px-4 py-2 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="all">All Types</option>
          <option value="income">💰 Income</option>
          <option value="expense">📊 Expense</option>
        </select>

        <select
          className="border border-gray-300 px-4 py-2 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="date">Sort by Date</option>
          <option value="amount">Sort by Amount</option>
          <option value="category">Sort by Category</option>
        </select>

        <button
          className="border border-gray-300 px-4 py-2 rounded-lg bg-white hover:bg-gray-100 transition-colors font-medium"
          onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
        >
          {sortOrder === "asc" ? "↑ Asc" : "↓ Desc"}
        </button>

        <button
          className="border border-blue-300 px-4 py-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 transition-colors font-medium"
          onClick={handleNewest}
        >
          📅 Newest
        </button>

        <button
          className="border border-green-300 px-4 py-2 rounded-lg bg-green-50 hover:bg-green-100 text-green-700 transition-colors font-medium"
          onClick={handleOldest}
        >
          📅 Oldest
        </button>
      </div>

      {filteredAndSorted.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No transactions found</p>
          <p className="text-gray-400 text-sm mt-1">Try adjusting your filters or add a new transaction</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-gray-600 border-b border-gray-200 bg-gray-50">
                <th className="px-4 py-3 font-semibold">Date</th>
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold">Amount</th>
                <th className="px-4 py-3 font-semibold">Type</th>
                {role === 'admin' && <th className="px-4 py-3 font-semibold">Actions</th>}
              </tr>
            </thead>

            <tbody>
              {filteredAndSorted.map((t) => (
                <tr key={t.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-gray-700">{t.date}</td>
                  <td className="px-4 py-3 text-gray-700">{t.category}</td>
                  <td className="px-4 py-3 font-semibold text-gray-800">₹{t.amount}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${t.type === "Income" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                      {t.type}
                    </span>
                  </td>
                  {role === 'admin' && (
                    <td className="px-4 py-3">
                      <button
                        onClick={() => handleEdit(t)}
                        className="text-blue-600 hover:text-blue-800 hover:underline mr-3 transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(t.id)}
                        className="text-red-600 hover:text-red-800 hover:underline transition-colors"
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export { Transactions as TransactionsTable };