import apiClient from './api';
import { LoginPayload, RegisterPayload, AuthResponse, User } from '../types';

export const authService = {
  // Login
  login: async (payload: LoginPayload): Promise<AuthResponse> => {
    const response = await apiClient.post('/auth/login', payload);
    return response.data;
  },

  // Register (Customer or Worker)
  register: async (payload: RegisterPayload): Promise<AuthResponse> => {
    const response = await apiClient.post('/auth/register', payload);
    return response.data;
  },

  // Get current user
  getCurrentUser: async (): Promise<User> => {
    const response = await apiClient.get('/auth/me');
    return response.data.user;
  },

  // Update profile
  updateProfile: async (data: Partial<User>): Promise<User> => {
    const response = await apiClient.put('/auth/update-profile', data);
    return response.data.user;
  },

  // Change password
  changePassword: async (oldPassword: string, newPassword: string): Promise<any> => {
    const response = await apiClient.post('/auth/change-password', {
      oldPassword,
      newPassword,
    });
    return response.data;
  },

  // Logout
  logout: async (): Promise<void> => {
    await apiClient.post('/auth/logout');
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  },

  // Validate token
  validateToken: async (): Promise<boolean> => {
    try {
      await authService.getCurrentUser();
      return true;
    } catch {
      return false;
    }
  },
};
