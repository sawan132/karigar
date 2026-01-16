import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function WorkerDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-lg p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-green-600">Karigar - Worker</h1>
        <div className="flex items-center space-x-4">
          <span className="text-gray-700">Welcome, {user?.name}</span>
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="p-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Worker Dashboard</h2>
          <p className="text-gray-600 mb-6">Coming Soon - Full implementation in progress</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-800">Available Jobs</h3>
              <p className="text-gray-600">Browse nearby job opportunities</p>
            </div>
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-800">My Applications</h3>
              <p className="text-gray-600">Track your job applications</p>
            </div>
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-800">Verify Documents</h3>
              <p className="text-gray-600">Upload verification documents</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
