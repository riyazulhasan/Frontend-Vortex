import { useState, useCallback } from 'react';
import { apiClient } from '@/lib/api-client';

export interface MultiModalItem {
  id: string;
  type: 'text' | 'image' | 'audio';
  content: string;
  metadata: {
    filename?: string;
    mimeType: string;
    size: number;
    dimensions?: {
      width: number;
      height: number;
    };
    duration?: number;
    transcription?: string;
    description?: string;
  };
  embedding: number[];
  createdAt: string;
  updatedAt: string;
}

export interface MultiModalResponse {
  items: MultiModalItem[];
  totalCount: number;
  hasMore: boolean;
  metadata: {
    queryTime: number;
    cacheHit: boolean;
    processingTime: number;
  };
}

export function useMultiModalContext() {
  const [items, setItems] = useState<MultiModalItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState<any>(null);

  const uploadImage = useCallback(async (imageFile: File) => {
    try {
      setLoading(true);
      setError(null);
      const item = await apiClient.uploadImage(imageFile);
      setItems(prev => [item, ...prev]);
      return item;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upload image');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const uploadAudio = useCallback(async (audioFile: File) => {
    try {
      setLoading(true);
      setError(null);
      const item = await apiClient.uploadAudio(audioFile);
      setItems(prev => [item, ...prev]);
      return item;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upload audio');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const uploadText = useCallback(async (text: string, metadata?: any) => {
    try {
      setLoading(true);
      setError(null);
      const item = await apiClient.uploadText(text, metadata);
      setItems(prev => [item, ...prev]);
      return item;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upload text');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const searchItems = useCallback(async (
    query: string,
    types?: ('text' | 'image' | 'audio')[],
    limit = 10,
    threshold = 0.7
  ) => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiClient.searchMultimodal(query, types, limit, threshold);
      setItems(response.items);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to search items');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getItemsByType = useCallback(async (type: 'text' | 'image' | 'audio', limit = 50, offset = 0) => {
    try {
      setLoading(true);
      setError(null);
      const items = await apiClient.getMultimodalItems(type, limit, offset);
      setItems(items);
      return items;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get items by type');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getItem = useCallback(async (itemId: string) => {
    try {
      setLoading(true);
      setError(null);
      const item = await apiClient.getMultimodalItem(itemId);
      return item;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get item');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getStats = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const statsData = await apiClient.getMultimodalStats();
      setStats(statsData);
      return statsData;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get stats');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const clearItems = useCallback(() => {
    setItems([]);
    setError(null);
  }, []);

  return {
    items,
    loading,
    error,
    stats,
    uploadImage,
    uploadAudio,
    uploadText,
    searchItems,
    getItemsByType,
    getItem,
    getStats,
    clearItems,
  };
}
