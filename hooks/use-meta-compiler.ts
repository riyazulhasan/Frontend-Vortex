import { useState, useEffect, useCallback } from 'react';
import { apiClient } from '@/lib/api-client';

export interface CompilationStats {
  totalCompilations: number;
  successRate: number;
  avgCompileTime: number;
  totalLines: number;
  lastUpdated: string;
  trends: {
    totalCompilations: string;
    successRate: string;
    avgCompileTime: string;
    totalLines: string;
  };
}

export interface CompilationResult {
  id: string;
  sourceCode: string;
  compiledOutput: string;
  language: string;
  optimizationLevel: string;
  timestamp: string;
  metadata: {
    originalSize: number;
    compiledSize: number;
    compressionRatio: number;
    compileTime: number;
  };
}

export interface CompilationHistory {
  id: string;
  sourceCode: string;
  compiledOutput: string;
  language: string;
  optimizationLevel: string;
  timestamp: string;
  success: boolean;
  errors: string[];
  warnings: string[];
}

export function useMetaCompiler() {
  const [stats, setStats] = useState<CompilationStats | null>(null);
  const [history, setHistory] = useState<CompilationHistory[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isCompiling, setIsCompiling] = useState(false);

  // Ensure history is always an array
  useEffect(() => {
    if (!Array.isArray(history)) {
      setHistory([]);
    }
  }, [history]);

  // Mock data for fallback
  const mockStats: CompilationStats = {
    totalCompilations: 1247,
    successRate: 94.2,
    avgCompileTime: 1.8,
    totalLines: 15680,
    lastUpdated: new Date().toISOString(),
    trends: {
      totalCompilations: '+',
      successRate: '+',
      avgCompileTime: '-',
      totalLines: '+'
    }
  };

  const mockHistory: CompilationHistory[] = [
    {
      id: '1',
      sourceCode: 'print("hello")',
      compiledOutput: 'hello',
      language: 'python',
      optimizationLevel: 'medium',
      timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
      success: true,
      errors: [],
      warnings: []
    },
    {
      id: '2',
      sourceCode: 'const x = 5;\nconsole.log(x);',
      compiledOutput: '5',
      language: 'javascript',
      optimizationLevel: 'high',
      timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
      success: true,
      errors: [],
      warnings: []
    },
    {
      id: '3',
      sourceCode: 'def hello():\n    print("world")',
      compiledOutput: 'world',
      language: 'python',
      optimizationLevel: 'low',
      timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
      success: true,
      errors: [],
      warnings: []
    }
  ];

  // Fetch compilation statistics
  const fetchStats = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await apiClient.getMetaCompilerStats();
      
      if (response.success) {
        setStats(response.data);
      } else {
        throw new Error(response.error || 'Failed to fetch stats');
      }
    } catch (error) {
      console.error('Error fetching compilation stats:', error);
      setError(error instanceof Error ? error.message : 'Failed to fetch stats');
      // Use mock data as fallback
      setStats(mockStats);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Fetch compilation history
  const fetchHistory = useCallback(async (limit = 10, offset = 0) => {
    try {
      const response = await apiClient.getCompilationHistory(limit, offset);
      
      if (response.success) {
        setHistory(Array.isArray(response.data) ? response.data : []);
      } else {
        throw new Error(response.error || 'Failed to fetch history');
      }
    } catch (error) {
      console.error('Error fetching compilation history:', error);
      // Use mock data as fallback
      setHistory(mockHistory);
    }
  }, []);

  // Compile code
  const compileCode = useCallback(async (
    sourceCode: string, 
    language: string, 
    optimizationLevel = 'medium'
  ): Promise<CompilationResult | null> => {
    setIsCompiling(true);
    setError(null);
    
    try {
      const response = await apiClient.compileCode(sourceCode, language, optimizationLevel);
      
      if (response.success) {
        const result = response.data;
        
        // Debug logging
        console.log('=== META COMPILER DEBUG ===');
        console.log('Full API Response:', JSON.stringify(result, null, 2));
        console.log('Execution object:', result.execution);
        console.log('Execution output:', result.execution?.output);
        console.log('Execution success:', result.execution?.success);
        console.log('Status:', result.status);
        
        // Add to history
        const newHistoryItem: CompilationHistory = {
          id: result.id,
          sourceCode: result.sourceCode,
          compiledOutput: result.execution?.output || result.optimizedCode || result.compiledOutput || '',
          language: result.language,
          optimizationLevel: result.optimizationLevel,
          timestamp: result.timestamp,
          success: result.status === 'success',
          errors: result.errors || [],
          warnings: result.warnings || []
        };
        
        setHistory(prev => [newHistoryItem, ...(prev || [])]);
        
        // Update stats
        await fetchStats();
        
        // Return the result in the expected format
        return {
          id: result.id,
          sourceCode: result.sourceCode,
          compiledOutput: result.execution?.output || result.optimizedCode || result.compiledOutput || '',
          language: result.language,
          optimizationLevel: result.optimizationLevel,
          compilationTime: result.compilationTime || 0,
          outputSize: result.outputSize || 0,
          originalSize: result.originalSize || 0,
          compressionRatio: result.compressionRatio || 0,
          warnings: result.warnings || [],
          errors: result.errors || [],
          timestamp: result.timestamp,
          success: result.status === 'success'
        };
      } else {
        throw new Error(response.error || 'Compilation failed');
      }
    } catch (error) {
      console.error('Error compiling code:', error);
      setError(error instanceof Error ? error.message : 'Compilation failed');
      return null;
    } finally {
      setIsCompiling(false);
    }
  }, [fetchStats]);

  // Initial data fetch
  useEffect(() => {
    fetchStats();
    fetchHistory();
  }, [fetchStats, fetchHistory]);

  // Set initial stats if not loaded yet
  useEffect(() => {
    if (!stats && !isLoading) {
      setStats(mockStats);
    }
  }, [stats, isLoading]);

  return {
    stats,
    history,
    isLoading,
    error,
    isCompiling,
    compileCode,
    fetchStats,
    fetchHistory
  };
}