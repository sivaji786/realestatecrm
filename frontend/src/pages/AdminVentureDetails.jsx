import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { ChevronLeft, Grid, LayoutGrid, Plus, Filter, User } from 'lucide-react';

const AdminVentureDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [venture, setVenture] = useState(null);
  const [plots, setPlots] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [showBatchModal, setShowBatchModal] = useState(false);
  const [batchData, setBatchData] = useState({ count: 10, prefix: 'Plot-', default_price: 50000 });

  const [showActionModal, setShowActionModal] = useState(false);
  const [selectedPlot, setSelectedPlot] = useState(null);
  const [actionData, setActionData] = useState({ 
    type: 'sell', // 'sell' or 'reserve'
    customer_id: '',
    amount: '',
    status: 'Completed'
  });

  useEffect(() => {
    fetchData();
    fetchCustomers();
  }, [id]);

  const fetchData = async () => {
    try {
      const vResponse = await api.get('/admin/ventures');
      const foundVenture = vResponse.data.data.find(v => v.id.toString() === id);
      setVenture(foundVenture);

      const pResponse = await api.get(`/admin/ventures/${id}/plots`);
      setPlots(pResponse.data.data);
    } catch (error) {
      console.error("Error fetching venture details", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCustomers = async () => {
    try {
      const response = await api.get('/admin/users');
      // Filter for role 3 (Customer)
      const custs = response.data.data.filter(u => u.role_id == '3');
      setCustomers(custs);
    } catch (error) {
      console.error("Error fetching customers", error);
    }
  };

  const openPlotDetails = (plotId) => {
    navigate(`/admin/plots/${plotId}`);
  };

  const handleBatchGenerate = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/admin/ventures/${id}/plots/batch`, batchData);
      setShowBatchModal(false);
      fetchData();
    } catch (error) {
      alert("Failed to generate plots");
    }
  };

  if (loading) return <div className="flex justify-center py-10"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div></div>;
  if (!venture) return <div className="p-10 text-center">Venture not found</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <button 
          onClick={() => navigate('/admin/ventures')}
          className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
        >
          <ChevronLeft size={24} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{venture.name}</h1>
          <p className="text-gray-500 text-sm">Managing plots and inventory division</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-gray-800 flex items-center">
                <LayoutGrid size={20} className="mr-2 text-blue-600" /> Plot Inventory
              </h3>
              <div className="flex space-x-2 text-xs">
                <span className="flex items-center"><span className="w-3 h-3 bg-green-500 rounded-full mr-1"></span> Available</span>
                <span className="flex items-center"><span className="w-3 h-3 bg-yellow-500 rounded-full mr-1"></span> Reserved</span>
                <span className="flex items-center"><span className="w-3 h-3 bg-red-500 rounded-full mr-1"></span> Sold</span>
              </div>
            </div>

            {plots.length === 0 ? (
              <div className="py-12 text-center text-gray-400 border-2 border-dashed rounded-xl">
                No plots generated yet.
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                {plots.map(plot => (
                  <div 
                    key={plot.id} 
                    onClick={() => openPlotDetails(plot.id)}
                    className={`p-3 rounded-xl border text-center relative group cursor-pointer transition-all hover:ring-2 hover:ring-blue-400
                      ${plot.status === 'Available' ? 'bg-green-50 border-green-200 text-green-700' : ''}
                      ${plot.status === 'Reserved' ? 'bg-yellow-50 border-yellow-200 text-yellow-700' : ''}
                      ${plot.status === 'Sold' ? 'bg-red-50 border-red-200 text-red-700' : ''}
                    `}
                  >
                    <div className="text-xs font-bold truncate">{plot.plot_number}</div>
                    <div className="text-[10px] mt-1 opacity-70">₹{parseFloat(plot.price).toLocaleString('en-IN')}</div>
                    {plot.customer_name && (
                        <div className="mt-1 text-[9px] font-medium flex items-center justify-center opacity-80">
                            <User size={8} className="mr-1" /> {plot.customer_name.split(' ')[0]}
                        </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-blue-600 p-6 rounded-2xl shadow-lg text-white">
            <Plus size={32} className="mb-4 text-blue-200" />
            <h3 className="text-xl font-bold mb-2">Generate Plots</h3>
            <p className="text-blue-100 text-sm mb-6">Quickly divide this venture into multiple sellable plots.</p>
            <button 
              onClick={() => setShowBatchModal(true)}
              className="w-full py-3 bg-white text-blue-600 font-bold rounded-xl shadow-sm hover:bg-blue-50 transition-colors"
            >
              Open Batch Tool
            </button>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Venture Info</h3>
            <div className="space-y-4 text-sm">
                <div>
                    <span className="text-gray-500 block">Description</span>
                    <p className="text-gray-800 mt-1">{venture.description || 'No description provided'}</p>
                </div>
                <div className="pt-4 border-t border-gray-50 flex justify-between">
                    <span className="text-gray-500">Total Valuation</span>
                    <span className="font-bold text-gray-900">
                        ₹{plots.reduce((sum, p) => sum + parseFloat(p.price), 0).toLocaleString('en-IN')}
                    </span>
                </div>
            </div>
          </div>
        </div>
      </div>

      {showBatchModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-xl font-bold text-gray-900">Batch Generate Plots</h3>
            </div>
            <form onSubmit={handleBatchGenerate} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Number of Plots</label>
                  <input 
                    required
                    type="number" 
                    className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none"
                    value={batchData.count}
                    onChange={e => setBatchData({...batchData, count: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">ID Prefix</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none"
                    value={batchData.prefix}
                    onChange={e => setBatchData({...batchData, prefix: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Price per Plot (₹)</label>
                <input 
                  required
                  type="number" 
                  className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none"
                  value={batchData.default_price}
                  onChange={e => setBatchData({...batchData, default_price: e.target.value})}
                />
              </div>
              <div className="flex space-x-3 pt-2">
                <button 
                  type="button"
                  onClick={() => setShowBatchModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-sm"
                >
                  Generate Now
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminVentureDetails;
