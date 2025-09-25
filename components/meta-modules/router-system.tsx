"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SimpleModuleSection } from "@/components/ui/simple-module-section"
import { Route, Activity, Settings, BarChart3, Zap, Globe, AlertTriangle } from "lucide-react"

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
    { label: "Total Requests", value: "24.8K", trend: "+12%", description: "Last 24 hours" },
    { label: "Avg Response Time", value: "127ms", trend: "-8ms", description: "Across all routes" },
    { label: "Error Rate", value: "0.8%", trend: "-0.2%", description: "System-wide" },
    { label: "Active Routes", value: "47", trend: "+3", description: "Currently configured" },
  ]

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
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Add New Route</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Path</label>
                      <Input
                        placeholder="/api/endpoint"
                        value={newRoute.path}
                        onChange={(e) => setNewRoute((prev) => ({ ...prev, path: e.target.value }))}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Method</label>
                      <Select
                        value={newRoute.method}
                        onValueChange={(value) => setNewRoute((prev) => ({ ...prev, method: value }))}
                      >
                        <SelectTrigger>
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
                      <label className="text-sm font-medium mb-2 block">Destination</label>
                      <Input
                        placeholder="service.internal"
                        value={newRoute.destination}
                        onChange={(e) => setNewRoute((prev) => ({ ...prev, destination: e.target.value }))}
                      />
                    </div>
                    <div className="flex items-end">
                      <Button onClick={addRoute} className="w-full gap-2">
                        <Route className="h-4 w-4" />
                        Add Route
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="space-y-3">
                <h3 className="text-lg font-semibold">Active Routes</h3>
                {routes.map((route) => (
                  <Card key={route.id}>
                    <CardContent className="pt-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${getStatusColor(route.status)}`} />
                          <div>
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className="text-xs">
                                {route.method}
                              </Badge>
                              <span className="font-mono text-sm">{route.path}</span>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">→ {route.destination}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={getStatusBadgeVariant(route.status)}>{route.status}</Badge>
                          <Button variant="ghost" size="sm" onClick={() => toggleRoute(route.id)}>
                            {route.status === "active" ? "Disable" : "Enable"}
                          </Button>
                        </div>
                      </div>

                      <div className="grid gap-4 md:grid-cols-4">
                        <div>
                          <p className="text-xs text-muted-foreground">Requests</p>
                          <p className="text-sm font-medium">{route.requests.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Avg Response</p>
                          <p className="text-sm font-medium">{route.avgResponseTime}ms</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Error Rate</p>
                          <p className="text-sm font-medium">{route.errorRate}%</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Last Access</p>
                          <p className="text-sm font-medium">{formatTimeAgo(route.lastAccessed)}</p>
                        </div>
                      </div>

                      {route.errorRate > 5 && (
                        <div className="mt-3 p-2 bg-red-500/10 border border-red-500/20 rounded flex items-center gap-2">
                          <AlertTriangle className="h-4 w-4 text-red-500" />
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
                <Card key={lb.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Globe className="h-5 w-5" />
                        <div>
                          <CardTitle className="text-lg">{lb.name}</CardTitle>
                          <CardDescription>Algorithm: {lb.algorithm}</CardDescription>
                        </div>
                      </div>
                      <Badge variant={getStatusBadgeVariant(lb.status)}>{lb.status}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-3 mb-6">
                      <div>
                        <p className="text-sm text-muted-foreground">Total Requests</p>
                        <p className="text-2xl font-bold">{lb.totalRequests.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Active Connections</p>
                        <p className="text-2xl font-bold">{lb.activeConnections}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Servers</p>
                        <p className="text-2xl font-bold">
                          {lb.servers.filter((s) => s.status === "online").length}/{lb.servers.length}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-medium">Server Status</h4>
                      {lb.servers.map((server) => (
                        <Card key={server.id}>
                          <CardContent className="pt-3">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-3">
                                <Zap className="h-4 w-4" />
                                <div>
                                  <p className="text-sm font-medium">{server.name}</p>
                                  <p className="text-xs text-muted-foreground">{server.url}</p>
                                </div>
                              </div>
                              <Badge variant={getStatusBadgeVariant(server.status)}>{server.status}</Badge>
                            </div>

                            <div className="grid gap-3 md:grid-cols-3">
                              <div>
                                <div className="flex justify-between text-xs mb-1">
                                  <span>Load</span>
                                  <span>{server.load}%</span>
                                </div>
                                <Progress value={server.load} className="h-1" />
                              </div>
                              <div>
                                <p className="text-xs text-muted-foreground">Response Time</p>
                                <p className="text-sm font-medium">{server.responseTime}ms</p>
                              </div>
                              <div>
                                <p className="text-xs text-muted-foreground">Uptime</p>
                                <p className="text-sm font-medium">{server.uptime}%</p>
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
                {routingMetrics.map((metric, index) => (
                  <Card key={index}>
                    <CardContent className="pt-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">{metric.label}</span>
                        <Badge variant="outline" className="text-xs">
                          {metric.trend}
                        </Badge>
                      </div>
                      <div className="space-y-1">
                        <div className="text-2xl font-bold">{metric.value}</div>
                        <p className="text-xs text-muted-foreground">{metric.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Traffic Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <h4 className="font-medium mb-2">Peak Traffic Hours</h4>
                        <div className="text-2xl font-bold">2:00 PM - 4:00 PM</div>
                        <p className="text-sm text-muted-foreground">Average 3.2K requests/hour</p>
                      </div>
                      <div>
                        <h4 className="font-medium mb-2">Most Active Route</h4>
                        <div className="text-lg font-bold">/api/users</div>
                        <p className="text-sm text-muted-foreground">1,247 requests today</p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" className="gap-2 bg-transparent">
                        <Activity className="h-4 w-4" />
                        Real-time Monitor
                      </Button>
                      <Button variant="outline" className="gap-2 bg-transparent">
                        <BarChart3 className="h-4 w-4" />
                        Export Report
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="h-5 w-5" />
                    Router Configuration
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Default Load Balancing</label>
                      <Select defaultValue="round-robin">
                        <SelectTrigger>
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

                    <div>
                      <label className="text-sm font-medium mb-2 block">Health Check Interval</label>
                      <Select defaultValue="30">
                        <SelectTrigger>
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
                    <h4 className="font-medium">Timeout Settings</h4>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Connection Timeout</label>
                        <Select defaultValue="5000">
                          <SelectTrigger>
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
                      <div>
                        <label className="text-sm font-medium mb-2 block">Request Timeout</label>
                        <Select defaultValue="30000">
                          <SelectTrigger>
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
