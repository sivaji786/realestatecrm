import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { Plus, Building, MapPin, ChevronRight, Info } from 'lucide-react';

const AdminVentures = () => {
  const [ventures, setVentures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newVenture, setNewVenture] = useState({ name: '', description: '' });

  useEffect(() => {
    fetchVentures();
  }, []);

  const fetchVentures = async () => {
    try {
      const response = await api.get('/admin/ventures');
      setVentures(response.data.data);
    } catch (error) {
      console.error("Error fetching ventures", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/ventures', newVenture);
      setShowModal(false);
      setNewVenture({ name: '', description: '' });
      fetchVentures();
    } catch (error) {
      alert("Failed to create venture");
    }
  };

  if (loading) return <div className="flex justify-center py-10"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div></div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Ventures</h1>
          <p className="text-gray-500">Manage all your real estate projects and plot divisions.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors shadow-sm"
        >
          <Plus size={20} />
          <span>Add New Venture</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {ventures.length === 0 ? (
          <div className="bg-white p-12 rounded-2xl border border-dashed border-gray-300 text-center">
            <Building className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900">No ventures found</h3>
            <p className="text-gray-500 mt-1">Get started by creating your first real estate venture.</p>
          </div>
        ) : (
          ventures.map((venture) => (
            <Link 
              key={venture.id} 
              to={`/admin/ventures/${venture.id}`}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-blue-300 hover:shadow-md transition-all flex items-center justify-between group"
            >
              <div className="flex items-center space-x-4">
                <div className="bg-blue-50 p-4 rounded-xl group-hover:bg-blue-100 transition-colors">
                  <Building className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{venture.name}</h3>
                  <div className="flex items-center text-sm text-gray-500 mt-1 space-x-4">
                    <span className="flex items-center"><Info size={14} className="mr-1" /> {venture.total_plots || 0} Total Plots</span>
                    <span className="text-green-600 font-medium">{venture.available_plots || 0} Available</span>
                  </div>
                </div>
              </div>
              <ChevronRight className="text-gray-400 group-hover:text-blue-500 transform group-hover:translate-x-1 transition-all" />
            </Link>
          ))
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-xl font-bold text-gray-900">New Venture</h3>
            </div>
            <form onSubmit={handleCreate} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Venture Name</label>
                <input 
                  required
                  type="text" 
                  className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  value={newVenture.name}
                  onChange={e => setNewVenture({...newVenture, name: e.target.value})}
                  placeholder="e.g. Green Valley Extension"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea 
                  className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none h-24"
                  value={newVenture.description}
                  onChange={e => setNewVenture({...newVenture, description: e.target.value})}
                  placeholder="Details about location, amenities, etc."
                />
              </div>
              <div className="flex space-x-3 pt-2">
                <button 
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-sm"
                >
                  Create Venture
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminVentures;
