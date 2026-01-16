// Admin routes
export const ADMIN_ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  DASHBOARD: '/dashboard',
  USERS: '/users',
  WORKERS: '/workers',
  VERIFICATIONS: '/verifications',
  JOBS: '/jobs',
  TRANSACTIONS: '/transactions',
  DISPUTES: '/disputes',
  REPORTS: '/reports',
  SETTINGS: '/settings',
} as const;

// User status
export const USER_STATUS = {
  ACTIVE: 'active',
  BLOCKED: 'blocked',
  VERIFIED: 'verified',
  UNVERIFIED: 'unverified',
} as const;

// Verification status
export const VERIFICATION_STATUS = {
  PENDING: 'pending',
  VERIFIED: 'verified',
  REJECTED: 'rejected',
} as const;

// Admin permissions
export const ADMIN_PERMISSIONS = {
  MANAGE_USERS: 'manage_users',
  MANAGE_WORKERS: 'manage_workers',
  VERIFY_DOCUMENTS: 'verify_documents',
  MANAGE_JOBS: 'manage_jobs',
  MANAGE_TRANSACTIONS: 'manage_transactions',
  RESOLVE_DISPUTES: 'resolve_disputes',
  VIEW_REPORTS: 'view_reports',
  SYSTEM_SETTINGS: 'system_settings',
} as const;

// Storage keys
export const STORAGE_KEYS = {
  ADMIN_TOKEN: 'adminToken',
  ADMIN: 'admin',
} as const;
