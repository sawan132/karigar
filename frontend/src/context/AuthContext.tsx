import { createContext, useContext, ReactNode, useState, useEffect, useCallback } from 'react';
import { User, AuthState, LoginPayload, RegisterPayload } from '../types';
import { authService } from '../services/authService';

interface AuthContextType extends AuthState {
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (user: User) => void;
  checkAuth: () => Promise<boolean>;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    token: null,
    isLoading: true,
    error: null,
    isAuthenticated: false,
  });

  // Check authentication on mount
  useEffect(() => {
    checkAuth();
  }, []);

  // Check if user is authenticated
  const checkAuth = useCallback(async () => {
    try {
      const token = localStorage.getItem('authToken');
      const storedUser = localStorage.getItem('user');

      if (token && storedUser) {
        // Validate token with backend
        const isValid = await authService.validateToken();
        if (isValid) {
          setAuthState({
            user: JSON.parse(storedUser),
            token,
            isLoading: false,
            error: null,
            isAuthenticated: true,
          });
          return true;
        } else {
          localStorage.removeItem('authToken');
          localStorage.removeItem('user');
          setAuthState({
            user: null,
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
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      setAuthState({
        user: null,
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
      localStorage.setItem('authToken', response.token);
      localStorage.setItem('user', JSON.stringify(response.user));

      setAuthState({
        user: response.user,
        token: response.token,
        isLoading: false,
        error: null,
        isAuthenticated: true,
      });
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Login failed';
      setAuthState({
        user: null,
        token: null,
        isLoading: false,
        error: errorMessage,
        isAuthenticated: false,
      });
      throw error;
    }
  }, []);

  // Register handler
  const register = useCallback(async (payload: RegisterPayload) => {
    setAuthState((prev) => ({ ...prev, isLoading: true, error: null }));
    try {
      const response = await authService.register(payload);
      localStorage.setItem('authToken', response.token);
      localStorage.setItem('user', JSON.stringify(response.user));

      setAuthState({
        user: response.user,
        token: response.token,
        isLoading: false,
        error: null,
        isAuthenticated: true,
      });
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Registration failed';
      setAuthState({
        user: null,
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
        user: null,
        token: null,
        isLoading: false,
        error: null,
        isAuthenticated: false,
      });
    }
  }, []);

  // Update user in state
  const updateUser = useCallback((user: User) => {
    setAuthState((prev) => ({
      ...prev,
      user,
    }));
    localStorage.setItem('user', JSON.stringify(user));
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
    register,
    logout,
    updateUser,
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
