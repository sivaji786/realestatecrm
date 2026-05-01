import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { ChevronLeft, CreditCard, User, Building, Clock, CheckCircle, AlertCircle, ArrowDownLeft, Plus } from 'lucide-react';

const AdminPlotDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showPayModal, setShowPayModal] = useState(false);
  const [payFormData, setPayFormData] = useState({ customer_id: '', amount: '', status: 'Completed' });

  useEffect(() => {
    fetchPlotDetails();
    fetchCustomers();
  }, [id]);

  const fetchPlotDetails = async () => {
    try {
      const response = await api.get(`/admin/plots/${id}`);
      setData(response.data.data);
      if (response.data.data.customer) {
          setPayFormData(prev => ({ ...prev, customer_id: response.data.data.customer.id }));
      }
    } catch (error) {
      console.error("Error fetching plot details", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCustomers = async () => {
    try {
      const response = await api.get('/admin/users');
      setCustomers(response.data.data.filter(u => u.role_id == '3'));
    } catch (error) {
      console.error("Error fetching customers", error);
    }
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/transactions', {
        plot_id: id,
        customer_id: payFormData.customer_id,
        amount: payFormData.amount,
        status: payFormData.status
      });
      setShowPayModal(false);
      setPayFormData({ ...payFormData, amount: '' });
      fetchPlotDetails();
    } catch (error) {
      alert("Failed to record transaction");
    }
  };

  if (loading) return <div className="flex justify-center py-10"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div></div>;
  if (!data) return <div className="p-10 text-center">Plot not found</div>;

  const { plot, customer, transactions } = data;
  const totalPaid = transactions.reduce((sum, tx) => tx.status === 'Completed' ? sum + parseFloat(tx.amount) : sum, 0);
  const balance = parseFloat(plot.price) - totalPaid;

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
          <ChevronLeft size={24} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{plot.plot_number}</h1>
          <p className="text-gray-500 text-sm">{plot.venture_name}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Plot Summary Card */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-start">
             <div className="space-y-4">
                <div className={`px-3 py-1 inline-flex text-xs font-bold rounded-full 
                    ${plot.status === 'Available' ? 'bg-green-100 text-green-700' : ''}
                    ${plot.status === 'Reserved' ? 'bg-yellow-100 text-yellow-700' : ''}
                    ${plot.status === 'Sold' ? 'bg-red-100 text-red-700' : ''}
                `}>
                    {plot.status.toUpperCase()}
                </div>
                <div className="grid grid-cols-2 gap-8">
                    <div>
                        <span className="text-gray-500 text-xs block uppercase tracking-wider font-semibold">Plot Price</span>
                        <span className="text-2xl font-black text-gray-900">₹{parseFloat(plot.price).toLocaleString('en-IN')}</span>
                    </div>
                    <div>
                        <span className="text-gray-500 text-xs block uppercase tracking-wider font-semibold">Total Paid</span>
                        <span className="text-2xl font-black text-green-600">₹{totalPaid.toLocaleString('en-IN')}</span>
                    </div>
                </div>
                {balance > 0 && (
                    <div className="bg-orange-50 p-3 rounded-xl border border-orange-100 inline-block">
                        <span className="text-orange-700 text-xs font-bold flex items-center">
                            <AlertCircle size={14} className="mr-1" /> Pending Balance: ₹{balance.toLocaleString('en-IN')}
                        </span>
                    </div>
                )}
             </div>
             <button 
                onClick={() => setShowPayModal(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold flex items-center space-x-2 transition-all shadow-lg shadow-blue-600/20"
             >
                <Plus size={20} />
                <span>New Payment</span>
             </button>
          </div>

          {/* Transaction History */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <h3 className="font-bold text-gray-900 flex items-center">
                    <Clock size={18} className="mr-2 text-blue-600" /> Transaction History
                </h3>
            </div>
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-100">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase">Date</th>
                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase">Amount</th>
                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {transactions.map(tx => (
                            <tr key={tx.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 text-sm text-gray-600">{new Date(tx.transaction_date).toLocaleDateString()}</td>
                                <td className="px-6 py-4 text-sm font-bold text-gray-900">₹{parseFloat(tx.amount).toLocaleString('en-IN')}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 text-[10px] font-bold rounded-md ${tx.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                        {tx.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                        {transactions.length === 0 && (
                            <tr><td colSpan="3" className="px-6 py-10 text-center text-gray-400">No transactions recorded yet.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
          </div>
        </div>

        <div className="space-y-6">
           {/* Customer Card */}
           <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
             <h3 className="font-bold text-gray-900 mb-4 flex items-center">
                <User size={18} className="mr-2 text-blue-600" /> Customer Information
             </h3>
             {customer ? (
                 <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-black text-xl">
                            {customer.name.charAt(0)}
                        </div>
                        <div>
                            <p className="font-bold text-gray-900">{customer.name}</p>
                            <p className="text-xs text-gray-500">{customer.email}</p>
                        </div>
                    </div>
                    <div className="pt-4 border-t border-gray-50">
                        <button className="w-full py-2 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                            View Customer Profile
                        </button>
                    </div>
                 </div>
             ) : (
                 <div className="py-4 text-center text-gray-400 text-sm">
                    No customer linked to this plot yet.
                 </div>
             )}
           </div>
        </div>
      </div>

      {/* New Payment Modal */}
      {showPayModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-xl font-bold text-gray-900">Record New Payment</h3>
            </div>
            <form onSubmit={handlePayment} className="p-6 space-y-4">
              {!customer && (
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Select Customer</label>
                    <select 
                        required
                        className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none"
                        value={payFormData.customer_id}
                        onChange={e => setPayFormData({...payFormData, customer_id: e.target.value})}
                    >
                        <option value="">-- Choose Customer --</option>
                        {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Payment Amount (₹)</label>
                <input 
                  required
                  type="number" 
                  className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none"
                  value={payFormData.amount}
                  onChange={e => setPayFormData({...payFormData, amount: e.target.value})}
                  placeholder={`Max balance: ₹${balance}`}
                />
                <p className="text-[10px] text-gray-400 mt-1 italic">Note: If total payment reaches ₹{parseFloat(plot.price).toLocaleString('en-IN')}, plot will be marked as Sold.</p>
              </div>
              <div className="flex space-x-3 pt-2">
                <button type="button" onClick={() => setShowPayModal(false)} className="flex-1 px-4 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50">Cancel</button>
                <button type="submit" className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-bold shadow-sm">Submit Payment</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPlotDetails;
