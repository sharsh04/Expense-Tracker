import { Trash2, ShoppingBag, Plane, Home, Briefcase, PlusCircle, LayoutList } from 'lucide-react';
import { useTransactions } from '../contexts/TransactionContext';

const TransactionList = () => {
  const { transactions, deleteTransaction } = useTransactions();

  const categoryIcons = {
    Food: <ShoppingBag className="text-orange-500" size={18} />,
    Travel: <Plane className="text-blue-500" size={18} />,
    Rent: <Home className="text-purple-500" size={18} />,
    Salary: <Briefcase className="text-emerald-500" size={18} />,
    Misc: <PlusCircle className="text-slate-500" size={18} />
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
      <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
        <LayoutList size={20} className="text-emerald-600" />
        Recent Transactions
      </h2>
      
      <div className="space-y-4">
        {transactions.length === 0 ? (
          <p className="text-center text-slate-400 py-10">No transactions yet. Add one to get started!</p>
        ) : (
          transactions.map((item) => (
            <div key={item._id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:shadow-md transition duration-200">
              <div className="flex items-center space-x-4">
                <div className="bg-white p-2 rounded-lg shadow-sm">
                  {categoryIcons[item.category] || categoryIcons.Misc}
                </div>
                <div>
                  <p className="font-bold text-slate-900">{item.title}</p>
                  <p className="text-xs text-slate-500">{new Date(item.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <p className={`font-bold ${item.type === 'income' ? 'text-emerald-600' : 'text-red-600'}`}>
  {item.type === 'income' ? '+' : '-'}₹{item.amount.toLocaleString('en-IN')}
</p>
                <button 
                  className="text-slate-300 hover:text-red-500 transition"
                  onClick={() => deleteTransaction(item._id)}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TransactionList;