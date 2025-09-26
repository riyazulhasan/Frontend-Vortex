import { useState, useEffect, useCallback } from 'react';
import { apiClient } from '@/lib/api-client';

export interface AdminTable {
  name: string;
  displayName: string;
  count: number;
  description: string;
  lastUpdated: string;
  fields: string[];
}

export interface AdminTableData {
  items: any[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
  filters: {
    search: string;
    sortBy: string;
    sortOrder: string;
  };
}

export interface AdminStats {
  overview: {
    totalUsers: number;
    totalSessions: number;
    totalRoutes: number;
    totalLoadBalancers: number;
    totalPrompts: number;
    totalCompilations: number;
  };
  recentActivity: Array<{
    type: string;
    description: string;
    timestamp: string;
    count: number;
  }>;
  systemHealth: {
    status: string;
    uptime: number;
    memoryUsage: any;
    timestamp: string;
  };
}

export function useAdminPanel() {
  const [tables, setTables] = useState<AdminTable[]>([]);
  const [currentTable, setCurrentTable] = useState<string>('');
  const [tableData, setTableData] = useState<AdminTableData | null>(null);
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch all tables
  const fetchTables = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await apiClient.getAdminTables();
      
      if (response.success) {
        setTables(response.data);
      } else {
        setError(response.error || 'Failed to fetch tables');
      }
    } catch (error: any) {
      console.error('Error fetching tables:', error);
      setError('Failed to fetch tables');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Fetch table data
  const fetchTableData = useCallback(async (
    tableName: string,
    page = 1,
    limit = 10,
    search = '',
    sortBy = 'createdAt',
    sortOrder = 'desc'
  ) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await apiClient.getAdminTableData(tableName, page, limit, search, sortBy, sortOrder);
      
      if (response.success) {
        setTableData(response.data);
        setCurrentTable(tableName);
      } else {
        setError(response.error || 'Failed to fetch table data');
      }
    } catch (error: any) {
      console.error('Error fetching table data:', error);
      setError('Failed to fetch table data');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Fetch admin statistics
  const fetchStats = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await apiClient.getAdminStats();
      
      if (response.success) {
        setStats(response.data);
      } else {
        setError(response.error || 'Failed to fetch statistics');
      }
    } catch (error: any) {
      console.error('Error fetching stats:', error);
      setError('Failed to fetch statistics');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Create record
  const createRecord = useCallback(async (tableName: string, data: any) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await apiClient.createAdminRecord(tableName, data);
      
      if (response.success) {
        // Refresh table data
        await fetchTableData(currentTable);
        return { success: true, data: response.data };
      } else {
        setError(response.error || 'Failed to create record');
        return { success: false, error: response.error };
      }
    } catch (error: any) {
      console.error('Error creating record:', error);
      setError('Failed to create record');
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  }, [currentTable, fetchTableData]);

  // Update record
  const updateRecord = useCallback(async (tableName: string, id: string, data: any) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await apiClient.updateAdminRecord(tableName, id, data);
      
      if (response.success) {
        // Refresh table data
        await fetchTableData(currentTable);
        return { success: true, data: response.data };
      } else {
        setError(response.error || 'Failed to update record');
        return { success: false, error: response.error };
      }
    } catch (error: any) {
      console.error('Error updating record:', error);
      setError('Failed to update record');
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  }, [currentTable, fetchTableData]);

  // Delete record
  const deleteRecord = useCallback(async (tableName: string, id: string) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await apiClient.deleteAdminRecord(tableName, id);
      
      if (response.success) {
        // Refresh table data
        await fetchTableData(currentTable);
        return { success: true };
      } else {
        setError(response.error || 'Failed to delete record');
        return { success: false, error: response.error };
      }
    } catch (error: any) {
      console.error('Error deleting record:', error);
      setError('Failed to delete record');
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  }, [currentTable, fetchTableData]);

  // Bulk operations
  const bulkOperation = useCallback(async (operation: string, tableName: string, ids: string[], data?: any) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await apiClient.bulkAdminOperation(operation, tableName, ids, data);
      
      if (response.success) {
        // Refresh table data
        await fetchTableData(currentTable);
        return { success: true, data: response.data };
      } else {
        setError(response.error || 'Failed to perform bulk operation');
        return { success: false, error: response.error };
      }
    } catch (error: any) {
      console.error('Error performing bulk operation:', error);
      setError('Failed to perform bulk operation');
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  }, [currentTable, fetchTableData]);

  // Load initial data
  useEffect(() => {
    fetchTables();
    fetchStats();
  }, [fetchTables, fetchStats]);

  return {
    tables,
    currentTable,
    tableData,
    stats,
    isLoading,
    error,
    fetchTables,
    fetchTableData,
    fetchStats,
    createRecord,
    updateRecord,
    deleteRecord,
    bulkOperation,
    setError
  };
}
