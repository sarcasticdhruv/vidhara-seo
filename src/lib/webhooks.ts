import { 
  API_BASE_URL, 
  ApiResponse,
  PaginatedResponse,
  ApiError 
} from './types';
import { authService } from './auth';

// Webhook Types
export interface WebhookLog {
  id: string;
  client_id: string;
  event_type: string;
  data: any;
  processed: boolean;
  created_at: string;
  processed_at?: string;
  error_message?: string;
}

export interface WebhookStats {
  total_events: number;
  events_by_type: Record<string, number>;
  processed_count: number;
  failed_count: number;
  last_event_at?: string;
}

class WebhookService {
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

  // Webhook Management
  async handleSendGridWebhook(clientId: string, eventData: any): Promise<ApiResponse<{ message: string }>> {
    // Note: This endpoint is typically called by SendGrid, not the frontend
    // Including it for completeness but it's primarily a backend-to-backend call
    return this.makeRequest<ApiResponse<{ message: string }>>(
      `/webhooks/sendgrid/${clientId}`, 
      {
        method: 'POST',
        body: JSON.stringify(eventData),
      }
    );
  }

  async getWebhookLogs(
    clientId: string,
    limit?: number,
    includeDebug?: boolean
  ): Promise<ApiResponse<PaginatedResponse<WebhookLog>>> {
    const params = new URLSearchParams();
    if (limit) params.append('limit', limit.toString());
    if (includeDebug !== undefined) params.append('include_debug', includeDebug.toString());

    const endpoint = `/webhooks/logs/${clientId}${params.toString() ? `?${params.toString()}` : ''}`;
    return this.makeRequest<ApiResponse<PaginatedResponse<WebhookLog>>>(endpoint, {
      method: 'GET',
    });
  }

  async getWebhookStats(clientId: string): Promise<ApiResponse<WebhookStats>> {
    return this.makeRequest<ApiResponse<WebhookStats>>(`/webhooks/stats/${clientId}`, {
      method: 'GET',
    });
  }
}

export const webhookService = new WebhookService();
export { WebhookService };
