import { useState, useEffect } from 'react'
import { apiClient } from '@/lib/api-client'

interface RAGMetrics {
  id: string
  label: string
  value: string
  trend: string
  description: string
  icon: string
  color: string
}

interface KnowledgeBase {
  id: string
  name: string
  description: string
  documents: number
  size: string
  lastUpdated: string
  status: 'active' | 'indexing' | 'inactive'
  createdAt: string
  tags: string[]
  indexingProgress: number
}

interface RAGAnalytics {
  metrics: {
    totalDocuments: number
    knowledgeBases: number
    avgRelevance: number
    querySpeed: number
    totalQueries: number
    successRate: number
    cacheHitRate: number
    indexedDocuments: number
    pendingDocuments: number
  }
  topQueries: Array<{
    topic: string
    queries: number
  }>
  performance: {
    avgQueryTime: number
    cacheHitRate: number
    successRate: number
    totalQueries: number
  }
  documents: {
    total: number
    indexed: number
    pending: number
    byType: {
      PDF: number
      Markdown: number
      DOCX: number
      TXT: number
    }
  }
}

export function useRAGEngine() {
  const [metrics, setMetrics] = useState<RAGMetrics[]>([])
  const [knowledgeBases, setKnowledgeBases] = useState<KnowledgeBase[]>([])
  const [analytics, setAnalytics] = useState<RAGAnalytics | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchMetrics = async () => {
    try {
      const response = await apiClient.getRAGMetrics()
      if (response.success) {
        setMetrics(response.data)
      } else {
        throw new Error(response.error || 'Failed to fetch metrics')
      }
    } catch (error) {
      console.error('Error fetching RAG metrics:', error)
      setError(error instanceof Error ? error.message : 'Failed to fetch metrics')
    }
  }

  const fetchKnowledgeBases = async () => {
    try {
      const response = await apiClient.getRAGKnowledgeBases()
      if (response.success) {
        setKnowledgeBases(response.data)
      } else {
        throw new Error(response.error || 'Failed to fetch knowledge bases')
      }
    } catch (error) {
      console.error('Error fetching knowledge bases:', error)
      setError(error instanceof Error ? error.message : 'Failed to fetch knowledge bases')
    }
  }

  const fetchAnalytics = async () => {
    try {
      const response = await apiClient.getRAGAnalytics()
      if (response.success) {
        setAnalytics(response.data)
      } else {
        throw new Error(response.error || 'Failed to fetch analytics')
      }
    } catch (error) {
      console.error('Error fetching RAG analytics:', error)
      setError(error instanceof Error ? error.message : 'Failed to fetch analytics')
    }
  }

  const fetchAllData = async () => {
    setIsLoading(true)
    setError(null)
    
    try {
      await Promise.all([
        fetchMetrics(),
        fetchKnowledgeBases(),
        fetchAnalytics()
      ])
    } catch (error) {
      console.error('Error fetching RAG Engine data:', error)
      setError(error instanceof Error ? error.message : 'Failed to fetch data')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchAllData()
    
    // Set up interval for real-time updates
    const interval = setInterval(fetchAllData, 30000) // Update every 30 seconds
    
    return () => clearInterval(interval)
  }, [])

  return {
    metrics,
    knowledgeBases,
    analytics,
    isLoading,
    error,
    refetch: fetchAllData
  }
}
