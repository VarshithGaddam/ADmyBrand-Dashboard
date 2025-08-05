import React, { useState, useMemo, useEffect } from 'react';
import Papa from 'papaparse';
import html2pdf from 'html2pdf.js';
import { MdSearch, MdArrowUpward, MdArrowDownward, MdVisibility, MdVisibilityOff } from 'react-icons/md';
import { FaFileCsv, FaFilePdf } from 'react-icons/fa';

const DataTable = ({ data = [] }) => {
  const [sortConfig, setSortConfig] = useState({ key: 'id', direction: 'asc' });
  const [filter, setFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const allColumns = useMemo(() => [
    { key: 'id', label: 'ID' },
    { key: 'campaign', label: 'Campaign' },
    { key: 'impressions', label: 'Impressions' },
    { key: 'clicks', label: 'Clicks' },
    { key: 'conversions', label: 'Conversions' },
    { key: 'revenue', label: 'Revenue' },
    { key: 'date', label: 'Date' }
  ], []);

  const [visibleColumns, setVisibleColumns] = useState(allColumns.map(col => col.key));
  const [showColumnDropdown, setShowColumnDropdown] = useState(false);

  const handleColumnToggle = (key) => {
    setVisibleColumns(prev =>
      prev.includes(key) ? prev.filter(col => col !== key) : [...prev, key]
    );
  };

  const sortedData = useMemo(() => {
    const sorted = [...data].sort((a, b) => {
      if (sortConfig.key) {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];
        if (sortConfig.direction === 'asc') {
          return aValue > bValue ? 1 : -1;
        }
        return aValue < bValue ? 1 : -1;
      }
      return 0;
    });
    return sorted;
  }, [data, sortConfig]);

  const filteredData = useMemo(() => {
    return sortedData.filter(item =>
      Object.values(item).some(val =>
        val && val.toString().toLowerCase().includes(filter.toLowerCase())
      )
    );
  }, [sortedData, filter]);

  const paginatedData = useMemo(() => {
    return filteredData.slice(
      (currentPage - 1) * itemsPerPage,
      currentPage * itemsPerPage
    );
  }, [filteredData, currentPage]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  const handleSort = (key) => {
    setSortConfig({
      key,
      direction: sortConfig.key === key && sortConfig.direction === 'asc' ? 'desc' : 'asc',
    });
  };

  const exportToCSV = () => {
    try {
      const csv = Papa.unparse(filteredData);
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', 'campaign_data.csv');
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('CSV export failed:', error);
      alert('Failed to export CSV file');
    }
  };

  const exportToPDF = () => {
    try {
      const element = document.getElementById('table-export');
      const opt = {
        margin: 1,
        filename: 'campaign_data.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'landscape' }
      };
      html2pdf().set(opt).from(element).save();
    } catch (error) {
      console.error('PDF export failed:', error);
      alert('Failed to export PDF file');
    }
  };

  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(1);
    }
  }, [totalPages, currentPage]);

  if (!data.length) {
    return (
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
        <div className="text-center py-8">
          <div className="text-gray-400 text-6xl mb-4">📊</div>
          <h3 className="text-lg font-semibold text-gray-600 dark:text-gray-300 mb-2">No Data Available</h3>
          <p className="text-gray-500 dark:text-gray-400">Data will appear here once it's loaded.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-lightcard dark:bg-darkcard rounded-lg shadow-md border border-lightborder dark:border-darkborder">
      <div className="p-6 border-b border-lightborder dark:border-darkborder">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Campaign Performance</h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
              {filteredData.length} of {data.length} campaigns
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search campaigns..."
                className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-lightcard dark:bg-darkcard text-gray-900 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-primary-500 focus:border-transparent w-full"
                value={filter}
                onChange={(e) => {
                  setFilter(e.target.value);
                  setCurrentPage(1);
                }}
              />
              <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 text-lg" />
            </div>
            <div className="flex gap-2">
              <div className="relative">
                <button
                  onClick={() => setShowColumnDropdown(!showColumnDropdown)}
                  className="px-4 py-2 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium transition-colors flex items-center gap-2 justify-center"
                >
                  <MdVisibility className="text-lg" /> Columns
                </button>
                {showColumnDropdown && (
                  <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg z-10 py-1 border border-gray-200 dark:border-gray-700">
                    {allColumns.map(col => (
                      <label key={col.key} className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={visibleColumns.includes(col.key)}
                          onChange={() => handleColumnToggle(col.key)}
                          className="form-checkbox h-4 w-4 text-primary-600 transition duration-150 ease-in-out dark:bg-gray-700 dark:border-gray-600 dark:checked:bg-primary-500 dark:checked:border-transparent"
                        />
                        <span className="ml-2">{col.label}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
              <button
                onClick={exportToCSV}
                className="px-4 py-2 bg-success hover:bg-green-700 text-white rounded-lg font-medium transition-colors duration-200 ease-in-out flex items-center gap-2 justify-center transform hover:scale-105"
                disabled={!filteredData.length}
              >
                <FaFileCsv className="text-lg" /> CSV
              </button>
              <button
                onClick={exportToPDF}
                className="px-4 py-2 bg-danger hover:bg-red-700 text-white rounded-lg font-medium transition-colors duration-200 ease-in-out flex items-center gap-2 justify-center transform hover:scale-105"
                disabled={!filteredData.length}
              >
                <FaFilePdf className="text-lg" /> PDF
              </button>
            </div>
          </div>
        </div>
      </div>

      <div id="table-export" className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-darkcard">
            <tr>
              {allColumns
                .filter(col => visibleColumns.includes(col.key))
                .map(({ key, label }) => (
                  <th
                    key={key}
                    onClick={() => handleSort(key)}
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                  >
                    <div className="flex items-center space-x-1">
                      <span>{label}</span>
                      {sortConfig.key === key && (
                        <span className="text-blue-500">
                          {sortConfig.direction === 'asc' ? <MdArrowUpward /> : <MdArrowDownward />}
                        </span>
                      )}
                    </div>
                  </th>
                ))}
            </tr>
          </thead>
          <tbody className="bg-lightcard dark:bg-darkcard divide-y divide-lightborder dark:divide-darkborder">
            {paginatedData.map((item) => (
              <tr key={item.id} className="hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 ease-in-out">
                {visibleColumns.includes('id') && (
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                    {item.id}
                  </td>
                )}
                {visibleColumns.includes('campaign') && (
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {item.campaign}
                  </td>
                )}
                {visibleColumns.includes('impressions') && (
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {item.impressions?.toLocaleString()}
                  </td>
                )}
                {visibleColumns.includes('clicks') && (
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {item.clicks?.toLocaleString()}
                  </td>
                )}
                {visibleColumns.includes('conversions') && (
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {item.conversions?.toLocaleString()}
                  </td>
                )}
                {visibleColumns.includes('revenue') && (
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600 dark:text-green-400">
                    ₹{item.revenue?.toLocaleString()}
                  </td>
                )}
                {visibleColumns.includes('date') && (
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {item.date}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage(Math.max(currentPage - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Previous
            </button>
            <span className="text-sm text-gray-700 dark:text-gray-300">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(Math.min(currentPage + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Next
            </button>
          </div>
          <div className="text-sm text-gray-700 dark:text-gray-300">
            Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredData.length)} of {filteredData.length} results
          </div>
        </div>
      )}
    </div>
  );
};

export default DataTable;