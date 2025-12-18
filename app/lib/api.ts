import axios, { AxiosInstance, AxiosResponse } from 'axios';
import toast from 'react-hot-toast';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
}

class ApiService {
  private axiosInstance: AxiosInstance;

  constructor() {
    this.axiosInstance = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor to add auth token
    this.axiosInstance.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor to handle common errors and show toasts
    this.axiosInstance.interceptors.response.use(
      (response) => {
        // Show success toasts for successful operations
        if (response.config.method !== 'get' && response.status >= 200 && response.status < 300) {
          const message = response.data?.message || 'Operation completed successfully';
          if (message && message !== 'API running') {
            toast.success(message);
          }
        }
        return response;
      },
      (error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/login';
          return Promise.reject(error);
        }

        // Show error toasts based on status
        const status = error.response?.status;
        const message = error.response?.data?.message || 'An error occurred';

        if (status === 409) {
          // Double aid warning
          toast.error(message, { duration: 6000 });
        } else if (status >= 400 && status < 500) {
          // Client errors
          toast.error(message);
        } else if (status >= 500) {
          // Server errors
          toast.error('Server error. Please try again later.');
        } else {
          // Network or other errors
          toast.error('Network error. Please check your connection.');
        }

        return Promise.reject(error);
      }
    );
  }

  // Auth endpoints
  async login(email: string, password: string): Promise<ApiResponse<{ user: any; token: string }>> {
    const response = await this.axiosInstance.post('/auth/login', { email, password });
    return response.data;
  }

  async getMe(): Promise<ApiResponse<any>> {
    const response = await this.axiosInstance.get('/auth/me');
    return response.data;
  }

  async logout(): Promise<ApiResponse> {
    const response = await this.axiosInstance.post('/auth/logout');
    return response.data;
  }

  // User management (Admin only)
  async getUsers(): Promise<ApiResponse<any[]>> {
    const response = await this.axiosInstance.get('/users');
    return response.data;
  }

  async createUser(userData: { name: string; email: string; password: string; role: string }): Promise<ApiResponse<any>> {
    const response = await this.axiosInstance.post('/users', userData);
    return response.data;
  }

  async updateUserStatus(id: number, isActive: boolean): Promise<ApiResponse<any>> {
    const response = await this.axiosInstance.patch(`/users/${id}`, { isActive });
    return response.data;
  }

  // Field reports
  async getFieldReports(): Promise<ApiResponse<any[]>> {
    const response = await this.axiosInstance.get('/field-reports');
    return response.data;
  }

  async createFieldReport(formData: FormData): Promise<ApiResponse<any>> {
    const response = await this.axiosInstance.post('/field-reports', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  }

  async getMyFieldReports(): Promise<ApiResponse<any[]>> {
    const response = await this.axiosInstance.get('/field-reports/my');
    return response.data;
  }

  async updateFieldReportStatus(id: number, status: string): Promise<ApiResponse<any>> {
    const response = await this.axiosInstance.patch(`/field-reports/${id}`, { status });
    return response.data;
  }

  // Aid requests
  async getAidRequests(): Promise<ApiResponse<any[]>> {
    const response = await this.axiosInstance.get('/aid-requests');
    return response.data;
  }

  async getMyAidRequests(): Promise<ApiResponse<any[]>> {
    const response = await this.axiosInstance.get('/aid-requests/my');
    return response.data;
  }

  async createAidRequest(requestData: { title: string; description?: string; aidType: string; quantity: number; areaId: string }): Promise<ApiResponse<any>> {
    const response = await this.axiosInstance.post('/aid-requests', requestData);
    return response.data;
  }

  async updateAidRequestStatus(id: number, status: string): Promise<ApiResponse<any>> {
    const response = await this.axiosInstance.patch(`/aid-requests/${id}`, { status });
    return response.data;
  }

  // Distributions
  async getDistributions(): Promise<ApiResponse<any[]>> {
    const response = await this.axiosInstance.get('/distributions');
    return response.data;
  }

  async getMyDistributions(): Promise<ApiResponse<any[]>> {
    const response = await this.axiosInstance.get('/distributions/my');
    return response.data;
  }

  async createDistribution(distributionData: { aidRequestId: number; quantity: number; deliveredAt?: string }): Promise<ApiResponse<any>> {
    const response = await this.axiosInstance.post('/distributions', distributionData);
    return response.data;
  }


  // Audit (read-only)
  async getAuditReports(): Promise<ApiResponse<any>> {
    const response = await this.axiosInstance.get('/audit/reports');
    return response.data;
  }

  async getAuditHistory(): Promise<ApiResponse<any[]>> {
    const response = await this.axiosInstance.get('/audit/history');
    return response.data;
  }

  async getAuditLogs(): Promise<ApiResponse<any[]>> {
    const response = await this.axiosInstance.get('/audit/logs');
    return response.data;
  }

  async getMapAreas(): Promise<ApiResponse<any[]>> {
    const response = await this.axiosInstance.get('/audit/map/areas');
    return response.data;
  }
}

export const apiService = new ApiService();
export default apiService;