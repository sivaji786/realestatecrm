import { useAuth } from '../contexts/AuthContext';
import { LogOut, Home, FileText } from 'lucide-react';

const CustomerLayout = ({ children }) => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <div className="flex-shrink-0 flex items-center">
                <span className="text-xl font-bold text-gray-800">MyRealEstate</span>
              </div>
            </div>
            <div className="flex items-center">
              <span className="text-gray-600 mr-4 font-medium">Hello, {user?.name}</span>
              <button
                onClick={logout}
                className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
              >
                <LogOut className="mr-2 -ml-0.5 h-4 w-4" />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
        {children || (
          <div className="space-y-6">
            <div className="bg-white shadow rounded-lg p-6 border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">My Dashboard</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Plots Card */}
                <div className="border border-gray-200 rounded-lg p-5 hover:border-blue-300 transition-colors">
                  <div className="flex items-center mb-4">
                    <div className="bg-blue-50 p-2 rounded-full">
                      <Home className="h-6 w-6 text-blue-600" />
                    </div>
                    <h3 className="ml-3 text-lg font-medium text-gray-900">My Plots</h3>
                  </div>
                  <p className="text-gray-500 text-sm mb-4">View details of the plots you have purchased or reserved.</p>
                  <button className="text-blue-600 text-sm font-medium hover:text-blue-800">View Plots &rarr;</button>
                </div>

                {/* Transactions Card */}
                <div className="border border-gray-200 rounded-lg p-5 hover:border-blue-300 transition-colors">
                  <div className="flex items-center mb-4">
                    <div className="bg-green-50 p-2 rounded-full">
                      <FileText className="h-6 w-6 text-green-600" />
                    </div>
                    <h3 className="ml-3 text-lg font-medium text-gray-900">My Transactions</h3>
                  </div>
                  <p className="text-gray-500 text-sm mb-4">View your payment history and outstanding dues.</p>
                  <button className="text-blue-600 text-sm font-medium hover:text-blue-800">View Transactions &rarr;</button>
                </div>

              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default CustomerLayout;
