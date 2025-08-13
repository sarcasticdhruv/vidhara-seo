import { useQuery } from '@tanstack/react-query';
import { dashboardService } from '../lib/api';

// Query Keys
export const DASHBOARD_QUERY_KEYS = {
  all: ['dashboard'] as const,
  overview: () => [...DASHBOARD_QUERY_KEYS.all, 'overview'] as const,
  performance: () => [...DASHBOARD_QUERY_KEYS.all, 'performance'] as const,
  realtime: () => [...DASHBOARD_QUERY_KEYS.all, 'realtime'] as const,
  timeline: (days: number) => [...DASHBOARD_QUERY_KEYS.all, 'timeline', days] as const,
  topPerformers: (metric: string, limit: number) => [...DASHBOARD_QUERY_KEYS.all, 'top-performers', metric, limit] as const,
  heatmap: (days: number) => [...DASHBOARD_QUERY_KEYS.all, 'heatmap', days] as const,
};

// Dashboard Overview Hook
export const useDashboardOverview = () => {
  return useQuery({
    queryKey: DASHBOARD_QUERY_KEYS.overview(),
    queryFn: async () => {
      const response = await dashboardService.getDashboardOverview();
      return response.data;
    },
    staleTime: 60 * 1000, // 1 minute
    refetchInterval: 5 * 60 * 1000, // Refetch every 5 minutes
  });
};

// Campaign Performance Hook
export const useCampaignPerformanceData = (
  limit?: number, 
  sortBy?: string, 
  sortOrder?: 'asc' | 'desc'
) => {
  return useQuery({
    queryKey: [...DASHBOARD_QUERY_KEYS.performance(), { limit, sortBy, sortOrder }],
    queryFn: async () => {
      const response = await dashboardService.getCampaignPerformanceData(limit, sortBy, sortOrder);
      return response.data;
    },
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
};

// Real-time Statistics Hook
export const useRealtimeStats = () => {
  return useQuery({
    queryKey: DASHBOARD_QUERY_KEYS.realtime(),
    queryFn: async () => {
      const response = await dashboardService.getRealtimeStats();
      return response.data;
    },
    staleTime: 30 * 1000, // 30 seconds
    refetchInterval: 60 * 1000, // Refetch every minute
  });
};

// Email Activity Timeline Hook
export const useEmailActivityTimeline = (days: number = 7) => {
  return useQuery({
    queryKey: DASHBOARD_QUERY_KEYS.timeline(days),
    queryFn: async () => {
      const response = await dashboardService.getEmailActivityTimeline(days);
      return response.data;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

// Top Performers Hook
export const useTopPerformers = (
  metric: 'open_rate' | 'click_rate' | 'reply_rate' = 'open_rate',
  limit: number = 10
) => {
  return useQuery({
    queryKey: DASHBOARD_QUERY_KEYS.topPerformers(metric, limit),
    queryFn: async () => {
      const response = await dashboardService.getTopPerformers(metric, limit);
      return response.data;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

// Engagement Heatmap Hook
export const useEngagementHeatmap = (days: number = 7) => {
  return useQuery({
    queryKey: DASHBOARD_QUERY_KEYS.heatmap(days),
    queryFn: async () => {
      const response = await dashboardService.getEngagementHeatmap(days);
      return response.data;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

// Combined Dashboard Data Hook
export const useDashboardData = () => {
  const overview = useDashboardOverview();
  const performance = useCampaignPerformanceData(5, 'open_rate', 'desc');
  const timeline = useEmailActivityTimeline(7);
  const realtime = useRealtimeStats();

  return {
    overview: {
      data: overview.data,
      isLoading: overview.isLoading,
      error: overview.error,
    },
    performance: {
      data: performance.data,
      isLoading: performance.isLoading,
      error: performance.error,
    },
    timeline: {
      data: timeline.data,
      isLoading: timeline.isLoading,
      error: timeline.error,
    },
    realtime: {
      data: realtime.data,
      isLoading: realtime.isLoading,
      error: realtime.error,
    },
    isLoading: overview.isLoading || performance.isLoading || timeline.isLoading || realtime.isLoading,
    hasError: overview.error || performance.error || timeline.error || realtime.error,
  };
};
