import { useState, useEffect, useCallback } from 'react';
import { apiClient } from '@/lib/api-client';

// Types for workspace data
export interface WorkspaceProject {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'draft' | 'archived';
  createdAt: string;
  lastModified: string;
  promptCount: number;
  averageScore: number;
  tags: string[];
  templates: string[];
}

export interface WorkspaceAnalytics {
  overview: {
    totalProjects: number;
    activeProjects: number;
    totalPrompts: number;
    averageScore: number;
    optimizationRate: number;
  };
  performance: {
    weeklyOptimizations: number[];
    scoreTrend: number[];
    templateUsage: Record<string, number>;
  };
  insights: Array<{
    type: 'improvement' | 'suggestion' | 'achievement';
    message: string;
    impact: 'high' | 'medium' | 'low';
  }>;
}

export interface WorkspaceSettings {
  preferences: {
    autoOptimize: boolean;
    notifications: {
      email: boolean;
      browser: boolean;
      weekly: boolean;
    };
    defaultTemplate: string;
    optimizationLevel: 'conservative' | 'balanced' | 'aggressive';
  };
  integrations: {
    openai: {
      enabled: boolean;
      model: string;
      temperature: number;
    };
    anthropic: {
      enabled: boolean;
      model: string;
      temperature: number;
    };
  };
  workspace: {
    name: string;
    description: string;
    theme: 'light' | 'dark';
    language: string;
  };
}

export interface CustomTemplate {
  id: string;
  name: string;
  category: string;
  description: string;
  template: string;
  parameters: string[];
  usage: number;
  rating: number;
  createdAt: string;
  isCustom: boolean;
}

export interface WorkspaceData {
  projects: WorkspaceProject[];
  analytics: WorkspaceAnalytics;
  settings: WorkspaceSettings;
  customTemplates: CustomTemplate[];
}

export function useWorkspace() {
  const [workspaceData, setWorkspaceData] = useState<WorkspaceData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Mock data for fallback
  const mockWorkspaceData: WorkspaceData = {
    projects: [
      {
        id: '1',
        name: 'AI Content Generator',
        description: 'Advanced prompt engineering for content creation',
        status: 'active',
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        lastModified: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        promptCount: 24,
        averageScore: 87,
        tags: ['content', 'ai', 'writing'],
        templates: ['creative-writing', 'technical-writing']
      },
      {
        id: '2',
        name: 'Code Review Assistant',
        description: 'Automated code review and optimization prompts',
        status: 'active',
        createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
        lastModified: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        promptCount: 18,
        averageScore: 92,
        tags: ['programming', 'review', 'optimization'],
        templates: ['code-review', 'debugging']
      }
    ],
    analytics: {
      overview: {
        totalProjects: 2,
        activeProjects: 2,
        totalPrompts: 42,
        averageScore: 89.5,
        optimizationRate: 94.2
      },
      performance: {
        weeklyOptimizations: [12, 15, 18, 22, 19, 25, 28],
        scoreTrend: [85, 87, 89, 91, 88, 92, 89],
        templateUsage: {
          'creative-writing': 15,
          'technical-writing': 12,
          'code-review': 8,
          'debugging': 7
        }
      },
      insights: [
        {
          type: 'improvement',
          message: 'Your prompt clarity has improved by 15% this week',
          impact: 'high'
        },
        {
          type: 'suggestion',
          message: 'Consider using more specific examples in your prompts',
          impact: 'medium'
        },
        {
          type: 'achievement',
          message: 'You\'ve reached 90%+ optimization rate for 3 consecutive days!',
          impact: 'high'
        }
      ]
    },
    settings: {
      preferences: {
        autoOptimize: true,
        notifications: {
          email: true,
          browser: true,
          weekly: true
        },
        defaultTemplate: 'creative-writing',
        optimizationLevel: 'balanced'
      },
      integrations: {
        openai: {
          enabled: true,
          model: 'gpt-4',
          temperature: 0.7
        },
        anthropic: {
          enabled: false,
          model: 'claude-3',
          temperature: 0.7
        }
      },
      workspace: {
        name: 'VORTEX AI Platform',
        description: 'Advanced AI orchestration and prompt engineering workspace',
        theme: 'dark',
        language: 'en'
      }
    },
    customTemplates: [
      {
        id: '1',
        name: 'Advanced Code Review',
        description: 'Comprehensive code review template with security focus',
        template: 'Review the following code for security vulnerabilities, performance issues, and best practices:\n\n{code}\n\nProvide specific recommendations and examples.',
        parameters: ['code'],
        category: 'programming',
        usage: 23,
        rating: 4.8,
        isCustom: true,
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
      }
    ]
  };

  // Fetch workspace projects
  const fetchProjects = useCallback(async () => {
    try {
      const response = await apiClient.getPromptWorkspace() as { success: boolean; data: any; error?: string };
      if (response.success && response.data?.projects) {
        return response.data.projects;
      }
      throw new Error(response.error || 'Failed to fetch projects');
    } catch (error) {
      console.error('Error fetching projects:', error);
      return mockWorkspaceData.projects;
    }
  }, []);

  // Fetch workspace analytics
  const fetchAnalytics = useCallback(async () => {
    try {
      const response = await apiClient.getPromptWorkspace() as { success: boolean; data: any; error?: string };
      if (response.success && response.data?.analytics) {
        return response.data.analytics;
      }
      throw new Error(response.error || 'Failed to fetch analytics');
    } catch (error) {
      console.error('Error fetching analytics:', error);
      return mockWorkspaceData.analytics;
    }
  }, []);

  // Fetch workspace settings
  const fetchSettings = useCallback(async () => {
    try {
      const response = await apiClient.getPromptWorkspace() as { success: boolean; data: any; error?: string };
      if (response.success && response.data?.settings) {
        return response.data.settings;
      }
      throw new Error(response.error || 'Failed to fetch settings');
    } catch (error) {
      console.error('Error fetching settings:', error);
      return mockWorkspaceData.settings;
    }
  }, []);

  // Fetch custom templates
  const fetchCustomTemplates = useCallback(async () => {
    try {
      const response = await apiClient.getPromptTemplates() as { success: boolean; data: any; error?: string };
      if (response.success && response.data) {
        return response.data;
      }
      throw new Error(response.error || 'Failed to fetch custom templates');
    } catch (error) {
      console.error('Error fetching custom templates:', error);
      return mockWorkspaceData.customTemplates;
    }
  }, []);

  // Load all workspace data
  const loadWorkspaceData = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const [projects, analytics, settings, customTemplates] = await Promise.all([
        fetchProjects(),
        fetchAnalytics(),
        fetchSettings(),
        fetchCustomTemplates()
      ]);

      setWorkspaceData({
        projects: projects || mockWorkspaceData.projects,
        analytics: analytics || mockWorkspaceData.analytics,
        settings: settings || mockWorkspaceData.settings,
        customTemplates: customTemplates || mockWorkspaceData.customTemplates
      });
    } catch (error) {
      console.error('Error loading workspace data:', error);
      setError(error instanceof Error ? error.message : 'Failed to load workspace data');
      // Use mock data as fallback
      setWorkspaceData(mockWorkspaceData);
    } finally {
      setIsLoading(false);
    }
  }, [fetchProjects, fetchAnalytics, fetchSettings, fetchCustomTemplates]);

  // Create new project
  const createProject = useCallback(async (projectData: { name: string; description?: string; tags?: string[] }) => {
    try {
      // For now, just add to local state since we don't have a specific API endpoint
      const newProject = {
        id: Date.now().toString(),
        name: projectData.name,
        description: projectData.description || '',
        status: 'active' as const,
        createdAt: new Date().toISOString(),
        lastModified: new Date().toISOString(),
        promptCount: 0,
        averageScore: 0,
        tags: projectData.tags || [],
        templates: []
      };
      
      setWorkspaceData(prev => prev ? {
        ...prev,
        projects: [...prev.projects, newProject]
      } : null);
      
      return newProject;
    } catch (error) {
      console.error('Error creating project:', error);
      throw error;
    }
  }, []);

  // Create custom template
  const createCustomTemplate = useCallback(async (templateData: {
    name: string;
    category?: string;
    description?: string;
    template: string;
    parameters?: string[];
  }) => {
    try {
      // For now, just add to local state since we don't have a specific API endpoint
      const newTemplate = {
        id: Date.now().toString(),
        name: templateData.name,
        description: templateData.description || '',
        template: templateData.template,
        parameters: templateData.parameters || [],
        category: templateData.category || 'custom',
        usage: 0,
        rating: 0,
        isCustom: true,
        createdAt: new Date().toISOString()
      };
      
      setWorkspaceData(prev => prev ? {
        ...prev,
        customTemplates: [...prev.customTemplates, newTemplate]
      } : null);
      
      return newTemplate;
    } catch (error) {
      console.error('Error creating custom template:', error);
      throw error;
    }
  }, []);

  // Update workspace settings
  const updateSettings = useCallback(async (settingsData: Partial<WorkspaceSettings>) => {
    try {
      // For now, just update local state since we don't have a specific API endpoint
      setWorkspaceData(prev => prev ? {
        ...prev,
        settings: {
          ...prev.settings,
          ...settingsData
        }
      } : null);
      
      return settingsData;
    } catch (error) {
      console.error('Error updating settings:', error);
      throw error;
    }
  }, []);

  // Load data on mount
  useEffect(() => {
    loadWorkspaceData();
  }, [loadWorkspaceData]);

  return {
    workspaceData,
    isLoading,
    error,
    loadWorkspaceData,
    createProject,
    createCustomTemplate,
    updateSettings,
    refreshData: loadWorkspaceData
  };
}
