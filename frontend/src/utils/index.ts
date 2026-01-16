import { STORAGE_KEYS } from './constants';

export const localStorage = {
  // Auth
  setToken: (token: string) => {
    window.localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
  },

  getToken: (): string | null => {
    return window.localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  },

  removeToken: () => {
    window.localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
  },

  // User
  setUser: (user: any) => {
    window.localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  },

  getUser: (): any => {
    const user = window.localStorage.getItem(STORAGE_KEYS.USER);
    return user ? JSON.parse(user) : null;
  },

  removeUser: () => {
    window.localStorage.removeItem(STORAGE_KEYS.USER);
  },

  // Location
  setLocation: (latitude: number, longitude: number) => {
    window.localStorage.setItem(STORAGE_KEYS.LAST_LOCATION, JSON.stringify({ latitude, longitude }));
  },

  getLocation: (): { latitude: number; longitude: number } | null => {
    const location = window.localStorage.getItem(STORAGE_KEYS.LAST_LOCATION);
    return location ? JSON.parse(location) : null;
  },

  // Clear all
  clear: () => {
    window.localStorage.clear();
  },
};
