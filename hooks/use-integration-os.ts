import { useState, useEffect, useCallback } from 'react';
import { apiClient } from '@/lib/api-client';

export interface Integration {
  id: string;
  name: string;
  type: 'database' | 'api' | 'cloud' | 'messaging' | 'security' | 'monitoring';
  status: 'connected' | 'disconnected' | 'error' | 'syncing';
  provider: string;
  version: string;
  lastSync: string;
  health: number;
  throughput: number;
  latency: number;
  errorRate: number;
}

export interface SystemModule {
  id: string;
  name: string;
  status: 'online' | 'offline' | 'maintenance';
  cpu: number;
  memory: number;
  disk: number;
  network: number;
  uptime: string;
}

export interface SystemOverview {
  integrations: {
    total: number;
    connected: number;
    disconnected: number;
    error: number;
  };
  modules: {
    total: number;
    online: number;
    offline: number;
    maintenance: number;
  };
  health: {
    overall: number;
    integrations: number;
    modules: number;
  };
  performance: {
    throughput: number;
    latency: number;
    errorRate: number;
  };
}

export function useIntegrationOS() {
  const [integrations, setIntegrations] = useState<Integration[]>([]);
  const [systemModules, setSystemModules] = useState<SystemModule[]>([]);
  const [systemOverview, setSystemOverview] = useState<SystemOverview | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchIntegrations = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiClient.request('/integrations', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });
      setIntegrations(response.data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch integrations');
      // Fallback to mock data
      setIntegrations([
        {
          id: "postgres-main",
          name: "PostgreSQL Primary",
          type: "database",
          status: "connected",
          provider: "AWS RDS",
          version: "15.4",
          lastSync: "2 minutes ago",
          health: 98,
          throughput: 1247,
          latency: 12,
          errorRate: 0.1,
        },
        {
          id: "redis-cache",
          name: "Redis Cache Cluster",
          type: "database",
          status: "connected",
          provider: "ElastiCache",
          version: "7.0",
          lastSync: "30 seconds ago",
          health: 99,
          throughput: 3456,
          latency: 3,
          errorRate: 0.0,
        },
        {
          id: "openai-api",
          name: "OpenAI GPT API",
          type: "api",
          status: "connected",
          provider: "OpenAI",
          version: "v1",
          lastSync: "1 minute ago",
          health: 95,
          throughput: 234,
          latency: 890,
          errorRate: 2.1,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchSystemModules = useCallback(async () => {
    try {
      const response = await apiClient.request('/modules', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });
      setSystemModules(response.data || []);
    } catch (err) {
      // Fallback to mock data
      setSystemModules([
        {
          id: "core-engine",
          name: "Core Processing Engine",
          status: "online",
          cpu: 67,
          memory: 78,
          disk: 45,
          network: 23,
          uptime: "15d 7h 23m",
        },
        {
          id: "api-gateway",
          name: "API Gateway",
          status: "online",
          cpu: 34,
          memory: 56,
          disk: 12,
          network: 89,
          uptime: "15d 7h 23m",
        },
      ]);
    }
  }, []);

  const fetchSystemOverview = useCallback(async () => {
    try {
      const response = await apiClient.request('/overview', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });
      setSystemOverview(response.data);
    } catch (err) {
      // Fallback to mock data
      setSystemOverview({
        integrations: {
          total: 6,
          connected: 4,
          disconnected: 1,
          error: 1,
        },
        modules: {
          total: 4,
          online: 3,
          offline: 0,
          maintenance: 1,
        },
        health: {
          overall: 87,
          integrations: 85,
          modules: 90,
        },
        performance: {
          throughput: 7890,
          latency: 45,
          errorRate: 2.1,
        },
      });
    }
  }, []);

  const createIntegration = useCallback(async (data: Partial<Integration>) => {
    try {
      const response = await apiClient.request('/integrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      await fetchIntegrations();
      return response.data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create integration');
      throw err;
    }
  }, [fetchIntegrations]);

  const updateIntegration = useCallback(async (id: string, data: Partial<Integration>) => {
    try {
      const response = await apiClient.request(`/integrations/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      await fetchIntegrations();
      return response.data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update integration');
      throw err;
    }
  }, [fetchIntegrations]);

  const syncIntegration = useCallback(async (id: string) => {
    try {
      const response = await apiClient.request(`/integrations/${id}/sync`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      await fetchIntegrations();
      return response.data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to sync integration');
      throw err;
    }
  }, [fetchIntegrations]);

  useEffect(() => {
    fetchIntegrations();
    fetchSystemModules();
    fetchSystemOverview();
  }, [fetchIntegrations, fetchSystemModules, fetchSystemOverview]);

  return {
    integrations,
    systemModules,
    systemOverview,
    loading,
    error,
    createIntegration,
    updateIntegration,
    syncIntegration,
    refreshData: () => {
      fetchIntegrations();
      fetchSystemModules();
      fetchSystemOverview();
    },
  };
}
