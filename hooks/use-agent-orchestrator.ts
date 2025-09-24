import { useState, useEffect, useCallback } from 'react';
import { apiClient } from '@/lib/api-client';

export interface Agent {
  id: string;
  name: string;
  type: 'specialist' | 'coordinator' | 'executor' | 'monitor';
  status: 'active' | 'idle' | 'busy' | 'error';
  capabilities: string[];
  currentTask?: string;
  performance: {
    tasksCompleted: number;
    successRate: number;
    avgResponseTime: number;
  };
  lastActivity: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed' | 'failed';
  priority: 'low' | 'medium' | 'high' | 'critical';
  assignedAgents: string[];
  progress: number;
  createdAt: string;
  estimatedCompletion?: string;
}

export interface Workflow {
  id: string;
  name: string;
  description: string;
  status: 'draft' | 'active' | 'paused' | 'completed';
  steps: Array<{
    id: string;
    name: string;
    agentType: string;
    status: 'pending' | 'in-progress' | 'completed';
    dependencies: string[];
  }>;
  progress: number;
}

export function useAgentOrchestrator() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [workflows, setWorkflows] = useState<Workflow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAgents = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiClient.request('/agents', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });
      setAgents(response.data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch agents');
      // Fallback to mock data
      setAgents([
        {
          id: "agent-001",
          name: "Data Analyst Alpha",
          type: "specialist",
          status: "active",
          capabilities: ["data-analysis", "pattern-recognition", "statistical-modeling"],
          currentTask: "Analyzing user behavior patterns",
          performance: { tasksCompleted: 247, successRate: 96.8, avgResponseTime: 1.2 },
          lastActivity: "2 minutes ago",
        },
        {
          id: "agent-002",
          name: "Task Coordinator Beta",
          type: "coordinator",
          status: "busy",
          capabilities: ["task-management", "resource-allocation", "workflow-optimization"],
          currentTask: "Coordinating multi-agent workflow",
          performance: { tasksCompleted: 189, successRate: 98.2, avgResponseTime: 0.8 },
          lastActivity: "30 seconds ago",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchTasks = useCallback(async () => {
    try {
      const response = await apiClient.request('/tasks', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });
      setTasks(response.data || []);
    } catch (err) {
      // Fallback to mock data
      setTasks([
        {
          id: "task-001",
          title: "User Behavior Analysis",
          description: "Analyze user interaction patterns to identify optimization opportunities",
          status: "in-progress",
          priority: "high",
          assignedAgents: ["agent-001", "agent-004"],
          progress: 67,
          createdAt: "2024-01-15T10:30:00Z",
          estimatedCompletion: "2024-01-15T14:00:00Z",
        },
        {
          id: "task-002",
          title: "API Performance Optimization",
          description: "Optimize API endpoints for better response times and throughput",
          status: "pending",
          priority: "medium",
          assignedAgents: ["agent-003"],
          progress: 0,
          createdAt: "2024-01-15T11:00:00Z",
        },
      ]);
    }
  }, []);

  const fetchWorkflows = useCallback(async () => {
    try {
      const response = await apiClient.request('/workflows', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });
      setWorkflows(response.data || []);
    } catch (err) {
      // Fallback to mock data
      setWorkflows([
        {
          id: "workflow-001",
          name: "Data Processing Pipeline",
          description: "End-to-end data processing and analysis workflow",
          status: "active",
          progress: 45,
          steps: [
            { id: "step-1", name: "Data Ingestion", agentType: "executor", status: "completed", dependencies: [] },
            { id: "step-2", name: "Data Validation", agentType: "specialist", status: "in-progress", dependencies: ["step-1"] },
            { id: "step-3", name: "Analysis", agentType: "specialist", status: "pending", dependencies: ["step-2"] },
            { id: "step-4", name: "Report Generation", agentType: "executor", status: "pending", dependencies: ["step-3"] },
          ],
        },
      ]);
    }
  }, []);

  const createAgent = useCallback(async (data: Partial<Agent>) => {
    try {
      const response = await apiClient.request('/agents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      await fetchAgents();
      return response.data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create agent');
      throw err;
    }
  }, [fetchAgents]);

  const createTask = useCallback(async (data: Partial<Task>) => {
    try {
      const response = await apiClient.request('/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      await fetchTasks();
      return response.data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create task');
      throw err;
    }
  }, [fetchTasks]);

  const createWorkflow = useCallback(async (data: Partial<Workflow>) => {
    try {
      const response = await apiClient.request('/workflows', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      await fetchWorkflows();
      return response.data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create workflow');
      throw err;
    }
  }, [fetchWorkflows]);

  const deployAgent = useCallback(async (agentId: string) => {
    try {
      const response = await apiClient.request(`/agents/${agentId}/deploy`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      await fetchAgents();
      return response.data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to deploy agent');
      throw err;
    }
  }, [fetchAgents]);

  const assignTask = useCallback(async (taskId: string, agentIds: string[]) => {
    try {
      const response = await apiClient.request(`/tasks/${taskId}/assign`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ agentIds })
      });
      await fetchTasks();
      return response.data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to assign task');
      throw err;
    }
  }, [fetchTasks]);

  const startWorkflow = useCallback(async (workflowId: string) => {
    try {
      const response = await apiClient.request(`/workflows/${workflowId}/start`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      await fetchWorkflows();
      return response.data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to start workflow');
      throw err;
    }
  }, [fetchWorkflows]);

  useEffect(() => {
    fetchAgents();
    fetchTasks();
    fetchWorkflows();
  }, [fetchAgents, fetchTasks, fetchWorkflows]);

  return {
    agents,
    tasks,
    workflows,
    loading,
    error,
    createAgent,
    createTask,
    createWorkflow,
    deployAgent,
    assignTask,
    startWorkflow,
    refreshData: () => {
      fetchAgents();
      fetchTasks();
      fetchWorkflows();
    },
  };
}
