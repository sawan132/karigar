import { useNavigate } from 'react-router-dom';

export default function RoleSelection() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-600 to-blue-800 flex flex-col items-center justify-center p-4">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-white mb-4">Karigar</h1>
        <p className="text-xl text-blue-100">Construction Worker Marketplace</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl w-full">
        {/* Customer Card */}
        <div className="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition transform hover:scale-105">
          <div className="text-5xl mb-4">👤</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">I need Workers</h2>
          <p className="text-gray-600 mb-6">Post jobs and find skilled construction workers nearby</p>
          <button
            onClick={() => navigate('/customer/login')}
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold mb-2 hover:bg-blue-700"
          >
            Login as Customer
          </button>
          <button
            onClick={() => navigate('/customer/register')}
            className="w-full bg-blue-100 text-blue-600 py-2 rounded-lg font-semibold hover:bg-blue-200"
          >
            Sign Up as Customer
          </button>
        </div>

        {/* Worker Card */}
        <div className="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition transform hover:scale-105">
          <div className="text-5xl mb-4">🔨</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">I'm a Worker</h2>
          <p className="text-gray-600 mb-6">Find jobs and earn money with your construction skills</p>
          <button
            onClick={() => navigate('/worker/login')}
            className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold mb-2 hover:bg-green-700"
          >
            Login as Worker
          </button>
          <button
            onClick={() => navigate('/worker/register')}
            className="w-full bg-green-100 text-green-600 py-2 rounded-lg font-semibold hover:bg-green-200"
          >
            Sign Up as Worker
          </button>
        </div>
      </div>

      <footer className="mt-12 text-blue-100 text-center">
        <p>&copy; 2026 Karigar. All rights reserved.</p>
      </footer>
    </div>
  );
}
