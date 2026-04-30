import { useState, useEffect } from 'react'
import axios from 'axios'
import './index.css' // Import tailwind and global styles instead of App.css

function App() {
  const [apiStatus, setApiStatus] = useState('Checking API connection...')

  useEffect(() => {
    axios.get('/api/test')
      .then(response => {
        setApiStatus(response.data.message)
      })
      .catch(error => {
        console.error('Error fetching API:', error)
        setApiStatus('Failed to connect to API')
      })
  }, [])

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">Real Estate CRM</h1>
        
        <div className="mb-4">
          <h2 className="text-xl font-semibold text-gray-800">API Status</h2>
          <div className={`mt-2 p-4 rounded-md ${apiStatus.includes('working') ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
            {apiStatus}
          </div>
        </div>

        <p className="text-sm text-gray-500 text-center mt-6">
          Frontend (React + Vite) connected to Backend (CodeIgniter 4)
        </p>
      </div>
    </div>
  )
}

export default App
