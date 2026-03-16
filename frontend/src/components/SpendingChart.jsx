import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';
import { useTransactions } from '../contexts/TransactionContext';

// Register Chart.js components
ChartJS.register(ArcElement, Tooltip, Legend);

const SpendingChart = () => {
  const { transactions } = useTransactions();

  // 1. Filter only expenses for the spending analysis
  const expenses = transactions.filter((t) => t.type === 'expense');

  // 2. Group expenses by category
  const categoryTotals = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  const categories = Object.keys(categoryTotals);
  const dataValues = Object.values(categoryTotals);

  // 3. Chart Configuration
  const data = {
    labels: categories,
    datasets: [
      {
        label: 'Spending',
        data: dataValues,
        backgroundColor: [
          '#10b981', // Emerald 500
          '#3b82f6', // Blue 500
          '#f59e0b', // Amber 500
          '#ef4444', // Red 500
          '#8b5cf6', // Violet 500
          '#64748b', // Slate 500
          '#ec4899', // Pink 500
        ],
        hoverOffset: 15, // Pops the slice out slightly on hover
        borderWidth: 2,
        borderColor: '#ffffff',
      },
    ],
  };

  const options = {
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 12,
            family: "'Inter', sans-serif",
            weight: '600'
          },
        },
      },
      tooltip: {
        backgroundColor: '#1e293b', // Slate 800
        padding: 12,
        bodyFont: { size: 14 },
        displayColors: false, // Removes the little color square in the tooltip
        callbacks: {
          // This creates the hover detail with Indian Currency (₹)
          label: (context) => {
            const label = context.label || '';
            const value = context.parsed || 0;
            // Format number to Indian style: ₹1,00,000
            const formattedValue = new Intl.NumberFormat('en-IN', {
              style: 'currency',
              currency: 'INR',
              maximumFractionDigits: 0,
            }).format(value);
            
            return ` Total ${label}: ${formattedValue}`;
          },
        },
      },
    },
    maintainAspectRatio: false,
    cutout: '0%', // Set to 50% if you want a Donut chart instead!
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col h-[450px]">
      <div className="mb-4">
        <h2 className="text-xl font-bold text-slate-900">Spending Analysis</h2>
        <p className="text-sm text-slate-500">Breakdown by category (₹)</p>
      </div>
      
      <div className="flex-grow relative">
        {expenses.length > 0 ? (
          <Pie data={data} options={options} />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 space-y-2">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center">
              📊
            </div>
            <p className="text-sm">No expense data to visualize</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SpendingChart;