"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SimpleModuleSection } from "@/components/ui/simple-module-section"
import { Route, Activity, Settings, BarChart3, Zap, Globe, AlertTriangle, Plus, Trash2, Edit, Save, RefreshCw, TrendingUp, Server, Shield, Clock, Users, Database, Network, Loader2 } from "lucide-react"
import { useRouterSystem } from "@/hooks/use-router-system"

export function RouterSystem() {
  const {
    routes,
    loadBalancers,
    analytics,
    settings,
    isLoading,
    error,
    fetchRoutes,
    fetchLoadBalancers,
    fetchAnalytics,
    fetchSettings,
    createRoute,
    updateRoute,
    deleteRoute,
    updateSettings,
  } = useRouterSystem();

  const [editingRoute, setEditingRoute] = useState<string | null>(null)
  const [editRouteData, setEditRouteData] = useState<Partial<any>>({})
  const [isAddingRoute, setIsAddingRoute] = useState(false)
  const [filterStatus, setFilterStatus] = useState<string>("")
  const [filterMethod, setFilterMethod] = useState<string>("")

  const [newRoute, setNewRoute] = useState({
    path: "",
    method: "GET",
    destination: "",
    priority: 5,
    timeout: 10000,
    retries: 3,
    circuitBreaker: true,
    rateLimit: 1000,
    tags: []
  })

  // Filter routes based on status and method
  const filteredRoutes = routes.filter(route => {
    if (filterStatus && route.status !== filterStatus) return false;
    if (filterMethod && route.method !== filterMethod) return false;
    return true;
  });

  const handleCreateRoute = async () => {
    if (!newRoute.path || !newRoute.destination) return;
    
    const result = await createRoute(newRoute);
    if (result.success) {
      setNewRoute({
        path: "",
        method: "GET",
        destination: "",
        priority: 5,
        timeout: 10000,
        retries: 3,
        circuitBreaker: true,
        rateLimit: 1000,
        tags: []
      });
      setIsAddingRoute(false);
    }
  };

  const handleUpdateRoute = async (id: string) => {
    const result = await updateRoute(id, editRouteData);
    if (result.success) {
      setEditingRoute(null);
      setEditRouteData({});
    }
  };

  const handleDeleteRoute = async (id: string) => {
    if (confirm('Are you sure you want to delete this route?')) {
      await deleteRoute(id);
    }
  };

  const startEditRoute = (route: any) => {
    setEditingRoute(route.id);
    setEditRouteData(route);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'inactive': return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      case 'error': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getMethodColor = (method: string) => {
    switch (method) {
      case 'GET': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'POST': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'PUT': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'DELETE': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  if (isLoading && routes.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500/20 to-blue-500/20 border border-indigo-500/30 mb-4">
          <Zap className="h-8 w-8 text-indigo-400" />
        </div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-indigo-400 via-blue-400 to-purple-400 bg-clip-text text-transparent animate-pulse">
          Meta Router System
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Intelligent request routing, load balancing, and traffic management with advanced analytics and monitoring
        </p>
      </div>

      {/* Error Display */}
      {error && (
        <Card className="border-red-500/30 bg-red-500/5">
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2 text-red-400">
              <AlertTriangle className="h-4 w-4" />
              <span>{error}</span>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Analytics Overview Cards */}
      {analytics && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-indigo-500/30 transition-all duration-300">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-400">Total Requests</p>
                  <p className="text-2xl font-bold text-white">{analytics.overview.totalRequests.toLocaleString()}</p>
                </div>
                <BarChart3 className="h-8 w-8 text-indigo-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-indigo-500/30 transition-all duration-300">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-400">Avg Response Time</p>
                  <p className="text-2xl font-bold text-white">{analytics.overview.avgResponseTime}ms</p>
                </div>
                <Clock className="h-8 w-8 text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-indigo-500/30 transition-all duration-300">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-400">Error Rate</p>
                  <p className="text-2xl font-bold text-white">{analytics.overview.errorRate}%</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-red-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-indigo-500/30 transition-all duration-300">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-400">Uptime</p>
                  <p className="text-2xl font-bold text-white">{analytics.overview.uptime}%</p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-400" />
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Main Content */}
      <Tabs defaultValue="routes" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4 bg-gradient-to-r from-slate-800/50 to-slate-900/50 border border-slate-700/50 hover:border-indigo-500/30 transition-all duration-300">
          <TabsTrigger 
            value="routes"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500/30 data-[state=active]:to-blue-500/30 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-indigo-500/20 text-slate-300 hover:text-white transition-all duration-300"
          >
            Routes
          </TabsTrigger>
          <TabsTrigger 
            value="balancers"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500/30 data-[state=active]:to-blue-500/30 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-indigo-500/20 text-slate-300 hover:text-white transition-all duration-300"
          >
            Load Balancers
          </TabsTrigger>
          <TabsTrigger 
            value="analytics"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500/30 data-[state=active]:to-blue-500/30 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-indigo-500/20 text-slate-300 hover:text-white transition-all duration-300"
          >
            Analytics
          </TabsTrigger>
          <TabsTrigger 
            value="settings"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500/30 data-[state=active]:to-blue-500/30 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-indigo-500/20 text-slate-300 hover:text-white transition-all duration-300"
          >
            Settings
          </TabsTrigger>
        </TabsList>

        {/* Routes Tab */}
        <TabsContent value="routes" className="space-y-4">
          {/* Add New Route */}
          <Card className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Plus className="h-5 w-5 text-indigo-400" />
                <span>Add New Route</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Path</label>
                  <Input
                    placeholder="/api/endpoint"
                    value={newRoute.path}
                    onChange={(e) => setNewRoute((prev) => ({ ...prev, path: e.target.value }))}
                    className="bg-slate-800/50 border-slate-600"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Method</label>
                  <Select
                    value={newRoute.method}
                    onValueChange={(value) => setNewRoute((prev) => ({ ...prev, method: value }))}
                  >
                    <SelectTrigger className="bg-slate-800/50 border-slate-600">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="GET">GET</SelectItem>
                      <SelectItem value="POST">POST</SelectItem>
                      <SelectItem value="PUT">PUT</SelectItem>
                      <SelectItem value="DELETE">DELETE</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Destination</label>
                  <Input
                    placeholder="service.internal"
                    value={newRoute.destination}
                    onChange={(e) => setNewRoute((prev) => ({ ...prev, destination: e.target.value }))}
                    className="bg-slate-800/50 border-slate-600"
                  />
                </div>
                <div className="flex items-end">
                  <Button 
                    onClick={handleCreateRoute}
                    className="w-full bg-gradient-to-r from-indigo-500 to-blue-500 hover:from-indigo-600 hover:to-blue-600"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Route
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Filters */}
          <Card className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50">
            <CardContent className="pt-6">
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="text-sm font-medium mb-2 block">Filter by Status</label>
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="bg-slate-800/50 border-slate-600">
                      <SelectValue placeholder="All Statuses" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All Statuses</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                      <SelectItem value="error">Error</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex-1">
                  <label className="text-sm font-medium mb-2 block">Filter by Method</label>
                  <Select value={filterMethod} onValueChange={setFilterMethod}>
                    <SelectTrigger className="bg-slate-800/50 border-slate-600">
                      <SelectValue placeholder="All Methods" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All Methods</SelectItem>
                      <SelectItem value="GET">GET</SelectItem>
                      <SelectItem value="POST">POST</SelectItem>
                      <SelectItem value="PUT">PUT</SelectItem>
                      <SelectItem value="DELETE">DELETE</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-end">
                  <Button 
                    onClick={() => fetchRoutes()}
                    variant="outline"
                    className="border-slate-600 hover:bg-slate-700"
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Refresh
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Routes List */}
          <div className="space-y-4">
            {filteredRoutes.map((route) => (
              <Card key={route.id} className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-indigo-500/30 transition-all duration-300">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Badge className={getMethodColor(route.method)}>
                        {route.method}
                      </Badge>
                      <div>
                        <h3 className="font-semibold text-white">{route.path}</h3>
                        <p className="text-sm text-slate-400">{route.destination}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <Badge className={getStatusColor(route.status)}>
                        {route.status}
                      </Badge>
                      <div className="text-right">
                        <p className="text-sm text-slate-400">{route.requests} requests</p>
                        <p className="text-sm text-slate-400">{route.avgResponseTime}ms avg</p>
                      </div>
                      <div className="flex space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => startEditRoute(route)}
                          className="border-slate-600 hover:bg-slate-700"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDeleteRoute(route.id)}
                          className="border-red-600 hover:bg-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                  
                  {/* Route Details */}
                  <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-xs text-slate-400">Error Rate</p>
                      <p className="text-sm font-medium text-white">{route.errorRate}%</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Priority</p>
                      <p className="text-sm font-medium text-white">{route.priority}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Timeout</p>
                      <p className="text-sm font-medium text-white">{route.timeout}ms</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Rate Limit</p>
                      <p className="text-sm font-medium text-white">{route.rateLimit}/min</p>
                    </div>
                  </div>

                  {/* Tags */}
                  {route.tags && route.tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {route.tags.map((tag, index) => (
                        <Badge key={index} variant="outline" className="text-xs border-slate-500/30 text-slate-300">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Load Balancers Tab */}
        <TabsContent value="balancers" className="space-y-4">
          <div className="space-y-4">
            {loadBalancers.map((lb) => (
              <Card key={lb.id} className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-indigo-500/30 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Server className="h-5 w-5 text-indigo-400" />
                      <span>{lb.name}</span>
                    </div>
                    <Badge className={getStatusColor(lb.status)}>
                      {lb.status}
                    </Badge>
                  </CardTitle>
                  <CardDescription>
                    Algorithm: {lb.algorithm} • {lb.totalRequests.toLocaleString()} total requests
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <p className="text-xs text-slate-400">Active Connections</p>
                        <p className="text-lg font-semibold text-white">{lb.activeConnections}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-400">Total Requests</p>
                        <p className="text-lg font-semibold text-white">{lb.totalRequests.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-400">Algorithm</p>
                        <p className="text-lg font-semibold text-white">{lb.algorithm}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-400">Servers</p>
                        <p className="text-lg font-semibold text-white">{lb.servers.length}</p>
                      </div>
                    </div>

                    {/* Servers */}
                    <div className="space-y-2">
                      <h4 className="font-medium text-white">Servers</h4>
                      {lb.servers.map((server) => (
                        <div key={server.id} className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className={`w-2 h-2 rounded-full ${server.status === 'online' ? 'bg-green-400' : 'bg-red-400'}`} />
                            <div>
                              <p className="font-medium text-white">{server.name}</p>
                              <p className="text-sm text-slate-400">{server.url}</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-4 text-sm">
                            <div>
                              <p className="text-slate-400">Load</p>
                              <p className="text-white">{server.load}%</p>
                            </div>
                            <div>
                              <p className="text-slate-400">Response</p>
                              <p className="text-white">{server.responseTime}ms</p>
                            </div>
                            <div>
                              <p className="text-slate-400">Uptime</p>
                              <p className="text-white">{server.uptime}%</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-4">
          {analytics && (
            <div className="space-y-6">
              {/* Top Routes */}
              <Card className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BarChart3 className="h-5 w-5 text-indigo-400" />
                    <span>Top Routes</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {analytics.topRoutes.map((route, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center">
                            <span className="text-sm font-medium text-indigo-400">#{index + 1}</span>
                          </div>
                          <div>
                            <p className="font-medium text-white">{route.path}</p>
                            <p className="text-sm text-slate-400">{route.requests} requests</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4 text-sm">
                          <div>
                            <p className="text-slate-400">Avg Time</p>
                            <p className="text-white">{route.avgTime}ms</p>
                          </div>
                          <div>
                            <p className="text-slate-400">Error Rate</p>
                            <p className="text-white">{route.errorRate}%</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Performance Metrics */}
              <Card className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5 text-indigo-400" />
                    <span>Performance Metrics</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-white">{analytics.performance.p50}ms</p>
                      <p className="text-sm text-slate-400">P50</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-white">{analytics.performance.p95}ms</p>
                      <p className="text-sm text-slate-400">P95</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-white">{analytics.performance.p99}ms</p>
                      <p className="text-sm text-slate-400">P99</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-white">{analytics.performance.max}ms</p>
                      <p className="text-sm text-slate-400">Max</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="space-y-4">
          {settings && (
            <div className="space-y-6">
              <Card className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Settings className="h-5 w-5 text-indigo-400" />
                    <span>Global Settings</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div>
                      <label className="text-sm font-medium text-slate-400">Default Timeout</label>
                      <p className="text-lg font-semibold text-white">{settings.global.defaultTimeout}ms</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-400">Max Retries</label>
                      <p className="text-lg font-semibold text-white">{settings.global.maxRetries}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-400">Health Check Interval</label>
                      <p className="text-lg font-semibold text-white">{settings.global.healthCheckInterval}ms</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-400">Circuit Breaker</label>
                      <p className="text-lg font-semibold text-white">{settings.global.circuitBreakerEnabled ? 'Enabled' : 'Disabled'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-400">Rate Limiting</label>
                      <p className="text-lg font-semibold text-white">{settings.global.rateLimitEnabled ? 'Enabled' : 'Disabled'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-400">Log Level</label>
                      <p className="text-lg font-semibold text-white">{settings.global.logLevel}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Shield className="h-5 w-5 text-indigo-400" />
                    <span>Security Settings</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div>
                      <label className="text-sm font-medium text-slate-400">CORS Enabled</label>
                      <p className="text-lg font-semibold text-white">{settings.security.corsEnabled ? 'Yes' : 'No'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-400">Auth Required</label>
                      <p className="text-lg font-semibold text-white">{settings.security.authRequired ? 'Yes' : 'No'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-400">Rate Limit/Min</label>
                      <p className="text-lg font-semibold text-white">{settings.security.rateLimitPerMinute}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BarChart3 className="h-5 w-5 text-indigo-400" />
                    <span>Monitoring Settings</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div>
                      <label className="text-sm font-medium text-slate-400">Metrics Enabled</label>
                      <p className="text-lg font-semibold text-white">{settings.monitoring.metricsEnabled ? 'Yes' : 'No'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-400">Tracing Enabled</label>
                      <p className="text-lg font-semibold text-white">{settings.monitoring.tracingEnabled ? 'Yes' : 'No'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-400">Alerting Enabled</label>
                      <p className="text-lg font-semibold text-white">{settings.monitoring.alertingEnabled ? 'Yes' : 'No'}</p>
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <h4 className="font-medium text-white mb-2">Alert Thresholds</h4>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <p className="text-sm text-slate-400">Error Rate</p>
                        <p className="text-lg font-semibold text-white">{settings.monitoring.alertThresholds.errorRate}%</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-400">Response Time</p>
                        <p className="text-lg font-semibold text-white">{settings.monitoring.alertThresholds.responseTime}ms</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-400">Uptime</p>
                        <p className="text-lg font-semibold text-white">{settings.monitoring.alertThresholds.uptime}%</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
