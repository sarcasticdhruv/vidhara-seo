// API Configuration and Types
export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

// API Response Types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  total_pages: number;
}

// Auth Types
export interface User {
  id: string;
  email: string;
  company_name: string;
  contact_name: string;
  industry?: string;
  company_size?: string;
  phone?: string;
  created_at: string;
  updated_at: string;
}

export interface LoginRequest {
  email: string;
  password: string;
  remember_me?: boolean;
}

export interface RegisterRequest {
  email: string;
  password: string;
  company_name: string;
  contact_name: string;
  industry?: string;
  company_size?: string;
  phone?: string;
}

export interface AuthResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
}

// Campaign Types
export interface Campaign {
  id: string;
  title: string;
  description?: string;
  status: 'draft' | 'active' | 'paused' | 'completed' | 'stopped';
  total_prospects: number;
  emails_sent: number;
  opens: number;
  clicks: number;
  replies: number;
  created_at: string;
  updated_at: string;
  sender_name: string;
  sender_email: string;
  subject_template: string;
  email_template_id?: string;
  follow_up_enabled: boolean;
  follow_up_delay_days: number;
  max_follow_ups: number;
  scheduled_start?: string;
  ai_personalization: boolean;
  timezone: string;
  location?: string;
  industry?: string;
}

export interface CreateCampaignRequest {
  title: string;
  description?: string;
  sender_name: string;
  sender_email: string;
  subject_template: string;
  email_template_id?: string;
  follow_up_enabled?: boolean;
  follow_up_delay_days?: number;
  max_follow_ups?: number;
  scheduled_start?: string;
  ai_personalization?: boolean;
  timezone?: string;
  location?: string;
  industry?: string;
}

export interface CampaignAction {
  action: 'start' | 'pause' | 'resume' | 'stop';
  scheduled_time?: string;
  max_emails_per_hour?: number;
  ai_personalization?: boolean;
  ai_subject_optimization?: boolean;
  ai_timing_optimization?: boolean;
}

// Prospect Types
export interface Prospect {
  id: string;
  campaign_id: string;
  email: string;
  first_name?: string;
  last_name?: string;
  company?: string;
  position?: string;
  website?: string;
  linkedin_url?: string;
  phone?: string;
  status: 'pending' | 'contacted' | 'replied' | 'bounced' | 'unsubscribed';
  last_contacted?: string;
  email_opens: number;
  email_clicks: number;
  created_at: string;
  updated_at: string;
  enrichment_data?: any;
}

// Email Template Types
export interface EmailTemplate {
  id: string;
  name: string;
  description?: string;
  template_type: 'initial' | 'follow_up' | 'custom';
  subject_template: string;
  html_content: string;
  text_content: string;
  category?: string;
  language: string;
  required_variables: string[];
  is_default: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateTemplateRequest {
  name: string;
  description?: string;
  template_type: 'initial' | 'follow_up' | 'custom';
  subject_template: string;
  html_content: string;
  text_content: string;
  category?: string;
  language?: string;
  required_variables?: string[];
  is_default?: boolean;
}

// Analytics Types
export interface DashboardOverview {
  total_campaigns: number;
  active_campaigns: number;
  total_prospects: number;
  emails_sent_today: number;
  emails_sent_this_week: number;
  emails_sent_this_month: number;
  delivery_rate: number;
  open_rate: number;
  click_rate: number;
  reply_rate: number;
  bounce_rate: number;
  unsubscribe_rate: number;
}

export interface CampaignPerformance {
  campaign_id: string;
  campaign_title: string;
  emails_sent: number;
  delivered: number;
  opens: number;
  clicks: number;
  replies: number;
  bounces: number;
  unsubscribes: number;
  delivery_rate: number;
  open_rate: number;
  click_rate: number;
  reply_rate: number;
}

export interface EmailActivity {
  date: string;
  emails_sent: number;
  opens: number;
  clicks: number;
  replies: number;
}

// Follow-up Types
export interface FollowUp {
  id: string;
  campaign_id: string;
  prospect_id: string;
  sequence_step: number;
  scheduled_time: string;
  status: 'pending' | 'sent' | 'cancelled';
  email_template_id?: string;
  sent_at?: string;
  created_at: string;
}

export interface FollowUpStats {
  total_scheduled: number;
  total_sent: number;
  total_cancelled: number;
  pending_today: number;
  pending_this_week: number;
}

// AI Features Types
export interface EnrichProspectsRequest {
  prospect_ids: string[];
  enable_linkedin?: boolean;
  enable_website?: boolean;
}

export interface GenerateEmailRequest {
  prospect_id: string;
  campaign_id: string;
  sequence_step: number;
  custom_context?: string;
}

export interface GenerateSequenceRequest {
  prospect_id: string;
  campaign_id: string;
  max_follow_ups?: number;
  custom_intervals?: number[];
}

export interface AnalyzeCampaignRequest {
  campaign_id: string;
  analysis_type: 'performance' | 'content' | 'timing';
}

export interface ProspectInsight {
  prospect_id: string;
  engagement_score: number;
  best_contact_time: string;
  personalization_suggestions: string[];
  response_probability: number;
}

// Error Types
export class ApiError extends Error {
  public code?: string;
  public details?: any;

  constructor(message: string, code?: string, details?: any) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.details = details;
    Object.setPrototypeOf(this, ApiError.prototype);
  }
}

// Client Management Types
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
