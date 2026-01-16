import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { USER_ROLES } from './utils/constants';

// Pages - Auth
import RoleSelection from './pages/Auth/RoleSelection';
import CustomerLogin from './pages/Auth/CustomerLogin';
import CustomerRegister from './pages/Auth/CustomerRegister';
import WorkerLogin from './pages/Auth/WorkerLogin';
import WorkerRegister from './pages/Auth/WorkerRegister';

// Pages - Customer
import CustomerDashboard from './pages/Customer/Dashboard';

// Pages - Worker
import WorkerDashboard from './pages/Worker/Dashboard';

// Components
import LoadingSpinner from './components/common/LoadingSpinner';

// Protected Route Component
const PrivateRoute = ({ 
  children, 
  requiredRole 
}: { 
  children: React.ReactNode; 
  requiredRole?: string 
}) => {
  const { isAuthenticated, user, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  if (requiredRole && user?.userType !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

function AppContent() {
  const { isAuthenticated, isLoading, user } = useAuth();

  if (isLoading) {
    return <LoadingSpinner />;
  }

  // Redirect authenticated users based on their role
  if (isAuthenticated && user) {
    if (window.location.pathname === '/') {
      const redirectPath = {
        [USER_ROLES.CUSTOMER]: '/customer/dashboard',
        [USER_ROLES.WORKER]: '/worker/dashboard',
      }[user.userType as string] || '/';

      return <Navigate to={redirectPath} replace />;
    }
  }

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<RoleSelection />} />

      {/* Customer Routes */}
      <Route path="/customer/login" element={<CustomerLogin />} />
      <Route path="/customer/register" element={<CustomerRegister />} />
      <Route
        path="/customer/dashboard"
        element={
          <PrivateRoute requiredRole={USER_ROLES.CUSTOMER}>
            <CustomerDashboard />
          </PrivateRoute>
        }
      />

      {/* Worker Routes */}
      <Route path="/worker/login" element={<WorkerLogin />} />
      <Route path="/worker/register" element={<WorkerRegister />} />
      <Route
        path="/worker/dashboard"
        element={
          <PrivateRoute requiredRole={USER_ROLES.WORKER}>
            <WorkerDashboard />
          </PrivateRoute>
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}
