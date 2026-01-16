import apiClient from './api';
import { Worker } from '../types';

export const workerService = {
  // Get all workers
  getAllWorkers: async (filters?: any): Promise<Worker[]> => {
    const response = await apiClient.get('/workers', { params: filters });
    return response.data.workers;
  },

  // Get workers nearby
  getWorkersNearby: async (latitude: number, longitude: number, radius?: number): Promise<Worker[]> => {
    const response = await apiClient.get('/workers/nearby', {
      params: { latitude, longitude, radius },
    });
    return response.data.workers;
  },

  // Get worker by ID
  getWorkerById: async (workerId: string): Promise<Worker> => {
    const response = await apiClient.get(`/workers/${workerId}`);
    return response.data.worker;
  },

  // Get worker profile
  getWorkerProfile: async (): Promise<Worker> => {
    const response = await apiClient.get('/workers/profile/me');
    return response.data.worker;
  },

  // Update worker profile
  updateWorkerProfile: async (data: Partial<Worker>): Promise<Worker> => {
    const response = await apiClient.put('/workers/profile', data);
    return response.data.worker;
  },

  // Add skills
  addSkills: async (skills: string[]): Promise<any> => {
    const response = await apiClient.post('/workers/skills', { skills });
    return response.data;
  },

  // Remove skill
  removeSkill: async (skillId: string): Promise<any> => {
    const response = await apiClient.delete(`/workers/skills/${skillId}`);
    return response.data;
  },

  // Search workers by skill
  searchBySkill: async (skill: string, filters?: any): Promise<Worker[]> => {
    const response = await apiClient.get('/workers/search/skill', {
      params: { skill, ...filters },
    });
    return response.data.workers;
  },
};
