import { Home, BarChart2, List } from "lucide-react";

export default function Sidebar({ activeSection, onSectionChange }) {
  return (
    <div className="w-64 bg-gradient-to-b from-gray-50 to-white border-r border-gray-200 h-full p-5 flex flex-col justify-between shadow-sm">
      
      <div>
        <div className="mb-8">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Finance</h2>
          <p className="text-xs text-gray-500 mt-1">Dashboard</p>
        </div>

        <div className="space-y-2">
          <button
            onClick={() => onSectionChange('dashboard')}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
              activeSection === 'dashboard'
                ? 'text-blue-600 font-semibold bg-blue-50'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Home size={18} /> Dashboard
          </button>

          <button
            onClick={() => onSectionChange('transactions')}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
              activeSection === 'transactions'
                ? 'text-blue-600 font-semibold bg-blue-50'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <List size={18} /> Transactions
          </button>

          <button
            onClick={() => onSectionChange('insights')}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
              activeSection === 'insights'
                ? 'text-blue-600 font-semibold bg-blue-50'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <BarChart2 size={18} /> Insights
          </button>
        </div>
      </div>

      <div className="text-xs text-gray-400 pt-4 border-t border-gray-200">
        © 2026 Finance Dashboard v1.0
      </div>
    </div>
  );
}