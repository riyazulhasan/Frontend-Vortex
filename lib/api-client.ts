// API Client for VORTEX Backend Services
// Note: This is for browser/frontend use only
// 🚀 UNIFIED GATEWAY: All APIs accessible through single endpoint
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080';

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

    // Clone the response to avoid "body stream already read" error
    const responseClone = response.clone();

    if (!response.ok) {
      let errorMessage = `API request failed: ${response.status} ${response.statusText}`;
      
      try {
        const errorData = await response.json();
        errorMessage = errorData.error || errorData.message || errorMessage;
      } catch (e) {
        // If response is not JSON, try to get text from the cloned response
        try {
          const responseText = await responseClone.text();
          if (responseText) {
            errorMessage = responseText;
          }
        } catch (textError) {
          // If both JSON and text fail, use the status text
          console.warn('Could not read response body for error:', textError);
        }
      }
      
      throw new Error(errorMessage);
    }

    // Handle successful responses
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      try {
        return await response.json();
      } catch (e) {
        // If JSON parsing fails, try to parse as text
        const text = await response.text();
        return text ? JSON.parse(text) : {} as T;
      }
    } else {
      const text = await response.text();
      return text ? JSON.parse(text) : {} as T;
    }
  }

  // Authentication API - Using Unified Gateway
  async login(credentials: { email: string; password: string }) {
    return this.request(`${API_BASE_URL}/login`, {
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
    return this.request(`${API_BASE_URL}/register`, {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  async logout(refreshToken: string) {
    return this.request(`${API_BASE_URL}/auth/logout`, {
      method: 'POST',
      body: JSON.stringify({ refreshToken }),
    });
  }

  async getCurrentUser() {
    return this.request(`${API_BASE_URL}/auth/me`);
  }

  async updateProfile(data: { name?: string; organization?: string }) {
    return this.request(`${API_BASE_URL}/auth/profile`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async changePassword(data: { currentPassword: string; newPassword: string }) {
    return this.request(`${API_BASE_URL}/auth/password`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async refreshToken(refreshToken: string) {
    return this.request(`${API_BASE_URL}/auth/refresh`, {
      method: 'POST',
      body: JSON.stringify({ refreshToken }),
    });
  }

  async verifyToken(token: string) {
    return this.request(`${API_BASE_URL}/verify`, {
      method: 'POST',
      body: JSON.stringify({ token }),
    });
  }

  // Context Engine API
  async createSession(userId: string, title: string, metadata?: Record<string, any>) {
    return this.request(`${API_BASE_URL}/context/sessions`, {
      method: 'POST',
      body: JSON.stringify({ userId, title, metadata }),
    });
  }

  async getSession(sessionId: string) {
    return this.request(`${API_BASE_URL}/context/sessions/${sessionId}`);
  }

  async getUserSessions(userId: string, limit = 50, offset = 0) {
    return this.request(`${API_BASE_URL}/context/users/${userId}/sessions?limit=${limit}&offset=${offset}`);
  }

  async addMessage(sessionId: string, role: 'user' | 'assistant' | 'system', content: string, metadata?: Record<string, any>, importance = 0.5) {
    return this.request(`${API_BASE_URL}/context/sessions/${sessionId}/messages`, {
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
    return this.request(`${API_BASE_URL}/context/context`, {
      method: 'POST',
      body: JSON.stringify(query),
    });
  }

  async getCrossSessionContext(userId: string, query: string, limit = 10) {
    return this.request(`${API_BASE_URL}/context/context/cross-session`, {
      method: 'POST',
      body: JSON.stringify({ userId, query, limit }),
    });
  }

  async getMemoryVaultStats(userId: string) {
    return this.request(`${API_BASE_URL}/users/${userId}/memory-vault/stats`);
  }

  async updateSession(sessionId: string, updates: any) {
    return this.request(`${API_BASE_URL}/context/sessions/${sessionId}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  async deleteSession(sessionId: string) {
    return this.request(`${API_BASE_URL}/context/sessions/${sessionId}`, {
      method: 'DELETE',
    });
  }

  // Semantic Chunker API
  async chunkText(text: string, options?: any) {
    return this.request(`${API_BASE_URL}/semantic/chunk`, {
      method: 'POST',
      body: JSON.stringify({ text, options }),
    });
  }

  async batchChunkText(texts: string[], options?: any) {
    return this.request(`${API_BASE_URL}/semantic/chunk/batch`, {
      method: 'POST',
      body: JSON.stringify({ texts, options }),
    });
  }

  // Multi-Modal Context API
  async uploadImage(imageFile: File) {
    const formData = new FormData();
    formData.append('image', imageFile);
    
    return this.request(`${API_BASE_URL}/multimodal/upload/image`, {
      method: 'POST',
      body: formData,
      headers: {}, // Let browser set Content-Type for FormData
    });
  }

  async uploadAudio(audioFile: File) {
    const formData = new FormData();
    formData.append('audio', audioFile);
    
    return this.request(`${API_BASE_URL}/multimodal/upload/audio`, {
      method: 'POST',
      body: formData,
      headers: {}, // Let browser set Content-Type for FormData
    });
  }

  async uploadText(text: string, metadata?: any) {
    return this.request(`${API_BASE_URL}/multimodal/upload/text`, {
      method: 'POST',
      body: JSON.stringify({ text, metadata }),
    });
  }

  async searchMultimodal(query: string, types?: string[], limit = 10, threshold = 0.7) {
    return this.request(`${API_BASE_URL}/multimodal/search`, {
      method: 'POST',
      body: JSON.stringify({ query, types, limit, threshold }),
    });
  }

  async getMultimodalItems(type: 'text' | 'image' | 'audio', limit = 50, offset = 0) {
    return this.request(`${API_BASE_URL}/multimodal/items/${type}?limit=${limit}&offset=${offset}`);
  }

  async getMultimodalItem(itemId: string) {
    return this.request(`${API_BASE_URL}/multimodal/items/${itemId}`);
  }

  async getMultimodalStats() {
    return this.request(`${API_BASE_URL}/multimodal/stats`);
  }

  // MCP Hub API
  async getTools() {
    return this.request(`${API_BASE_URL}/mcp/tools`);
  }

  async executeTool(tool: string, params: Record<string, any>, preferredServer?: string) {
    return this.request(`${API_BASE_URL}/mcp/tools/execute`, {
      method: 'POST',
      body: JSON.stringify({ tool, params, preferredServer }),
    });
  }

  async reloadServers(servers: any[]) {
    return this.request(`${API_BASE_URL}/mcp/admin/reload`, {
      method: 'POST',
      body: JSON.stringify(servers),
    });
  }

  // Unified Plugin Host API
  async invokePlugin(slot: string, op: string, payload: any, tenant?: string) {
    return this.request(`${API_BASE_URL}/plugin/v1/invoke`, {
      method: 'POST',
      body: JSON.stringify({ slot, op, payload, tenant }),
    });
  }

  // Meta Integration OS API
  async getIntegrations() {
    return this.request(`${API_BASE_URL}/meta/integrations`);
  }

  async getSystemModules() {
    return this.request(`${API_BASE_URL}/meta/modules`);
  }

  async getSystemOverview() {
    return this.request(`${API_BASE_URL}/meta/overview`);
  }

  async createIntegration(data: any) {
    return this.request(`${API_BASE_URL}/meta/integrations`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async syncIntegration(id: string) {
    return this.request(`${API_BASE_URL}/meta/integrations/${id}/sync`, {
      method: 'POST',
    });
  }

  // Super Agent Orchestrator API
  async getAgents() {
    return this.request(`${API_BASE_URL}/agent/agents`);
  }

  async getTasks() {
    return this.request(`${API_BASE_URL}/agent/tasks`);
  }

  async getWorkflows() {
    return this.request(`${API_BASE_URL}/agent/workflows`);
  }

  async createAgent(data: any) {
    return this.request(`${API_BASE_URL}/agent/agents`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async createTask(data: any) {
    return this.request(`${API_BASE_URL}/agent/tasks`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async createWorkflow(data: any) {
    return this.request(`${API_BASE_URL}/agent/workflows`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async deployAgent(agentId: string) {
    return this.request(`${API_BASE_URL}/agent/agents/${agentId}/deploy`, {
      method: 'POST',
    });
  }

  async assignTask(taskId: string, agentIds: string[]) {
    return this.request(`${API_BASE_URL}/agent/tasks/${taskId}/assign`, {
      method: 'POST',
      body: JSON.stringify({ agentIds }),
    });
  }

  async startWorkflow(workflowId: string) {
    return this.request(`${API_BASE_URL}/agent/workflows/${workflowId}/start`, {
      method: 'POST',
    });
  }

  // Router System API
  async getRoutes() {
    return this.request(`${API_BASE_URL}/router/routes`);
  }

  async getLoadBalancers() {
    return this.request(`${API_BASE_URL}/router/load-balancers`);
  }

  async getServers() {
    return this.request(`${API_BASE_URL}/router/servers`);
  }

  // RAG Engine API
  async getDocuments() {
    return this.request(`${API_BASE_URL}/rag/documents`);
  }

  async getKnowledgeBases() {
    return this.request(`${API_BASE_URL}/rag/knowledge-bases`);
  }

  async searchDocuments(query: string, options?: any) {
    return this.request(`${API_BASE_URL}/rag/query`, {
      method: 'POST',
      body: JSON.stringify({ query, ...options }),
    });
  }

  // UI/UX Engine API
  async getDesignSystems() {
    return this.request(`${API_BASE_URL}/ui/design-systems`);
  }

  async getThemes() {
    return this.request(`${API_BASE_URL}/ui/themes`);
  }

  async getComponents() {
    return this.request(`${API_BASE_URL}/ui/components`);
  }

  // Prompt Engine methods - Using Unified Gateway
  async getPromptMetrics() {
    return this.request(`${API_BASE_URL}/prompt/metrics`);
  }

  async getPromptTemplates() {
    return this.request(`${API_BASE_URL}/prompt/templates`);
  }

  async getPromptHistory(limit = 10, offset = 0) {
    return this.request(`${API_BASE_URL}/prompt/history?limit=${limit}&offset=${offset}`);
  }

  async getPromptWorkspace() {
    return this.request(`${API_BASE_URL}/prompt/workspace`);
  }

  async getWorkspaceStats() {
    return this.request(`${API_BASE_URL}/prompt/workspace/stats`);
  }

  async getWorkspaceActivity(limit = 5, offset = 0) {
    return this.request(`${API_BASE_URL}/prompt/workspace/activity?limit=${limit}&offset=${offset}`);
  }

  async getWorkspaceAnalytics() {
    return this.request(`${API_BASE_URL}/prompt/workspace/analytics`);
  }

  async optimizePrompt(prompt: string, optimizationType = 'general') {
    console.log('API Client: Making request to:', `${API_BASE_URL}/prompt/optimize`)
    console.log('API Client: Request body:', { prompt, optimizationType })
    
    const result = await this.request(`${API_BASE_URL}/prompt/optimize`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeaders()
      },
      body: JSON.stringify({ prompt, optimizationType }),
    });
    
    console.log('API Client: Request result:', result)
    return result;
  }

  async updatePromptMetrics(metrics: any) {
    return this.request(`${API_BASE_URL}/prompt/metrics/update`, {
      method: 'POST',
      body: JSON.stringify(metrics),
    });
  }


  // RAG Engine methods
  async getRAGMetrics() {
    return this.request(`${API_BASE_URL}/rag/api/metrics`);
  }

  async getRAGKnowledgeBases() {
    return this.request(`${API_BASE_URL}/rag/api/knowledge-bases`);
  }

  async getRAGAnalytics() {
    return this.request(`${API_BASE_URL}/rag/api/analytics`);
  }

  async searchRAGDocuments(query: string, knowledgeBaseId?: string) {
    return this.request(`${API_BASE_URL}/rag/api/search`, {
      method: 'POST',
      body: JSON.stringify({ query, knowledgeBaseId }),
    });
  }

  // Meta Compiler methods
  async getMetaCompilerStats() {
    return this.request(`${API_BASE_URL}/compiler/stats`);
  }

  async compileCode(sourceCode: string, language: string, optimizationLevel = 'medium') {
    return this.request(`${API_BASE_URL}/compiler/compile`, {
      method: 'POST',
      body: JSON.stringify({ 
        sourceCode, 
        language, 
        optimizationLevel,
        execute: true  // This is crucial for getting execution output
      }),
    });
  }

  async getCompilationHistory(limit = 10, offset = 0) {
    return this.request(`${API_BASE_URL}/compiler/history?limit=${limit}&offset=${offset}`);
  }

  // Router System methods
  async getRouterHealth() {
    return this.request(`${API_BASE_URL}/router/health`);
  }

  async getRoutes(limit = 50, offset = 0, status?: string, method?: string) {
    const params = new URLSearchParams({
      limit: limit.toString(),
      offset: offset.toString(),
      ...(status && { status }),
      ...(method && { method })
    });
    return this.request(`${API_BASE_URL}/router/routes?${params}`);
  }

  async getRoute(id: string) {
    return this.request(`${API_BASE_URL}/router/routes/${id}`);
  }

  async createRoute(routeData: any) {
    return this.request(`${API_BASE_URL}/router/routes`, {
      method: 'POST',
      body: JSON.stringify(routeData),
    });
  }

  async updateRoute(id: string, updates: any) {
    return this.request(`${API_BASE_URL}/router/routes/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  async deleteRoute(id: string) {
    return this.request(`${API_BASE_URL}/router/routes/${id}`, {
      method: 'DELETE',
    });
  }

  async getLoadBalancers() {
    return this.request(`${API_BASE_URL}/router/load-balancers`);
  }

  async getRouterAnalytics(period = '24h') {
    return this.request(`${API_BASE_URL}/router/analytics?period=${period}`);
  }

  async getRouterSettings() {
    return this.request(`${API_BASE_URL}/router/settings`);
  }

  async updateRouterSettings(settings: any) {
    return this.request(`${API_BASE_URL}/router/settings`, {
      method: 'PUT',
      body: JSON.stringify(settings),
    });
  }

  // Health checks - Using Unified Gateway
  async getHealthStatus() {
    const healthChecks = await Promise.allSettled([
      this.request(`${API_BASE_URL}/context/health`),
      this.request(`${API_BASE_URL}/rag/health`),
      this.request(`${API_BASE_URL}/prompt/health`),
      this.request(`${API_BASE_URL}/compiler/health`),
      this.request(`${API_BASE_URL}/monitor/overview`),
    ]);

    return {
      contextEngine: healthChecks[0].status === 'fulfilled' ? 'healthy' : 'unhealthy',
      ragEngine: healthChecks[1].status === 'fulfilled' ? 'healthy' : 'unhealthy',
      promptEngine: healthChecks[2].status === 'fulfilled' ? 'healthy' : 'unhealthy',
      metaCompiler: healthChecks[3].status === 'fulfilled' ? 'healthy' : 'unhealthy',
      unifiedPluginHost: healthChecks[4].status === 'fulfilled' ? 'healthy' : 'unhealthy',
    };
  }

  // =============================================================================
  // ADMIN PANEL APIs
  // =============================================================================

  // Admin Panel Health
  async getAdminHealth() {
    return this.request(`${API_BASE_URL}/admin/health`);
  }

  // Get all database tables
  async getAdminTables() {
    return this.request(`${API_BASE_URL}/admin/tables`);
  }

  // Get table data with pagination and filtering
  async getAdminTableData(tableName: string, page = 1, limit = 10, search = '', sortBy = 'createdAt', sortOrder = 'desc') {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      search,
      sortBy,
      sortOrder
    });
    return this.request(`${API_BASE_URL}/admin/tables/${tableName}?${params}`);
  }

  // Get single record
  async getAdminRecord(tableName: string, id: string) {
    return this.request(`${API_BASE_URL}/admin/tables/${tableName}/${id}`);
  }

  // Create new record
  async createAdminRecord(tableName: string, data: any) {
    return this.request(`${API_BASE_URL}/admin/tables/${tableName}`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // Update record
  async updateAdminRecord(tableName: string, id: string, data: any) {
    return this.request(`${API_BASE_URL}/admin/tables/${tableName}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // Delete record
  async deleteAdminRecord(tableName: string, id: string) {
    return this.request(`${API_BASE_URL}/admin/tables/${tableName}/${id}`, {
      method: 'DELETE',
    });
  }

  // Get admin statistics
  async getAdminStats() {
    return this.request(`${API_BASE_URL}/admin/stats`);
  }

  // Bulk operations
  async bulkAdminOperation(operation: string, tableName: string, ids: string[], data?: any) {
    return this.request(`${API_BASE_URL}/admin/bulk/${operation}`, {
      method: 'POST',
      body: JSON.stringify({ tableName, ids, data }),
    });
  }
}

export const apiClient = new ApiClient();
export default apiClient;
