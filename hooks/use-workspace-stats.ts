import { useState, useEffect, useCallback } from 'react';
import { apiClient } from '@/lib/api-client';

export interface WorkspaceStats {
  activePrompts: number;
  totalOptimizations: number;
  averageScore: number;
  templatesUsed: number;
  lastUpdated: string;
}

export interface RecentActivity {
  id: string;
  type: 'optimization' | 'template';
  prompt?: string;
  template?: string;
  score?: number;
  usage?: number;
  timestamp: string;
  optimizationType?: string;
  category?: string;
}

export interface WorkspaceAnalytics {
  weeklyOptimizations: number[];
  scoreTrend: number[];
  templateUsage: Record<string, number>;
  insights: Array<{
    type: 'improvement' | 'suggestion' | 'achievement';
    message: string;
    impact: 'high' | 'medium' | 'low';
    timestamp: string;
  }>;
}

export interface WorkspaceData {
  stats: WorkspaceStats;
  recentActivity: RecentActivity[];
  analytics: WorkspaceAnalytics;
}

export function useWorkspaceStats() {
  const [workspaceData, setWorkspaceData] = useState<WorkspaceData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Mock data for fallback
  const mockWorkspaceData: WorkspaceData = {
    stats: {
      activePrompts: 12,
      totalOptimizations: 1247,
      averageScore: 89.5,
      templatesUsed: 23,
      lastUpdated: new Date().toISOString()
    },
    recentActivity: [
      {
        id: '1',
        type: 'optimization',
        prompt: 'Write a creative story about AI',
        score: 92,
        timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
        optimizationType: 'creativity'
      },
      {
        id: '2',
        type: 'template',
        template: 'Meta-Prompt Generator',
        usage: 15,
        timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
        category: 'Meta-Engineering'
      },
      {
        id: '3',
        type: 'optimization',
        prompt: 'Explain quantum computing',
        score: 88,
        timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
        optimizationType: 'technical'
      },
      {
        id: '4',
        type: 'template',
        template: 'Creative Writing Assistant',
        usage: 8,
        timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
        category: 'Creative'
      },
      {
        id: '5',
        type: 'optimization',
        prompt: 'Generate marketing copy for a new product',
        score: 95,
        timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
        optimizationType: 'effectiveness'
      }
    ],
    analytics: {
      weeklyOptimizations: [12, 15, 18, 22, 19, 25, 28],
      scoreTrend: [85, 87, 89, 91, 88, 92, 89],
      templateUsage: {
        'Meta-Prompt Generator': 15,
        'Creative Writing Assistant': 12,
        'Technical Documentation': 8,
        'Code Review Assistant': 7
      },
      insights: [
        {
          type: 'improvement',
          message: 'Your prompt clarity has improved by 15% this week',
          impact: 'high',
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
        },
        {
          type: 'suggestion',
          message: 'Consider using more specific examples in your prompts',
          impact: 'medium',
          timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString()
        },
        {
          type: 'achievement',
          message: 'You\'ve reached 90%+ optimization rate for 3 consecutive days!',
          impact: 'high',
          timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString()
        }
      ]
    }
  };

  // Fetch workspace stats
  const fetchStats = useCallback(async () => {
    try {
      const response = await apiClient.getWorkspaceStats() as { success: boolean; data: WorkspaceStats; error?: string };
      
      if (response.success) {
        return response.data;
      } else {
        throw new Error(response.error || 'Failed to fetch workspace stats');
      }
    } catch (error) {
      console.error('Error fetching workspace stats:', error);
      return mockWorkspaceData.stats;
    }
  }, []);

  // Fetch recent activity
  const fetchActivity = useCallback(async () => {
    try {
      const response = await apiClient.getWorkspaceActivity(5, 0) as { success: boolean; data: { activities: RecentActivity[]; total: number; hasMore: boolean }; error?: string };
      
      if (response.success) {
        return response.data.activities;
      } else {
        throw new Error(response.error || 'Failed to fetch recent activity');
      }
    } catch (error) {
      console.error('Error fetching recent activity:', error);
      return mockWorkspaceData.recentActivity;
    }
  }, []);

  // Fetch analytics
  const fetchAnalytics = useCallback(async () => {
    try {
      const response = await apiClient.getWorkspaceAnalytics() as { success: boolean; data: WorkspaceAnalytics; error?: string };
      
      if (response.success) {
        return response.data;
      } else {
        throw new Error(response.error || 'Failed to fetch analytics');
      }
    } catch (error) {
      console.error('Error fetching analytics:', error);
      return mockWorkspaceData.analytics;
    }
  }, []);

  // Load all workspace data
  const loadWorkspaceData = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const [stats, recentActivity, analytics] = await Promise.all([
        fetchStats(),
        fetchActivity(),
        fetchAnalytics()
      ]);

      setWorkspaceData({
        stats,
        recentActivity,
        analytics
      });
    } catch (error) {
      console.error('Error loading workspace data:', error);
      setError(error instanceof Error ? error.message : 'Failed to load workspace data');
      // Use mock data as fallback
      setWorkspaceData(mockWorkspaceData);
    } finally {
      setIsLoading(false);
    }
  }, [fetchStats, fetchActivity, fetchAnalytics]);

  // Initial data fetch
  useEffect(() => {
    loadWorkspaceData();
  }, [loadWorkspaceData]);

  // Auto-refresh every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      loadWorkspaceData();
    }, 30000);

    return () => clearInterval(interval);
  }, [loadWorkspaceData]);

  return {
    workspaceData,
    isLoading,
    error,
    refresh: loadWorkspaceData
  };
}
