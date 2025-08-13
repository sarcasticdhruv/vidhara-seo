import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { clientService, webhookService } from '../lib/api';
import { CreateClientRequest, Client, WebhookLog, WebhookStats } from '../lib/types';

// Query Keys
export const CLIENT_QUERY_KEYS = {
  all: ['clients'] as const,
  lists: () => [...CLIENT_QUERY_KEYS.all, 'list'] as const,
  details: () => [...CLIENT_QUERY_KEYS.all, 'detail'] as const,
  detail: (id: string) => [...CLIENT_QUERY_KEYS.details(), id] as const,
};

export const WEBHOOK_QUERY_KEYS = {
  all: ['webhooks'] as const,
  logs: (clientId: string) => [...WEBHOOK_QUERY_KEYS.all, 'logs', clientId] as const,
  stats: (clientId: string) => [...WEBHOOK_QUERY_KEYS.all, 'stats', clientId] as const,
};

// Client Hooks
export const useClients = () => {
  return useQuery({
    queryKey: CLIENT_QUERY_KEYS.lists(),
    queryFn: async () => {
      const response = await clientService.getAllClients();
      return response.data;
    },
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
};

export const useClient = (clientId: string) => {
  return useQuery({
    queryKey: CLIENT_QUERY_KEYS.detail(clientId),
    queryFn: async () => {
      const response = await clientService.getClient(clientId);
      return response.data;
    },
    enabled: !!clientId,
    staleTime: 2 * 60 * 1000,
  });
};

export const useClientMutations = () => {
  const queryClient = useQueryClient();

  const createClient = useMutation({
    mutationFn: (data: CreateClientRequest) => clientService.createClient(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CLIENT_QUERY_KEYS.lists() });
    },
  });

  const updateClient = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<CreateClientRequest> }) =>
      clientService.updateClient(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: CLIENT_QUERY_KEYS.detail(id) });
      queryClient.invalidateQueries({ queryKey: CLIENT_QUERY_KEYS.lists() });
    },
  });

  const deleteClient = useMutation({
    mutationFn: (id: string) => clientService.deleteClient(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CLIENT_QUERY_KEYS.lists() });
    },
  });

  const updateSendGridConfig = useMutation({
    mutationFn: ({ 
      clientId, 
      apiKey, 
      webhookKey, 
      subuserId 
    }: { 
      clientId: string; 
      apiKey: string; 
      webhookKey?: string; 
      subuserId?: string; 
    }) =>
      clientService.updateSendGridConfig(clientId, apiKey, webhookKey, subuserId),
    onSuccess: (_, { clientId }) => {
      queryClient.invalidateQueries({ queryKey: CLIENT_QUERY_KEYS.detail(clientId) });
    },
  });

  return {
    createClient,
    updateClient,
    deleteClient,
    updateSendGridConfig,
  };
};

// Webhook Hooks
export const useWebhookLogs = (
  clientId: string,
  limit?: number,
  includeDebug?: boolean
) => {
  return useQuery({
    queryKey: [...WEBHOOK_QUERY_KEYS.logs(clientId), { limit, includeDebug }],
    queryFn: async () => {
      const response = await webhookService.getWebhookLogs(clientId, limit, includeDebug);
      return response.data;
    },
    enabled: !!clientId,
    staleTime: 30 * 1000, // 30 seconds
  });
};

export const useWebhookStats = (clientId: string) => {
  return useQuery({
    queryKey: WEBHOOK_QUERY_KEYS.stats(clientId),
    queryFn: async () => {
      const response = await webhookService.getWebhookStats(clientId);
      return response.data;
    },
    enabled: !!clientId,
    staleTime: 60 * 1000, // 1 minute
    refetchInterval: 5 * 60 * 1000, // Refetch every 5 minutes
  });
};
