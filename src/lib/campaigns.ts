import { 
  API_BASE_URL, 
  ApiResponse, 
  PaginatedResponse,
  Campaign,
  CreateCampaignRequest,
  CampaignAction,
  Prospect,
  EmailActivity,
  CampaignPerformance,
  ApiError 
} from './types';
import { authService } from './auth';

class CampaignService {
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

  // Campaign CRUD Operations
  async createCampaign(data: CreateCampaignRequest): Promise<ApiResponse<Campaign>> {
    try {
      // Backend returns Campaign directly, not wrapped in ApiResponse
      const campaign = await this.makeRequest<Campaign>('/api/v1/campaigns/', {
        method: 'POST',
        body: JSON.stringify(data),
      });
      
      return {
        success: true,
        data: campaign
      };
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError('Failed to create campaign');
    }
  }

  async getCampaigns(status?: string): Promise<ApiResponse<Campaign[]>> {
    const params = new URLSearchParams();
    if (status) params.append('status', status);
    
    const endpoint = `/api/v1/campaigns/${params.toString() ? `?${params.toString()}` : ''}`;
    try {
      // Backend returns Campaign[] directly, not wrapped in ApiResponse
      const campaigns = await this.makeRequest<Campaign[]>(endpoint, {
        method: 'GET',
      });
      
      return {
        success: true,
        data: campaigns
      };
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError('Failed to fetch campaigns');
    }
  }

  async getCampaign(campaignId: string): Promise<ApiResponse<Campaign>> {
    try {
      // Backend returns Campaign directly, not wrapped in ApiResponse
      const campaign = await this.makeRequest<Campaign>(`/api/v1/campaigns/${campaignId}`, {
        method: 'GET',
      });
      
      return {
        success: true,
        data: campaign
      };
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError('Failed to fetch campaign');
    }
  }

  async updateCampaign(campaignId: string, data: Partial<CreateCampaignRequest>): Promise<ApiResponse<Campaign>> {
    try {
      // Backend returns Campaign directly, not wrapped in ApiResponse
      const campaign = await this.makeRequest<Campaign>(`/api/v1/campaigns/${campaignId}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      });
      
      return {
        success: true,
        data: campaign
      };
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError('Failed to update campaign');
    }
  }

  async deleteCampaign(campaignId: string): Promise<ApiResponse<void>> {
    try {
      // Backend returns simple message, not wrapped in ApiResponse
      await this.makeRequest<{ message: string }>(`/api/v1/campaigns/${campaignId}`, {
        method: 'DELETE',
      });
      
      return {
        success: true,
        data: undefined
      };
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError('Failed to delete campaign');
    }
  }

  // Campaign Actions
  async performCampaignAction(campaignId: string, action: CampaignAction): Promise<ApiResponse<Campaign>> {
    return this.makeRequest<ApiResponse<Campaign>>(`/api/v1/campaigns/${campaignId}/actions`, {
      method: 'POST',
      body: JSON.stringify(action),
    });
  }

  // Prospect Management
  async uploadProspects(
    campaignId: string, 
    file: File, 
    validateSuppressions: boolean = true,
    enablePreprocessing: boolean = true
  ): Promise<ApiResponse<{ uploaded: number; errors: any[] }>> {
    const formData = new FormData();
    formData.append('file', file);

    const params = new URLSearchParams({
      validate_suppressions: validateSuppressions.toString(),
      enable_preprocessing: enablePreprocessing.toString(),
    });

    const token = authService.getToken();
    const response = await fetch(`${API_BASE_URL}/api/v1/campaigns/${campaignId}/upload?${params.toString()}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: formData,
    });

    if (response.status === 401) {
      const refreshSuccessful = await authService.handleTokenExpiry();
      if (refreshSuccessful) {
        return this.uploadProspects(campaignId, file, validateSuppressions, enablePreprocessing);
      } else {
        // Refresh failed, redirect to login
        window.location.href = '/login';
        throw new ApiError('Authentication failed', '401');
      }
    }

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Network error' }));
      throw new ApiError(error.message || `HTTP ${response.status}`);
    }

    return response.json();
  }

  async getCampaignProspects(
    campaignId: string, 
    status?: string, 
    limit?: number
  ): Promise<ApiResponse<PaginatedResponse<Prospect>>> {
    const params = new URLSearchParams();
    if (status) params.append('status', status);
    if (limit) params.append('limit', limit.toString());
    
    const endpoint = `/api/v1/campaigns/${campaignId}/prospects${params.toString() ? `?${params.toString()}` : ''}`;
    return this.makeRequest<ApiResponse<PaginatedResponse<Prospect>>>(endpoint, {
      method: 'GET',
    });
  }

  async getCampaignEmails(
    campaignId: string, 
    status?: string, 
    prospectId?: string,
    limit?: number
  ): Promise<ApiResponse<any[]>> {
    const params = new URLSearchParams();
    if (status) params.append('status', status);
    if (prospectId) params.append('prospect_id', prospectId);
    if (limit) params.append('limit', limit.toString());
    
    const endpoint = `/api/v1/campaigns/${campaignId}/emails${params.toString() ? `?${params.toString()}` : ''}`;
    return this.makeRequest<ApiResponse<any[]>>(endpoint, {
      method: 'GET',
    });
  }

  // Test and Preview
  async sendTestEmail(campaignId: string, testEmail: string): Promise<ApiResponse<void>> {
    return this.makeRequest<ApiResponse<void>>(`/api/v1/campaigns/${campaignId}/test-email?test_email=${testEmail}`, {
      method: 'POST',
    });
  }

  async previewCampaignEmail(campaignId: string): Promise<ApiResponse<{ subject: string; html_content: string; text_content: string }>> {
    return this.makeRequest<ApiResponse<{ subject: string; html_content: string; text_content: string }>>(
      `/api/v1/campaigns/${campaignId}/preview`, 
      { method: 'GET' }
    );
  }

  // Analytics
  async getCampaignAnalytics(campaignId: string): Promise<ApiResponse<any>> {
    return this.makeRequest<ApiResponse<any>>(`/api/v1/campaigns/${campaignId}/analytics`, {
      method: 'GET',
    });
  }

  async getCampaignPerformance(campaignId: string): Promise<ApiResponse<CampaignPerformance>> {
    return this.makeRequest<ApiResponse<CampaignPerformance>>(`/api/v1/campaigns/${campaignId}/performance`, {
      method: 'GET',
    });
  }
}

export const campaignService = new CampaignService();
export { CampaignService };
