import React, { useRef, useEffect, useState } from 'react';
import Chart from 'chart.js/auto';
import { MdOutlineBarChart, MdShowChart, MdPieChart } from 'react-icons/md';

const ChartContainer = ({ type, data, title, className = 'h-96' }) => {
  const canvasRef = useRef(null);
  const chartInstanceRef = useRef(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!canvasRef.current || !data) return;

    try {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
      }

      const ctx = canvasRef.current.getContext('2d');

      const config = {
        type: type === 'pie' ? 'doughnut' : type,
        data: data,
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: {
            duration: 800, // General animation time
            easing: 'easeOutQuart' // Easing curve
          },
          plugins: {
            title: {
              display: true,
              text: title,
              font: { size: 16, weight: 'bold' },
              color: '#374151',
            },
            legend: {
              position: 'top',
              labels: {
                color: '#6b7280',
                usePointStyle: true,
                padding: 20,
              },
            },
          },
          ...(type !== 'doughnut' && type !== 'pie' && {
            scales: {
              y: {
                beginAtZero: true,
                ticks: {
                  color: '#6b7280',
                  callback: function(value) {
                    return typeof value === 'number' ? value.toLocaleString() : value;
                  },
                },
                grid: { color: '#e5e7eb' },
              },
              x: {
                ticks: { color: '#6b7280' },
                grid: { color: '#e5e7eb' },
              },
            },
          }),
        },
      };

      const chart = new Chart(ctx, config);
      chartInstanceRef.current = chart;
      setError(null);
    } catch (err) {
      console.error('Chart creation error:', err);
      setError(`Failed to create chart: ${err.message}`);
    }

    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
        chartInstanceRef.current = null;
      }
    };
  }, [data, type, title]);

  if (error) {
    return (
      <div className={`bg-lightcard dark:bg-darkcard p-6 rounded-lg shadow-md border border-lightborder dark:border-darkborder ${className} flex items-center justify-center`}>
        <div className="text-center">
          <div className="text-danger text-4xl mb-3">📊</div>
          <h3 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Chart Error</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-lightcard dark:bg-darkcard p-6 rounded-lg shadow-md border border-lightborder dark:border-darkborder ${className} animate-fade-in`}>
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
};

export default ChartContainer;