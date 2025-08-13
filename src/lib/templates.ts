import { 
  API_BASE_URL, 
  ApiResponse,
  PaginatedResponse,
  EmailTemplate,
  CreateTemplateRequest,
  ApiError 
} from './types';
import { authService } from './auth';

class TemplatesService {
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

  // Template CRUD Operations
  async createTemplate(data: CreateTemplateRequest): Promise<ApiResponse<EmailTemplate>> {
    return this.makeRequest<ApiResponse<EmailTemplate>>('/api/v1/templates/', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getTemplates(
    templateType?: string,
    isActive?: boolean,
    category?: string
  ): Promise<ApiResponse<PaginatedResponse<EmailTemplate>>> {
    const params = new URLSearchParams();
    if (templateType) params.append('template_type', templateType);
    if (isActive !== undefined) params.append('is_active', isActive.toString());
    if (category) params.append('category', category);
    
    const endpoint = `/api/v1/templates/${params.toString() ? `?${params.toString()}` : ''}`;
    return this.makeRequest<ApiResponse<PaginatedResponse<EmailTemplate>>>(endpoint, {
      method: 'GET',
    });
  }

  async getTemplate(templateId: string): Promise<ApiResponse<EmailTemplate>> {
    return this.makeRequest<ApiResponse<EmailTemplate>>(`/api/v1/templates/${templateId}`, {
      method: 'GET',
    });
  }

  async updateTemplate(templateId: string, data: Partial<CreateTemplateRequest>): Promise<ApiResponse<EmailTemplate>> {
    return this.makeRequest<ApiResponse<EmailTemplate>>(`/api/v1/templates/${templateId}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteTemplate(templateId: string): Promise<ApiResponse<void>> {
    return this.makeRequest<ApiResponse<void>>(`/api/v1/templates/${templateId}`, {
      method: 'DELETE',
    });
  }

  // Template Preview and Validation
  async previewTemplate(
    templateId: string, 
    sampleData: Record<string, any>,
    prospectId?: string,
    campaignId?: string
  ): Promise<ApiResponse<{ subject: string; html_content: string; text_content: string }>> {
    const requestData = {
      sample_data: sampleData,
      ...(prospectId && { prospect_id: prospectId }),
      ...(campaignId && { campaign_id: campaignId }),
    };

    return this.makeRequest<ApiResponse<{ subject: string; html_content: string; text_content: string }>>(
      `/api/v1/templates/${templateId}/preview`, 
      {
        method: 'POST',
        body: JSON.stringify(requestData),
      }
    );
  }

  async validateTemplateSyntax(content: string): Promise<ApiResponse<{ valid: boolean; errors?: string[] }>> {
    return this.makeRequest<ApiResponse<{ valid: boolean; errors?: string[] }>>(
      '/api/v1/templates/validate', 
      {
        method: 'POST',
        body: JSON.stringify({ content }),
      }
    );
  }

  // Template Metadata
  async getAvailableTemplateTypes(): Promise<ApiResponse<string[]>> {
    return this.makeRequest<ApiResponse<string[]>>('/api/v1/templates/types/available', {
      method: 'GET',
    });
  }

  async getAvailableVariables(): Promise<ApiResponse<string[]>> {
    return this.makeRequest<ApiResponse<string[]>>('/api/v1/templates/variables/available', {
      method: 'GET',
    });
  }
}

export const templatesService = new TemplatesService();
export { TemplatesService };
