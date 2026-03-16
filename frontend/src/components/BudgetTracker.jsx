import { useState } from 'react';
import { useTransactions } from '../contexts/TransactionContext';
import { useAuth } from '../contexts/AuthContext';
import API from '../api/axios';

const BudgetTracker = () => {
  const { transactions } = useTransactions();
  const { user, setUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [newBudget, setNewBudget] = useState(user?.monthlyBudget || 0);

  const totalExpenses = transactions
  .filter(t => {
    const transactionDate = new Date(t.createdAt);
    const now = new Date();
    
    // Only include if Month AND Year match the current date
    return (
      t.type === 'expense' &&
      transactionDate.getMonth() === now.getMonth() &&
      transactionDate.getFullYear() === now.getFullYear()
    );
  })
  .reduce((acc, t) => acc + t.amount, 0);

  const percentage = user?.monthlyBudget > 0 
    ? Math.min((totalExpenses / user.monthlyBudget) * 100, 100) 
    : 0;

  // Color logic for the progress bar
  const getBarColor = () => {
    if (percentage >= 90) return 'bg-red-500';
    if (percentage >= 75) return 'bg-amber-500';
    return 'bg-emerald-500';
  };

  const handleUpdateBudget = async () => {
    try {
      const { data } = await API.put('/auth/update-budget', { budget: newBudget });
      setUser(data); // Update global user state
      setIsEditing(false);
    } catch (err) {
      console.error("Failed to update budget");
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mb-8">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Monthly Budget</h2>
          <p className="text-sm text-slate-500">Limit: ₹{user?.monthlyBudget?.toLocaleString('en-IN')}</p>
        </div>
        
        {isEditing ? (
          <div className="flex gap-2">
            <input 
              type="number" 
              className="w-24 border rounded-lg px-2 py-1 text-sm outline-emerald-500"
              value={newBudget}
              onChange={(e) => setNewBudget(e.target.value)}
            />
            <button onClick={handleUpdateBudget} className="text-xs bg-emerald-600 text-white px-3 py-1 rounded-lg">Save</button>
          </div>
        ) : (
          <button onClick={() => setIsEditing(true)} className="text-xs text-emerald-600 font-bold hover:underline">Set Limit</button>
        )}
      </div>

      {/* Progress Bar Container */}
      <div className="w-full bg-slate-100 rounded-full h-4 overflow-hidden">
        <div 
          className={`h-full transition-all duration-500 ${getBarColor()}`} 
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      
      <div className="flex justify-between mt-2">
        <p className="text-xs text-slate-400">Spent: ₹{totalExpenses.toLocaleString('en-IN')}</p>
        <p className={`text-xs font-bold ${percentage >= 90 ? 'text-red-500' : 'text-slate-400'}`}>
          {percentage.toFixed(0)}% used
        </p>
      </div>
    </div>
  );
};

export default BudgetTracker;