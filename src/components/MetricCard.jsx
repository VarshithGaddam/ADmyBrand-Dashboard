import React from 'react';

const MetricCard = React.memo(({ title, value, change, icon, isCurrency }) => {
  const numericChange = parseFloat(change);
  const isPositive = numericChange >= 0;

  const formattedValue = typeof value === 'number'
    ? isCurrency
      ? new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value)
      : value.toLocaleString()
    : value;

  return (
    <div className="bg-lightcard dark:bg-darkcard p-6 rounded-lg shadow-md transition-all duration-300 hover:shadow-lg hover:-translate-y-1 transform border border-lightborder dark:border-darkborder">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-gray-900 dark:text-gray-400 text-sm font-medium uppercase tracking-wider">{title}</h3>
        {icon && React.cloneElement(icon, { className: `text-primary-500 dark:text-primary-400 text-4xl ${icon.props.className || ''}` })}
      </div>
      <p className="text-gray-900 dark:text-white text-3xl font-bold mt-2">
        {formattedValue}
      </p>
      <div className={`flex items-center mt-2 text-sm ${isPositive ? 'text-success' : 'text-danger'}`}>
        <span className="mr-1">{isPositive ? '↗️' : '↘️'}</span>
        <span>{Math.abs(numericChange)}% from last period</span>
      </div>
    </div>
  );
});

export default MetricCard;