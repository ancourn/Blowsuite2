import React, { useState } from 'react';
import Header from '../Common/Header';
import { Save, Share, Download, Printer as Print, Undo, Redo, Plus, Minus, BarChart3, PieChart, LineChart, Filter, SortAsc as Sort, FunctionSquare as Function, Percent, Calculator } from 'lucide-react';

const SheetsApp: React.FC = () => {
  const [selectedCell, setSelectedCell] = useState<string>('A1');
  const [cellValue, setCellValue] = useState('');
  const [sheetName, setSheetName] = useState('Budget Analysis 2024');

  // Generate column labels (A, B, C, ...)
  const getColumnLabel = (index: number): string => {
    let label = '';
    while (index >= 0) {
      label = String.fromCharCode(65 + (index % 26)) + label;
      index = Math.floor(index / 26) - 1;
    }
    return label;
  };

  const columns = Array.from({ length: 20 }, (_, i) => getColumnLabel(i));
  const rows = Array.from({ length: 50 }, (_, i) => i + 1);

  // Sample data
  const sampleData: Record<string, string> = {
    'A1': 'Quarter',
    'B1': 'Revenue',
    'C1': 'Expenses',
    'D1': 'Profit',
    'E1': 'Growth %',
    'A2': 'Q1 2024',
    'B2': '125000',
    'C2': '85000',
    'D2': '40000',
    'E2': '12.5%',
    'A3': 'Q2 2024',
    'B3': '138000',
    'C3': '92000',
    'D3': '46000',
    'E3': '15.0%',
    'A4': 'Q3 2024',
    'B4': '152000',
    'C4': '98000',
    'D4': '54000',
    'E4': '17.4%',
    'A5': 'Q4 2024',
    'B5': '168000',
    'C5': '105000',
    'D5': '63000',
    'E5': '16.7%',
  };

  const getCellValue = (col: string, row: number): string => {
    const cellId = `${col}${row}`;
    return sampleData[cellId] || '';
  };

  const formatCurrency = (value: string): string => {
    const num = parseFloat(value);
    return num ? `$${num.toLocaleString()}` : value;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Sheet Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <input
                type="text"
                value={sheetName}
                onChange={(e) => setSheetName(e.target.value)}
                className="text-lg font-medium text-gray-900 bg-transparent border-none outline-none focus:bg-white focus:shadow-sm focus:border focus:border-gray-300 rounded px-2 py-1"
              />
              <span className="text-sm text-gray-500">Auto-saved 1 minute ago</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <button className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:bg-gray-100 rounded">
                <Share className="w-4 h-4" />
                <span>Share</span>
              </button>
              <button className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:bg-gray-100 rounded">
                <Download className="w-4 h-4" />
                <span>Download</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-4 py-2">
          <div className="flex items-center space-x-4">
            {/* Basic Operations */}
            <div className="flex items-center space-x-1 border-r border-gray-200 pr-4">
              <button className="p-2 hover:bg-gray-100 rounded" title="Undo">
                <Undo className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded" title="Redo">
                <Redo className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded" title="Save">
                <Save className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded" title="Print">
                <Print className="w-4 h-4 text-gray-600" />
              </button>
            </div>

            {/* Format */}
            <div className="flex items-center space-x-1 border-r border-gray-200 pr-4">
              <button className="p-2 hover:bg-gray-100 rounded" title="Percentage">
                <Percent className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded" title="Currency">
                <span className="text-gray-600 text-sm font-medium">$</span>
              </button>
              <button className="p-2 hover:bg-gray-100 rounded" title="Functions">
                <Function className="w-4 h-4 text-gray-600" />
              </button>
            </div>

            {/* Data Operations */}
            <div className="flex items-center space-x-1 border-r border-gray-200 pr-4">
              <button className="p-2 hover:bg-gray-100 rounded" title="Filter">
                <Filter className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded" title="Sort">
                <Sort className="w-4 h-4 text-gray-600" />
              </button>
            </div>

            {/* Charts */}
            <div className="flex items-center space-x-1">
              <button className="p-2 hover:bg-gray-100 rounded" title="Bar Chart">
                <BarChart3 className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded" title="Pie Chart">
                <PieChart className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded" title="Line Chart">
                <LineChart className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Formula Bar */}
      <div className="bg-white border-b border-gray-200 px-4 py-2">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Calculator className="w-4 h-4 text-gray-500" />
            <span className="font-mono text-sm bg-gray-100 px-2 py-1 rounded">{selectedCell}</span>
          </div>
          <input
            type="text"
            value={cellValue}
            onChange={(e) => setCellValue(e.target.value)}
            placeholder="Enter formula or value"
            className="flex-1 px-3 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Spreadsheet */}
      <div className="flex-1 overflow-auto">
        <div className="inline-block min-w-full">
          <table className="border-collapse">
            <thead>
              <tr>
                <th className="w-12 h-8 bg-gray-100 border border-gray-300 text-xs text-gray-600 font-medium"></th>
                {columns.map((col) => (
                  <th
                    key={col}
                    className="w-20 h-8 bg-gray-100 border border-gray-300 text-xs text-gray-600 font-medium"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row}>
                  <td className="w-12 h-8 bg-gray-100 border border-gray-300 text-xs text-gray-600 font-medium text-center">
                    {row}
                  </td>
                  {columns.map((col) => {
                    const cellId = `${col}${row}`;
                    const value = getCellValue(col, row);
                    const isSelected = selectedCell === cellId;
                    const isHeader = row === 1;
                    const isNumeric = !isNaN(parseFloat(value)) && value !== '';
                    
                    return (
                      <td
                        key={cellId}
                        className={`w-20 h-8 border border-gray-300 text-xs cursor-cell relative ${
                          isSelected ? 'ring-2 ring-blue-500 bg-blue-50' : 'hover:bg-gray-50'
                        } ${isHeader ? 'bg-blue-50 font-semibold text-gray-800' : ''}`}
                        onClick={() => setSelectedCell(cellId)}
                      >
                        <input
                          type="text"
                          value={value}
                          className={`w-full h-full px-2 bg-transparent border-none outline-none ${
                            isHeader ? 'font-semibold text-gray-800' : 'text-gray-900'
                          } ${isNumeric && !isHeader ? 'text-right' : 'text-left'}`}
                          onChange={() => {}}
                        />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Sheet Tabs */}
      <div className="bg-white border-t border-gray-200">
        <div className="px-4 py-2 flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <button className="p-1 hover:bg-gray-100 rounded">
              <Plus className="w-3 h-3 text-gray-600" />
            </button>
          </div>
          <div className="flex space-x-1">
            <button className="px-3 py-1 bg-blue-100 text-blue-600 text-sm rounded-t border-b-2 border-blue-500">
              Sheet1
            </button>
            <button className="px-3 py-1 text-gray-600 text-sm rounded-t hover:bg-gray-100">
              Sheet2
            </button>
            <button className="px-3 py-1 text-gray-600 text-sm rounded-t hover:bg-gray-100">
              Sheet3
            </button>
          </div>
        </div>
      </div>

      {/* Right Panel - Chart Preview */}
      <div className="fixed right-4 top-20 w-80 bg-white rounded-lg shadow-lg border border-gray-200 p-4">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Quick Chart</h3>
        <div className="bg-gray-50 rounded p-4 h-48 flex items-center justify-center">
          <div className="text-center text-gray-500">
            <BarChart3 className="w-8 h-8 mx-auto mb-2" />
            <p className="text-sm">Select data to create chart</p>
          </div>
        </div>
        <div className="mt-3 flex space-x-2">
          <button className="flex-1 px-3 py-2 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors">
            Create Chart
          </button>
          <button className="px-3 py-2 border border-gray-300 text-sm rounded hover:bg-gray-50 transition-colors">
            More
          </button>
        </div>
      </div>
    </div>
  );
};

export default SheetsApp;