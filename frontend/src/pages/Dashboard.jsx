import SummaryCards from '../components/SummaryCards';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';
import SpendingChart from '../components/SpendingChart';
import BudgetTracker from '../components/BudgetTracker';
import TrendChart from '../components/TrendChart';

const Dashboard = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Top Section: Budget & Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <BudgetTracker />
        </div>
        <div className="lg:col-span-2">
          <SummaryCards />
        </div>
      </div>
      
      {/* Middle Section: Visuals & Inputs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <TrendChart />
        <SpendingChart />
      </div>

      {/* Bottom Section: Form & History */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <TransactionForm />
        </div>
        <div className="lg:col-span-2">
          <TransactionList />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;