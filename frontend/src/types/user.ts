// User roles
export type UserRole = 'customer' | 'worker' | 'admin';

// User types
export interface User {
  _id: string;
  name: string;
  email: string;
  phone: string;
  userType: UserRole;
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
    coordinates: [number, number]; // [longitude, latitude]
  };
  rating: number;
  totalReviews: number;
}

export interface Customer extends User {
  totalJobsPosted: number;
  totalJobsCompleted: number;
  averageRating: number;
}

export interface Admin extends User {
  adminLevel: 'super' | 'moderator';
  permissions: string[];
}
