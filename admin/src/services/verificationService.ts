import apiClient from './api';
import { DocumentVerification } from '../types';

export const verificationService = {
  // Get pending documents
  getPendingDocuments: async (): Promise<DocumentVerification[]> => {
    const response = await apiClient.get('/documents/admin/pending');
    return response.data.documents;
  },

  // Get document by ID
  getDocumentById: async (verificationId: string): Promise<DocumentVerification> => {
    const response = await apiClient.get(`/documents/admin/${verificationId}`);
    return response.data;
  },

  // Approve document
  approveDocument: async (verificationId: string, documentType: string): Promise<any> => {
    const response = await apiClient.post(
      `/documents/admin/approve/${verificationId}/${documentType}`
    );
    return response.data;
  },

  // Reject document
  rejectDocument: async (verificationId: string, documentType: string, reason: string): Promise<any> => {
    const response = await apiClient.post(
      `/documents/admin/reject/${verificationId}/${documentType}`,
      { rejectionReason: reason }
    );
    return response.data;
  },

  // Get all verifications
  getAllVerifications: async (filters?: any): Promise<DocumentVerification[]> => {
    const response = await apiClient.get('/documents/admin/all', { params: filters });
    return response.data.verifications;
  },
};
