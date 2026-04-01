import { useApp } from '../contexts/AppContext';
import { Shield } from 'lucide-react';

export default function Header() {
  const { role, setRole } = useApp();

  return (
    <div className="flex justify-between items-center mb-8 pb-4 border-b border-gray-200">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Finance Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Manage and track your financial activity</p>
      </div>

      <div className="flex items-center gap-2">
        <Shield size={18} className="text-gray-500" />
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="border border-gray-300 px-4 py-2 rounded-lg shadow-sm hover:border-blue-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all font-medium"
        >
          <option value="viewer">👁️ Viewer</option>
          <option value="admin">👤 Admin</option>
        </select>
      </div>
    </div>
  );
}