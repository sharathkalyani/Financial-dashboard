import { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [role, setRole] = useState('viewer');
  const [transactions, setTransactions] = useState([
    { id: 1, date: "2026-01-01", category: "Food", amount: 500, type: "Expense" },
    { id: 2, date: "2026-01-02", category: "Salary", amount: 5000, type: "Income" },
    { id: 3, date: "2026-01-05", category: "Travel", amount: 1200, type: "Expense" },
    { id: 4, date: "2026-01-10", category: "Shopping", amount: 300, type: "Expense" },
    { id: 5, date: "2026-01-15", category: "Entertainment", amount: 200, type: "Expense" },
    { id: 6, date: "2026-01-20", category: "Bills", amount: 800, type: "Expense" },
    { id: 7, date: "2026-01-25", category: "Freelance", amount: 1500, type: "Income" },
    { id: 8, date: "2026-02-01", category: "Food", amount: 450, type: "Expense" },
    { id: 9, date: "2026-02-03", category: "Salary", amount: 5000, type: "Income" },
    { id: 10, date: "2026-02-07", category: "Travel", amount: 900, type: "Expense" },
    { id: 11, date: "2026-02-12", category: "Shopping", amount: 250, type: "Expense" },
    { id: 12, date: "2026-02-18", category: "Entertainment", amount: 150, type: "Expense" },
    { id: 13, date: "2026-02-22", category: "Bills", amount: 750, type: "Expense" },
    { id: 14, date: "2026-02-28", category: "Investment", amount: 2000, type: "Income" },
    { id: 15, date: "2026-03-01", category: "Food", amount: 600, type: "Expense" },
    { id: 16, date: "2026-03-05", category: "Salary", amount: 5000, type: "Income" },
    { id: 17, date: "2026-03-10", category: "Travel", amount: 1100, type: "Expense" },
    { id: 18, date: "2026-03-15", category: "Shopping", amount: 400, type: "Expense" },
    { id: 19, date: "2026-03-20", category: "Entertainment", amount: 300, type: "Expense" },
    { id: 20, date: "2026-03-25", category: "Bills", amount: 900, type: "Expense" },
  ]);

  const addTransaction = (transaction) => {
    setTransactions([...transactions, { ...transaction, id: Date.now() }]);
  };

  const updateTransaction = (id, updatedTransaction) => {
    setTransactions(transactions.map(t => t.id === id ? { ...t, ...updatedTransaction } : t));
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  return (
    <AppContext.Provider value={{
      role,
      setRole,
      transactions,
      addTransaction,
      updateTransaction,
      deleteTransaction
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}