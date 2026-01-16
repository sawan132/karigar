import apiClient from './api';
import { Job, Transaction, Dispute } from '../types';

export const adminService = {
  // Job management
  getAllJobs: async (filters?: any): Promise<Job[]> => {
    const response = await apiClient.get('/admin/jobs', { params: filters });
    return response.data.jobs;
  },

  deleteJob: async (jobId: string): Promise<any> => {
    const response = await apiClient.delete(`/admin/jobs/${jobId}`);
    return response.data;
  },

  // Transaction tracking
  getTransactions: async (filters?: any): Promise<Transaction[]> => {
    const response = await apiClient.get('/admin/transactions', { params: filters });
    return response.data.transactions;
  },

  getTransactionById: async (transactionId: string): Promise<Transaction> => {
    const response = await apiClient.get(`/admin/transactions/${transactionId}`);
    return response.data.transaction;
  },

  // Dispute management
  getDisputes: async (filters?: any): Promise<Dispute[]> => {
    const response = await apiClient.get('/admin/disputes', { params: filters });
    return response.data.disputes;
  },

  resolveDispute: async (disputeId: string, resolution: string): Promise<any> => {
    const response = await apiClient.post(`/admin/disputes/${disputeId}/resolve`, {
      resolution,
    });
    return response.data;
  },

  // Analytics
  getDashboardStats: async (): Promise<any> => {
    const response = await apiClient.get('/admin/stats');
    return response.data;
  },

  getChartData: async (type: string): Promise<any> => {
    const response = await apiClient.get(`/admin/charts/${type}`);
    return response.data;
  },
};
