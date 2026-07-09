import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor to dynamically attach JWT token
api.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Generic CRUD helper generator
export const crud = <T>(resource: string) => ({
  getAll: async () => {
    const response = await api.get(`/` + resource);
    return response.data.data as T[];
  },
  getById: async (id: string) => {
    const response = await api.get(`/` + resource + `/` + id);
    return response.data.data as T;
  },
  create: async (data: T) => {
    const response = await api.post(`/` + resource, data);
    return response.data.data as T;
  },
  update: async (id: string, data: T) => {
    const response = await api.put(`/` + resource + `/` + id, data);
    return response.data.data as T;
  },
  delete: async (id: string) => {
    const response = await api.delete(`/` + resource + `/` + id);
    return response.data;
  },
});

// Singleton Profile API
export const profileApi = {
  get: async () => {
    const response = await api.get('/profile');
    return response.data.data;
  },
  update: async (data: any) => {
    const response = await api.put('/profile', data);
    return response.data.data;
  },
};

// Authentication API
export const authApi = {
  login: async (credentials: any) => {
    const response = await api.post('/auth/login', credentials);
    return response.data.data; // Expected { token, username, role }
  },
};

// Public Contact Submission
export const publicContactApi = {
  send: async (data: any) => {
    const response = await api.post('/contact', data);
    return response.data;
  },
};

// Admin Contact Management API
export const adminContactApi = {
  getAll: async () => {
    const response = await api.get('/contact');
    return response.data.data;
  },
  getById: async (id: string) => {
    const response = await api.get(`/contact/` + id);
    return response.data.data;
  },
  markAsRead: async (id: string) => {
    const response = await api.put(`/contact/` + id + `/read`);
    return response.data.data;
  },
  delete: async (id: string) => {
    const response = await api.delete(`/contact/` + id);
    return response.data;
  },
};

export default api;
