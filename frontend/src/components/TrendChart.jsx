import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Line } from 'react-chartjs-2';
import { useTransactions } from '../contexts/TransactionContext';

// Register Chart.js modules
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const TrendChart = () => {
  const { transactions } = useTransactions();

  // 1. Process data for the last 7 days
  const last7Days = [...Array(7)].map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return d.toISOString().split('T')[0];
  }).reverse();

  const incomeData = last7Days.map(date => {
    return transactions
      .filter(t => t.type === 'income' && t.createdAt.split('T')[0] === date)
      .reduce((acc, curr) => acc + curr.amount, 0);
  });

  const expenseData = last7Days.map(date => {
    return transactions
      .filter(t => t.type === 'expense' && t.createdAt.split('T')[0] === date)
      .reduce((acc, curr) => acc + curr.amount, 0);
  });

  // 2. Chart Configuration
  const data = {
    labels: last7Days.map(date => new Date(date).toLocaleDateString('en-IN', { weekday: 'short' })),
    datasets: [
      {
        label: 'Income',
        data: incomeData,
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        fill: true,
        tension: 0.4, // Makes the line curvy
      },
      {
        label: 'Expenses',
        data: expenseData,
        borderColor: '#ef4444',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        fill: true,
        tension: 0.4,
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
      tooltip: {
        callbacks: {
          label: (context) => ` ₹${context.parsed.y.toLocaleString('en-IN')}`
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value) => '₹' + value.toLocaleString('en-IN')
        }
      }
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-[400px]">
      <h2 className="text-xl font-bold text-slate-900 mb-4">Cash Flow Trend</h2>
      <div className="h-[300px]">
        <Line data={data} options={options} />
      </div>
    </div>
  );
};

export default TrendChart;