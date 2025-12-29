const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v2';

export interface AgentRunRequest {
  team_id?: string;
  objective: string;
  input?: any;
  dag?: any;
  budgets?: {
    latency_ms?: number;
    tokens?: number;
    cost_usd?: number;
  };
  timeouts?: {
    overall_ms?: number;
    per_tool_ms?: number;
  };
  tools_allowed?: string[];
  context_refs?: string[];
  hints?: any;
}

export interface AgentRun {
  run_id: string;
  state: 'running' | 'completed' | 'failed' | 'paused';
  objective: string;
  created_at: string;
  completed_at?: string;
  budgets?: any;
}

export interface AgentEvent {
  type: 'planning' | 'message' | 'tool_start' | 'tool_end' | 'critique' | 'checkpoint' | 'handoff' | 'final' | 'heartbeat';
  run_id: string;
  [key: string]: any;
}

export interface Team {
  team_id: string;
  name: string;
  pattern: 'homogeneous' | 'heterogeneous' | 'hierarchical' | 'market';
  roles: Array<{
    name: string;
    capabilities: string[];
    tools: string[];
    limits: any;
  }>;
}

export interface Tool {
  name: string;
  version: string;
  schema: any;
  retryable: boolean;
  timeout_ms: number;
}

export interface MetaContract {
  id: string;
  name: string;
  version: string;
  description: string;
  schema: any;
  policies: string[];
  validators: any[];
  negotiators: any[];
  createdAt: string;
  updatedAt: string;
}

export interface HyperContract {
  id: string;
  name: string;
  version: string;
  description: string;
  intent: any;
  policies: any[];
  guards: any[];
  oracle: any;
  formalSpec: string;
  createdAt: string;
  updatedAt: string;
}

class VortexApiClient {
  private baseUrl: string;

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    
    const defaultHeaders = {
      'Content-Type': 'application/json',
    };

    const response = await fetch(url, {
      ...options,
      headers: {
        ...defaultHeaders,
        ...options.headers,
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Unknown error' }));
      throw new Error(error.message || `HTTP ${response.status}`);
    }

    return response.json();
  }

  // Agent API methods
  async startAgentRun(request: AgentRunRequest): Promise<ReadableStream<Uint8Array> | null> {
    const response = await fetch(`${this.baseUrl}/agents/run`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Unknown error' }));
      throw new Error(error.message || `HTTP ${response.status}`);
    }

    return response.body;
  }

  async planAgentRun(objective: string, input?: any, constraints?: any): Promise<any> {
    return this.request('/agents/plan', {
      method: 'POST',
      body: JSON.stringify({ objective, input, constraints }),
    });
  }

  async cancelAgentRun(runId: string): Promise<void> {
    await this.request(`/agents/cancel?run_id=${runId}`, {
      method: 'POST',
    });
  }

  async resumeAgentRun(runId: string): Promise<void> {
    await this.request(`/agents/resume?run_id=${runId}`, {
      method: 'POST',
    });
  }

  async getAgentEvents(runId: string): Promise<AgentEvent[]> {
    return this.request(`/agents/events?run_id=${runId}`);
  }

  async getAgentRun(runId: string): Promise<AgentRun> {
    return this.request(`/agents/runs/${runId}`);
  }

  async getTeams(): Promise<Team[]> {
    return this.request('/teams');
  }

  async createTeam(team: Team): Promise<void> {
    await this.request('/teams', {
      method: 'POST',
      body: JSON.stringify(team),
    });
  }

  async getTools(): Promise<Tool[]> {
    return this.request('/tools');
  }

  async registerTool(tool: Tool): Promise<void> {
    await this.request('/tools', {
      method: 'POST',
      body: JSON.stringify(tool),
    });
  }

  async invokeTool(tool: string, args: any): Promise<any> {
    return this.request('/tools/invoke', {
      method: 'POST',
      body: JSON.stringify({ tool, args }),
    });
  }

  // Contract API methods
  async getMetaContracts(): Promise<MetaContract[]> {
    return this.request('/contracts/meta');
  }

  async createMetaContract(contract: Omit<MetaContract, 'id' | 'createdAt' | 'updatedAt'>): Promise<MetaContract> {
    return this.request('/contracts/meta', {
      method: 'POST',
      body: JSON.stringify(contract),
    });
  }

  async getMetaContract(id: string): Promise<MetaContract> {
    return this.request(`/contracts/meta/${id}`);
  }

  async updateMetaContract(id: string, updates: Partial<MetaContract>): Promise<MetaContract> {
    return this.request(`/contracts/meta/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  async deleteMetaContract(id: string): Promise<void> {
    await this.request(`/contracts/meta/${id}`, {
      method: 'DELETE',
    });
  }

  async validateMetaContract(id: string, data: any): Promise<{ valid: boolean; errors: string[] }> {
    return this.request(`/contracts/meta/${id}/validate`, {
      method: 'POST',
      body: JSON.stringify({ data }),
    });
  }

  async getHyperContracts(): Promise<HyperContract[]> {
    return this.request('/contracts/hyper');
  }

  async createHyperContract(contract: Omit<HyperContract, 'id' | 'createdAt' | 'updatedAt'>): Promise<HyperContract> {
    return this.request('/contracts/hyper', {
      method: 'POST',
      body: JSON.stringify(contract),
    });
  }

  async getHyperContract(id: string): Promise<HyperContract> {
    return this.request(`/contracts/hyper/${id}`);
  }

  async updateHyperContract(id: string, updates: Partial<HyperContract>): Promise<HyperContract> {
    return this.request(`/contracts/hyper/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  async deleteHyperContract(id: string): Promise<void> {
    await this.request(`/contracts/hyper/${id}`, {
      method: 'DELETE',
    });
  }

  async executeHyperContract(id: string, input: any): Promise<any> {
    return this.request(`/contracts/hyper/${id}/execute`, {
      method: 'POST',
      body: JSON.stringify(input),
    });
  }

  async validateHyperContract(id: string, data: any): Promise<{ valid: boolean; errors: string[] }> {
    return this.request(`/contracts/hyper/${id}/validate`, {
      method: 'POST',
      body: JSON.stringify({ data }),
    });
  }

  async getContractAnalytics(): Promise<any> {
    return this.request('/contracts/analytics');
  }

  // Health check
  async getHealth(): Promise<any> {
    return this.request('/health');
  }

  async getMetaFeatures(): Promise<any> {
    return this.request('/meta/features');
  }
}

export const vortexApi = new VortexApiClient();
export default vortexApi;
