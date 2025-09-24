import { useState, useEffect, useCallback } from 'react';
import { apiClient } from '@/lib/api-client';

export interface ContextSession {
  id: string;
  userId: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  metadata: Record<string, any>;
  isActive: boolean;
}

export interface ContextMessage {
  id: string;
  sessionId: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  metadata: Record<string, any>;
  importance: number;
}

export interface ContextSummary {
  id: string;
  sessionId: string;
  messageIds: string[];
  summary: string;
  createdAt: string;
  compressionRatio: number;
  metadata: Record<string, any>;
}

export interface ContextResponse {
  messages: ContextMessage[];
  summaries: ContextSummary[];
  totalCount: number;
  hasMore: boolean;
  metadata: {
    queryTime: number;
    cacheHit: boolean;
    compressionRatio: number;
  };
}

export function useContextEngine() {
  const [sessions, setSessions] = useState<ContextSession[]>([]);
  const [currentSession, setCurrentSession] = useState<ContextSession | null>(null);
  const [messages, setMessages] = useState<ContextMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createSession = useCallback(async (userId: string, title: string, metadata?: Record<string, any>) => {
    try {
      setLoading(true);
      setError(null);
      const session = await apiClient.createSession(userId, title, metadata);
      setSessions(prev => [session, ...prev]);
      return session;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create session');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getSession = useCallback(async (sessionId: string) => {
    try {
      setLoading(true);
      setError(null);
      const session = await apiClient.getSession(sessionId);
      setCurrentSession(session);
      return session;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get session');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getUserSessions = useCallback(async (userId: string, limit = 50, offset = 0) => {
    try {
      setLoading(true);
      setError(null);
      const userSessions = await apiClient.getUserSessions(userId, limit, offset);
      setSessions(userSessions);
      return userSessions;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get user sessions');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const addMessage = useCallback(async (
    sessionId: string,
    role: 'user' | 'assistant' | 'system',
    content: string,
    metadata?: Record<string, any>,
    importance = 0.5
  ) => {
    try {
      setLoading(true);
      setError(null);
      const message = await apiClient.addMessage(sessionId, role, content, metadata, importance);
      setMessages(prev => [...prev, message]);
      return message;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add message');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getContext = useCallback(async (query: {
    sessionId: string;
    query?: string;
    limit?: number;
    includeEmbeddings?: boolean;
    filters?: any;
  }) => {
    try {
      setLoading(true);
      setError(null);
      const context = await apiClient.getContext(query);
      setMessages(context.messages);
      return context;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get context');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getCrossSessionContext = useCallback(async (userId: string, query: string, limit = 10) => {
    try {
      setLoading(true);
      setError(null);
      const context = await apiClient.getCrossSessionContext(userId, query, limit);
      return context;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get cross-session context');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getMemoryVaultStats = useCallback(async (userId: string) => {
    try {
      setLoading(true);
      setError(null);
      const stats = await apiClient.getMemoryVaultStats(userId);
      return stats;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get memory vault stats');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateSession = useCallback(async (sessionId: string, updates: Partial<ContextSession>) => {
    try {
      setLoading(true);
      setError(null);
      await apiClient.updateSession(sessionId, updates);
      setSessions(prev => prev.map(s => s.id === sessionId ? { ...s, ...updates } : s));
      if (currentSession?.id === sessionId) {
        setCurrentSession(prev => prev ? { ...prev, ...updates } : null);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update session');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [currentSession]);

  const deleteSession = useCallback(async (sessionId: string) => {
    try {
      setLoading(true);
      setError(null);
      await apiClient.deleteSession(sessionId);
      setSessions(prev => prev.filter(s => s.id !== sessionId));
      if (currentSession?.id === sessionId) {
        setCurrentSession(null);
        setMessages([]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete session');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [currentSession]);

  return {
    sessions,
    currentSession,
    messages,
    loading,
    error,
    createSession,
    getSession,
    getUserSessions,
    addMessage,
    getContext,
    getCrossSessionContext,
    getMemoryVaultStats,
    updateSession,
    deleteSession,
  };
}
