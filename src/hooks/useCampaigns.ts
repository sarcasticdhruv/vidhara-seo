import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { campaignService } from '../lib/api';
import { Campaign, CreateCampaignRequest, CampaignAction, Prospect } from '../lib/types';

// Query Keys
export const CAMPAIGN_QUERY_KEYS = {
  all: ['campaigns'] as const,
  lists: () => [...CAMPAIGN_QUERY_KEYS.all, 'list'] as const,
  list: (filters: string) => [...CAMPAIGN_QUERY_KEYS.lists(), { filters }] as const,
  details: () => [...CAMPAIGN_QUERY_KEYS.all, 'detail'] as const,
  detail: (id: string) => [...CAMPAIGN_QUERY_KEYS.details(), id] as const,
  prospects: (id: string) => [...CAMPAIGN_QUERY_KEYS.detail(id), 'prospects'] as const,
  emails: (id: string) => [...CAMPAIGN_QUERY_KEYS.detail(id), 'emails'] as const,
  analytics: (id: string) => [...CAMPAIGN_QUERY_KEYS.detail(id), 'analytics'] as const,
  performance: (id: string) => [...CAMPAIGN_QUERY_KEYS.detail(id), 'performance'] as const,
};

// Campaigns List Hook
export const useCampaigns = (status?: string) => {
  return useQuery({
    queryKey: CAMPAIGN_QUERY_KEYS.list(status || 'all'),
    queryFn: async () => {
      const response = await campaignService.getCampaigns(status);
      return response.data;
    },
    staleTime: 30 * 1000, // 30 seconds
  });
};

// Single Campaign Hook
export const useCampaign = (campaignId: string) => {
  return useQuery({
    queryKey: CAMPAIGN_QUERY_KEYS.detail(campaignId),
    queryFn: async () => {
      const response = await campaignService.getCampaign(campaignId);
      return response.data;
    },
    enabled: !!campaignId,
    staleTime: 30 * 1000,
  });
};

// Campaign Prospects Hook
export const useCampaignProspects = (campaignId: string, status?: string, limit?: number) => {
  return useQuery({
    queryKey: [...CAMPAIGN_QUERY_KEYS.prospects(campaignId), { status, limit }],
    queryFn: async () => {
      const response = await campaignService.getCampaignProspects(campaignId, status, limit);
      return response.data;
    },
    enabled: !!campaignId,
    staleTime: 30 * 1000,
  });
};

// Campaign Emails Hook
export const useCampaignEmails = (campaignId: string, status?: string, prospectId?: string, limit?: number) => {
  return useQuery({
    queryKey: [...CAMPAIGN_QUERY_KEYS.emails(campaignId), { status, prospectId, limit }],
    queryFn: async () => {
      const response = await campaignService.getCampaignEmails(campaignId, status, prospectId, limit);
      return response.data;
    },
    enabled: !!campaignId,
    staleTime: 30 * 1000,
  });
};

// Campaign Analytics Hook
export const useCampaignAnalytics = (campaignId: string) => {
  return useQuery({
    queryKey: CAMPAIGN_QUERY_KEYS.analytics(campaignId),
    queryFn: async () => {
      const response = await campaignService.getCampaignAnalytics(campaignId);
      return response.data;
    },
    enabled: !!campaignId,
    staleTime: 60 * 1000, // 1 minute
  });
};

// Campaign Performance Hook
export const useCampaignPerformance = (campaignId: string) => {
  return useQuery({
    queryKey: CAMPAIGN_QUERY_KEYS.performance(campaignId),
    queryFn: async () => {
      const response = await campaignService.getCampaignPerformance(campaignId);
      return response.data;
    },
    enabled: !!campaignId,
    staleTime: 60 * 1000,
  });
};

// Campaign Mutations
export const useCampaignMutations = () => {
  const queryClient = useQueryClient();

  const createCampaign = useMutation({
    mutationFn: (data: CreateCampaignRequest) => campaignService.createCampaign(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CAMPAIGN_QUERY_KEYS.lists() });
    },
  });

  const updateCampaign = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<CreateCampaignRequest> }) =>
      campaignService.updateCampaign(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: CAMPAIGN_QUERY_KEYS.detail(id) });
      queryClient.invalidateQueries({ queryKey: CAMPAIGN_QUERY_KEYS.lists() });
    },
  });

  const deleteCampaign = useMutation({
    mutationFn: (id: string) => campaignService.deleteCampaign(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CAMPAIGN_QUERY_KEYS.lists() });
    },
  });

  const performAction = useMutation({
    mutationFn: ({ id, action }: { id: string; action: CampaignAction }) =>
      campaignService.performCampaignAction(id, action),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: CAMPAIGN_QUERY_KEYS.detail(id) });
      queryClient.invalidateQueries({ queryKey: CAMPAIGN_QUERY_KEYS.lists() });
    },
  });

  const uploadProspects = useMutation({
    mutationFn: ({ 
      campaignId, 
      file, 
      validateSuppressions = true, 
      enablePreprocessing = true 
    }: { 
      campaignId: string; 
      file: File; 
      validateSuppressions?: boolean; 
      enablePreprocessing?: boolean; 
    }) =>
      campaignService.uploadProspects(campaignId, file, validateSuppressions, enablePreprocessing),
    onSuccess: (_, { campaignId }) => {
      queryClient.invalidateQueries({ queryKey: CAMPAIGN_QUERY_KEYS.prospects(campaignId) });
      queryClient.invalidateQueries({ queryKey: CAMPAIGN_QUERY_KEYS.detail(campaignId) });
    },
  });

  const sendTestEmail = useMutation({
    mutationFn: ({ campaignId, testEmail }: { campaignId: string; testEmail: string }) =>
      campaignService.sendTestEmail(campaignId, testEmail),
  });

  return {
    createCampaign,
    updateCampaign,
    deleteCampaign,
    performAction,
    uploadProspects,
    sendTestEmail,
  };
};

// Campaign Preview Hook
export const useCampaignPreview = (campaignId: string) => {
  return useQuery({
    queryKey: [...CAMPAIGN_QUERY_KEYS.detail(campaignId), 'preview'],
    queryFn: async () => {
      const response = await campaignService.previewCampaignEmail(campaignId);
      return response.data;
    },
    enabled: false, // Only run when manually triggered
  });
};
