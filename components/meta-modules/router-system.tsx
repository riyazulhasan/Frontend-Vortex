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

interface RouteConfig {
  id: string
  path: string
  method: string
  destination: string
  status: "active" | "inactive" | "error"
  requests: number
  avgResponseTime: number
  errorRate: number
  lastAccessed: Date
}

interface LoadBalancer {
  id: string
  name: string
  algorithm: string
  servers: any[]
  status: "healthy" | "degraded" | "down"
  totalRequests: number
  activeConnections: number
}

interface Server {
  id: string
  name: string
  url: string
  status: "online" | "offline" | "maintenance"
  load: number
  responseTime: number
  uptime: number
}

export function RouterSystem() {
  const [routes, setRoutes] = useState([
    {
      id: "route1",
      path: "/api/users",
      method: "GET",
      destination: "user-service.internal",
      status: "active",
      requests: 1247,
      avgResponseTime: 89,
      errorRate: 0.2,
      lastAccessed: new Date(Date.now() - 30000),
    },
    {
      id: "route2",
      path: "/api/auth",
      method: "POST",
      destination: "auth-service.internal",
      status: "active",
      requests: 892,
      avgResponseTime: 156,
      errorRate: 1.1,
      lastAccessed: new Date(Date.now() - 15000),
    },
    {
      id: "route3",
      path: "/api/data",
      method: "GET",
      destination: "data-service.internal",
      status: "error",
      requests: 234,
      avgResponseTime: 2340,
      errorRate: 15.6,
      lastAccessed: new Date(Date.now() - 120000),
    },
  ])

  const [editingRoute, setEditingRoute] = useState<string | null>(null)
  const [editRouteData, setEditRouteData] = useState<Partial<RouteConfig>>({})
  const [isAddingRoute, setIsAddingRoute] = useState(false)

  const [loadBalancers, setLoadBalancers] = useState([
    {
      id: "lb1",
      name: "API Gateway",
      algorithm: "round-robin",
      status: "healthy",
      totalRequests: 15420,
      activeConnections: 234,
      servers: [
        {
          id: "srv1",
          name: "API-01",
          url: "api-01.internal",
          status: "online",
          load: 67,
          responseTime: 89,
          uptime: 99.9,
        },
        {
          id: "srv2",
          name: "API-02",
          url: "api-02.internal",
          status: "online",
          load: 72,
          responseTime: 94,
          uptime: 99.8,
        },
        {
          id: "srv3",
          name: "API-03",
          url: "api-03.internal",
          status: "maintenance",
          load: 0,
          responseTime: 0,
          uptime: 98.5,
        },
      ],
    },
  ])

  const [newRoute, setNewRoute] = useState({
    path: "",
    method: "GET",
    destination: "",
  })

  const routingMetrics = [
    { 
      label: "Total Requests", 
      value: "24.8K", 
      trend: "+12%", 
      description: "Last 24 hours",
      icon: "Activity",
      color: "blue"
    },
    { 
      label: "Avg Response Time", 
      value: "127ms", 
      trend: "-8ms", 
      description: "Across all routes",
      icon: "Clock",
      color: "green"
    },
    { 
      label: "Error Rate", 
      value: "0.8%", 
      trend: "-0.2%", 
      description: "System-wide",
      icon: "AlertTriangle",
      color: "red"
    },
    { 
      label: "Active Routes", 
      value: routes.filter(r => r.status === 'active').length.toString(), 
      trend: "+3", 
      description: "Currently configured",
      icon: "Route",
      color: "purple"
    },
  ]

  // Dynamic route management functions
  const startEditingRoute = (routeId: string) => {
    const route = routes.find(r => r.id === routeId)
    if (route) {
      setEditingRoute(routeId)
      setEditRouteData({
        path: route.path,
        method: route.method,
        destination: route.destination
      })
    }
  }

  const saveRouteEdit = () => {
    if (editingRoute && editRouteData.path && editRouteData.destination) {
      setRoutes(prev => prev.map(route => 
        route.id === editingRoute 
          ? { ...route, ...editRouteData }
          : route
      ))
      setEditingRoute(null)
      setEditRouteData({})
    }
  }

  const cancelRouteEdit = () => {
    setEditingRoute(null)
    setEditRouteData({})
  }

  const deleteRoute = (routeId: string) => {
    setRoutes(prev => prev.filter(route => route.id !== routeId))
  }

  const duplicateRoute = (routeId: string) => {
    const route = routes.find(r => r.id === routeId)
    if (route) {
      const newRoute = {
        ...route,
        id: Date.now().toString(),
        path: route.path + '-copy',
        requests: 0,
        avgResponseTime: 0,
        errorRate: 0,
        lastAccessed: new Date()
      }
      setRoutes(prev => [newRoute, ...prev])
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
      case "online":
      case "healthy":
        return "bg-green-500"
      case "inactive":
      case "maintenance":
      case "degraded":
        return "bg-yellow-500"
      case "error":
      case "offline":
      case "down":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "active":
      case "online":
      case "healthy":
        return "default"
      case "inactive":
      case "maintenance":
      case "degraded":
        return "secondary"
      case "error":
      case "offline":
      case "down":
        return "destructive"
      default:
        return "outline"
    }
  }

  const addRoute = () => {
    if (!newRoute.path || !newRoute.destination) return

    const route = {
      id: Date.now().toString(),
      path: newRoute.path,
      method: newRoute.method,
      destination: newRoute.destination,
      status: "active",
      requests: 0,
      avgResponseTime: 0,
      errorRate: 0,
      lastAccessed: new Date(),
    }

    setRoutes((prev) => [route, ...prev])
    setNewRoute({ path: "", method: "GET", destination: "" })
  }

  const toggleRoute = (routeId: string) => {
    setRoutes((prev) =>
      prev.map((route) =>
        route.id === routeId ? { ...route, status: route.status === "active" ? "inactive" : "active" } : route,
      ),
    )
  }

  const formatTimeAgo = (date: Date) => {
    const minutes = Math.floor((Date.now() - date.getTime()) / 60000)
    if (minutes < 1) return "Just now"
    if (minutes < 60) return `${minutes}m ago`
    const hours = Math.floor(minutes / 60)
    if (hours < 24) return `${hours}h ago`
    return `${Math.floor(hours / 24)}d ago`
  }

  return (
    <div className="space-y-8">
      {/* Enhanced Header with Animated Title */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-500/20 to-blue-500/20 rounded-2xl flex items-center justify-center border border-indigo-500/30 shadow-lg shadow-indigo-500/20">
            <Route className="w-6 h-6 text-indigo-300" />
          </div>
          <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-blue-500 to-cyan-600 animate-pulse">
            Router System
          </h1>
        </div>
        <p className="text-lg text-slate-300 font-medium max-w-3xl mx-auto">
          Intelligent request routing and load balancing management
        </p>
        <div className="flex items-center justify-center gap-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-sm text-green-400 font-medium">Active</span>
          <span className="text-slate-400">•</span>
          <span className="text-sm text-slate-300">Performance: 96%</span>
        </div>
      </div>

      <div className="space-y-6">
      <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-indigo-500/60 hover:shadow-2xl hover:shadow-indigo-500/20 hover:scale-[1.01] transition-all duration-300">
        {/* Shimmer Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-indigo-500/5 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/3 to-blue-500/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
        <CardContent className="pt-6 relative z-10">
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

            <TabsContent value="routes" className="space-y-4">
              <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-indigo-500/60 hover:shadow-2xl hover:shadow-indigo-500/20 hover:scale-[1.01] transition-all duration-300">
                {/* Shimmer Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-indigo-500/5 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/3 to-blue-500/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
                <CardHeader className="relative z-10">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Plus className="h-5 w-5 text-indigo-400" />
                    Add New Route
                  </CardTitle>
                </CardHeader>
                <CardContent className="relative z-10">
                  <div className="grid gap-4 md:grid-cols-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block text-slate-300">Path</label>
                      <Input
                        placeholder="/api/endpoint"
                        value={newRoute.path}
                        onChange={(e) => setNewRoute((prev) => ({ ...prev, path: e.target.value }))}
                        className="bg-slate-800/50 border-slate-700/50 focus:border-indigo-500/50"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block text-slate-300">Method</label>
                      <Select
                        value={newRoute.method}
                        onValueChange={(value) => setNewRoute((prev) => ({ ...prev, method: value }))}
                      >
                        <SelectTrigger className="bg-slate-800/50 border-slate-700/50 focus:border-indigo-500/50">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="GET">GET</SelectItem>
                          <SelectItem value="POST">POST</SelectItem>
                          <SelectItem value="PUT">PUT</SelectItem>
                          <SelectItem value="DELETE">DELETE</SelectItem>
                          <SelectItem value="PATCH">PATCH</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block text-slate-300">Destination</label>
                      <Input
                        placeholder="service.internal"
                        value={newRoute.destination}
                        onChange={(e) => setNewRoute((prev) => ({ ...prev, destination: e.target.value }))}
                        className="bg-slate-800/50 border-slate-700/50 focus:border-indigo-500/50"
                      />
                    </div>
                    <div className="flex items-end">
                      <Button 
                        onClick={addRoute} 
                        className="w-full gap-2 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 hover:text-indigo-100 border border-indigo-500/30 hover:border-indigo-400/50 transition-all duration-300"
                      >
                        <Route className="h-4 w-4" />
                        Add Route
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-slate-200">Active Routes</h3>
                  <div className="flex items-center gap-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => setIsAddingRoute(!isAddingRoute)}
                      className="bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 hover:text-indigo-100 border-indigo-500/30 hover:border-indigo-400/50"
                    >
                      <Plus className="h-4 w-4 mr-1" />
                      Add Route
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="bg-slate-500/10 hover:bg-slate-500/20 text-slate-300 hover:text-slate-100 border-slate-500/30 hover:border-slate-400/50"
                    >
                      <RefreshCw className="h-4 w-4 mr-1" />
                      Refresh
                    </Button>
                  </div>
                </div>
                {routes.map((route) => (
                  <Card key={route.id} className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-indigo-500/60 hover:shadow-2xl hover:shadow-indigo-500/20 hover:scale-[1.02] transition-all duration-300">
                    {/* Shimmer Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-indigo-500/5 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                    {/* Glow Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/3 to-blue-500/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
                    <CardContent className="pt-4 relative z-10">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${getStatusColor(route.status)} animate-pulse`} />
                          <div>
                            {editingRoute === route.id ? (
                              <div className="flex items-center gap-2">
                                <Input
                                  value={editRouteData.path || ''}
                                  onChange={(e) => setEditRouteData(prev => ({ ...prev, path: e.target.value }))}
                                  className="w-32 h-6 text-xs bg-slate-800/50 border-slate-700/50"
                                />
                                <Select
                                  value={editRouteData.method || 'GET'}
                                  onValueChange={(value) => setEditRouteData(prev => ({ ...prev, method: value }))}
                                >
                                  <SelectTrigger className="w-20 h-6 text-xs bg-slate-800/50 border-slate-700/50">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="GET">GET</SelectItem>
                                    <SelectItem value="POST">POST</SelectItem>
                                    <SelectItem value="PUT">PUT</SelectItem>
                                    <SelectItem value="DELETE">DELETE</SelectItem>
                                    <SelectItem value="PATCH">PATCH</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            ) : (
                            <div className="flex items-center gap-2">
                                <Badge variant="outline" className="text-xs bg-indigo-500/20 text-indigo-300 border-indigo-500/30">
                                {route.method}
                              </Badge>
                                <span className="font-mono text-sm text-slate-200">{route.path}</span>
                            </div>
                            )}
                            {editingRoute === route.id ? (
                              <Input
                                value={editRouteData.destination || ''}
                                onChange={(e) => setEditRouteData(prev => ({ ...prev, destination: e.target.value }))}
                                className="w-48 h-6 text-xs bg-slate-800/50 border-slate-700/50 mt-1"
                                placeholder="service.internal"
                              />
                            ) : (
                              <p className="text-xs text-slate-400 mt-1">→ {route.destination}</p>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={getStatusBadgeVariant(route.status)} className="group-hover:scale-105 transition-transform duration-200">
                            {route.status}
                          </Badge>
                          {editingRoute === route.id ? (
                            <div className="flex gap-1">
                              <Button size="sm" onClick={saveRouteEdit} className="h-6 px-2 bg-green-500/20 hover:bg-green-500/30 text-green-300 hover:text-green-100">
                                <Save className="h-3 w-3" />
                              </Button>
                              <Button size="sm" onClick={cancelRouteEdit} className="h-6 px-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 hover:text-red-100">
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </div>
                          ) : (
                            <div className="flex gap-1">
                              <Button variant="ghost" size="sm" onClick={() => toggleRoute(route.id)} className="h-6 px-2 hover:bg-indigo-500/20 text-slate-300 hover:text-indigo-300">
                            {route.status === "active" ? "Disable" : "Enable"}
                          </Button>
                              <Button variant="ghost" size="sm" onClick={() => startEditingRoute(route.id)} className="h-6 px-2 hover:bg-blue-500/20 text-slate-300 hover:text-blue-300">
                                <Edit className="h-3 w-3" />
                              </Button>
                              <Button variant="ghost" size="sm" onClick={() => duplicateRoute(route.id)} className="h-6 px-2 hover:bg-purple-500/20 text-slate-300 hover:text-purple-300">
                                <Plus className="h-3 w-3" />
                              </Button>
                              <Button variant="ghost" size="sm" onClick={() => deleteRoute(route.id)} className="h-6 px-2 hover:bg-red-500/20 text-slate-300 hover:text-red-300">
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="grid gap-4 md:grid-cols-4">
                        <div className="group-hover:bg-indigo-500/5 p-2 rounded transition-colors duration-200">
                          <p className="text-xs text-slate-400 group-hover:text-indigo-300 transition-colors duration-200">Requests</p>
                          <p className="text-sm font-medium text-slate-200 group-hover:text-indigo-100 transition-colors duration-200">{route.requests.toLocaleString()}</p>
                        </div>
                        <div className="group-hover:bg-indigo-500/5 p-2 rounded transition-colors duration-200">
                          <p className="text-xs text-slate-400 group-hover:text-indigo-300 transition-colors duration-200">Avg Response</p>
                          <p className="text-sm font-medium text-slate-200 group-hover:text-indigo-100 transition-colors duration-200">{route.avgResponseTime}ms</p>
                        </div>
                        <div className="group-hover:bg-indigo-500/5 p-2 rounded transition-colors duration-200">
                          <p className="text-xs text-slate-400 group-hover:text-indigo-300 transition-colors duration-200">Error Rate</p>
                          <p className="text-sm font-medium text-slate-200 group-hover:text-indigo-100 transition-colors duration-200">{route.errorRate}%</p>
                        </div>
                        <div className="group-hover:bg-indigo-500/5 p-2 rounded transition-colors duration-200">
                          <p className="text-xs text-slate-400 group-hover:text-indigo-300 transition-colors duration-200">Last Access</p>
                          <p className="text-sm font-medium text-slate-200 group-hover:text-indigo-100 transition-colors duration-200">{formatTimeAgo(route.lastAccessed)}</p>
                        </div>
                      </div>

                      {route.errorRate > 5 && (
                        <div className="mt-3 p-2 bg-red-500/10 border border-red-500/20 rounded flex items-center gap-2 group-hover:bg-red-500/20 transition-colors duration-200">
                          <AlertTriangle className="h-4 w-4 text-red-500 animate-pulse" />
                          <span className="text-sm text-red-400">High error rate detected</span>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="balancers" className="space-y-4">
              {loadBalancers.map((lb) => (
                <Card key={lb.id} className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-indigo-500/60 hover:shadow-2xl hover:shadow-indigo-500/20 hover:scale-[1.01] transition-all duration-300">
                  {/* Shimmer Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-indigo-500/5 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                  {/* Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/3 to-blue-500/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
                  <CardHeader className="relative z-10">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500/20 to-blue-500/20 rounded-xl flex items-center justify-center border border-indigo-500/30 shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform duration-300">
                          <Globe className="h-5 w-5 text-indigo-300" />
                        </div>
                        <div>
                          <CardTitle className="text-lg text-slate-200 group-hover:text-indigo-100 transition-colors duration-300">{lb.name}</CardTitle>
                          <CardDescription className="text-slate-400 group-hover:text-indigo-300 transition-colors duration-300">Algorithm: {lb.algorithm}</CardDescription>
                        </div>
                      </div>
                      <Badge variant={getStatusBadgeVariant(lb.status)} className="group-hover:scale-105 transition-transform duration-200">
                        {lb.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <div className="grid gap-4 md:grid-cols-3 mb-6">
                      <div className="group-hover:bg-indigo-500/5 p-4 rounded-lg transition-all duration-300">
                        <div className="flex items-center gap-2 mb-2">
                          <Activity className="h-4 w-4 text-indigo-400" />
                          <p className="text-sm text-slate-400 group-hover:text-indigo-300 transition-colors duration-300">Total Requests</p>
                        </div>
                        <p className="text-2xl font-bold text-slate-200 group-hover:text-indigo-100 transition-colors duration-300">{lb.totalRequests.toLocaleString()}</p>
                      </div>
                      <div className="group-hover:bg-indigo-500/5 p-4 rounded-lg transition-all duration-300">
                        <div className="flex items-center gap-2 mb-2">
                          <Users className="h-4 w-4 text-green-400" />
                          <p className="text-sm text-slate-400 group-hover:text-green-300 transition-colors duration-300">Active Connections</p>
                        </div>
                        <p className="text-2xl font-bold text-slate-200 group-hover:text-green-100 transition-colors duration-300">{lb.activeConnections}</p>
                      </div>
                      <div className="group-hover:bg-indigo-500/5 p-4 rounded-lg transition-all duration-300">
                        <div className="flex items-center gap-2 mb-2">
                          <Server className="h-4 w-4 text-purple-400" />
                          <p className="text-sm text-slate-400 group-hover:text-purple-300 transition-colors duration-300">Servers</p>
                        </div>
                        <p className="text-2xl font-bold text-slate-200 group-hover:text-purple-100 transition-colors duration-300">
                          {lb.servers.filter((s) => s.status === "online").length}/{lb.servers.length}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-medium text-slate-200 group-hover:text-indigo-100 transition-colors duration-300 flex items-center gap-2">
                        <Network className="h-4 w-4" />
                        Server Status
                      </h4>
                      {lb.servers.map((server) => (
                        <Card key={server.id} className="group/server relative overflow-hidden bg-gradient-to-br from-slate-800/30 to-slate-900/30 border-slate-700/30 hover:border-indigo-500/40 hover:shadow-lg hover:shadow-indigo-500/10 hover:scale-[1.02] transition-all duration-300">
                          {/* Server Shimmer Effect */}
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-indigo-500/3 to-transparent transform -skew-x-12 -translate-x-full group-hover/server:translate-x-full transition-transform duration-1000 ease-out"></div>
                          <CardContent className="pt-3 relative z-10">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-lg flex items-center justify-center border border-blue-500/30 group-hover/server:scale-110 transition-transform duration-300">
                                  <Zap className="h-4 w-4 text-blue-300" />
                                </div>
                                <div>
                                  <p className="text-sm font-medium text-slate-200 group-hover/server:text-blue-100 transition-colors duration-300">{server.name}</p>
                                  <p className="text-xs text-slate-400 group-hover/server:text-blue-300 transition-colors duration-300">{server.url}</p>
                                </div>
                              </div>
                              <Badge variant={getStatusBadgeVariant(server.status)} className="group-hover/server:scale-105 transition-transform duration-200">
                                {server.status}
                              </Badge>
                            </div>

                            <div className="grid gap-3 md:grid-cols-3">
                              <div className="group-hover/server:bg-blue-500/5 p-2 rounded transition-colors duration-200">
                                <div className="flex justify-between text-xs mb-1">
                                  <span className="text-slate-400 group-hover/server:text-blue-300 transition-colors duration-200">Load</span>
                                  <span className="text-slate-300 group-hover/server:text-blue-200 transition-colors duration-200">{server.load}%</span>
                                </div>
                                <Progress value={server.load} className="h-1 bg-slate-700/50" />
                              </div>
                              <div className="group-hover/server:bg-blue-500/5 p-2 rounded transition-colors duration-200">
                                <p className="text-xs text-slate-400 group-hover/server:text-blue-300 transition-colors duration-200">Response Time</p>
                                <p className="text-sm font-medium text-slate-200 group-hover/server:text-blue-100 transition-colors duration-200">{server.responseTime}ms</p>
                              </div>
                              <div className="group-hover/server:bg-blue-500/5 p-2 rounded transition-colors duration-200">
                                <p className="text-xs text-slate-400 group-hover/server:text-blue-300 transition-colors duration-200">Uptime</p>
                                <p className="text-sm font-medium text-slate-200 group-hover/server:text-blue-100 transition-colors duration-200">{server.uptime}%</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="analytics" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {routingMetrics.map((metric, index) => {
                  const getIcon = (iconName: string) => {
                    switch (iconName) {
                      case 'Activity': return Activity;
                      case 'Clock': return Clock;
                      case 'AlertTriangle': return AlertTriangle;
                      case 'Route': return Route;
                      default: return BarChart3;
                    }
                  };

                  const getColorClasses = (color: string) => {
                    switch (color) {
                      case 'blue':
                        return {
                          border: 'hover:border-blue-500/60',
                          shadow: 'hover:shadow-blue-500/20',
                          text: 'group-hover:text-blue-200',
                          value: 'group-hover:text-blue-100',
                          icon: 'text-blue-400 group-hover:text-blue-300',
                          trend: 'text-blue-300',
                          shimmer: 'via-blue-500/10'
                        };
                      case 'green':
                        return {
                          border: 'hover:border-green-500/60',
                          shadow: 'hover:shadow-green-500/20',
                          text: 'group-hover:text-green-200',
                          value: 'group-hover:text-green-100',
                          icon: 'text-green-400 group-hover:text-green-300',
                          trend: 'text-green-300',
                          shimmer: 'via-green-500/10'
                        };
                      case 'red':
                        return {
                          border: 'hover:border-red-500/60',
                          shadow: 'hover:shadow-red-500/20',
                          text: 'group-hover:text-red-200',
                          value: 'group-hover:text-red-100',
                          icon: 'text-red-400 group-hover:text-red-300',
                          trend: 'text-red-300',
                          shimmer: 'via-red-500/10'
                        };
                      case 'purple':
                        return {
                          border: 'hover:border-purple-500/60',
                          shadow: 'hover:shadow-purple-500/20',
                          text: 'group-hover:text-purple-200',
                          value: 'group-hover:text-purple-100',
                          icon: 'text-purple-400 group-hover:text-purple-300',
                          trend: 'text-purple-300',
                          shimmer: 'via-purple-500/10'
                        };
                      default:
                        return {
                          border: 'hover:border-indigo-500/60',
                          shadow: 'hover:shadow-indigo-500/20',
                          text: 'group-hover:text-indigo-200',
                          value: 'group-hover:text-indigo-100',
                          icon: 'text-indigo-400 group-hover:text-indigo-300',
                          trend: 'text-indigo-300',
                          shimmer: 'via-indigo-500/10'
                        };
                    }
                  };

                  const IconComponent = getIcon(metric.icon);
                  const colors = getColorClasses(metric.color);

                  return (
                    <Card 
                      key={index} 
                      className={`group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 ${colors.border} hover:shadow-2xl ${colors.shadow} hover:scale-[1.05] transition-all duration-500`}
                    >
                      {/* Shimmer Effect */}
                      <div className={`absolute inset-0 bg-gradient-to-r from-transparent ${colors.shimmer} to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out`}></div>
                      
                      {/* Glow Effect */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${colors.shimmer.replace('/10', '/5')} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg`}></div>
                      
                      <CardContent className="pt-6 relative z-10">
                        <div className="flex items-center justify-between mb-4">
                          <div className="space-y-1">
                            <p className={`text-sm font-medium text-slate-300 ${colors.text} transition-colors duration-300`}>
                              {metric.label}
                            </p>
                            <p className={`text-xs text-slate-400 group-hover:text-slate-300 transition-colors duration-300`}>
                              {metric.description}
                            </p>
                          </div>
                          <div className="relative">
                            <IconComponent className={`h-8 w-8 ${colors.icon} transition-all duration-300 group-hover:scale-110`} />
                            {/* Floating particles around icon */}
                            <div className="absolute -top-1 -right-1 w-2 h-2 bg-white/20 rounded-full animate-ping"></div>
                            <div className="absolute -bottom-1 -left-1 w-1 h-1 bg-white/30 rounded-full animate-pulse"></div>
                          </div>
                        </div>
                        
                        <div className="space-y-3">
                          {/* Auto-shining value */}
                          <div className="relative">
                            <p className={`text-3xl font-black ${colors.value} transition-all duration-300 animate-pulse`}>
                              {metric.value}
                            </p>
                            {/* Shining overlay on value */}
                            <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out`}></div>
                          </div>
                          
                          {/* Trend indicator */}
                          <div className="flex items-center gap-2">
                            <TrendingUp className={`h-4 w-4 ${colors.trend}`} />
                            <span className={`text-sm font-medium ${colors.trend}`}>
                          {metric.trend}
                            </span>
                      </div>
                      </div>
                    </CardContent>
                  </Card>
                  );
                })}
              </div>

              <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-indigo-500/60 hover:shadow-2xl hover:shadow-indigo-500/20 hover:scale-[1.01] transition-all duration-300">
                {/* Shimmer Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-indigo-500/5 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/3 to-blue-500/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
                <CardHeader className="relative z-10">
                  <CardTitle className="flex items-center gap-2 text-slate-200 group-hover:text-indigo-100 transition-colors duration-300">
                    <div className="w-8 h-8 bg-gradient-to-br from-indigo-500/20 to-blue-500/20 rounded-lg flex items-center justify-center border border-indigo-500/30 group-hover:scale-110 transition-transform duration-300">
                      <BarChart3 className="h-4 w-4 text-indigo-300" />
                    </div>
                    Traffic Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="relative z-10">
                  <div className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="group-hover:bg-indigo-500/5 p-4 rounded-lg transition-all duration-300">
                        <h4 className="font-medium mb-2 text-slate-200 group-hover:text-indigo-100 transition-colors duration-300">Peak Traffic Hours</h4>
                        <div className="text-2xl font-bold text-slate-200 group-hover:text-indigo-100 transition-colors duration-300">2:00 PM - 4:00 PM</div>
                        <p className="text-sm text-slate-400 group-hover:text-indigo-300 transition-colors duration-300">Average 3.2K requests/hour</p>
                      </div>
                      <div className="group-hover:bg-indigo-500/5 p-4 rounded-lg transition-all duration-300">
                        <h4 className="font-medium mb-2 text-slate-200 group-hover:text-indigo-100 transition-colors duration-300">Most Active Route</h4>
                        <div className="text-lg font-bold text-slate-200 group-hover:text-indigo-100 transition-colors duration-300">/api/users</div>
                        <p className="text-sm text-slate-400 group-hover:text-indigo-300 transition-colors duration-300">1,247 requests today</p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        className="gap-2 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 hover:text-indigo-100 border-indigo-500/30 hover:border-indigo-400/50 transition-all duration-300"
                      >
                        <Activity className="h-4 w-4" />
                        Real-time Monitor
                      </Button>
                      <Button 
                        variant="outline" 
                        className="gap-2 bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 hover:text-blue-100 border-blue-500/30 hover:border-blue-400/50 transition-all duration-300"
                      >
                        <BarChart3 className="h-4 w-4" />
                        Export Report
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="space-y-4">
              <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-indigo-500/60 hover:shadow-2xl hover:shadow-indigo-500/20 hover:scale-[1.01] transition-all duration-300">
                {/* Shimmer Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-indigo-500/5 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/3 to-blue-500/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
                <CardHeader className="relative z-10">
                  <CardTitle className="flex items-center gap-2 text-slate-200 group-hover:text-indigo-100 transition-colors duration-300">
                    <div className="w-8 h-8 bg-gradient-to-br from-indigo-500/20 to-blue-500/20 rounded-lg flex items-center justify-center border border-indigo-500/30 group-hover:scale-110 transition-transform duration-300">
                      <Settings className="h-4 w-4 text-indigo-300" />
                    </div>
                    Router Configuration
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6 relative z-10">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="group-hover:bg-indigo-500/5 p-4 rounded-lg transition-all duration-300">
                      <label className="text-sm font-medium mb-2 block text-slate-300 group-hover:text-indigo-200 transition-colors duration-300">Default Load Balancing</label>
                      <Select defaultValue="round-robin">
                        <SelectTrigger className="bg-slate-800/50 border-slate-700/50 focus:border-indigo-500/50">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="round-robin">Round Robin</SelectItem>
                          <SelectItem value="least-connections">Least Connections</SelectItem>
                          <SelectItem value="weighted">Weighted</SelectItem>
                          <SelectItem value="ip-hash">IP Hash</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="group-hover:bg-indigo-500/5 p-4 rounded-lg transition-all duration-300">
                      <label className="text-sm font-medium mb-2 block text-slate-300 group-hover:text-indigo-200 transition-colors duration-300">Health Check Interval</label>
                      <Select defaultValue="30">
                        <SelectTrigger className="bg-slate-800/50 border-slate-700/50 focus:border-indigo-500/50">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="10">10 seconds</SelectItem>
                          <SelectItem value="30">30 seconds</SelectItem>
                          <SelectItem value="60">1 minute</SelectItem>
                          <SelectItem value="300">5 minutes</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-medium text-slate-200 group-hover:text-indigo-100 transition-colors duration-300 flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      Timeout Settings
                    </h4>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="group-hover:bg-indigo-500/5 p-4 rounded-lg transition-all duration-300">
                        <label className="text-sm font-medium mb-2 block text-slate-300 group-hover:text-indigo-200 transition-colors duration-300">Connection Timeout</label>
                        <Select defaultValue="5000">
                          <SelectTrigger className="bg-slate-800/50 border-slate-700/50 focus:border-indigo-500/50">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1000">1 second</SelectItem>
                            <SelectItem value="5000">5 seconds</SelectItem>
                            <SelectItem value="10000">10 seconds</SelectItem>
                            <SelectItem value="30000">30 seconds</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="group-hover:bg-indigo-500/5 p-4 rounded-lg transition-all duration-300">
                        <label className="text-sm font-medium mb-2 block text-slate-300 group-hover:text-indigo-200 transition-colors duration-300">Request Timeout</label>
                        <Select defaultValue="30000">
                          <SelectTrigger className="bg-slate-800/50 border-slate-700/50 focus:border-indigo-500/50">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="10000">10 seconds</SelectItem>
                            <SelectItem value="30000">30 seconds</SelectItem>
                            <SelectItem value="60000">1 minute</SelectItem>
                            <SelectItem value="120000">2 minutes</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-medium text-slate-200 group-hover:text-indigo-100 transition-colors duration-300 flex items-center gap-2">
                      <Shield className="h-4 w-4" />
                      Security Settings
                    </h4>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="group-hover:bg-indigo-500/5 p-4 rounded-lg transition-all duration-300">
                        <label className="text-sm font-medium mb-2 block text-slate-300 group-hover:text-indigo-200 transition-colors duration-300">Rate Limiting</label>
                        <Select defaultValue="enabled">
                          <SelectTrigger className="bg-slate-800/50 border-slate-700/50 focus:border-indigo-500/50">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="enabled">Enabled</SelectItem>
                            <SelectItem value="disabled">Disabled</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="group-hover:bg-indigo-500/5 p-4 rounded-lg transition-all duration-300">
                        <label className="text-sm font-medium mb-2 block text-slate-300 group-hover:text-indigo-200 transition-colors duration-300">CORS Policy</label>
                        <Select defaultValue="strict">
                          <SelectTrigger className="bg-slate-800/50 border-slate-700/50 focus:border-indigo-500/50">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="strict">Strict</SelectItem>
                            <SelectItem value="permissive">Permissive</SelectItem>
                            <SelectItem value="disabled">Disabled</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Button 
                      className="bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 hover:text-indigo-100 border border-indigo-500/30 hover:border-indigo-400/50 transition-all duration-300"
                    >
                      <Save className="h-4 w-4 mr-2" />
                      Save Configuration
                    </Button>
                    <Button 
                      variant="outline"
                      className="bg-slate-500/10 hover:bg-slate-500/20 text-slate-300 hover:text-slate-100 border-slate-500/30 hover:border-slate-400/50 transition-all duration-300"
                    >
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Reset to Defaults
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
      </div>
    </div>
  )
}
