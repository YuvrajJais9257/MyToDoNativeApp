import axios, { AxiosInstance, AxiosResponse } from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ApiResponse } from '../types';

const BASE_URL = 'http://10.0.2.2:3000'; // Android emulator localhost

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: BASE_URL,
      timeout: 10000,
      withCredentials: true, // Important for cookies
    });

    this.setupInterceptors();
  }

  private setupInterceptors() {
    // Request interceptor to add access token
    this.api.interceptors.request.use(
      async (config) => {
        const token = await AsyncStorage.getItem('accessToken');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor for token refresh
    this.api.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;

          try {
            const refreshResponse = await this.api.post('/auth/refresh');
            const { accessToken } = refreshResponse.data.data;
            
            await AsyncStorage.setItem('accessToken', accessToken);
            originalRequest.headers.Authorization = `Bearer ${accessToken}`;
            
            return this.api(originalRequest);
          } catch (refreshError) {
            // Refresh failed, redirect to login
            await AsyncStorage.removeItem('accessToken');
            // You might want to emit an event here to redirect to login
            return Promise.reject(refreshError);
          }
        }

        return Promise.reject(error);
      }
    );
  }

  // Helper method to handle API responses
  private handleResponse<T>(response: AxiosResponse<ApiResponse<T>>): T {
    if (response.data.success) {
      return response.data.data as T;
    }
    throw new Error(response.data.message);
  }

  // Auth endpoints
  async register(email: string, password: string) {
    const response = await this.api.post('/auth/register', { email, password });
    const data = this.handleResponse(response) as any;
    await AsyncStorage.setItem('accessToken', data.accessToken);
    return data;
  }

  async login(email: string, password: string) {
    const response = await this.api.post('/auth/login', { email, password });
    const data = this.handleResponse(response) as any;
    await AsyncStorage.setItem('accessToken', data.accessToken);
    return data;
  }

  async logout() {
    try {
      await this.api.post('/auth/logout');
    } finally {
      await AsyncStorage.removeItem('accessToken');
    }
  }

  // Task endpoints
  async getTasks(params?: { completed?: boolean; priority?: string; sortBy?: string; sortOrder?: string }) {
    const response = await this.api.get('/tasks', { params });
    return this.handleResponse(response);
  }

  async createTask(task: any) {
    const response = await this.api.post('/tasks', task);
    return this.handleResponse(response);
  }

  async updateTask(id: string, updates: any) {
    const response = await this.api.patch(`/tasks/${id}`, updates);
    return this.handleResponse(response);
  }

  async deleteTask(id: string) {
    const response = await this.api.delete(`/tasks/${id}`);
    return this.handleResponse(response);
  }

  async toggleTask(id: string) {
    const response = await this.api.patch(`/tasks/${id}/toggle`);
    return this.handleResponse(response);
  }
}

export const apiService = new ApiService();