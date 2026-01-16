import apiClient from './api';
import { DocumentVerification } from '../types';

export const documentService = {
  // Upload document
  uploadDocument: async (userId: string, formData: FormData): Promise<DocumentVerification> => {
    const response = await apiClient.post(`/documents/upload/${userId}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  // Get verification status
  getVerificationStatus: async (userId: string): Promise<DocumentVerification> => {
    const response = await apiClient.get(`/documents/${userId}/status`);
    return response.data;
  },

  // Get pending documents (Admin only)
  getPendingDocuments: async (): Promise<DocumentVerification[]> => {
    const response = await apiClient.get('/documents/admin/pending');
    return response.data.documents;
  },

  // Approve document (Admin only)
  approveDocument: async (verificationId: string, documentType: string): Promise<any> => {
    const response = await apiClient.post(`/documents/admin/approve/${verificationId}/${documentType}`);
    return response.data;
  },

  // Reject document (Admin only)
  rejectDocument: async (verificationId: string, documentType: string, reason: string): Promise<any> => {
    const response = await apiClient.post(`/documents/admin/reject/${verificationId}/${documentType}`, {
      rejectionReason: reason,
    });
    return response.data;
  },
};
