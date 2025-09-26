import { useState, useEffect, useCallback } from 'react';
import { apiClient } from '@/lib/api-client';

export interface RouteConfig {
  id: string;
  path: string;
  method: string;
  destination: string;
  status: "active" | "inactive" | "error";
  requests: number;
  avgResponseTime: number;
  errorRate: number;
  lastAccessed: string;
  createdAt: string;
  updatedAt: string;
  priority: number;
  timeout: number;
  retries: number;
  circuitBreaker: boolean;
  rateLimit: number;
  tags: string[];
  config?: {
    middleware?: string[];
    headers?: Record<string, string>;
    healthCheck?: {
      enabled: boolean;
      path: string;
      interval: number;
    };
  };
}

export interface LoadBalancer {
  id: string;
  name: string;
  algorithm: string;
  status: string;
  totalRequests: number;
  activeConnections: number;
  servers: Server[];
  createdAt: string;
  updatedAt: string;
}

export interface Server {
  id: string;
  name: string;
  url: string;
  status: string;
  load: number;
  responseTime: number;
  uptime: number;
  lastHealthCheck: string;
}

export interface RouterAnalytics {
  overview: {
    totalRequests: number;
    avgResponseTime: number;
    errorRate: number;
    activeRoutes: number;
    totalRoutes: number;
    uptime: number;
  };
  requests: {
    hourly: Array<{ hour: number; requests: number; errors: number }>;
    daily: Array<{ day: number; requests: number; errors: number }>;
  };
  topRoutes: Array<{
    path: string;
    requests: number;
    avgTime: number;
    errorRate: number;
  }>;
  performance: {
    p50: number;
    p95: number;
    p99: number;
    max: number;
  };
}

export interface RouterSettings {
  global: {
    defaultTimeout: number;
    maxRetries: number;
    circuitBreakerEnabled: boolean;
    rateLimitEnabled: boolean;
    healthCheckInterval: number;
    logLevel: string;
  };
  security: {
    corsEnabled: boolean;
    corsOrigins: string[];
    authRequired: boolean;
    rateLimitPerMinute: number;
    ipWhitelist: string[];
  };
  monitoring: {
    metricsEnabled: boolean;
    tracingEnabled: boolean;
    alertingEnabled: boolean;
    alertThresholds: {
      errorRate: number;
      responseTime: number;
      uptime: number;
    };
  };
}

export function useRouterSystem() {
  const [routes, setRoutes] = useState<RouteConfig[]>([]);
  const [loadBalancers, setLoadBalancers] = useState<LoadBalancer[]>([]);
  const [analytics, setAnalytics] = useState<RouterAnalytics | null>(null);
  const [settings, setSettings] = useState<RouterSettings | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch routes
  const fetchRoutes = useCallback(async (limit = 50, offset = 0, status?: string, method?: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await apiClient.getRoutes(limit, offset, status, method);
      
      if (response.success) {
        setRoutes(response.data.routes || []);
      } else {
        setError(response.error || 'Failed to fetch routes');
      }
    } catch (error) {
      console.error('Error fetching routes:', error);
      setError('Failed to fetch routes');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Fetch load balancers
  const fetchLoadBalancers = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await apiClient.getLoadBalancers();
      
      if (response.success) {
        setLoadBalancers(response.data || []);
      } else {
        setError(response.error || 'Failed to fetch load balancers');
      }
    } catch (error) {
      console.error('Error fetching load balancers:', error);
      setError('Failed to fetch load balancers');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Fetch analytics
  const fetchAnalytics = useCallback(async (period = '24h') => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await apiClient.getRouterAnalytics(period);
      
      if (response.success) {
        setAnalytics(response.data);
      } else {
        setError(response.error || 'Failed to fetch analytics');
      }
    } catch (error) {
      console.error('Error fetching analytics:', error);
      setError('Failed to fetch analytics');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Fetch settings
  const fetchSettings = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await apiClient.getRouterSettings();
      
      if (response.success) {
        setSettings(response.data);
      } else {
        setError(response.error || 'Failed to fetch settings');
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
      setError('Failed to fetch settings');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Create route
  const createRoute = useCallback(async (routeData: Partial<RouteConfig>) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await apiClient.createRoute(routeData);
      
      if (response.success) {
        // Refresh routes list
        await fetchRoutes();
        return { success: true, data: response.data };
      } else {
        setError(response.error || 'Failed to create route');
        return { success: false, error: response.error };
      }
    } catch (error) {
      console.error('Error creating route:', error);
      setError('Failed to create route');
      return { success: false, error: 'Failed to create route' };
    } finally {
      setIsLoading(false);
    }
  }, [fetchRoutes]);

  // Update route
  const updateRoute = useCallback(async (id: string, updates: Partial<RouteConfig>) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await apiClient.updateRoute(id, updates);
      
      if (response.success) {
        // Refresh routes list
        await fetchRoutes();
        return { success: true, data: response.data };
      } else {
        setError(response.error || 'Failed to update route');
        return { success: false, error: response.error };
      }
    } catch (error) {
      console.error('Error updating route:', error);
      setError('Failed to update route');
      return { success: false, error: 'Failed to update route' };
    } finally {
      setIsLoading(false);
    }
  }, [fetchRoutes]);

  // Delete route
  const deleteRoute = useCallback(async (id: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await apiClient.deleteRoute(id);
      
      if (response.success) {
        // Refresh routes list
        await fetchRoutes();
        return { success: true };
      } else {
        setError(response.error || 'Failed to delete route');
        return { success: false, error: response.error };
      }
    } catch (error) {
      console.error('Error deleting route:', error);
      setError('Failed to delete route');
      return { success: false, error: 'Failed to delete route' };
    } finally {
      setIsLoading(false);
    }
  }, [fetchRoutes]);

  // Update settings
  const updateSettings = useCallback(async (settingsData: Partial<RouterSettings>) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await apiClient.updateRouterSettings(settingsData);
      
      if (response.success) {
        setSettings(response.data);
        return { success: true, data: response.data };
      } else {
        setError(response.error || 'Failed to update settings');
        return { success: false, error: response.error };
      }
    } catch (error) {
      console.error('Error updating settings:', error);
      setError('Failed to update settings');
      return { success: false, error: 'Failed to update settings' };
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Load initial data
  useEffect(() => {
    fetchRoutes();
    fetchLoadBalancers();
    fetchAnalytics();
    fetchSettings();
  }, [fetchRoutes, fetchLoadBalancers, fetchAnalytics, fetchSettings]);

  return {
    routes,
    loadBalancers,
    analytics,
    settings,
    isLoading,
    error,
    fetchRoutes,
    fetchLoadBalancers,
    fetchAnalytics,
    fetchSettings,
    createRoute,
    updateRoute,
    deleteRoute,
    updateSettings,
  };
}
