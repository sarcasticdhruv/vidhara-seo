import { 
  API_BASE_URL, 
  ApiResponse,
  ApiError 
} from './types';
import { authService } from './auth';

export interface AuditRequest {
  url: string;
  include_competitors?: boolean;
}

export interface AuditIssue {
  type: 'critical' | 'warning' | 'info';
  title: string;
  description: string;
  impact: 'High' | 'Medium' | 'Low';
}

export interface AuditMetrics {
  pageSpeed: number;
  mobileScore: number;
  seoScore: number;
  securityScore: number;
}

export interface AuditResults {
  url: string;
  score: number;
  issues: AuditIssue[];
  metrics: AuditMetrics;
  website_analysis?: any;
  search_analysis?: any;
  recommendations?: string[];
  pain_points?: string[];
}

export interface AuditResponse {
  success: boolean;
  data: AuditResults;
  message: string;
}

class AuditService {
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

      return await response.json();
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError('Network error occurred');
    }
  }

  // Audit API Methods
  async auditWebsite(data: AuditRequest): Promise<AuditResponse> {
    return this.makeRequest<AuditResponse>('/audit/website', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async checkAuditHealth(): Promise<{ status: string; service: string }> {
    return this.makeRequest<{ status: string; service: string }>('/audit/health', {
      method: 'GET',
    });
  }
}

export const auditService = new AuditService();
