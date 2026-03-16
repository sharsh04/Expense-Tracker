import { createContext, useState, useContext, useEffect } from 'react';
import API from '../api/axios';
import { useAuth } from './AuthContext';

const TransactionContext = createContext();

export const TransactionProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user, setUser } = useAuth();

  // 1. Fetch all transactions for the logged-in user
  const getTransactions = async () => {
    setLoading(true);
    try {
      const { data } = await API.get('/transactions');
      setTransactions(data);
    } catch (err) {
      console.error("Error fetching transactions:", err);
    } finally {
      setLoading(false);
    }
  };

  // 2. Add a new transaction (Income or Expense)
  const addTransaction = async (transactionData) => {
    try {
      const { data } = await API.post('/transactions', transactionData);
      // Add the new transaction to the top of the list immediately
      setTransactions((prev) => [data, ...prev]);
    } catch (err) {
      console.error("Error adding transaction:", err);
    }
  };

  // 3. Delete a transaction
  const deleteTransaction = async (id) => {
    try {
      await API.delete(`/transactions/${id}`);
      setTransactions((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      console.error("Error deleting transaction:", err);
    }
  };

  // 4. Update Monthly Budget (Feature #1)
  const updateBudget = async (amount) => {
    try {
      const { data } = await API.put('/auth/update-budget', { budget: amount });
      // Update the global user state in AuthContext so the UI reflects the new budget
      setUser(data); 
      return { success: true };
    } catch (err) {
      console.error("Error updating budget:", err);
      return { success: false, error: err.message };
    }
  };

  // Automatically fetch data whenever the user logs in
  useEffect(() => {
    if (user) {
      getTransactions();
    } else {
      setTransactions([]); // Clear data on logout
    }
  }, [user]);

  return (
    <TransactionContext.Provider 
      value={{ 
        transactions, 
        loading, 
        getTransactions, 
        addTransaction, 
        deleteTransaction,
        updateBudget 
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
};

// Custom hook for easy access
export const useTransactions = () => useContext(TransactionContext);