// Export all API services
export { authService, AuthService } from './auth';
export { campaignService, CampaignService } from './campaigns';
export { dashboardService, DashboardService } from './dashboard';
export { templatesService, TemplatesService } from './templates';
export { followUpsService, FollowUpsService } from './followups';
export { aiService, AIService } from './ai';
export { clientService, ClientService } from './clients';
export { webhookService, WebhookService } from './webhooks';
export { prospectsService, ProspectsService } from './prospects';
export { auditService } from './audit';

// Export all types
export * from './types';

// API Configuration
export const API_CONFIG = {
  BASE_URL: process.env.REACT_APP_API_URL || 'http://localhost:8000',
  TIMEOUT: 30000, // 30 seconds
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000, // 1 second
};

// Common headers for all requests
export const getCommonHeaders = (): HeadersInit => ({
  'Content-Type': 'application/json',
  'Accept': 'application/json',
});

// Error handling utilities
export const handleApiError = (error: any): string => {
  if (error?.message) {
    return error.message;
  }
  if (typeof error === 'string') {
    return error;
  }
  return 'An unexpected error occurred';
};
