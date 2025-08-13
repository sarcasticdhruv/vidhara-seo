import { 
  API_BASE_URL, 
  ApiResponse, 
  PaginatedResponse,
  AuthResponse, 
  LoginRequest, 
  RegisterRequest,
  User,
  ApiError 
} from './types';

class AuthService {
  private tokenKey = 'access_token';
  private refreshTokenKey = 'refresh_token';
  private readonly isDemoMode = process.env.NODE_ENV === 'development' || !API_BASE_URL.includes('production');
  private readonly dummyCredentials = { email: 'admin', password: 'admin' };

  private async makeRequest<T>(
    endpoint: string, 
    options: RequestInit = {}
  ): Promise<T> {
    const token = this.getToken();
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

      // Handle 401 unauthorized - try to refresh token once
      if (response.status === 401 && token && endpoint !== '/auth/refresh') {
        try {
          await this.refreshToken();
          // Retry the request with new token
          const newToken = this.getToken();
          if (newToken) {
            headers['Authorization'] = `Bearer ${newToken}`;
            const retryResponse = await fetch(url, {
              ...options,
              headers,
            });
            
            if (!retryResponse.ok) {
              const error = await retryResponse.json().catch(() => ({ message: 'Network error' }));
              throw new ApiError(error.message || `HTTP ${retryResponse.status}`, retryResponse.status.toString());
            }
            
            return await retryResponse.json();
          }
        } catch (refreshError) {
          // Refresh failed, clear tokens and throw original error
          this.clearTokens();
          throw new ApiError('Session expired. Please login again.', '401');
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

  // Token Management
  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getRefreshToken(): string | null {
    return localStorage.getItem(this.refreshTokenKey);
  }

  setTokens(authResponse: AuthResponse): void {
    localStorage.setItem(this.tokenKey, authResponse.access_token);
    localStorage.setItem(this.refreshTokenKey, authResponse.refresh_token);
  }

  clearTokens(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.refreshTokenKey);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  // Auth API Methods
  async register(data: RegisterRequest): Promise<ApiResponse<AuthResponse>> {
    try {
      // Backend returns Token directly, not wrapped in ApiResponse
      const response = await this.makeRequest<AuthResponse>('/auth/register', {
        method: 'POST',
        body: JSON.stringify(data),
      });

      // Backend returns Token directly (access_token, refresh_token, etc.)
      if (response.access_token && response.refresh_token) {
        this.setTokens(response);
        return { success: true, data: response };
      } else {
        throw new ApiError('Invalid response format from server');
      }
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError('Registration failed');
    }
  }

  async login(data: LoginRequest): Promise<ApiResponse<AuthResponse>> {
    // Demo Mode: Allow dummy login without backend
    if (this.isDemoMode && data.email === this.dummyCredentials.email && data.password === this.dummyCredentials.password) {
      console.log('🎭 Demo mode: Using dummy authentication');
      const dummyAuthResponse: AuthResponse = {
        access_token: 'dummy_access_token_' + Date.now(),
        refresh_token: 'dummy_refresh_token_' + Date.now(),
        token_type: 'bearer',
        expires_in: 3600 // 1 hour
      };
      
      this.setTokens(dummyAuthResponse);
      return { success: true, data: dummyAuthResponse };
    }

    try {
      // Try JSON login first (/auth/login) as per API documentation
      const response = await this.makeRequest<AuthResponse>('/auth/login', {
        method: 'POST',
        body: JSON.stringify(data),
      });

      // Backend returns Token directly (access_token, refresh_token, etc.)
      if (response.access_token && response.refresh_token) {
        this.setTokens(response);
        return { success: true, data: response };
      } else {
        throw new ApiError('Invalid response format from server');
      }
    } catch (error) {
      // If JSON login fails, try form-based login (/auth/token)
      try {
        const formData = new FormData();
        formData.append('username', data.email); // OAuth2 typically uses 'username' field
        formData.append('password', data.password);
        if (data.remember_me) {
          formData.append('remember_me', 'true');
        }

        const url = `${API_BASE_URL}/auth/token`;
        const response = await fetch(url, {
          method: 'POST',
          body: formData,
        });

        if (!response.ok) {
          const error = await response.json().catch(() => ({ message: 'Login failed' }));
          throw new ApiError(error.message || `HTTP ${response.status}`, response.status.toString());
        }

        const tokenData = await response.json();

        if (tokenData.access_token && tokenData.refresh_token) {
          this.setTokens(tokenData);
          return { success: true, data: tokenData };
        } else {
          throw new ApiError('Invalid response format from server');
        }
      } catch (formError) {
        if (error instanceof ApiError) {
          throw error;
        }
        throw new ApiError('Login failed');
      }
    }
  }


  async refreshToken(): Promise<ApiResponse<AuthResponse>> {
    const refreshToken = this.getRefreshToken();
    if (!refreshToken) {
      throw new ApiError('No refresh token available');
    }

    try {
      // Updated endpoint to match API documentation: /auth/refresh?refresh_token=your_refresh_token
      const url = `${API_BASE_URL}/auth/refresh?refresh_token=${encodeURIComponent(refreshToken)}`;
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'Token refresh failed' }));
        throw new ApiError(error.message || `HTTP ${response.status}`, response.status.toString());
      }

      const tokenData = await response.json();

      // Backend returns Token directly (access_token, refresh_token, etc.)
      if (tokenData.access_token && tokenData.refresh_token) {
        this.setTokens(tokenData);
        return { success: true, data: tokenData };
      } else {
        throw new ApiError('Invalid response format from server');
      }
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError('Token refresh failed');
    }
  }

  async getCurrentUser(): Promise<ApiResponse<User>> {
    // Demo Mode: Return dummy user data
    if (this.isDemoMode && this.getToken()?.startsWith('dummy_access_token_')) {
      console.log('🎭 Demo mode: Using dummy user data');
      const dummyUser: User = {
        id: 'demo_user_123',
        email: 'admin@vidhira.com',
        company_name: 'Vidhira Demo Agency',
        contact_name: 'Admin User',
        industry: 'Digital Marketing',
        company_size: '10-50',
        phone: '+1-234-567-8900',
        created_at: '2024-01-01T00:00:00Z',
        updated_at: new Date().toISOString()
      };
      
      return { success: true, data: dummyUser };
    }

    try {
      // Backend returns User directly, not wrapped in ApiResponse
      const response = await this.makeRequest<User>('/auth/me', {
        method: 'GET',
      });

      return { success: true, data: response };
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError('Failed to get current user');
    }
  }

  async logout(): Promise<ApiResponse<void>> {
    try {
      // Backend returns simple message, not wrapped in ApiResponse
      await this.makeRequest<{ message: string }>('/auth/logout', {
        method: 'POST',
      });
      this.clearTokens();
      return { success: true, data: undefined };
    } catch (error) {
      // Clear tokens even if logout fails
      this.clearTokens();
      throw error;
    }
  }

  // Auto-refresh token on 401 responses
  async handleTokenExpiry(): Promise<boolean> {
    try {
      await this.refreshToken();
      return true;
    } catch (error) {
      this.clearTokens();
      // Don't auto-redirect here, let the calling code handle it
      return false;
    }
  }
}

export const authService = new AuthService();

// Export the class for testing
export { AuthService };
