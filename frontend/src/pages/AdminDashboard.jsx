import { useState, useEffect } from 'react';
import api from '../services/api';
import { Building, Users, CreditCard, ArrowUpRight, TrendingUp } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalVentures: 0,
    totalPlots: 0,
    soldPlots: 0,
    revenue: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/admin/ventures');
        const ventures = response.data.data;
        
        let totalPlots = 0;
        let soldPlots = 0;
        
        ventures.forEach(v => {
          totalPlots += parseInt(v.total_plots || 0);
          soldPlots += parseInt(v.sold_plots || 0);
        });

        // For now, revenue is just a dummy sum from transactions or plot prices
        // Let's fetch transactions to be more accurate if possible
        const transResponse = await api.get('/admin/transactions');
        const transactions = transResponse.data.data;
        const revenue = transactions.reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);

        setStats({
          totalVentures: ventures.length,
          totalPlots,
          soldPlots,
          revenue
        });
      } catch (error) {
        console.error("Error fetching dashboard stats", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) return <div className="flex justify-center items-center h-64"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div></div>;

  const statCards = [
    { title: 'Total Ventures', value: stats.totalVentures, icon: Building, color: 'text-blue-600', bg: 'bg-blue-50' },
    { title: 'Total Plots', value: stats.totalPlots, icon: LayoutDashboardIcon, color: 'text-purple-600', bg: 'bg-purple-50' },
    { title: 'Plots Sold', value: stats.soldPlots, icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
    { title: 'Total Revenue', value: `₹${stats.revenue.toLocaleString('en-IN')}`, icon: CreditCard, color: 'text-amber-600', bg: 'bg-amber-50' },
  ];

  function LayoutDashboardIcon(props) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect width="7" height="9" x="3" y="3" rx="1" />
        <rect width="7" height="5" x="14" y="3" rx="1" />
        <rect width="7" height="9" x="14" y="12" rx="1" />
        <rect width="7" height="5" x="3" y="16" rx="1" />
      </svg>
    )
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, index) => (
          <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`${card.bg} p-3 rounded-xl`}>
                <card.icon className={`w-6 h-6 ${card.color}`} />
              </div>
              <ArrowUpRight className="w-5 h-5 text-gray-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">{card.title}</p>
              <h3 className="text-2xl font-bold text-gray-900 mt-1">{card.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Inventory Overview</h3>
          <div className="relative pt-1">
            <div className="flex mb-2 items-center justify-between">
              <div>
                <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blue-600 bg-blue-200">
                  Sales Progress
                </span>
              </div>
              <div className="text-right">
                <span className="text-xs font-semibold inline-block text-blue-600">
                  {stats.totalPlots > 0 ? Math.round((stats.soldPlots / stats.totalPlots) * 100) : 0}%
                </span>
              </div>
            </div>
            <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-blue-200">
              <div
                style={{ width: `${stats.totalPlots > 0 ? (stats.soldPlots / stats.totalPlots) * 100 : 0}%` }}
                className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-blue-500 transition-all duration-500"
              ></div>
            </div>
          </div>
          <div className="flex justify-between text-sm text-gray-500">
            <span>{stats.soldPlots} Sold</span>
            <span>{stats.totalPlots - stats.soldPlots} Available</span>
          </div>
        </div>
        
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-6">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-4">
                <button className="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left group">
                    <Building className="w-6 h-6 text-blue-600 mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-semibold block">New Venture</span>
                </button>
                <button className="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left group">
                    <Users className="w-6 h-6 text-green-600 mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-semibold block">Add Staff</span>
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
