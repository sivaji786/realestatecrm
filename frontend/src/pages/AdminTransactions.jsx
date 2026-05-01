import { useState, useEffect } from 'react';
import api from '../services/api';
import { CreditCard, ArrowUpRight, ArrowDownLeft, Filter, Search, Download, CheckCircle } from 'lucide-react';

const AdminTransactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const [selectedTx, setSelectedTx] = useState(null);

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const response = await api.get('/admin/transactions');
      setTransactions(response.data.data);
    } catch (error) {
      console.error("Error fetching transactions", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredTransactions = transactions.filter(t => 
    t.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.plot_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.venture_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="flex justify-center py-10"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div></div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Financial Transactions</h1>
          <p className="text-gray-500">View and track all payments made across all ventures.</p>
        </div>
        <button className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-gray-50 transition-colors shadow-sm">
          <Download size={18} />
          <span>Export Report</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
            <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input 
                    type="text" 
                    placeholder="Search by customer, plot, or venture..."
                    className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                />
            </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Transaction Info</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {filteredTransactions.map((t) => (
                <tr key={t.id} onClick={() => setSelectedTx(t)} className="hover:bg-gray-50 transition-colors cursor-pointer">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="bg-green-100 p-2 rounded-lg mr-3">
                        <ArrowDownLeft className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-gray-900">{t.plot_number}</div>
                        <div className="text-xs text-gray-500">{t.venture_name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{t.customer_name}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-bold text-gray-900">₹{parseFloat(t.amount).toLocaleString('en-IN')}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                      ${t.status === 'Completed' ? 'bg-green-100 text-green-700' : ''}
                      ${t.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' : ''}
                      ${t.status === 'Failed' ? 'bg-red-100 text-red-700' : ''}
                    `}>
                      {t.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(t.transaction_date).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Transaction Details Modal */}
      {selectedTx && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
             <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <h3 className="text-xl font-bold text-gray-900">Transaction Receipt</h3>
                <button onClick={() => setSelectedTx(null)} className="text-gray-400 hover:text-gray-600">&times;</button>
             </div>
             <div className="p-6 space-y-6">
                <div className="text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-600 mb-4">
                        <CheckCircle size={32} />
                    </div>
                    <h4 className="text-3xl font-black text-gray-900">₹{parseFloat(selectedTx.amount).toLocaleString('en-IN')}</h4>
                    <p className="text-sm text-gray-500 mt-1">Payment {selectedTx.status}</p>
                </div>
                
                <div className="space-y-3 bg-gray-50 p-4 rounded-xl text-sm">
                    <div className="flex justify-between">
                        <span className="text-gray-500">Venture</span>
                        <span className="font-bold text-gray-900">{selectedTx.venture_name}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-500">Plot Number</span>
                        <span className="font-bold text-gray-900">{selectedTx.plot_number}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-500">Customer</span>
                        <span className="font-bold text-gray-900">{selectedTx.customer_name}</span>
                    </div>
                    <div className="flex justify-between pt-3 border-t border-gray-200">
                        <span className="text-gray-500">Date</span>
                        <span className="font-bold text-gray-900">{new Date(selectedTx.transaction_date).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-500">Transaction ID</span>
                        <span className="font-mono text-gray-900">TXN-{selectedTx.id.toString().padStart(6, '0')}</span>
                    </div>
                </div>

                <button 
                    onClick={() => window.print()}
                    className="w-full py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-colors"
                >
                    Download Receipt
                </button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminTransactions;
