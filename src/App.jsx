import React, { useState, useEffect } from 'react';
import MetricCard from './components/MetricCard';
import ChartContainer from './components/ChartContainer';
import DataTable from './components/DataTable';
import LoadingDashboard from './components/LoadingDashboard';
import ErrorBoundary from './components/ErrorBoundary';
import { generateMockData } from './utils/mockData.mjs';
import { MdOutlineDashboard, MdLightMode, MdDarkMode, MdEmojiEvents, MdTrackChanges, MdPaid, MdMonetizationOn } from 'react-icons/md';
import { FaRupeeSign, FaFileCsv, FaFilePdf } from 'react-icons/fa';
import { IndianRupee, Users, CheckCircle, LineChart } from 'lucide-react';
import './assets/styles.css';

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') === 'true' ||
           (!localStorage.getItem('darkMode') && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        await new Promise(resolve => setTimeout(resolve, 1500));
        const mockData = generateMockData();
        setData(mockData);
      } catch (err) {
        console.error('Data loading error:', err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('darkMode', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('darkMode', 'false');
    }
  }, [isDarkMode]);

  useEffect(() => {
    if (!data) return;

    const interval = setInterval(() => {
      try {
        setData(generateMockData());
      } catch (err) {
        console.error('Auto-refresh error:', err);
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [data]);

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 max-w-md w-full text-center">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Loading Error</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return <LoadingDashboard />;
  }

  return (
    <div className="min-h-screen bg-lightbg dark:bg-darkbg transition-colors duration-300">
      <div className="p-6 animate-fade-in">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
              <MdOutlineDashboard className="text-primary-600 dark:text-primary-400 text-4xl" /> ADmyBRAND Analytics
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Real-time marketing insights and performance metrics
            </p>
          </div>
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            title={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
          >
            <span className="text-lg">
              {isDarkMode ? (
                <MdLightMode className="text-warning" />
              ) : (
                <MdDarkMode className="text-primary-700" />
              )}
            </span>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {isDarkMode ? 'Light' : 'Dark'}
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard 
            title="Total Revenue" 
            value={data?.metrics?.revenue?.value} 
            change={data?.metrics?.revenue?.change} 
            icon={<IndianRupee />}
            isCurrency={true}
          />
          <MetricCard 
            title="Active Users" 
            value={data?.metrics?.users?.value} 
            change={data?.metrics?.users?.change} 
            icon={<Users />}
          />
          <MetricCard 
            title="Conversions" 
            value={data?.metrics?.conversions?.value} 
            change={data?.metrics?.conversions?.change} 
            icon={<CheckCircle />}
          />
          <MetricCard 
            title="Growth Rate" 
            value={`${data?.metrics?.growth?.value}%`} 
            change={data?.metrics?.growth?.change} 
            icon={<LineChart />}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <ChartContainer 
            type="line" 
            data={data?.chartData?.line} 
            title="Revenue Trend (6 Months)" 
          />
          <ChartContainer 
            type="bar" 
            data={data?.chartData?.bar} 
            title="Quarterly Conversions" 
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <ChartContainer 
            type="doughnut" 
            data={data?.chartData?.pie} 
            title="Traffic Sources Distribution" 
            className="h-80"
          />
          
          <div className="lg:col-span-2 bg-lightcard dark:bg-darkcard p-6 rounded-lg shadow-md border border-lightborder dark:border-darkborder">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <MdEmojiEvents className="text-warning text-2xl" /> 📊 Key Performance Insights
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-primary-50 dark:bg-primary-900/20 p-4 rounded-lg flex items-center gap-3">
                <MdEmojiEvents className="text-primary-700 dark:text-primary-300 text-3xl" />
                <div>
                  <span className="text-primary-700 dark:text-primary-300 font-medium">Best Campaign</span>
                  <span className="text-primary-800 dark:text-primary-200 font-bold block">Campaign 01</span>
                  <p className="text-primary-600 dark:text-primary-400 text-sm mt-1">Highest conversion rate</p>
                </div>
              </div>
              
              <div className="bg-secondary-50 dark:bg-secondary-900/20 p-4 rounded-lg flex items-center gap-3">
                <MdTrackChanges className="text-secondary-700 dark:text-secondary-300 text-3xl" />
                <div>
                  <span className="text-secondary-700 dark:text-secondary-300 font-medium">Avg. CTR</span>
                  <span className="text-secondary-800 dark:text-secondary-200 font-bold block">4.2%</span>
                  <p className="text-secondary-600 dark:text-secondary-400 text-sm mt-1">Click-through rate</p>
                </div>
              </div>
              
              <div className="bg-warning-50 dark:bg-warning-900/20 p-4 rounded-lg flex items-center gap-3">
                <FaRupeeSign className="text-warning-700 dark:text-warning-300 text-3xl" />
                <div>
                  <span className="text-warning-700 dark:text-warning-300 font-medium">Cost/Conv</span>
                  <span className="text-warning-800 dark:text-warning-200 font-bold block">₹12.50</span>
                  <p className="text-warning-600 dark:text-warning-400 text-sm mt-1">Average cost per conversion</p>
                </div>
              </div>
              
              <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg flex items-center gap-3">
                <FaRupeeSign className="text-purple-700 dark:text-purple-300 text-3xl" />
                <div>
                  <span className="text-purple-700 dark:text-purple-300 font-medium">ROAS</span>
                  <span className="text-purple-800 dark:text-purple-200 font-bold block">₹3.8x</span>
                  <p className="text-purple-600 dark:text-purple-400 text-sm mt-1">Return on ad spend</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <DataTable data={data?.tableData} />
      </div>
    </div>
  );
};

function App() {
  return (
    <ErrorBoundary>
      <Dashboard />
    </ErrorBoundary>
  );
}

export default App;