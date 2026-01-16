import { createContext, useContext, ReactNode, useState, useEffect, useCallback } from 'react';
import { Admin, AuthState, LoginPayload } from '../types';
import { authService } from '../services/authService';

interface AuthContextType extends AuthState {
  login: (payload: LoginPayload) => Promise<void>;
  logout: () => Promise<void>;
  updateAdmin: (admin: Admin) => void;
  checkAuth: () => Promise<boolean>;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [authState, setAuthState] = useState<AuthState>({
    admin: null,
    token: null,
    isLoading: true,
    error: null,
    isAuthenticated: false,
  });

  // Check authentication on mount
  useEffect(() => {
    checkAuth();
  }, []);

  // Check if admin is authenticated
  const checkAuth = useCallback(async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const storedAdmin = localStorage.getItem('admin');

      if (token && storedAdmin) {
        // Validate token with backend
        const isValid = await authService.validateToken();
        if (isValid) {
          setAuthState({
            admin: JSON.parse(storedAdmin),
            token,
            isLoading: false,
            error: null,
            isAuthenticated: true,
          });
          return true;
        } else {
          localStorage.removeItem('adminToken');
          localStorage.removeItem('admin');
          setAuthState({
            admin: null,
            token: null,
            isLoading: false,
            error: null,
            isAuthenticated: false,
          });
          return false;
        }
      }

      setAuthState((prev) => ({
        ...prev,
        isLoading: false,
      }));
      return false;
    } catch (error) {
      console.error('Auth check failed:', error);
      localStorage.removeItem('adminToken');
      localStorage.removeItem('admin');
      setAuthState({
        admin: null,
        token: null,
        isLoading: false,
        error: 'Authentication failed',
        isAuthenticated: false,
      });
      return false;
    }
  }, []);

  // Login handler
  const login = useCallback(async (payload: LoginPayload) => {
    setAuthState((prev) => ({ ...prev, isLoading: true, error: null }));
    try {
      const response = await authService.login(payload);
      localStorage.setItem('adminToken', response.token);
      localStorage.setItem('admin', JSON.stringify(response.user));

      setAuthState({
        admin: response.user,
        token: response.token,
        isLoading: false,
        error: null,
        isAuthenticated: true,
      });
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Login failed';
      setAuthState({
        admin: null,
        token: null,
        isLoading: false,
        error: errorMessage,
        isAuthenticated: false,
      });
      throw error;
    }
  }, []);

  // Logout handler
  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setAuthState({
        admin: null,
        token: null,
        isLoading: false,
        error: null,
        isAuthenticated: false,
      });
    }
  }, []);

  // Update admin in state
  const updateAdmin = useCallback((admin: Admin) => {
    setAuthState((prev) => ({
      ...prev,
      admin,
    }));
    localStorage.setItem('admin', JSON.stringify(admin));
  }, []);

  // Clear error
  const clearError = useCallback(() => {
    setAuthState((prev) => ({
      ...prev,
      error: null,
    }));
  }, []);

  const value: AuthContextType = {
    ...authState,
    login,
    logout,
    updateAdmin,
    checkAuth,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Custom hook to use auth context
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
