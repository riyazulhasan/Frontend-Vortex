import { useState, useCallback } from 'react';
import { apiClient } from '@/lib/api-client';

export interface Chunk {
  id: string;
  content: string;
  startIndex: number;
  endIndex: number;
  embedding: number[];
  metadata: {
    topic: string;
    importance: number;
    boundaryScore: number;
    sentenceCount: number;
    wordCount: number;
    characterCount: number;
  };
}

export interface ChunkingResponse {
  chunks: Chunk[];
  metadata: {
    totalChunks: number;
    averageChunkSize: number;
    processingTime: number;
    cacheHit: boolean;
    boundaryDetectionUsed: boolean;
    topicDetectionUsed: boolean;
  };
}

export function useSemanticChunker() {
  const [chunks, setChunks] = useState<Chunk[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastResponse, setLastResponse] = useState<ChunkingResponse | null>(null);

  const chunkText = useCallback(async (text: string, options?: {
    maxChunkSize?: number;
    minChunkSize?: number;
    overlapSize?: number;
    similarityThreshold?: number;
    enableTopicDetection?: boolean;
    enableBoundaryDetection?: boolean;
    batchSize?: number;
  }) => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiClient.chunkText(text, options);
      setChunks(response.chunks);
      setLastResponse(response);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to chunk text');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const batchChunkText = useCallback(async (texts: string[], options?: {
    maxChunkSize?: number;
    minChunkSize?: number;
    overlapSize?: number;
    similarityThreshold?: number;
    enableTopicDetection?: boolean;
    enableBoundaryDetection?: boolean;
    batchSize?: number;
  }) => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiClient.batchChunkText(texts, options);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to batch chunk texts');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const clearChunks = useCallback(() => {
    setChunks([]);
    setLastResponse(null);
    setError(null);
  }, []);

  return {
    chunks,
    loading,
    error,
    lastResponse,
    chunkText,
    batchChunkText,
    clearChunks,
  };
}
