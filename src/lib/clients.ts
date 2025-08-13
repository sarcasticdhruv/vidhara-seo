import { 
  API_BASE_URL, 
  ApiResponse,
  PaginatedResponse,
  ApiError 
} from './types';
import { authService } from './auth';

// Client Types
export interface Client {
  id: string;
  name: string;
  email: string;
  company: string;
  client_type: string;
  sendgrid_api_key?: string;
  subscription_plan: string;
  monthly_email_limit: number;
  active_campaigns_limit: number;
  created_at: string;
  updated_at: string;
}

export interface CreateClientRequest {
  name: string;
  email: string;
  company: string;
  client_type: string;
  sendgrid_api_key?: string;
  subscription_plan: string;
  monthly_email_limit: number;
  active_campaigns_limit: number;
}

class ClientService {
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

  // Client CRUD Operations
  async createClient(data: CreateClientRequest): Promise<ApiResponse<Client>> {
    return this.makeRequest<ApiResponse<Client>>('/api/v1/clients/', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getAllClients(): Promise<ApiResponse<PaginatedResponse<Client>>> {
    return this.makeRequest<ApiResponse<PaginatedResponse<Client>>>('/api/v1/clients/', {
      method: 'GET',
    });
  }

  async getClient(clientId: string): Promise<ApiResponse<Client>> {
    return this.makeRequest<ApiResponse<Client>>(`/api/v1/clients/${clientId}`, {
      method: 'GET',
    });
  }

  async updateClient(clientId: string, data: Partial<CreateClientRequest>): Promise<ApiResponse<Client>> {
    return this.makeRequest<ApiResponse<Client>>(`/api/v1/clients/${clientId}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteClient(clientId: string): Promise<ApiResponse<void>> {
    return this.makeRequest<ApiResponse<void>>(`/api/v1/clients/${clientId}`, {
      method: 'DELETE',
    });
  }

  // SendGrid Configuration
  async updateSendGridConfig(
    clientId: string,
    sendgridApiKey: string,
    sendgridWebhookKey?: string,
    sendgridSubuserId?: string
  ): Promise<ApiResponse<{ message: string }>> {
    const params = new URLSearchParams();
    params.append('sendgrid_api_key', sendgridApiKey);
    if (sendgridWebhookKey) params.append('sendgrid_webhook_key', sendgridWebhookKey);
    if (sendgridSubuserId) params.append('sendgrid_subuser_id', sendgridSubuserId);

    return this.makeRequest<ApiResponse<{ message: string }>>(
      `/api/v1/clients/${clientId}/sendgrid-config?${params.toString()}`, 
      { method: 'POST' }
    );
  }
}

export const clientService = new ClientService();
export { ClientService };
