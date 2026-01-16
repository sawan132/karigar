import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-purple-600">Karigar Admin</h1>
            <p className="text-gray-600 text-sm">Platform Management</p>
          </div>
          <div className="flex items-center space-x-6">
            <div className="text-right">
              <p className="text-gray-800 font-semibold">{admin?.name}</p>
              <p className="text-gray-600 text-sm">{admin?.adminLevel}</p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 font-semibold"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Admin Dashboard</h2>
          <p className="text-gray-600 mb-8">
            Welcome to the Karigar Platform Admin Panel. This interface is for managing users,
            verifying documents, handling disputes, and monitoring platform statistics.
          </p>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Users</h3>
              <p className="text-3xl font-bold text-purple-600">0</p>
              <p className="text-gray-600 text-sm">Total users</p>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Workers</h3>
              <p className="text-3xl font-bold text-blue-600">0</p>
              <p className="text-gray-600 text-sm">Active workers</p>
            </div>

            <div className="bg-green-50 p-6 rounded-lg border border-green-200">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Pending Verifications</h3>
              <p className="text-3xl font-bold text-green-600">0</p>
              <p className="text-gray-600 text-sm">Documents awaiting approval</p>
            </div>

            <div className="bg-orange-50 p-6 rounded-lg border border-orange-200">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Open Disputes</h3>
              <p className="text-3xl font-bold text-orange-600">0</p>
              <p className="text-gray-600 text-sm">Disputes to resolve</p>
            </div>
          </div>

          {/* Menu Items */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg border border-purple-200 hover:shadow-lg transition cursor-pointer">
              <h3 className="text-xl font-bold text-purple-600 mb-2">👥 User Management</h3>
              <p className="text-gray-600">Manage customers and workers, block/unblock users</p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg border border-blue-200 hover:shadow-lg transition cursor-pointer">
              <h3 className="text-xl font-bold text-blue-600 mb-2">✓ Verifications</h3>
              <p className="text-gray-600">Review and approve worker documents</p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg border border-green-200 hover:shadow-lg transition cursor-pointer">
              <h3 className="text-xl font-bold text-green-600 mb-2">💼 Job Management</h3>
              <p className="text-gray-600">View and manage all job postings</p>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-lg border border-orange-200 hover:shadow-lg transition cursor-pointer">
              <h3 className="text-xl font-bold text-orange-600 mb-2">💰 Transactions</h3>
              <p className="text-gray-600">Track payments and financial records</p>
            </div>

            <div className="bg-gradient-to-br from-red-50 to-red-100 p-6 rounded-lg border border-red-200 hover:shadow-lg transition cursor-pointer">
              <h3 className="text-xl font-bold text-red-600 mb-2">⚖️ Disputes</h3>
              <p className="text-gray-600">Resolve customer-worker disputes</p>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-lg border border-gray-200 hover:shadow-lg transition cursor-pointer">
              <h3 className="text-xl font-bold text-gray-600 mb-2">📊 Reports</h3>
              <p className="text-gray-600">View analytics and platform reports</p>
            </div>
          </div>

          {/* Coming Soon Note */}
          <div className="mt-8 bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
            <p className="text-yellow-800">
              ⚠️ Full implementation of admin features coming soon. Currently showing dashboard layout.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
