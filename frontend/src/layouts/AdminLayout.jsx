import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { LogOut, LayoutDashboard, Building, Users, CreditCard, ChevronRight } from 'lucide-react';

const AdminLayout = () => {
  const { user, logout } = useAuth();

  const navItems = [
    { to: '/admin', icon: LayoutDashboard, label: 'Dashboard', end: true },
    { to: '/admin/ventures', icon: Building, label: 'Ventures' },
    { to: '/admin/users', icon: Users, label: 'User Management' },
    { to: '/admin/transactions', icon: CreditCard, label: 'Transactions' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col shadow-2xl fixed h-full z-20">
        <div className="p-8">
          <div className="flex items-center space-x-3 mb-2">
            <div className="bg-blue-600 p-2 rounded-lg">
                <Building size={20} className="text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">RealEstate CRM</h1>
          </div>
          <div className="flex items-center space-x-2 mt-4 px-2 py-1 bg-slate-800/50 rounded-lg">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Admin Active</span>
          </div>
        </div>
        
        <nav className="flex-1 px-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `
                flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group
                ${isActive 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }
              `}
            >
              {({ isActive }) => (
                <>
                  <div className="flex items-center space-x-3">
                    <item.icon size={20} className={isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'} />
                    <span className="font-medium">{item.label}</span>
                  </div>
                  <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 mt-auto border-t border-slate-800">
          <div className="flex items-center p-3 mb-4 space-x-3 bg-slate-800/30 rounded-xl">
             <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold">
                 {user?.name?.charAt(0)}
             </div>
             <div className="flex-1 min-w-0">
                 <p className="text-sm font-bold truncate">{user?.name}</p>
                 <p className="text-[10px] text-slate-500 truncate">{user?.email}</p>
             </div>
          </div>
          <button 
            onClick={logout}
            className="flex items-center justify-center w-full space-x-2 px-4 py-3 bg-slate-800 hover:bg-red-900/30 hover:text-red-400 rounded-xl text-slate-400 transition-all duration-200 font-medium"
          >
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 ml-64 min-h-screen">
        <main className="p-10 max-w-7xl mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
