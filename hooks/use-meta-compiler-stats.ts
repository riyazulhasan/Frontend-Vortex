import { useState, useEffect, useCallback } from 'react';

export interface StatsCard {
  id: string;
  title: string;
  value: string | number;
  icon: string;
  color: string;
  trend: string;
  description: string;
}

export interface CompilationStats {
  totalCompilations: number;
  successfulCompilations: number;
  failedCompilations: number;
  averageCompilationTime: number;
  totalSourceLines: number;
  totalOutputLines: number;
  successRate: number;
  averageOutputSize: number;
  totalOptimizations: number;
  languages: Record<string, number>;
  optimizationLevels: Record<string, number>;
  timestamp: string;
}

export function useMetaCompilerStats() {
  const [statsCards, setStatsCards] = useState<StatsCard[]>([]);
  const [compilationStats, setCompilationStats] = useState<CompilationStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStatsCards = useCallback(async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_UNIFIED_GATEWAY_URL || 'http://192.168.1.60:8080'}/compiler/stats`);
      if (!response.ok) {
        throw new Error('Failed to fetch stats cards');
      }
      const data = await response.json();
      if (data.success) {
        setStatsCards(data.data);
      } else {
        throw new Error(data.error || 'Failed to fetch stats cards');
      }
    } catch (error) {
      console.error('Error fetching stats cards:', error);
      setError(error instanceof Error ? error.message : 'Failed to fetch stats cards');
    }
  }, []);

  const fetchCompilationStats = useCallback(async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_UNIFIED_GATEWAY_URL || 'http://192.168.1.60:8080'}/compiler/stats`);
      if (!response.ok) {
        throw new Error('Failed to fetch compilation stats');
      }
      const data = await response.json();
      if (data.success) {
        setCompilationStats(data.data);
      } else {
        throw new Error(data.error || 'Failed to fetch compilation stats');
      }
    } catch (error) {
      console.error('Error fetching compilation stats:', error);
      setError(error instanceof Error ? error.message : 'Failed to fetch compilation stats');
    }
  }, []);

  const fetchAllStats = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      await Promise.all([
        fetchStatsCards(),
        fetchCompilationStats()
      ]);
    } catch (error) {
      console.error('Error fetching all stats:', error);
    } finally {
      setIsLoading(false);
    }
  }, [fetchStatsCards, fetchCompilationStats]);

  useEffect(() => {
    fetchAllStats();
    
    // Set up real-time updates every 30 seconds
    const interval = setInterval(fetchAllStats, 30000);
    
    return () => clearInterval(interval);
  }, [fetchAllStats]);

  const refreshStats = useCallback(() => {
    fetchAllStats();
  }, [fetchAllStats]);

  return {
    statsCards,
    compilationStats,
    isLoading,
    error,
    refreshStats
  };
}
