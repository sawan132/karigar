import apiClient from './api';
import { User, Worker, Customer } from '../types';

export const userService = {
  // Get all users
  getAllUsers: async (filters?: any): Promise<User[]> => {
    const response = await apiClient.get('/admin/users', { params: filters });
    return response.data.users;
  },

  // Get user by ID
  getUserById: async (userId: string): Promise<User> => {
    const response = await apiClient.get(`/admin/users/${userId}`);
    return response.data.user;
  },

  // Get all workers
  getAllWorkers: async (filters?: any): Promise<Worker[]> => {
    const response = await apiClient.get('/admin/workers', { params: filters });
    return response.data.workers;
  },

  // Get all customers
  getAllCustomers: async (filters?: any): Promise<Customer[]> => {
    const response = await apiClient.get('/admin/customers', { params: filters });
    return response.data.customers;
  },

  // Block user
  blockUser: async (userId: string): Promise<any> => {
    const response = await apiClient.post(`/admin/users/${userId}/block`);
    return response.data;
  },

  // Unblock user
  unblockUser: async (userId: string): Promise<any> => {
    const response = await apiClient.post(`/admin/users/${userId}/unblock`);
    return response.data;
  },

  // Delete user
  deleteUser: async (userId: string): Promise<any> => {
    const response = await apiClient.delete(`/admin/users/${userId}`);
    return response.data;
  },
};
