import { useState, useEffect, useCallback } from 'react';

export interface SystemMetrics {
  overallHealth: number;
  activeProcesses: number;
  memoryUsage: {
    total: number;
    used: number;
    free: number;
    percentage: number;
  };
  throughput: {
    requestsPerSecond: number;
    dataTransferred: number;
  };
  latency: {
    average: number;
    p95: number;
    p99: number;
  };
  uptime: {
    system: number;
    service: number;
  };
  cpu: {
    usage: number;
    loadAverage: number[];
  };
  disk: {
    total: number;
    used: number;
    free: number;
    percentage: number;
  };
}

export interface OverviewData {
  timestamp: string;
  health: {
    overall: string;
    database: string;
    redis: string;
    contextEngine: string;
    timestamp: string;
  };
  system: SystemMetrics;
  database: {
    sessions: number;
    messages: number;
    summaries: number;
    status: string;
  };
  redis: {
    status: string;
    hitRate?: string;
    totalCommands?: string;
    connectedClients?: string;
    usedMemory?: string;
    keyspaceHits?: string;
    keyspaceMisses?: string;
    error?: string;
  };
  contextEngine: {
    recentSessions: number;
    recentMessages: number;
    averageCompressionRatio: number;
    status: string;
  };
  summary: {
    totalSessions: number;
    totalMessages: number;
    totalSummaries: number;
    systemUptime: number;
    overallHealth: number;
    activeProcesses: number;
    memoryUsage: number;
    cpuUsage: number;
  };
}

export const useOverviewData = (isAuthenticated: boolean) => {
  const [overviewData, setOverviewData] = useState<OverviewData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchOverviewData = useCallback(async (isBackgroundRefresh = false) => {
    if (!isAuthenticated) return;

    if (isBackgroundRefresh) {
      setIsRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);

    try {
      const token = localStorage.getItem('accessToken');
      if (!token) {
        throw new Error('No access token found');
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_UNIFIED_GATEWAY_URL || 'http://192.168.1.60:8080'}/monitor/overview`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const apiResponse = await response.json();
      if (apiResponse.success && apiResponse.data) {
        setOverviewData(apiResponse.data);
      } else {
        throw new Error('Invalid API response format');
      }
      setLastUpdated(new Date());
    } catch (err) {
      console.error('Error fetching overview data:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch overview data');
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, [isAuthenticated]);

  // Fetch data on mount and when authentication changes
  useEffect(() => {
    fetchOverviewData();
  }, [fetchOverviewData]);

  // Set up auto-refresh every 10 seconds for real-time updates
  useEffect(() => {
    if (!isAuthenticated) return;

    const interval = setInterval(() => {
      fetchOverviewData(true); // Background refresh
    }, 10000); // 10 seconds for more frequent updates

    return () => clearInterval(interval);
  }, [isAuthenticated, fetchOverviewData]);

  // Helper functions for formatting data
  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatUptime = (seconds: number): string => {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    
    if (days > 0) {
      return `${days}d ${hours}h ${minutes}m`;
    } else if (hours > 0) {
      return `${hours}h ${minutes}m`;
    } else {
      return `${minutes}m`;
    }
  };

  const getHealthStatus = (health: number): { status: string; color: string } => {
    if (health >= 90) return { status: 'Excellent', color: 'text-green-400' };
    if (health >= 80) return { status: 'Good', color: 'text-green-300' };
    if (health >= 70) return { status: 'Fair', color: 'text-yellow-400' };
    if (health >= 60) return { status: 'Poor', color: 'text-orange-400' };
    return { status: 'Critical', color: 'text-red-400' };
  };

  const getServiceStatus = (status: string): { status: string; color: string } => {
    switch (status.toLowerCase()) {
      case 'healthy':
      case 'connected':
      case 'active':
        return { status: 'Healthy', color: 'text-green-400' };
      case 'degraded':
        return { status: 'Degraded', color: 'text-yellow-400' };
      case 'unhealthy':
      case 'error':
        return { status: 'Unhealthy', color: 'text-red-400' };
      default:
        return { status: 'Unknown', color: 'text-gray-400' };
    }
  };

  return {
    overviewData,
    loading,
    error,
    lastUpdated,
    isRefreshing,
    refetch: fetchOverviewData,
    formatBytes,
    formatUptime,
    getHealthStatus,
    getServiceStatus,
  };
};
