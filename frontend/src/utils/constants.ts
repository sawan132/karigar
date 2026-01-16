// API URL
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

// User roles
export const USER_ROLES = {
  CUSTOMER: 'customer',
  WORKER: 'worker',
  ADMIN: 'admin',
} as const;

// Job status
export const JOB_STATUS = {
  OPEN: 'open',
  ASSIGNED: 'assigned',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
} as const;

// Application status
export const APPLICATION_STATUS = {
  PENDING: 'pending',
  ACCEPTED: 'accepted',
  REJECTED: 'rejected',
  COMPLETED: 'completed',
} as const;

// Verification status
export const VERIFICATION_STATUS = {
  PENDING: 'pending',
  VERIFIED: 'verified',
  REJECTED: 'rejected',
} as const;

// Document types
export const DOCUMENT_TYPES = {
  AADHAAR: 'aadhaar',
  VOTER_CARD: 'voterCard',
  DRIVING_LICENSE: 'drivingLicense',
  PASSPORT: 'passport',
  PAN: 'pan',
} as const;

// Routes
export const ROUTES = {
  // Public
  HOME: '/',
  ROLE_SELECTION: '/',
  
  // Customer
  CUSTOMER_LOGIN: '/customer/login',
  CUSTOMER_REGISTER: '/customer/register',
  CUSTOMER_DASHBOARD: '/customer/dashboard',
  CUSTOMER_POST_JOB: '/customer/post-job',
  CUSTOMER_SEARCH_WORKERS: '/customer/search-workers',
  CUSTOMER_WORKER_PROFILE: '/customer/worker/:id',
  
  // Worker
  WORKER_LOGIN: '/worker/login',
  WORKER_REGISTER: '/worker/register',
  WORKER_DASHBOARD: '/worker/dashboard',
  WORKER_JOBS: '/worker/available-jobs',
  
  // Admin
  ADMIN_LOGIN: '/admin/login',
  ADMIN_DASHBOARD: '/admin/dashboard',
} as const;

// Storage keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'authToken',
  USER: 'user',
  LAST_LOCATION: 'lastLocation',
} as const;
