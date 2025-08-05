import React from 'react';

const LoadingDashboard = () => (
  <div className="min-h-screen bg-lightbg dark:bg-darkbg p-6">
    <div className="max-w-7xl mx-auto">
      <div className="animate-pulse">
        <div className="flex justify-between items-center mb-8">
          <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-64"></div>
          <div className="h-10 w-10 bg-gray-300 dark:bg-gray-700 rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-lightcard dark:bg-darkcard p-6 rounded-lg shadow-md">
              <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/2 mb-2"></div>
              <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/4"></div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-lightcard dark:bg-darkcard p-6 rounded-lg shadow-md h-96">
              <div className="h-full bg-gray-300 dark:bg-gray-700 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default LoadingDashboard;