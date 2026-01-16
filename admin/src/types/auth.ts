import { Admin } from './user';

// Authentication state
export interface AuthState {
  admin: Admin | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

// Login payload
export interface LoginPayload {
  email: string;
  password: string;
}

// Auth Response
export interface AuthResponse {
  message: string;
  token: string;
  user: Admin;
}
