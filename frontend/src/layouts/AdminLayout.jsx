import { useAuth } from '../contexts/AuthContext';
import { LogOut, LayoutDashboard, Building, Users, CreditCard } from 'lucide-react';

const AdminLayout = ({ children }) => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col shadow-xl">
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-2xl font-bold tracking-tight text-blue-400">CRM Admin</h1>
          <p className="text-sm text-slate-400 mt-1">{user?.name}</p>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <a href="#" className="flex items-center space-x-3 px-4 py-3 bg-slate-800 rounded-lg text-white">
            <LayoutDashboard size={20} className="text-blue-400" />
            <span className="font-medium">Dashboard</span>
          </a>
          <a href="#" className="flex items-center space-x-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors">
            <Building size={20} className="text-slate-400" />
            <span>Ventures</span>
          </a>
          <a href="#" className="flex items-center space-x-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors">
            <Users size={20} className="text-slate-400" />
            <span>Sales Team</span>
          </a>
          <a href="#" className="flex items-center space-x-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors">
            <CreditCard size={20} className="text-slate-400" />
            <span>Transactions</span>
          </a>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button 
            onClick={logout}
            className="flex items-center justify-center w-full space-x-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 transition-colors"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="mb-8 flex justify-between items-center">
          <h2 className="text-3xl font-bold text-gray-800">Admin Dashboard</h2>
          <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-200">
            <span className="text-gray-500 text-sm">Role:</span> <span className="font-semibold text-blue-600">Administrator</span>
          </div>
        </header>
        
        {children || (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center h-48 hover:shadow-md transition-shadow">
               <Building className="w-12 h-12 text-blue-500 mb-3" />
               <h3 className="text-lg font-semibold text-gray-700">Manage Ventures</h3>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center h-48 hover:shadow-md transition-shadow">
               <Users className="w-12 h-12 text-green-500 mb-3" />
               <h3 className="text-lg font-semibold text-gray-700">Manage Users</h3>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center h-48 hover:shadow-md transition-shadow">
               <CreditCard className="w-12 h-12 text-purple-500 mb-3" />
               <h3 className="text-lg font-semibold text-gray-700">View All Transactions</h3>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminLayout;
