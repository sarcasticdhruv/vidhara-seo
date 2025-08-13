import { 
  API_BASE_URL, 
  ApiResponse,
  PaginatedResponse,
  ApiError 
} from './types';
import { authService } from './auth';

export interface Prospect {
  id: number;
  business_name: string;
  website?: string;
  email?: string;
  phone?: string;
  address?: string;
  status: 'new' | 'qualified' | 'contacted' | 'replied' | 'converted' | 'rejected';
  campaign_id?: number;
  google_maps_rating?: number;
  google_maps_reviews?: number;
  seo_score?: number;
  contact_attempts?: number;
  last_contacted?: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface ProspectFilters {
  status?: string;
  campaign_id?: number;
  min_rating?: number;
  max_rating?: number;
  has_email?: boolean;
  has_phone?: boolean;
  search?: string;
}

class ProspectsService {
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

  // Get prospects with pagination and filters
  async getProspects(
    page: number = 1,
    pageSize: number = 20,
    filters?: ProspectFilters
  ): Promise<PaginatedResponse<Prospect[]>> {
    const params = new URLSearchParams();
    params.append('page', page.toString());
    params.append('page_size', pageSize.toString());
    
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          params.append(key, value.toString());
        }
      });
    }

    return this.makeRequest<PaginatedResponse<Prospect[]>>(`/prospects?${params.toString()}`, {
      method: 'GET',
    });
  }

  // Get prospect by ID
  async getProspect(id: number): Promise<ApiResponse<Prospect>> {
    return this.makeRequest<ApiResponse<Prospect>>(`/prospects/${id}`, {
      method: 'GET',
    });
  }

  // Update prospect
  async updateProspect(id: number, data: Partial<Prospect>): Promise<ApiResponse<Prospect>> {
    return this.makeRequest<ApiResponse<Prospect>>(`/prospects/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // Delete prospect
  async deleteProspect(id: number): Promise<ApiResponse<void>> {
    return this.makeRequest<ApiResponse<void>>(`/prospects/${id}`, {
      method: 'DELETE',
    });
  }

  // Bulk update prospects status
  async bulkUpdateStatus(
    prospectIds: number[], 
    status: Prospect['status']
  ): Promise<ApiResponse<void>> {
    return this.makeRequest<ApiResponse<void>>('/prospects/bulk/status', {
      method: 'PUT',
      body: JSON.stringify({
        prospect_ids: prospectIds,
        status
      }),
    });
  }

  // Get prospect stats
  async getProspectStats(): Promise<ApiResponse<any>> {
    return this.makeRequest<ApiResponse<any>>('/prospects/stats', {
      method: 'GET',
    });
  }

  // Export prospects
  async exportProspects(filters?: ProspectFilters): Promise<ApiResponse<{ download_url: string }>> {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          params.append(key, value.toString());
        }
      });
    }

    return this.makeRequest<ApiResponse<{ download_url: string }>>(
      `/prospects/export${params.toString() ? `?${params.toString()}` : ''}`,
      {
        method: 'POST',
      }
    );
  }
}

export const prospectsService = new ProspectsService();
export { ProspectsService };
