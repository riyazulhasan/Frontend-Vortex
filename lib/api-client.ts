// API Client for VORTEX Backend Services
// Note: This is for browser/frontend use only
const API_BASE_URLS = {
  authService: process.env.NEXT_PUBLIC_AUTH_SERVICE_URL || 'http://192.168.1.60:3009',
  contextEngine: process.env.NEXT_PUBLIC_CONTEXT_ENGINE_URL || 'http://192.168.1.60:3001',
  semanticChunker: process.env.NEXT_PUBLIC_SEMANTIC_CHUNKER_URL || 'http://192.168.1.60:3002',
  multimodalContext: process.env.NEXT_PUBLIC_MULTIMODAL_CONTEXT_URL || 'http://192.168.1.60:3003',
  metaIntegrationOS: process.env.NEXT_PUBLIC_META_INTEGRATION_OS_URL || 'http://192.168.1.60:3004',
  superAgentOrchestrator: process.env.NEXT_PUBLIC_SUPER_AGENT_ORCHESTRATOR_URL || 'http://192.168.1.60:3005',
  routerSystem: process.env.NEXT_PUBLIC_ROUTER_SYSTEM_URL || 'http://192.168.1.60:3006',
  ragEngine: process.env.NEXT_PUBLIC_RAG_ENGINE_URL || 'http://192.168.1.60:3007',
  promptEngine: process.env.NEXT_PUBLIC_PROMPT_ENGINE_URL || 'http://localhost:3010',
  metaCompiler: process.env.NEXT_PUBLIC_META_COMPILER_URL || 'http://localhost:3011',
  uiUxEngine: process.env.NEXT_PUBLIC_UI_UX_ENGINE_URL || 'http://192.168.1.60:3008',
  mcpHub: process.env.NEXT_PUBLIC_MCP_HUB_URL || 'http://192.168.1.60:8080',
  unifiedPluginHost: process.env.NEXT_PUBLIC_UNIFIED_PLUGIN_HOST_URL || 'http://192.168.1.60:8081',
};

class ApiClient {
  private getAuthHeaders(): Record<string, string> {
    const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
    return token ? { 'Authorization': `Bearer ${token}` } : {};
  }

  private async request<T>(
    url: string,
    options: RequestInit = {}
  ): Promise<T> {
    const defaultHeaders = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'Cache-Control': 'no-cache',
      'Pragma': 'no-cache',
      ...this.getAuthHeaders(),
    };

    const response = await fetch(url, {
      mode: 'cors',
      credentials: 'include',
      headers: {
        ...defaultHeaders,
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      let errorMessage = `API request failed: ${response.status} ${response.statusText}`;
      
      try {
        const errorData = await response.json();
        errorMessage = errorData.error || errorData.message || errorMessage;
      } catch (e) {
        // If response is not JSON, use the status text
        const responseText = await response.text();
        if (responseText) {
          errorMessage = responseText;
        }
      }
      
      throw new Error(errorMessage);
    }

    // Handle empty responses
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      return response.json();
    } else {
      const text = await response.text();
      return text ? JSON.parse(text) : {} as T;
    }
  }

  // Authentication API
  async login(credentials: { email: string; password: string }) {
    return this.request(`${API_BASE_URLS.authService}/login`, {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  async register(credentials: { 
    email: string; 
    password: string; 
    name: string; 
    organization?: string 
  }) {
    return this.request(`${API_BASE_URLS.authService}/register`, {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  async logout(refreshToken: string) {
    return this.request(`${API_BASE_URLS.authService}/logout`, {
      method: 'POST',
      body: JSON.stringify({ refreshToken }),
    });
  }

  async getCurrentUser() {
    return this.request(`${API_BASE_URLS.authService}/me`);
  }

  async updateProfile(data: { name?: string; organization?: string }) {
    return this.request(`${API_BASE_URLS.authService}/profile`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async changePassword(data: { currentPassword: string; newPassword: string }) {
    return this.request(`${API_BASE_URLS.authService}/password`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async refreshToken(refreshToken: string) {
    return this.request(`${API_BASE_URLS.authService}/refresh`, {
      method: 'POST',
      body: JSON.stringify({ refreshToken }),
    });
  }

  async verifyToken(token: string) {
    return this.request(`${API_BASE_URLS.authService}/verify`, {
      method: 'POST',
      body: JSON.stringify({ token }),
    });
  }

  // Context Engine API
  async createSession(userId: string, title: string, metadata?: Record<string, any>) {
    return this.request(`${API_BASE_URLS.contextEngine}/sessions`, {
      method: 'POST',
      body: JSON.stringify({ userId, title, metadata }),
    });
  }

  async getSession(sessionId: string) {
    return this.request(`${API_BASE_URLS.contextEngine}/sessions/${sessionId}`);
  }

  async getUserSessions(userId: string, limit = 50, offset = 0) {
    return this.request(`${API_BASE_URLS.contextEngine}/users/${userId}/sessions?limit=${limit}&offset=${offset}`);
  }

  async addMessage(sessionId: string, role: 'user' | 'assistant' | 'system', content: string, metadata?: Record<string, any>, importance = 0.5) {
    return this.request(`${API_BASE_URLS.contextEngine}/sessions/${sessionId}/messages`, {
      method: 'POST',
      body: JSON.stringify({ role, content, metadata, importance }),
    });
  }

  async getContext(query: {
    sessionId: string;
    query?: string;
    limit?: number;
    includeEmbeddings?: boolean;
    filters?: any;
  }) {
    return this.request(`${API_BASE_URLS.contextEngine}/context`, {
      method: 'POST',
      body: JSON.stringify(query),
    });
  }

  async getCrossSessionContext(userId: string, query: string, limit = 10) {
    return this.request(`${API_BASE_URLS.contextEngine}/context/cross-session`, {
      method: 'POST',
      body: JSON.stringify({ userId, query, limit }),
    });
  }

  async getMemoryVaultStats(userId: string) {
    return this.request(`${API_BASE_URLS.contextEngine}/users/${userId}/memory-vault/stats`);
  }

  async updateSession(sessionId: string, updates: any) {
    return this.request(`${API_BASE_URLS.contextEngine}/sessions/${sessionId}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  async deleteSession(sessionId: string) {
    return this.request(`${API_BASE_URLS.contextEngine}/sessions/${sessionId}`, {
      method: 'DELETE',
    });
  }

  // Semantic Chunker API
  async chunkText(text: string, options?: any) {
    return this.request(`${API_BASE_URLS.semanticChunker}/chunk`, {
      method: 'POST',
      body: JSON.stringify({ text, options }),
    });
  }

  async batchChunkText(texts: string[], options?: any) {
    return this.request(`${API_BASE_URLS.semanticChunker}/chunk/batch`, {
      method: 'POST',
      body: JSON.stringify({ texts, options }),
    });
  }

  // Multi-Modal Context API
  async uploadImage(imageFile: File) {
    const formData = new FormData();
    formData.append('image', imageFile);
    
    return this.request(`${API_BASE_URLS.multimodalContext}/upload/image`, {
      method: 'POST',
      body: formData,
      headers: {}, // Let browser set Content-Type for FormData
    });
  }

  async uploadAudio(audioFile: File) {
    const formData = new FormData();
    formData.append('audio', audioFile);
    
    return this.request(`${API_BASE_URLS.multimodalContext}/upload/audio`, {
      method: 'POST',
      body: formData,
      headers: {}, // Let browser set Content-Type for FormData
    });
  }

  async uploadText(text: string, metadata?: any) {
    return this.request(`${API_BASE_URLS.multimodalContext}/upload/text`, {
      method: 'POST',
      body: JSON.stringify({ text, metadata }),
    });
  }

  async searchMultimodal(query: string, types?: string[], limit = 10, threshold = 0.7) {
    return this.request(`${API_BASE_URLS.multimodalContext}/search`, {
      method: 'POST',
      body: JSON.stringify({ query, types, limit, threshold }),
    });
  }

  async getMultimodalItems(type: 'text' | 'image' | 'audio', limit = 50, offset = 0) {
    return this.request(`${API_BASE_URLS.multimodalContext}/items/${type}?limit=${limit}&offset=${offset}`);
  }

  async getMultimodalItem(itemId: string) {
    return this.request(`${API_BASE_URLS.multimodalContext}/items/${itemId}`);
  }

  async getMultimodalStats() {
    return this.request(`${API_BASE_URLS.multimodalContext}/stats`);
  }

  // MCP Hub API
  async getTools() {
    return this.request(`${API_BASE_URLS.mcpHub}/tools`);
  }

  async executeTool(tool: string, params: Record<string, any>, preferredServer?: string) {
    return this.request(`${API_BASE_URLS.mcpHub}/tools/execute`, {
      method: 'POST',
      body: JSON.stringify({ tool, params, preferredServer }),
    });
  }

  async reloadServers(servers: any[]) {
    return this.request(`${API_BASE_URLS.mcpHub}/admin/reload`, {
      method: 'POST',
      body: JSON.stringify(servers),
    });
  }

  // Unified Plugin Host API
  async invokePlugin(slot: string, op: string, payload: any, tenant?: string) {
    return this.request(`${API_BASE_URLS.unifiedPluginHost}/v1/invoke`, {
      method: 'POST',
      body: JSON.stringify({ slot, op, payload, tenant }),
    });
  }

  // Meta Integration OS API
  async getIntegrations() {
    return this.request(`${API_BASE_URLS.metaIntegrationOS}/integrations`);
  }

  async getSystemModules() {
    return this.request(`${API_BASE_URLS.metaIntegrationOS}/modules`);
  }

  async getSystemOverview() {
    return this.request(`${API_BASE_URLS.metaIntegrationOS}/overview`);
  }

  async createIntegration(data: any) {
    return this.request(`${API_BASE_URLS.metaIntegrationOS}/integrations`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async syncIntegration(id: string) {
    return this.request(`${API_BASE_URLS.metaIntegrationOS}/integrations/${id}/sync`, {
      method: 'POST',
    });
  }

  // Super Agent Orchestrator API
  async getAgents() {
    return this.request(`${API_BASE_URLS.superAgentOrchestrator}/agents`);
  }

  async getTasks() {
    return this.request(`${API_BASE_URLS.superAgentOrchestrator}/tasks`);
  }

  async getWorkflows() {
    return this.request(`${API_BASE_URLS.superAgentOrchestrator}/workflows`);
  }

  async createAgent(data: any) {
    return this.request(`${API_BASE_URLS.superAgentOrchestrator}/agents`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async createTask(data: any) {
    return this.request(`${API_BASE_URLS.superAgentOrchestrator}/tasks`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async createWorkflow(data: any) {
    return this.request(`${API_BASE_URLS.superAgentOrchestrator}/workflows`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async deployAgent(agentId: string) {
    return this.request(`${API_BASE_URLS.superAgentOrchestrator}/agents/${agentId}/deploy`, {
      method: 'POST',
    });
  }

  async assignTask(taskId: string, agentIds: string[]) {
    return this.request(`${API_BASE_URLS.superAgentOrchestrator}/tasks/${taskId}/assign`, {
      method: 'POST',
      body: JSON.stringify({ agentIds }),
    });
  }

  async startWorkflow(workflowId: string) {
    return this.request(`${API_BASE_URLS.superAgentOrchestrator}/workflows/${workflowId}/start`, {
      method: 'POST',
    });
  }

  // Router System API
  async getRoutes() {
    return this.request(`${API_BASE_URLS.routerSystem}/routes`);
  }

  async getLoadBalancers() {
    return this.request(`${API_BASE_URLS.routerSystem}/load-balancers`);
  }

  async getServers() {
    return this.request(`${API_BASE_URLS.routerSystem}/servers`);
  }

  // RAG Engine API
  async getDocuments() {
    return this.request(`${API_BASE_URLS.ragEngine}/documents`);
  }

  async getKnowledgeBases() {
    return this.request(`${API_BASE_URLS.ragEngine}/knowledge-bases`);
  }

  async searchDocuments(query: string, options?: any) {
    return this.request(`${API_BASE_URLS.ragEngine}/query`, {
      method: 'POST',
      body: JSON.stringify({ query, ...options }),
    });
  }

  // UI/UX Engine API
  async getDesignSystems() {
    return this.request(`${API_BASE_URLS.uiUxEngine}/design-systems`);
  }

  async getThemes() {
    return this.request(`${API_BASE_URLS.uiUxEngine}/themes`);
  }

  async getComponents() {
    return this.request(`${API_BASE_URLS.uiUxEngine}/components`);
  }

  // Prompt Engine methods
  async getPromptMetrics() {
    return this.request(`${API_BASE_URLS.promptEngine}/api/metrics`);
  }

  async getPromptTemplates() {
    return this.request(`${API_BASE_URLS.promptEngine}/api/templates`);
  }

  async getPromptHistory(limit = 10, offset = 0) {
    return this.request(`${API_BASE_URLS.promptEngine}/api/history?limit=${limit}&offset=${offset}`);
  }

  async getPromptWorkspace() {
    return this.request(`${API_BASE_URLS.promptEngine}/api/workspace`);
  }

  async optimizePrompt(prompt: string, optimizationType = 'general') {
    return this.request(`${API_BASE_URLS.promptEngine}/api/optimize`, {
      method: 'POST',
      body: JSON.stringify({ prompt, optimizationType }),
    });
  }

  async updatePromptMetrics(metrics: any) {
    return this.request(`${API_BASE_URLS.promptEngine}/api/metrics/update`, {
      method: 'POST',
      body: JSON.stringify(metrics),
    });
  }

  // Workspace methods
  async getWorkspaceStats() {
    return this.request(`${API_BASE_URLS.promptEngine}/api/workspace/stats`);
  }

  async getWorkspaceActivity(limit = 10, offset = 0) {
    return this.request(`${API_BASE_URLS.promptEngine}/api/workspace/activity?limit=${limit}&offset=${offset}`);
  }

  async getWorkspaceAnalytics() {
    return this.request(`${API_BASE_URLS.promptEngine}/api/workspace/analytics`);
  }

  // RAG Engine methods
  async getRAGMetrics() {
    return this.request(`${API_BASE_URLS.ragEngine}/api/metrics`);
  }

  async getRAGKnowledgeBases() {
    return this.request(`${API_BASE_URLS.ragEngine}/api/knowledge-bases`);
  }

  async getRAGAnalytics() {
    return this.request(`${API_BASE_URLS.ragEngine}/api/analytics`);
  }

  async searchRAGDocuments(query: string, knowledgeBaseId?: string) {
    return this.request(`${API_BASE_URLS.ragEngine}/api/search`, {
      method: 'POST',
      body: JSON.stringify({ query, knowledgeBaseId }),
    });
  }

  // Meta Compiler methods
  async getMetaCompilerStats() {
    return this.request(`${API_BASE_URLS.metaCompiler}/api/stats`);
  }

  async compileCode(sourceCode: string, language: string, optimizationLevel = 'medium') {
    return this.request(`${API_BASE_URLS.metaCompiler}/api/compile`, {
      method: 'POST',
      body: JSON.stringify({ sourceCode, language, optimizationLevel }),
    });
  }

  async getCompilationHistory(limit = 10, offset = 0) {
    return this.request(`${API_BASE_URLS.metaCompiler}/api/history?limit=${limit}&offset=${offset}`);
  }

  // Health checks
  async getHealthStatus() {
    const healthChecks = await Promise.allSettled([
      this.request(`${API_BASE_URLS.contextEngine}/health`),
      this.request(`${API_BASE_URLS.semanticChunker}/health`),
      this.request(`${API_BASE_URLS.multimodalContext}/health`),
      this.request(`${API_BASE_URLS.metaIntegrationOS}/health`),
      this.request(`${API_BASE_URLS.superAgentOrchestrator}/health`),
      this.request(`${API_BASE_URLS.routerSystem}/health`),
      this.request(`${API_BASE_URLS.ragEngine}/health`),
      this.request(`${API_BASE_URLS.uiUxEngine}/health`),
      this.request(`${API_BASE_URLS.mcpHub}/healthz`),
      this.request(`${API_BASE_URLS.unifiedPluginHost}/health`),
    ]);

    return {
      contextEngine: healthChecks[0].status === 'fulfilled' ? 'healthy' : 'unhealthy',
      semanticChunker: healthChecks[1].status === 'fulfilled' ? 'healthy' : 'unhealthy',
      multimodalContext: healthChecks[2].status === 'fulfilled' ? 'healthy' : 'unhealthy',
      metaIntegrationOS: healthChecks[3].status === 'fulfilled' ? 'healthy' : 'unhealthy',
      superAgentOrchestrator: healthChecks[4].status === 'fulfilled' ? 'healthy' : 'unhealthy',
      routerSystem: healthChecks[5].status === 'fulfilled' ? 'healthy' : 'unhealthy',
      ragEngine: healthChecks[6].status === 'fulfilled' ? 'healthy' : 'unhealthy',
      uiUxEngine: healthChecks[7].status === 'fulfilled' ? 'healthy' : 'unhealthy',
      mcpHub: healthChecks[8].status === 'fulfilled' ? 'healthy' : 'unhealthy',
      unifiedPluginHost: healthChecks[9].status === 'fulfilled' ? 'healthy' : 'unhealthy',
    };
  }
}

export const apiClient = new ApiClient();
export default apiClient;
