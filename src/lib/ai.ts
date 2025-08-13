import { 
  API_BASE_URL, 
  ApiResponse,
  EnrichProspectsRequest,
  GenerateEmailRequest,
  GenerateSequenceRequest,
  AnalyzeCampaignRequest,
  ProspectInsight,
  ApiError 
} from './types';
import { authService } from './auth';

class AIService {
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

  // Prospect Enrichment
  async enrichProspects(data: EnrichProspectsRequest): Promise<ApiResponse<{ enriched_count: number; failed_count: number }>> {
    return this.makeRequest<ApiResponse<{ enriched_count: number; failed_count: number }>>(
      '/api/v1/agents/enrich', 
      {
        method: 'POST',
        body: JSON.stringify(data),
      }
    );
  }

  // Email Generation
  async generatePersonalizedEmail(data: GenerateEmailRequest): Promise<ApiResponse<{ subject: string; content: string }>> {
    return this.makeRequest<ApiResponse<{ subject: string; content: string }>>(
      '/api/v1/agents/generate-email', 
      {
        method: 'POST',
        body: JSON.stringify(data),
      }
    );
  }

  // Follow-up Sequence Generation
  async generateFollowUpSequence(data: GenerateSequenceRequest): Promise<ApiResponse<{ sequence: any[] }>> {
    return this.makeRequest<ApiResponse<{ sequence: any[] }>>(
      '/api/v1/agents/generate-sequence', 
      {
        method: 'POST',
        body: JSON.stringify(data),
      }
    );
  }

  // Campaign Analysis
  async analyzeCampaign(data: AnalyzeCampaignRequest): Promise<ApiResponse<{ analysis: any; recommendations: string[] }>> {
    return this.makeRequest<ApiResponse<{ analysis: any; recommendations: string[] }>>(
      '/api/v1/agents/analyze-campaign', 
      {
        method: 'POST',
        body: JSON.stringify(data),
      }
    );
  }

  // Send Timing Optimization
  async optimizeSendTiming(campaignId: string): Promise<ApiResponse<{ optimal_times: any; recommendations: string[] }>> {
    return this.makeRequest<ApiResponse<{ optimal_times: any; recommendations: string[] }>>(
      `/api/v1/agents/optimize-timing/${campaignId}`, 
      { method: 'GET' }
    );
  }

  // Prospect Insights
  async getProspectInsights(prospectId: string): Promise<ApiResponse<ProspectInsight>> {
    return this.makeRequest<ApiResponse<ProspectInsight>>(
      `/api/v1/agents/insights/prospect/${prospectId}`, 
      { method: 'GET' }
    );
  }
}

export const aiService = new AIService();
export { AIService };
