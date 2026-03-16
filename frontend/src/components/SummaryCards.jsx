import { ArrowUpCircle, ArrowDownCircle, Wallet } from 'lucide-react';
import { useTransactions } from '../contexts/TransactionContext';

const SummaryCards = () => {
  const { transactions } = useTransactions();

  // Calculate totals dynamically
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = totalIncome - totalExpenses;

  const cards = [
    { title: 'Total Balance', amount: `₹${balance.toLocaleString('en-IN')}`, icon: <Wallet className="text-emerald-600" size={24} />, bgColor: 'bg-emerald-50', textColor: 'text-emerald-600' },
    { title: 'Total Income', amount: `₹${totalIncome.toLocaleString('en-IN')}`, icon: <ArrowUpCircle className="text-blue-600" size={24} />, bgColor: 'bg-blue-50', textColor: 'text-blue-600' },
    { title: 'Total Expenses', amount: `₹${totalExpenses.toLocaleString('en-IN')}`, icon: <ArrowDownCircle className="text-red-600" size={24} />, bgColor: 'bg-red-50', textColor: 'text-red-600' }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {cards.map((card, index) => (
        <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className={`p-3 rounded-xl ${card.bgColor}`}>{card.icon}</div>
          <div>
            <p className="text-sm font-medium text-slate-500">{card.title}</p>
            <h3 className={`text-2xl font-bold ${card.textColor}`}>{card.amount}</h3>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;