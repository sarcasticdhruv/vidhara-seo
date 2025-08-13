import { 
  API_BASE_URL, 
  ApiResponse,
  PaginatedResponse,
  FollowUp,
  FollowUpStats,
  ApiError 
} from './types';
import { authService } from './auth';

class FollowUpsService {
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

  // Follow-up Management
  async getCampaignFollowUps(
    campaignId: string,
    status?: string,
    prospectId?: string,
    limit?: number
  ): Promise<ApiResponse<PaginatedResponse<FollowUp>>> {
    const params = new URLSearchParams();
    if (status) params.append('status', status);
    if (prospectId) params.append('prospect_id', prospectId);
    if (limit) params.append('limit', limit.toString());
    
    const endpoint = `/api/v1/campaigns/${campaignId}/followups${params.toString() ? `?${params.toString()}` : ''}`;
    return this.makeRequest<ApiResponse<PaginatedResponse<FollowUp>>>(endpoint, {
      method: 'GET',
    });
  }

  async getFollowUpStats(campaignId: string): Promise<ApiResponse<FollowUpStats>> {
    return this.makeRequest<ApiResponse<FollowUpStats>>(`/api/v1/campaigns/${campaignId}/followups/stats`, {
      method: 'GET',
    });
  }

  async cancelCampaignFollowUps(
    campaignId: string,
    prospectIds?: string[],
    cancelCount?: number,
    cancelReason?: string
  ): Promise<ApiResponse<{ cancelled_count: number }>> {
    const requestData = {
      ...(prospectIds && { prospect_ids: prospectIds }),
      ...(cancelCount && { cancel_count: cancelCount }),
      ...(cancelReason && { cancel_reason: cancelReason }),
    };

    return this.makeRequest<ApiResponse<{ cancelled_count: number }>>(
      `/api/v1/campaigns/${campaignId}/followups/cancel`, 
      {
        method: 'POST',
        body: JSON.stringify(requestData),
      }
    );
  }

  async cancelProspectFollowUps(
    campaignId: string,
    prospectId: string,
    cancelCount?: number,
    cancelReason?: string
  ): Promise<ApiResponse<{ cancelled_count: number }>> {
    const params = new URLSearchParams();
    if (cancelCount) params.append('cancel_count', cancelCount.toString());
    if (cancelReason) params.append('cancel_reason', cancelReason);
    
    const endpoint = `/api/v1/campaigns/${campaignId}/prospects/${prospectId}/followups/cancel${params.toString() ? `?${params.toString()}` : ''}`;
    return this.makeRequest<ApiResponse<{ cancelled_count: number }>>(endpoint, {
      method: 'POST',
    });
  }

  async getDueFollowUps(campaignId: string, limit?: number): Promise<ApiResponse<FollowUp[]>> {
    const params = new URLSearchParams();
    if (limit) params.append('limit', limit.toString());
    
    const endpoint = `/api/v1/campaigns/${campaignId}/followups/due${params.toString() ? `?${params.toString()}` : ''}`;
    return this.makeRequest<ApiResponse<FollowUp[]>>(endpoint, {
      method: 'GET',
    });
  }

  async getFollowUpSchedulerStatus(): Promise<ApiResponse<{ status: string; last_run?: string; next_run?: string }>> {
    return this.makeRequest<ApiResponse<{ status: string; last_run?: string; next_run?: string }>>(
      '/api/v1/campaigns/followup-scheduler/status', 
      { method: 'GET' }
    );
  }
}

export const followUpsService = new FollowUpsService();
export { FollowUpsService };
