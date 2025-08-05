export const generateMockData = () => ({
  metrics: {
    revenue: { value: Math.floor(Math.random() * 50000) + 100000, change: (Math.random() * 30 - 15).toFixed(1) },
    users: { value: Math.floor(Math.random() * 5000) + 10000, change: (Math.random() * 20 - 10).toFixed(1) },
    conversions: { value: Math.floor(Math.random() * 200) + 700, change: (Math.random() * 25 - 12.5).toFixed(1) },
    growth: { value: (Math.random() * 30 + 5).toFixed(1), change: (Math.random() * 10 - 5).toFixed(1) },
  },
  chartData: {
    line: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [{
        label: 'Revenue (₹)',
        data: Array.from({ length: 6 }, () => Math.floor(Math.random() * 30000) + 30000),
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
        fill: true,
      }],
    },
    bar: {
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      datasets: [{
        label: 'Conversions',
        data: Array.from({ length: 4 }, () => Math.floor(Math.random() * 200) + 200),
        backgroundColor: '#10b981',
        borderColor: '#059669',
        borderWidth: 1,
      }],
    },
    pie: {
      labels: ['Social Media', 'Search Engine', 'Direct Traffic', 'Referral'],
      datasets: [{
        data: [35, 25, 20, 20],
        backgroundColor: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'],
        borderWidth: 2,
        borderColor: '#ffffff',
      }],
    },
  },
  tableData: Array.from({ length: 50 }, (_, i) => ({
    id: i + 1,
    campaign: `Campaign ${String(i + 1).padStart(2, '0')}`,
    impressions: Math.floor(Math.random() * 50000) + 10000,
    clicks: Math.floor(Math.random() * 2000) + 500,
    conversions: Math.floor(Math.random() * 150) + 50,
    revenue: Math.floor(Math.random() * 8000) + 2000,
    date: new Date(2025, Math.floor(Math.random() * 3), Math.floor(Math.random() * 28) + 1).toISOString().split('T')[0],
  })),
});