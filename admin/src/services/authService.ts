import apiClient from './api';
import { LoginPayload, AuthResponse, Admin } from '../types';

export const authService = {
  // Admin login only (no registration)
  login: async (payload: LoginPayload): Promise<AuthResponse> => {
    const response = await apiClient.post('/auth/login', payload);
    return response.data;
  },

  // Get current admin
  getCurrentAdmin: async (): Promise<Admin> => {
    const response = await apiClient.get('/auth/me');
    return response.data.user;
  },

  // Update admin profile
  updateProfile: async (data: Partial<Admin>): Promise<Admin> => {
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
    localStorage.removeItem('adminToken');
    localStorage.removeItem('admin');
  },

  // Validate token
  validateToken: async (): Promise<boolean> => {
    try {
      await authService.getCurrentAdmin();
      return true;
    } catch {
      return false;
    }
  },
};
