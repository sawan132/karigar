import apiClient from './api';
import { Job, JobApplication, Hire } from '../types';

export const jobService = {
  // Get all jobs (with filters)
  getAllJobs: async (filters?: any): Promise<Job[]> => {
    const response = await apiClient.get('/jobs', { params: filters });
    return response.data.jobs;
  },

  // Get jobs near location
  getJobsNearby: async (latitude: number, longitude: number, radius?: number): Promise<Job[]> => {
    const response = await apiClient.get('/jobs/nearby', {
      params: { latitude, longitude, radius },
    });
    return response.data.jobs;
  },

  // Get single job
  getJobById: async (jobId: string): Promise<Job> => {
    const response = await apiClient.get(`/jobs/${jobId}`);
    return response.data.job;
  },

  // Create job (Customer only)
  createJob: async (jobData: Partial<Job>): Promise<Job> => {
    const response = await apiClient.post('/jobs', jobData);
    return response.data.job;
  },

  // Update job
  updateJob: async (jobId: string, jobData: Partial<Job>): Promise<Job> => {
    const response = await apiClient.put(`/jobs/${jobId}`, jobData);
    return response.data.job;
  },

  // Delete job
  deleteJob: async (jobId: string): Promise<any> => {
    const response = await apiClient.delete(`/jobs/${jobId}`);
    return response.data;
  },

  // Apply to job (Worker only)
  applyToJob: async (jobId: string, applicationData: Partial<JobApplication>): Promise<JobApplication> => {
    const response = await apiClient.post(`/jobs/${jobId}/apply`, applicationData);
    return response.data.application;
  },

  // Get applications for a job
  getJobApplications: async (jobId: string): Promise<JobApplication[]> => {
    const response = await apiClient.get(`/jobs/${jobId}/applications`);
    return response.data.applications;
  },

  // Accept application
  acceptApplication: async (applicationId: string): Promise<any> => {
    const response = await apiClient.post(`/applications/${applicationId}/accept`);
    return response.data;
  },

  // Reject application
  rejectApplication: async (applicationId: string): Promise<any> => {
    const response = await apiClient.post(`/applications/${applicationId}/reject`);
    return response.data;
  },
};
