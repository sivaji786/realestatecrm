import { useAuth } from '../contexts/AuthContext';
import { LogOut, LayoutDashboard, Map, Users } from 'lucide-react';

const SalesLayout = ({ children }) => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top Navbar */}
      <nav className="bg-blue-600 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center space-x-3">
              <span className="font-bold text-xl tracking-tight">Sales Portal</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-blue-100 font-medium">{user?.name}</span>
              <button 
                onClick={logout}
                className="p-2 rounded-full hover:bg-blue-700 transition-colors"
                title="Logout"
              >
                <LogOut size={20} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex-1 flex max-w-7xl mx-auto w-full">
        {/* Main Content */}
        <main className="flex-1 py-8 px-4 sm:px-6 lg:px-8">
          <header className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Welcome, {user?.name}</h1>
            <p className="mt-1 text-gray-500">Track your ventures and manage customers.</p>
          </header>
          
          {children || (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow">
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 bg-blue-100 rounded-md p-3">
                      <Map className="h-6 w-6 text-blue-600" />
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dt className="text-sm font-medium text-gray-500 truncate">Available Plots</dt>
                      <dd className="text-lg font-semibold text-gray-900">Browse Inventory</dd>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-50 px-5 py-3 border-t border-gray-100">
                  <a href="#" className="text-sm font-medium text-blue-600 hover:text-blue-900">View details</a>
                </div>
              </div>

              <div className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow">
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 bg-green-100 rounded-md p-3">
                      <Users className="h-6 w-6 text-green-600" />
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dt className="text-sm font-medium text-gray-500 truncate">My Customers</dt>
                      <dd className="text-lg font-semibold text-gray-900">Manage Leads</dd>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-50 px-5 py-3 border-t border-gray-100">
                  <a href="#" className="text-sm font-medium text-blue-600 hover:text-blue-900">View details</a>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default SalesLayout;
