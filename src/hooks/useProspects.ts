import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { prospectsService, Prospect, ProspectFilters } from '../lib/prospects';

// Query Keys
export const PROSPECTS_QUERY_KEYS = {
  all: ['prospects'] as const,
  lists: () => [...PROSPECTS_QUERY_KEYS.all, 'list'] as const,
  list: (filters: ProspectFilters & { page: number; pageSize: number }) => 
    [...PROSPECTS_QUERY_KEYS.lists(), filters] as const,
  details: () => [...PROSPECTS_QUERY_KEYS.all, 'detail'] as const,
  detail: (id: number) => [...PROSPECTS_QUERY_KEYS.details(), id] as const,
  stats: () => [...PROSPECTS_QUERY_KEYS.all, 'stats'] as const,
};

// Get prospects with pagination and filters
export const useProspects = (
  page: number = 1,
  pageSize: number = 20,
  filters?: ProspectFilters
) => {
  return useQuery({
    queryKey: PROSPECTS_QUERY_KEYS.list({ page, pageSize, ...filters }),
    queryFn: async () => {
      const response = await prospectsService.getProspects(page, pageSize, filters);
      return response;
    },
    staleTime: 30 * 1000, // 30 seconds
    placeholderData: (previousData) => previousData, // Keep previous page data while loading new page
  });
};

// Get single prospect
export const useProspect = (id: number) => {
  return useQuery({
    queryKey: PROSPECTS_QUERY_KEYS.detail(id),
    queryFn: async () => {
      const response = await prospectsService.getProspect(id);
      return response.data;
    },
    enabled: !!id,
    staleTime: 60 * 1000, // 1 minute
  });
};

// Get prospect stats
export const useProspectStats = () => {
  return useQuery({
    queryKey: PROSPECTS_QUERY_KEYS.stats(),
    queryFn: async () => {
      const response = await prospectsService.getProspectStats();
      return response.data;
    },
    staleTime: 60 * 1000, // 1 minute
    refetchInterval: 5 * 60 * 1000, // Refetch every 5 minutes
  });
};

// Update prospect mutation
export const useUpdateProspect = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<Prospect> }) => {
      const response = await prospectsService.updateProspect(id, data);
      return response.data;
    },
    onSuccess: (updatedProspect) => {
      // Update the prospect in the cache
      queryClient.setQueryData(
        PROSPECTS_QUERY_KEYS.detail(updatedProspect.id),
        updatedProspect
      );
      
      // Invalidate lists to refresh
      queryClient.invalidateQueries({
        queryKey: PROSPECTS_QUERY_KEYS.lists()
      });
      
      // Invalidate stats
      queryClient.invalidateQueries({
        queryKey: PROSPECTS_QUERY_KEYS.stats()
      });
    },
  });
};

// Delete prospect mutation
export const useDeleteProspect = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => {
      await prospectsService.deleteProspect(id);
      return id;
    },
    onSuccess: (deletedId) => {
      // Remove from detail cache
      queryClient.removeQueries({
        queryKey: PROSPECTS_QUERY_KEYS.detail(deletedId)
      });
      
      // Invalidate lists to refresh
      queryClient.invalidateQueries({
        queryKey: PROSPECTS_QUERY_KEYS.lists()
      });
      
      // Invalidate stats
      queryClient.invalidateQueries({
        queryKey: PROSPECTS_QUERY_KEYS.stats()
      });
    },
  });
};

// Bulk update prospects status
export const useBulkUpdateProspectStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ 
      prospectIds, 
      status 
    }: { 
      prospectIds: number[]; 
      status: Prospect['status']; 
    }) => {
      await prospectsService.bulkUpdateStatus(prospectIds, status);
      return { prospectIds, status };
    },
    onSuccess: () => {
      // Invalidate all prospect queries to refresh data
      queryClient.invalidateQueries({
        queryKey: PROSPECTS_QUERY_KEYS.all
      });
    },
  });
};

// Export prospects mutation
export const useExportProspects = () => {
  return useMutation({
    mutationFn: async (filters?: ProspectFilters) => {
      const response = await prospectsService.exportProspects(filters);
      return response.data;
    },
  });
};
