import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { authService } from '../lib/api';
import { LoginRequest, RegisterRequest, User } from '../lib/types';

// Query Keys
export const AUTH_QUERY_KEYS = {
  user: ['auth', 'user'] as const,
  me: ['auth', 'me'] as const,
};

// Auth Hooks
export const useAuth = () => {
  const queryClient = useQueryClient();

  const login = useMutation({
    mutationFn: (data: LoginRequest) => authService.login(data),
    onSuccess: (response) => {
      if (response.success) {
        // Invalidate user queries to trigger refetch
        queryClient.invalidateQueries({ queryKey: AUTH_QUERY_KEYS.user });
      }
    },
  });

  const register = useMutation({
    mutationFn: (data: RegisterRequest) => authService.register(data),
    onSuccess: (response) => {
      if (response.success) {
        queryClient.invalidateQueries({ queryKey: AUTH_QUERY_KEYS.user });
      }
    },
  });

  const logout = useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      // Clear all queries on logout
      queryClient.clear();
    },
  });

  const refreshToken = useMutation({
    mutationFn: () => authService.refreshToken(),
  });

  return {
    login,
    register,
    logout,
    refreshToken,
    isAuthenticated: authService.isAuthenticated(),
  };
};

// Current User Hook
export const useCurrentUser = () => {
  return useQuery({
    queryKey: AUTH_QUERY_KEYS.me,
    queryFn: async () => {
      const response = await authService.getCurrentUser();
      return response.data;
    },
    enabled: authService.isAuthenticated(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: (failureCount, error: any) => {
      // Don't retry if unauthorized
      if (error?.code === '401') {
        return false;
      }
      return failureCount < 2;
    },
  });
};

// Login Form Hook
export const useLoginForm = () => {
  const { login } = useAuth();
  
  return {
    login: login.mutateAsync,
    isLoading: login.isPending,
    error: login.error,
    isSuccess: login.isSuccess,
  };
};

// Register Form Hook
export const useRegisterForm = () => {
  const { register } = useAuth();
  
  return {
    register: register.mutateAsync,
    isLoading: register.isPending,
    error: register.error,
    isSuccess: register.isSuccess,
  };
};
