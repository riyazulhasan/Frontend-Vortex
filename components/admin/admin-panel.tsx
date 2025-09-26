'use client';

import React, { useState } from 'react';
import { useAdminPanel } from '@/hooks/use-admin-panel';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Database, 
  Users, 
  Activity, 
  Settings, 
  Search, 
  Plus, 
  Edit, 
  Trash2, 
  RefreshCw,
  BarChart3,
  Server,
  Clock,
  AlertCircle,
  CheckCircle,
  Loader2
} from 'lucide-react';

export default function AdminPanel() {
  const {
    tables,
    currentTable,
    tableData,
    stats,
    isLoading,
    error,
    fetchTableData,
    createRecord,
    updateRecord,
    deleteRecord,
    bulkOperation,
    setError
  } = useAdminPanel();

  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingRecord, setEditingRecord] = useState<any>(null);

  const handleTableSelect = (tableName: string) => {
    fetchTableData(tableName, 1, 10, searchTerm, sortBy, sortOrder);
  };

  const handleSearch = () => {
    if (currentTable) {
      fetchTableData(currentTable, 1, 10, searchTerm, sortBy, sortOrder);
    }
  };

  const handleSort = (field: string) => {
    const newOrder = sortBy === field && sortOrder === 'asc' ? 'desc' : 'asc';
    setSortBy(field);
    setSortOrder(newOrder);
    if (currentTable) {
      fetchTableData(currentTable, 1, 10, searchTerm, field, newOrder);
    }
  };

  const handleDelete = async (id: string) => {
    if (currentTable && confirm('Are you sure you want to delete this record?')) {
      const result = await deleteRecord(currentTable, id);
      if (result.success) {
        setError(null);
      }
    }
  };

  const handleBulkDelete = async () => {
    if (selectedItems.length === 0) return;
    if (currentTable && confirm(`Are you sure you want to delete ${selectedItems.length} records?`)) {
      const result = await bulkOperation('delete', currentTable, selectedItems);
      if (result.success) {
        setSelectedItems([]);
        setError(null);
      }
    }
  };

  const handleSelectAll = () => {
    if (selectedItems.length === tableData?.items.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(tableData?.items.map(item => item.id) || []);
    }
  };

  const handleSelectItem = (id: string) => {
    if (selectedItems.includes(id)) {
      setSelectedItems(selectedItems.filter(item => item !== id));
    } else {
      setSelectedItems([...selectedItems, id]);
    }
  };

  const formatValue = (value: any) => {
    if (typeof value === 'object' && value !== null) {
      return JSON.stringify(value, null, 2);
    }
    if (typeof value === 'boolean') {
      return value ? 'Yes' : 'No';
    }
    if (typeof value === 'string' && value.includes('T') && value.includes('Z')) {
      return new Date(value).toLocaleString();
    }
    return String(value);
  };

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'active':
      case 'healthy':
      case 'success':
        return 'bg-green-100 text-green-800';
      case 'inactive':
      case 'error':
        return 'bg-red-100 text-red-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
              <Database className="h-8 w-8 text-blue-600" />
              VORTEX Admin Panel
            </h1>
            <p className="text-slate-600 mt-1">Database management and system administration</p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              onClick={() => fetchTableData(currentTable)}
              disabled={isLoading}
              variant="outline"
              size="sm"
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button
              onClick={() => setShowCreateForm(true)}
              disabled={!currentTable}
              size="sm"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Record
            </Button>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Statistics Cards */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-blue-700 flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Total Users
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-900">{stats.overview.totalUsers}</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-green-50 to-green-100 border-green-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-green-700 flex items-center gap-2">
                  <Activity className="h-4 w-4" />
                  Sessions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-900">{stats.overview.totalSessions}</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-purple-50 to-purple-100 border-purple-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-purple-700 flex items-center gap-2">
                  <Server className="h-4 w-4" />
                  Routes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-900">{stats.overview.totalRoutes}</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-orange-50 to-orange-100 border-orange-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-orange-700 flex items-center gap-2">
                  <BarChart3 className="h-4 w-4" />
                  Prompts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-900">{stats.overview.totalPrompts}</div>
              </CardContent>
            </Card>
          </div>
        )}

        <Tabs defaultValue="tables" className="space-y-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="tables">Database Tables</TabsTrigger>
            <TabsTrigger value="stats">System Statistics</TabsTrigger>
          </TabsList>

          <TabsContent value="tables" className="space-y-4">
            {/* Table Selection */}
            <Card>
              <CardHeader>
                <CardTitle>Select Table</CardTitle>
                <CardDescription>Choose a database table to view and manage</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {tables.map((table) => (
                    <Card
                      key={table.name}
                      className={`cursor-pointer transition-all hover:shadow-md ${
                        currentTable === table.name ? 'ring-2 ring-blue-500 bg-blue-50' : ''
                      }`}
                      onClick={() => handleTableSelect(table.name)}
                    >
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium flex items-center justify-between">
                          {table.displayName}
                          <Badge variant="secondary">{table.count}</Badge>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-xs text-slate-600">{table.description}</p>
                        <p className="text-xs text-slate-500 mt-1">
                          Last updated: {new Date(table.lastUpdated).toLocaleDateString()}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Table Data */}
            {currentTable && tableData && (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Database className="h-5 w-5" />
                        {tables.find(t => t.name === currentTable)?.displayName} Table
                      </CardTitle>
                      <CardDescription>
                        {tableData.pagination.total} records • Page {tableData.pagination.page} of {tableData.pagination.totalPages}
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      {selectedItems.length > 0 && (
                        <Button
                          onClick={handleBulkDelete}
                          variant="destructive"
                          size="sm"
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete ({selectedItems.length})
                        </Button>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {/* Search and Filters */}
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex-1">
                      <Input
                        placeholder="Search records..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                      />
                    </div>
                    <Button onClick={handleSearch} size="sm">
                      <Search className="h-4 w-4 mr-2" />
                      Search
                    </Button>
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="Sort by" />
                      </SelectTrigger>
                      <SelectContent>
                        {tables.find(t => t.name === currentTable)?.fields.map(field => (
                          <SelectItem key={field} value={field}>{field}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Select value={sortOrder} onValueChange={setSortOrder}>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="asc">Ascending</SelectItem>
                        <SelectItem value="desc">Descending</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Data Table */}
                  <div className="border rounded-lg overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-12">
                            <input
                              type="checkbox"
                              checked={selectedItems.length === tableData.items.length && tableData.items.length > 0}
                              onChange={handleSelectAll}
                              className="rounded"
                            />
                          </TableHead>
                          {tables.find(t => t.name === currentTable)?.fields.map(field => (
                            <TableHead
                              key={field}
                              className="cursor-pointer hover:bg-slate-50"
                              onClick={() => handleSort(field)}
                            >
                              <div className="flex items-center gap-1">
                                {field}
                                {sortBy === field && (
                                  <span className="text-xs">
                                    {sortOrder === 'asc' ? '↑' : '↓'}
                                  </span>
                                )}
                              </div>
                            </TableHead>
                          ))}
                          <TableHead className="w-24">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {isLoading ? (
                          <TableRow>
                            <TableCell colSpan={tables.find(t => t.name === currentTable)?.fields.length! + 2}>
                              <div className="flex items-center justify-center py-8">
                                <Loader2 className="h-6 w-6 animate-spin mr-2" />
                                Loading...
                              </div>
                            </TableCell>
                          </TableRow>
                        ) : tableData.items.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={tables.find(t => t.name === currentTable)?.fields.length! + 2}>
                              <div className="text-center py-8 text-slate-500">
                                No records found
                              </div>
                            </TableCell>
                          </TableRow>
                        ) : (
                          tableData.items.map((item) => (
                            <TableRow key={item.id}>
                              <TableCell>
                                <input
                                  type="checkbox"
                                  checked={selectedItems.includes(item.id)}
                                  onChange={() => handleSelectItem(item.id)}
                                  className="rounded"
                                />
                              </TableCell>
                              {tables.find(t => t.name === currentTable)?.fields.map(field => (
                                <TableCell key={field} className="max-w-xs">
                                  <div className="truncate">
                                    {field === 'status' ? (
                                      <Badge className={getStatusColor(item[field])}>
                                        {item[field]}
                                      </Badge>
                                    ) : (
                                      formatValue(item[field])
                                    )}
                                  </div>
                                </TableCell>
                              ))}
                              <TableCell>
                                <div className="flex items-center gap-1">
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => setEditingRecord(item)}
                                  >
                                    <Edit className="h-4 w-4" />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => handleDelete(item.id)}
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </div>

                  {/* Pagination */}
                  {tableData.pagination.totalPages > 1 && (
                    <div className="flex items-center justify-between mt-4">
                      <div className="text-sm text-slate-600">
                        Showing {((tableData.pagination.page - 1) * tableData.pagination.limit) + 1} to{' '}
                        {Math.min(tableData.pagination.page * tableData.pagination.limit, tableData.pagination.total)} of{' '}
                        {tableData.pagination.total} results
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={!tableData.pagination.hasPrev}
                          onClick={() => fetchTableData(currentTable, tableData.pagination.page - 1, 10, searchTerm, sortBy, sortOrder)}
                        >
                          Previous
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={!tableData.pagination.hasNext}
                          onClick={() => fetchTableData(currentTable, tableData.pagination.page + 1, 10, searchTerm, sortBy, sortOrder)}
                        >
                          Next
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="stats" className="space-y-4">
            {stats && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* System Health */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Server className="h-5 w-5" />
                      System Health
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Status</span>
                      <Badge className={getStatusColor(stats.systemHealth.status)}>
                        {stats.systemHealth.status}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Uptime</span>
                      <span className="text-sm text-slate-600">
                        {Math.floor(stats.systemHealth.uptime / 3600)}h {Math.floor((stats.systemHealth.uptime % 3600) / 60)}m
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Memory Usage</span>
                      <span className="text-sm text-slate-600">
                        {Math.round(stats.systemHealth.memoryUsage.heapUsed / 1024 / 1024)} MB
                      </span>
                    </div>
                  </CardContent>
                </Card>

                {/* Recent Activity */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5" />
                      Recent Activity
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {stats.recentActivity.map((activity, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                          <div>
                            <p className="text-sm font-medium">{activity.description}</p>
                            <p className="text-xs text-slate-500">
                              {new Date(activity.timestamp).toLocaleString()}
                            </p>
                          </div>
                          <Badge variant="secondary">{activity.count}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
