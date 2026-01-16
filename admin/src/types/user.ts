// User roles
export type UserRole = 'admin';

// Admin types
export interface Admin {
  _id: string;
  name: string;
  email: string;
  phone: string;
  userType: 'admin';
  profilePicture?: string;
  adminLevel: 'super' | 'moderator';
  permissions: string[];
  createdAt: string;
  updatedAt: string;
}

// User types for management
export interface User {
  _id: string;
  name: string;
  email: string;
  phone: string;
  userType: 'customer' | 'worker';
  isVerified: boolean;
  address?: string;
  profilePicture?: string;
  bio?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Worker extends User {
  skills: string[];
  hourlyRate: number;
  dayRate: number;
  experience: number;
  certifications: string[];
  portfolio: string[];
  availability: boolean;
  serviceRadius: number;
  location: {
    type: 'Point';
    coordinates: [number, number];
  };
  rating: number;
  totalReviews: number;
}

export interface Customer extends User {
  totalJobsPosted: number;
  totalJobsCompleted: number;
  averageRating: number;
}
