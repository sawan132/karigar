import { User } from './user';

// Authentication state
export interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

// Login/Register payloads
export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  phone: string;
  userType: 'customer' | 'worker';
  address?: string;
}

// Auth Response
export interface AuthResponse {
  message: string;
  token: string;
  user: User;
}
