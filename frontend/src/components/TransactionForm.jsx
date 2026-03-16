import { useState } from 'react';
import { PlusCircle, Tag, ListFilter } from 'lucide-react'; // Remove DollarSign import
import { useTransactions } from '../contexts/TransactionContext';

const TransactionForm = () => {
  const { addTransaction } = useTransactions();
  const [type, setType] = useState('expense');
  const [formData, setFormData] = useState({ title: '', amount: '', category: 'Food' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.amount || !formData.title) return;
    
    await addTransaction({ ...formData, amount: Number(formData.amount), type });
    setFormData({ title: '', amount: '', category: 'Food' });
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
      <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
        <PlusCircle size={20} className="text-emerald-600" />
        Add Transaction
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Type Toggle */}
        <div className="flex p-1 bg-slate-100 rounded-xl mb-4">
          <button
            type="button"
            onClick={() => setType('expense')}
            className={`flex-1 py-2 text-sm font-bold rounded-lg transition ${type === 'expense' ? 'bg-white text-red-600 shadow-sm' : 'text-slate-500'}`}
          >
            Expense
          </button>
          <button
            type="button"
            onClick={() => setType('income')}
            className={`flex-1 py-2 text-sm font-bold rounded-lg transition ${type === 'income' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500'}`}
          >
            Income
          </button>
        </div>

        {/* Title Input */}
        <div className="relative">
          <Tag className="absolute left-3 top-3 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="What was this for?"
            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          />
        </div>

        {/* Amount Input - RUPEE FIX HERE */}
        <div className="relative">
          {/* We replace the icon with a stylized Rupee text symbol */}
          <span className="absolute left-4 top-[14px] text-lg font-bold text-slate-400">₹</span>
          <input
            type="number"
            placeholder="0.00"
            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
          />
        </div>

        {/* Category Select */}
        <div className="relative">
          <ListFilter className="absolute left-3 top-3 text-slate-400" size={18} />
          <select
            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 appearance-none"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          >
            <option value="Food">Food & Drinks</option>
            <option value="Travel">Travel</option>
            <option value="Rent">Rent/Bills</option>
            <option value="Salary">Salary</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Misc">Miscellaneous</option>
          </select>
        </div>

        <button
          type="submit"
          className={`w-full py-3 rounded-xl font-bold text-white transition shadow-lg ${type === 'expense' ? 'bg-red-500 hover:bg-red-600' : 'bg-emerald-600 hover:bg-emerald-700'}`}
        >
          Add {type.charAt(0).toUpperCase() + type.slice(1)}
        </button>
      </form>
    </div>
  );
};

export default TransactionForm;