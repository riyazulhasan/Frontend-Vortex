import { useState, useEffect, useCallback } from 'react';
import { vortexApi, AgentRun, AgentEvent, AgentRunRequest, Team, Tool } from '@/lib/vortex-api-client';

// Mock data interfaces for the UI
interface Agent {
  id: string;
  name: string;
  type: "specialist" | "coordinator" | "executor" | "monitor";
  status: "active" | "idle" | "busy" | "error";
  capabilities: string[];
  currentTask?: string;
  performance: {
    tasksCompleted: number;
    successRate: number;
    avgResponseTime: number;
  };
  lastActivity: string;
}

interface Task {
  id: string;
  title: string;
  description: string;
  status: "pending" | "in-progress" | "completed" | "failed";
  priority: "low" | "medium" | "high" | "critical";
  assignedAgents: string[];
  progress: number;
  createdAt: string;
  estimatedCompletion?: string;
}

interface WorkflowItem {
  id: string;
  name: string;
  description: string;
  status: "active" | "paused" | "completed";
  steps: Array<{
    id: string;
    name: string;
    agentType: string;
    status: "pending" | "in-progress" | "completed";
    dependencies: string[];
  }>;
  progress: number;
}

export function useAgentOrchestrator() {
  const [runs, setRuns] = useState<AgentRun[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [tools, setTools] = useState<Tool[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Mock data for the UI components
  const [agents] = useState<Agent[]>([
    {
      id: "agent-1",
      name: "Research Specialist",
      type: "specialist",
      status: "active",
      capabilities: ["web_search", "data_analysis", "report_generation"],
      currentTask: "Analyze market trends",
      performance: {
        tasksCompleted: 15,
        successRate: 94,
        avgResponseTime: 2.3
      },
      lastActivity: "2 minutes ago"
    },
    {
      id: "agent-2",
      name: "Task Coordinator",
      type: "coordinator",
      status: "busy",
      capabilities: ["task_assignment", "workflow_management", "resource_allocation"],
      currentTask: "Coordinating team workflow",
      performance: {
        tasksCompleted: 8,
        successRate: 87,
        avgResponseTime: 1.8
      },
      lastActivity: "1 minute ago"
    },
    {
      id: "agent-3",
      name: "Code Executor",
      type: "executor",
      status: "idle",
      capabilities: ["code_execution", "testing", "deployment"],
      performance: {
        tasksCompleted: 23,
        successRate: 91,
        avgResponseTime: 3.1
      },
      lastActivity: "5 minutes ago"
    }
  ]);

  const [tasks] = useState<Task[]>([
    {
      id: "task-1",
      title: "Market Analysis Report",
      description: "Generate comprehensive market analysis for Q4 2024",
      status: "in-progress",
      priority: "high",
      assignedAgents: ["agent-1"],
      progress: 65,
      createdAt: "2024-01-15T10:00:00Z"
    },
    {
      id: "task-2",
      title: "Code Review",
      description: "Review and test new feature implementation",
      status: "pending",
      priority: "medium",
      assignedAgents: ["agent-3"],
      progress: 0,
      createdAt: "2024-01-15T11:30:00Z"
    },
    {
      id: "task-3",
      title: "Team Coordination",
      description: "Coordinate team activities for project milestone",
      status: "completed",
      priority: "critical",
      assignedAgents: ["agent-2"],
      progress: 100,
      createdAt: "2024-01-15T09:00:00Z"
    }
  ]);

  const [workflows] = useState<WorkflowItem[]>([
    {
      id: "workflow-1",
      name: "Data Processing Pipeline",
      description: "End-to-end data processing and analysis workflow",
      status: "active",
      progress: 75,
      steps: [
        {
          id: "step-1",
          name: "Data Collection",
          agentType: "specialist",
          status: "completed",
          dependencies: []
        },
        {
          id: "step-2",
          name: "Data Cleaning",
          agentType: "executor",
          status: "in-progress",
          dependencies: ["step-1"]
        },
        {
          id: "step-3",
          name: "Analysis",
          agentType: "specialist",
          status: "pending",
          dependencies: ["step-2"]
        },
        {
          id: "step-4",
          name: "Report Generation",
          agentType: "executor",
          status: "pending",
          dependencies: ["step-3"]
        }
      ]
    }
  ]);

  // Load initial data
  useEffect(() => {
    loadTeams();
    loadTools();
  }, []);

  const loadTeams = useCallback(async () => {
    try {
      setLoading(true);
      const teamsData = await vortexApi.getTeams();
      setTeams(teamsData);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadTools = useCallback(async () => {
    try {
      setLoading(true);
      const toolsData = await vortexApi.getTools();
      setTools(toolsData);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const startRun = useCallback(async (request: AgentRunRequest): Promise<ReadableStream<Uint8Array> | null> => {
    try {
      setLoading(true);
      setError(null);
      const stream = await vortexApi.startAgentRun(request);
      return stream;
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const planRun = useCallback(async (objective: string, input?: any, constraints?: any) => {
    try {
      setLoading(true);
      setError(null);
      const plan = await vortexApi.planAgentRun(objective, input, constraints);
      return plan;
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const cancelRun = useCallback(async (runId: string) => {
    try {
      setLoading(true);
      setError(null);
      await vortexApi.cancelAgentRun(runId);
      setRuns(prev => prev.map(run => 
        run.run_id === runId ? { ...run, state: 'paused' as const } : run
      ));
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const resumeRun = useCallback(async (runId: string) => {
    try {
      setLoading(true);
      setError(null);
      await vortexApi.resumeAgentRun(runId);
      setRuns(prev => prev.map(run => 
        run.run_id === runId ? { ...run, state: 'running' as const } : run
      ));
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const getRunEvents = useCallback(async (runId: string): Promise<AgentEvent[]> => {
    try {
      setLoading(true);
      setError(null);
      const events = await vortexApi.getAgentEvents(runId);
      return events;
    } catch (err: any) {
      setError(err.message);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const getRun = useCallback(async (runId: string): Promise<AgentRun | null> => {
    try {
      setLoading(true);
      setError(null);
      const run = await vortexApi.getAgentRun(runId);
      setRuns(prev => {
        const existing = prev.find(r => r.run_id === runId);
        if (existing) {
          return prev.map(r => r.run_id === runId ? run : r);
        } else {
          return [...prev, run];
        }
      });
      return run;
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const createTeam = useCallback(async (team: Team) => {
    try {
      setLoading(true);
      setError(null);
      await vortexApi.createTeam(team);
      await loadTeams();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [loadTeams]);

  const registerTool = useCallback(async (tool: Tool) => {
    try {
      setLoading(true);
      setError(null);
      await vortexApi.registerTool(tool);
      await loadTools();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [loadTools]);

  const invokeTool = useCallback(async (tool: string, args: any) => {
    try {
      setLoading(true);
      setError(null);
      const result = await vortexApi.invokeTool(tool, args);
      return result;
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // Mock functions for UI interactions
  const createAgent = useCallback(async (agentData: Partial<Agent>) => {
    console.log('Creating agent:', agentData);
    // In a real implementation, this would call the API
  }, []);

  const createTask = useCallback(async (taskData: Partial<Task>) => {
    console.log('Creating task:', taskData);
    // In a real implementation, this would call the API
  }, []);

  const createWorkflow = useCallback(async (workflowData: Partial<WorkflowItem>) => {
    console.log('Creating workflow:', workflowData);
    // In a real implementation, this would call the API
  }, []);

  const deployAgent = useCallback(async (agentId: string) => {
    console.log('Deploying agent:', agentId);
    // In a real implementation, this would call the API
  }, []);

  const assignTask = useCallback(async (taskId: string, agentId: string) => {
    console.log('Assigning task:', taskId, 'to agent:', agentId);
    // In a real implementation, this would call the API
  }, []);

  const startWorkflow = useCallback(async (workflowId: string) => {
    console.log('Starting workflow:', workflowId);
    // In a real implementation, this would call the API
  }, []);

  const refreshData = useCallback(async () => {
    console.log('Refreshing data...');
    // In a real implementation, this would refresh all data
  }, []);

  return {
    // Real API data
    runs,
    teams,
    tools,
    loading,
    error,
    startRun,
    planRun,
    cancelRun,
    resumeRun,
    getRunEvents,
    getRun,
    createTeam,
    registerTool,
    invokeTool,
    loadTeams,
    loadTools,
    // Mock UI data
    agents,
    tasks,
    workflows,
    createAgent,
    createTask,
    createWorkflow,
    deployAgent,
    assignTask,
    startWorkflow,
    refreshData,
  };
}

export function useAgentRun(runId: string | null) {
  const [run, setRun] = useState<AgentRun | null>(null);
  const [events, setEvents] = useState<AgentEvent[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (runId) {
      loadRun();
      loadEvents();
    }
  }, [runId]);

  const loadRun = useCallback(async () => {
    if (!runId) return;
    
    try {
      setLoading(true);
      setError(null);
      const runData = await vortexApi.getAgentRun(runId);
      setRun(runData);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [runId]);

  const loadEvents = useCallback(async () => {
    if (!runId) return;
    
    try {
      setLoading(true);
      setError(null);
      const eventsData = await vortexApi.getAgentEvents(runId);
      setEvents(eventsData);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [runId]);

  const refresh = useCallback(() => {
    loadRun();
    loadEvents();
  }, [loadRun, loadEvents]);

  return {
    run,
    events,
    loading,
    error,
    refresh,
  };
}

export function useAgentStream() {
  const [isStreaming, setIsStreaming] = useState(false);
  const [events, setEvents] = useState<AgentEvent[]>([]);
  const [error, setError] = useState<string | null>(null);

  const startStream = useCallback(async (request: AgentRunRequest) => {
    try {
      setIsStreaming(true);
      setError(null);
      setEvents([]);

      const stream = await vortexApi.startAgentRun(request);
      if (!stream) {
        throw new Error('Failed to start stream');
      }

      const reader = stream.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const eventData = JSON.parse(line.slice(6));
              setEvents(prev => [...prev, eventData]);
            } catch (err) {
              console.warn('Failed to parse event:', line);
            }
          }
        }
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsStreaming(false);
    }
  }, []);

  const stopStream = useCallback(() => {
    setIsStreaming(false);
  }, []);

  return {
    isStreaming,
    events,
    error,
    startStream,
    stopStream,
  };
}