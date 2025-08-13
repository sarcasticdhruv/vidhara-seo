import { 
  API_BASE_URL, 
  ApiResponse,
  DashboardOverview,
  CampaignPerformance,
  EmailActivity,
  ApiError 
} from './types';
import { authService } from './auth';

class DashboardService {
  private async makeRequest<T>(
    endpoint: string, 
    options: RequestInit = {}
  ): Promise<T> {
    const token = authService.getToken();
    const url = `${API_BASE_URL}${endpoint}`;
    
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      if (response.status === 401) {
        const refreshSuccessful = await authService.handleTokenExpiry();
        if (refreshSuccessful) {
          return this.makeRequest(endpoint, options);
        } else {
          // Refresh failed, redirect to login
          window.location.href = '/login';
          throw new ApiError('Authentication failed', '401');
        }
      }

      if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'Network error' }));
        throw new ApiError(error.message || `HTTP ${response.status}`, response.status.toString());
      }

      const data = await response.json();
      return data;
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError('Network error occurred');
    }
  }

  // Dashboard Overview
  async getDashboardOverview(): Promise<ApiResponse<DashboardOverview>> {
    return this.makeRequest<ApiResponse<DashboardOverview>>('/api/v1/dashboard/overview', {
      method: 'GET',
    });
  }

  // Campaign Performance
  async getCampaignPerformanceData(
    limit?: number, 
    sortBy?: string, 
    sortOrder?: 'asc' | 'desc'
  ): Promise<ApiResponse<CampaignPerformance[]>> {
    const params = new URLSearchParams();
    if (limit) params.append('limit', limit.toString());
    if (sortBy) params.append('sort_by', sortBy);
    if (sortOrder) params.append('sort_order', sortOrder);
    
    const endpoint = `/api/v1/dashboard/campaigns/performance${params.toString() ? `?${params.toString()}` : ''}`;
    return this.makeRequest<ApiResponse<CampaignPerformance[]>>(endpoint, {
      method: 'GET',
    });
  }

  // Real-time Statistics
  async getRealtimeStats(): Promise<ApiResponse<any>> {
    return this.makeRequest<ApiResponse<any>>('/api/v1/dashboard/realtime', {
      method: 'GET',
    });
  }

  // Email Activity Timeline
  async getEmailActivityTimeline(days: number = 7): Promise<ApiResponse<EmailActivity[]>> {
    const params = new URLSearchParams();
    params.append('days', Math.max(1, Math.min(30, days)).toString());
    
    return this.makeRequest<ApiResponse<EmailActivity[]>>(`/api/v1/dashboard/timeline?${params.toString()}`, {
      method: 'GET',
    });
  }

  // Top Performing Content
  async getTopPerformers(
    metric: 'open_rate' | 'click_rate' | 'reply_rate' = 'open_rate',
    limit: number = 10
  ): Promise<ApiResponse<any[]>> {
    const params = new URLSearchParams();
    params.append('metric', metric);
    params.append('limit', limit.toString());
    
    return this.makeRequest<ApiResponse<any[]>>(`/api/v1/dashboard/top-performers?${params.toString()}`, {
      method: 'GET',
    });
  }

  // Engagement Heatmap
  async getEngagementHeatmap(days: number = 7): Promise<ApiResponse<any>> {
    const params = new URLSearchParams();
    params.append('days', Math.max(1, Math.min(30, days)).toString());
    
    return this.makeRequest<ApiResponse<any>>(`/api/v1/dashboard/engagement-heatmap?${params.toString()}`, {
      method: 'GET',
    });
  }
}

export const dashboardService = new DashboardService();
export { DashboardService };
