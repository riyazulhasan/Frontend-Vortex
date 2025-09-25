"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useContextEngine } from "@/hooks/use-context-engine"
import { SimpleModuleSection } from "@/components/ui/simple-module-section"
import {
  Network,
  Database,
  Activity,
  Settings,
  Zap,
  HardDrive,
  Cpu,
  BarChart3,
  RefreshCw,
  AlertTriangle,
} from "lucide-react"

interface MemoryNode {
  id: string
  name: string
  type: "primary" | "replica" | "cache"
  status: "online" | "offline" | "syncing" | "error"
  location: string
  capacity: number
  used: number
  connections: number
  latency: number
  lastSync: Date
}

interface MemoryCluster {
  id: string
  name: string
  nodes: number
  totalCapacity: string
  usedCapacity: string
  status: "healthy" | "degraded" | "critical"
  replicationFactor: number
  consistency: "strong" | "eventual" | "weak"
}

interface DataPartition {
  id: string
  name: string
  size: string
  replicas: number
  accessFrequency: number
  lastAccessed: Date
  status: "active" | "archived" | "migrating"
}

export function MemoryMesh() {
  const { getMemoryVaultStats } = useContextEngine()
  const [selectedCluster, setSelectedCluster] = useState("main")
  const [selectedNode, setSelectedNode] = useState<string | null>(null)
  const [memoryVaultStats, setMemoryVaultStats] = useState<any>(null)
  const [userId] = useState("demo-user") // In a real app, this would come from auth

  // Load memory vault stats on component mount
  useEffect(() => {
    getMemoryVaultStats(userId).then(setMemoryVaultStats)
  }, [userId, getMemoryVaultStats])

  const [memoryClusters, setMemoryClusters] = useState<MemoryCluster[]>([
    {
      id: "main",
      name: "Main Cluster",
      nodes: 6,
      totalCapacity: "24 TB",
      usedCapacity: "16.8 TB",
      status: "healthy",
      replicationFactor: 3,
      consistency: "strong",
    },
    {
      id: "cache",
      name: "Cache Cluster",
      nodes: 4,
      totalCapacity: "8 TB",
      usedCapacity: "5.2 TB",
      status: "healthy",
      replicationFactor: 2,
      consistency: "eventual",
    },
    {
      id: "archive",
      name: "Archive Cluster",
      nodes: 3,
      totalCapacity: "48 TB",
      usedCapacity: "31.2 TB",
      status: "degraded",
      replicationFactor: 2,
      consistency: "weak",
    },
  ])

  const [memoryNodes, setMemoryNodes] = useState<MemoryNode[]>([
    {
      id: "node1",
      name: "Memory-Node-01",
      type: "primary",
      status: "online",
      location: "us-east-1a",
      capacity: 4096, // GB
      used: 2867,
      connections: 234,
      latency: 12,
      lastSync: new Date(Date.now() - 30000),
    },
    {
      id: "node2",
      name: "Memory-Node-02",
      type: "replica",
      status: "online",
      location: "us-east-1b",
      capacity: 4096,
      used: 2945,
      connections: 189,
      latency: 15,
      lastSync: new Date(Date.now() - 45000),
    },
    {
      id: "node3",
      name: "Memory-Node-03",
      type: "cache",
      status: "syncing",
      location: "us-west-2a",
      capacity: 2048,
      used: 1234,
      connections: 156,
      latency: 89,
      lastSync: new Date(Date.now() - 120000),
    },
    {
      id: "node4",
      name: "Memory-Node-04",
      type: "replica",
      status: "error",
      location: "eu-west-1a",
      capacity: 4096,
      used: 0,
      connections: 0,
      latency: 0,
      lastSync: new Date(Date.now() - 3600000),
    },
  ])

  const [dataPartitions, setDataPartitions] = useState<DataPartition[]>([
    {
      id: "part1",
      name: "User Context Data",
      size: "2.4 TB",
      replicas: 3,
      accessFrequency: 89,
      lastAccessed: new Date(Date.now() - 60000),
      status: "active",
    },
    {
      id: "part2",
      name: "Session Cache",
      size: "512 GB",
      replicas: 2,
      accessFrequency: 95,
      lastAccessed: new Date(Date.now() - 30000),
      status: "active",
    },
    {
      id: "part3",
      name: "Historical Analytics",
      size: "8.7 TB",
      replicas: 2,
      accessFrequency: 23,
      lastAccessed: new Date(Date.now() - 7200000),
      status: "archived",
    },
    {
      id: "part4",
      name: "ML Model Weights",
      size: "1.8 TB",
      replicas: 3,
      accessFrequency: 67,
      lastAccessed: new Date(Date.now() - 300000),
      status: "migrating",
    },
  ])

  const meshMetrics = [
    { label: "Total Capacity", value: memoryVaultStats?.storageUsed || "80 TB", trend: "+8 TB", description: "Across all clusters" },
    { label: "Memory Usage", value: memoryVaultStats?.averageCompressionRatio ? `${Math.round(memoryVaultStats.averageCompressionRatio * 100)}%` : "66%", trend: "+2%", description: "System-wide utilization" },
    { label: "Active Nodes", value: memoryVaultStats?.totalSessions ? `${memoryVaultStats.totalSessions}/1000` : "11/13", trend: "2 offline", description: "Node availability" },
    { label: "Avg Latency", value: "29ms", trend: "-5ms", description: "Cross-cluster sync" },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online":
      case "active":
      case "healthy":
        return "bg-green-500"
      case "syncing":
      case "migrating":
      case "degraded":
        return "bg-yellow-500"
      case "offline":
      case "error":
      case "critical":
        return "bg-red-500"
      case "archived":
        return "bg-blue-500"
      default:
        return "bg-gray-500"
    }
  }

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "online":
      case "active":
      case "healthy":
        return "default"
      case "syncing":
      case "migrating":
      case "degraded":
        return "secondary"
      case "offline":
      case "error":
      case "critical":
        return "destructive"
      case "archived":
        return "outline"
      default:
        return "outline"
    }
  }

  const formatTimeAgo = (date: Date) => {
    const minutes = Math.floor((Date.now() - date.getTime()) / 60000)
    if (minutes < 1) return "Just now"
    if (minutes < 60) return `${minutes}m ago`
    const hours = Math.floor(minutes / 60)
    if (hours < 24) return `${hours}h ago`
    return `${Math.floor(hours / 24)}d ago`
  }

  const getNodeTypeIcon = (type: string) => {
    switch (type) {
      case "primary":
        return <Database className="h-4 w-4" />
      case "replica":
        return <HardDrive className="h-4 w-4" />
      case "cache":
        return <Cpu className="h-4 w-4" />
      default:
        return <Network className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-8">
      {/* Enhanced Header with Animated Title */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-violet-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center border border-violet-500/30 shadow-lg shadow-violet-500/20">
            <Network className="w-6 h-6 text-violet-300" />
          </div>
          <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-purple-500 to-pink-600 animate-pulse">
            Memory Mesh
          </h1>
        </div>
        <p className="text-lg text-slate-300 font-medium max-w-3xl mx-auto">
          Distributed persistent memory network with intelligent data management
        </p>
        <div className="flex items-center justify-center gap-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-sm text-green-400 font-medium">Active</span>
          <span className="text-slate-400">•</span>
          <span className="text-sm text-slate-300">Performance: 91%</span>
        </div>
      </div>

      <div className="space-y-6">
      <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-violet-500/60 hover:shadow-2xl hover:shadow-violet-500/20 hover:scale-[1.01] transition-all duration-300">
        {/* Shimmer Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-violet-500/5 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/3 to-purple-500/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
        <CardContent className="pt-6 relative z-10">
          <Tabs defaultValue="overview" className="space-y-4">
            <TabsList className="grid w-full grid-cols-4 bg-gradient-to-r from-slate-800/50 to-slate-900/50 border border-slate-700/50 hover:border-violet-500/30 transition-all duration-300">
              <TabsTrigger 
                value="overview"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-violet-500/30 data-[state=active]:to-purple-500/30 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-violet-500/20 text-slate-300 hover:text-white transition-all duration-300"
              >
                Overview
              </TabsTrigger>
              <TabsTrigger 
                value="nodes"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-violet-500/30 data-[state=active]:to-purple-500/30 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-violet-500/20 text-slate-300 hover:text-white transition-all duration-300"
              >
                Nodes
              </TabsTrigger>
              <TabsTrigger 
                value="partitions"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-violet-500/30 data-[state=active]:to-purple-500/30 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-violet-500/20 text-slate-300 hover:text-white transition-all duration-300"
              >
                Data Partitions
              </TabsTrigger>
              <TabsTrigger 
                value="settings"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-violet-500/30 data-[state=active]:to-purple-500/30 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-violet-500/20 text-slate-300 hover:text-white transition-all duration-300"
              >
                Settings
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {meshMetrics.map((metric, index) => (
                  <Card key={index} className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-cyan-500/80 hover:shadow-2xl hover:shadow-cyan-500/30 hover:scale-[1.05] hover:bg-gradient-to-br hover:from-slate-800/90 hover:to-slate-700/70 transition-all duration-300">
                    {/* Shimmer effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                    
                    {/* Enhanced glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
                    
                    <CardContent className="pt-4 relative z-10">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-slate-200 group-hover:text-cyan-100 transition-colors duration-300">{metric.label}</span>
                        <Badge variant="outline" className="text-xs border-cyan-500/30 text-cyan-300 group-hover:border-cyan-400/60 group-hover:text-cyan-200 transition-colors duration-300">
                          {metric.trend}
                        </Badge>
                      </div>
                      <div className="space-y-1">
                        <div className="text-2xl font-bold text-slate-100 group-hover:text-cyan-100 transition-colors duration-300">{metric.value}</div>
                        <p className="text-xs text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">{metric.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-slate-200">Memory Clusters</h3>
                {memoryClusters.map((cluster) => (
                  <Card key={cluster.id} className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-cyan-500/80 hover:shadow-2xl hover:shadow-cyan-500/30 hover:scale-[1.02] hover:bg-gradient-to-br hover:from-slate-800/90 hover:to-slate-700/70 transition-all duration-300">
                    {/* Shimmer effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                    
                    {/* Enhanced glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
                    
                    <CardContent className="pt-4 relative z-10">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-lg group-hover:from-cyan-500/40 group-hover:to-blue-500/40 group-hover:border-cyan-400/60 group-hover:shadow-lg group-hover:shadow-cyan-500/30 group-hover:scale-110 transition-all duration-300">
                            <Network className="h-5 w-5 text-cyan-300 group-hover:text-cyan-100 group-hover:scale-110 transition-all duration-300" />
                          </div>
                          <div>
                            <h4 className="font-medium text-slate-200 group-hover:text-cyan-100 transition-colors duration-300">{cluster.name}</h4>
                            <p className="text-sm text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">
                              {cluster.nodes} nodes • Replication: {cluster.replicationFactor}x • {cluster.consistency}{" "}
                              consistency
                            </p>
                          </div>
                        </div>
                        <Badge variant={getStatusBadgeVariant(cluster.status)} className="group-hover:shadow-lg group-hover:shadow-cyan-500/20 transition-all duration-300">{cluster.status}</Badge>
                      </div>

                      <div className="grid gap-4 md:grid-cols-3 mb-4">
                        <div>
                          <p className="text-xs text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Total Capacity</p>
                          <p className="text-sm font-medium text-slate-200 group-hover:text-cyan-100 transition-colors duration-300">{cluster.totalCapacity}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Used Capacity</p>
                          <p className="text-sm font-medium text-slate-200 group-hover:text-cyan-100 transition-colors duration-300">{cluster.usedCapacity}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Utilization</p>
                          <div className="flex items-center gap-2">
                            <Progress
                              value={
                                (Number.parseFloat(cluster.usedCapacity) / Number.parseFloat(cluster.totalCapacity)) *
                                100
                              }
                              className="flex-1 h-2 bg-slate-700 group-hover:bg-cyan-500/20 transition-colors duration-300"
                            />
                            <span className="text-xs text-slate-300 group-hover:text-cyan-200 transition-colors duration-300">
                              {Math.round(
                                (Number.parseFloat(cluster.usedCapacity) / Number.parseFloat(cluster.totalCapacity)) *
                                  100,
                              )}
                              %
                            </span>
                          </div>
                        </div>
                      </div>

                      {cluster.status === "degraded" && (
                        <div className="p-2 bg-yellow-500/10 border border-yellow-500/20 rounded flex items-center gap-2 mb-3">
                          <AlertTriangle className="h-4 w-4 text-yellow-500" />
                          <span className="text-sm text-yellow-400">
                            Cluster performance degraded - check node status
                          </span>
                        </div>
                      )}

                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="gap-2 bg-slate-800/50 border-slate-600/50 text-slate-300 hover:bg-cyan-500/20 hover:border-cyan-500/50 hover:text-cyan-200 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300">
                          <Activity className="h-4 w-4" />
                          Monitor
                        </Button>
                        <Button variant="outline" size="sm" className="gap-2 bg-slate-800/50 border-slate-600/50 text-slate-300 hover:bg-cyan-500/20 hover:border-cyan-500/50 hover:text-cyan-200 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300">
                          <Settings className="h-4 w-4" />
                          Configure
                        </Button>
                        <Button variant="outline" size="sm" className="gap-2 bg-slate-800/50 border-slate-600/50 text-slate-300 hover:bg-cyan-500/20 hover:border-cyan-500/50 hover:text-cyan-200 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300">
                          <Zap className="h-4 w-4" />
                          Optimize
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="nodes" className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-200">Memory Nodes</h3>
                <div className="flex gap-2">
                  <Select value={selectedCluster} onValueChange={setSelectedCluster}>
                    <SelectTrigger className="w-48 bg-slate-800/50 border-slate-600/50 text-slate-300">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Clusters</SelectItem>
                      <SelectItem value="main">Main Cluster</SelectItem>
                      <SelectItem value="cache">Cache Cluster</SelectItem>
                      <SelectItem value="archive">Archive Cluster</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline" size="sm" className="gap-2 bg-slate-800/50 border-slate-600/50 text-slate-300 hover:bg-cyan-500/20 hover:border-cyan-500/50 hover:text-cyan-200 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300">
                    <RefreshCw className="h-4 w-4" />
                    Refresh
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                {memoryNodes.map((node) => (
                  <Card key={node.id} className={`group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-cyan-500/80 hover:shadow-2xl hover:shadow-cyan-500/30 hover:scale-[1.02] hover:bg-gradient-to-br hover:from-slate-800/90 hover:to-slate-700/70 transition-all duration-300 ${selectedNode === node.id ? "border-cyan-500/60 shadow-lg shadow-cyan-500/20" : ""}`}>
                    {/* Shimmer effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                    
                    {/* Enhanced glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
                    
                    <CardContent className="pt-4 relative z-10">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-lg group-hover:from-cyan-500/40 group-hover:to-blue-500/40 group-hover:border-cyan-400/60 group-hover:shadow-lg group-hover:shadow-cyan-500/30 group-hover:scale-110 transition-all duration-300">
                            <div className="text-cyan-300 group-hover:text-cyan-100 group-hover:scale-110 transition-all duration-300">
                              {getNodeTypeIcon(node.type)}
                            </div>
                          </div>
                          <div>
                            <h4 className="font-medium text-slate-200 group-hover:text-cyan-100 transition-colors duration-300">{node.name}</h4>
                            <p className="text-sm text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">
                              {node.type} • {node.location} • {node.connections} connections
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={getStatusBadgeVariant(node.status)} className="group-hover:shadow-lg group-hover:shadow-cyan-500/20 transition-all duration-300">{node.status}</Badge>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedNode(selectedNode === node.id ? null : node.id)}
                            className="text-slate-300 hover:text-cyan-200 hover:bg-cyan-500/10 transition-all duration-300"
                          >
                            {selectedNode === node.id ? "Collapse" : "Expand"}
                          </Button>
                        </div>
                      </div>

                      <div className="grid gap-4 md:grid-cols-4 mb-3">
                        <div>
                          <p className="text-xs text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Capacity</p>
                          <p className="text-sm font-medium text-slate-200 group-hover:text-cyan-100 transition-colors duration-300">{node.capacity} GB</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Used</p>
                          <p className="text-sm font-medium text-slate-200 group-hover:text-cyan-100 transition-colors duration-300">{node.used} GB</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Latency</p>
                          <p className="text-sm font-medium text-slate-200 group-hover:text-cyan-100 transition-colors duration-300">{node.latency}ms</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Last Sync</p>
                          <p className="text-sm font-medium text-slate-200 group-hover:text-cyan-100 transition-colors duration-300">{formatTimeAgo(node.lastSync)}</p>
                        </div>
                      </div>

                      <div className="space-y-2 mb-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Memory Usage</span>
                          <span className="text-slate-200 group-hover:text-cyan-100 transition-colors duration-300">{Math.round((node.used / node.capacity) * 100)}%</span>
                        </div>
                        <Progress 
                          value={(node.used / node.capacity) * 100} 
                          className="h-2 bg-slate-700 group-hover:bg-cyan-500/20 transition-colors duration-300" 
                        />
                      </div>

                      {node.status === "error" && (
                        <div className="p-2 bg-red-500/10 border border-red-500/20 rounded flex items-center gap-2 mb-3">
                          <AlertTriangle className="h-4 w-4 text-red-500" />
                          <span className="text-sm text-red-400">Node offline - connection failed</span>
                        </div>
                      )}

                      {selectedNode === node.id && (
                        <div className="space-y-3 pt-3 border-t">
                          <h5 className="font-medium">Node Details</h5>
                          <div className="grid gap-3 md:grid-cols-2">
                            <div>
                              <p className="text-xs text-muted-foreground mb-1">Network I/O</p>
                              <div className="space-y-1">
                                <div className="flex justify-between text-xs">
                                  <span>Inbound</span>
                                  <span>2.4 GB/s</span>
                                </div>
                                <div className="flex justify-between text-xs">
                                  <span>Outbound</span>
                                  <span>1.8 GB/s</span>
                                </div>
                              </div>
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground mb-1">Performance</p>
                              <div className="space-y-1">
                                <div className="flex justify-between text-xs">
                                  <span>Read IOPS</span>
                                  <span>45,000</span>
                                </div>
                                <div className="flex justify-between text-xs">
                                  <span>Write IOPS</span>
                                  <span>32,000</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="gap-2 bg-slate-800/50 border-slate-600/50 text-slate-300 hover:bg-cyan-500/20 hover:border-cyan-500/50 hover:text-cyan-200 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300">
                          <Activity className="h-4 w-4" />
                          Monitor
                        </Button>
                        <Button variant="outline" size="sm" className="gap-2 bg-slate-800/50 border-slate-600/50 text-slate-300 hover:bg-cyan-500/20 hover:border-cyan-500/50 hover:text-cyan-200 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300">
                          <RefreshCw className="h-4 w-4" />
                          Sync
                        </Button>
                        {node.status === "error" && (
                          <Button variant="outline" size="sm" className="gap-2 bg-slate-800/50 border-slate-600/50 text-slate-300 hover:bg-cyan-500/20 hover:border-cyan-500/50 hover:text-cyan-200 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300">
                            <Zap className="h-4 w-4" />
                            Restart
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="partitions" className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-200">Data Partitions</h3>
                <Button variant="outline" size="sm" className="gap-2 bg-slate-800/50 border-slate-600/50 text-slate-300 hover:bg-cyan-500/20 hover:border-cyan-500/50 hover:text-cyan-200 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300">
                  <Database className="h-4 w-4" />
                  Create Partition
                </Button>
              </div>

              <div className="space-y-3">
                {dataPartitions.map((partition) => (
                  <Card key={partition.id} className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-cyan-500/80 hover:shadow-2xl hover:shadow-cyan-500/30 hover:scale-[1.02] hover:bg-gradient-to-br hover:from-slate-800/90 hover:to-slate-700/70 transition-all duration-300">
                    {/* Shimmer effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                    
                    {/* Enhanced glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
                    
                    <CardContent className="pt-4 relative z-10">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-lg group-hover:from-cyan-500/40 group-hover:to-blue-500/40 group-hover:border-cyan-400/60 group-hover:shadow-lg group-hover:shadow-cyan-500/30 group-hover:scale-110 transition-all duration-300">
                            <Database className="h-5 w-5 text-cyan-300 group-hover:text-cyan-100 group-hover:scale-110 transition-all duration-300" />
                          </div>
                          <div>
                            <h4 className="font-medium text-slate-200 group-hover:text-cyan-100 transition-colors duration-300">{partition.name}</h4>
                            <p className="text-sm text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">
                              {partition.size} • {partition.replicas} replicas • {formatTimeAgo(partition.lastAccessed)}
                            </p>
                          </div>
                        </div>
                        <Badge variant={getStatusBadgeVariant(partition.status)} className="group-hover:shadow-lg group-hover:shadow-cyan-500/20 transition-all duration-300">{partition.status}</Badge>
                      </div>

                      <div className="grid gap-4 md:grid-cols-3 mb-3">
                        <div>
                          <p className="text-xs text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Access Frequency</p>
                          <div className="flex items-center gap-2">
                            <Progress value={partition.accessFrequency} className="flex-1 h-2 bg-slate-700 group-hover:bg-cyan-500/20 transition-colors duration-300" />
                            <span className="text-sm font-medium text-slate-200 group-hover:text-cyan-100 transition-colors duration-300">{partition.accessFrequency}%</span>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Replication Status</p>
                          <p className="text-sm font-medium text-slate-200 group-hover:text-cyan-100 transition-colors duration-300">{partition.replicas}/3 replicas</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Last Accessed</p>
                          <p className="text-sm font-medium text-slate-200 group-hover:text-cyan-100 transition-colors duration-300">{formatTimeAgo(partition.lastAccessed)}</p>
                        </div>
                      </div>

                      {partition.status === "migrating" && (
                        <div className="space-y-2 mb-3">
                          <div className="flex justify-between text-sm">
                            <span className="text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Migration Progress</span>
                            <span className="text-slate-200 group-hover:text-cyan-100 transition-colors duration-300">34%</span>
                          </div>
                          <Progress value={34} className="h-2 bg-slate-700 group-hover:bg-cyan-500/20 transition-colors duration-300" />
                        </div>
                      )}

                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="gap-2 bg-slate-800/50 border-slate-600/50 text-slate-300 hover:bg-cyan-500/20 hover:border-cyan-500/50 hover:text-cyan-200 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300">
                          <BarChart3 className="h-4 w-4" />
                          Analytics
                        </Button>
                        <Button variant="outline" size="sm" className="gap-2 bg-slate-800/50 border-slate-600/50 text-slate-300 hover:bg-cyan-500/20 hover:border-cyan-500/50 hover:text-cyan-200 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300">
                          <Settings className="h-4 w-4" />
                          Configure
                        </Button>
                        {partition.status === "archived" && (
                          <Button variant="outline" size="sm" className="gap-2 bg-slate-800/50 border-slate-600/50 text-slate-300 hover:bg-cyan-500/20 hover:border-cyan-500/50 hover:text-cyan-200 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300">
                            <Zap className="h-4 w-4" />
                            Restore
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="settings" className="space-y-4">
              <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-violet-500/60 hover:shadow-2xl hover:shadow-violet-500/20 hover:scale-[1.01] transition-all duration-300">
                {/* Shimmer Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-violet-500/5 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/3 to-purple-500/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
                <CardHeader className="relative z-10">
                  <CardTitle className="flex items-center gap-2 text-slate-200 group-hover:text-violet-100 transition-colors duration-300">
                    <div className="w-8 h-8 bg-gradient-to-br from-violet-500/20 to-purple-500/20 rounded-lg flex items-center justify-center border border-violet-500/30 group-hover:from-violet-500/40 group-hover:to-purple-500/40 group-hover:border-violet-400/60 group-hover:shadow-lg group-hover:shadow-violet-500/30 group-hover:scale-110 transition-all duration-300">
                      <Settings className="h-5 w-5 text-violet-300 group-hover:text-violet-100 group-hover:scale-110 transition-all duration-300" />
                    </div>
                    Memory Mesh Configuration
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6 relative z-10">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label className="text-sm font-medium mb-2 block text-slate-300 group-hover:text-violet-200 transition-colors duration-300">Default Replication Factor</label>
                      <Select defaultValue="3">
                        <SelectTrigger className="bg-slate-800/50 border-slate-600/50 text-slate-300 hover:border-violet-500/50 hover:bg-slate-700/50 transition-all duration-300">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1x (No Replication)</SelectItem>
                          <SelectItem value="2">2x (Single Backup)</SelectItem>
                          <SelectItem value="3">3x (Recommended)</SelectItem>
                          <SelectItem value="5">5x (High Availability)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block text-slate-300 group-hover:text-violet-200 transition-colors duration-300">Consistency Level</label>
                      <Select defaultValue="strong">
                        <SelectTrigger className="bg-slate-800/50 border-slate-600/50 text-slate-300 hover:border-violet-500/50 hover:bg-slate-700/50 transition-all duration-300">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="strong">Strong Consistency</SelectItem>
                          <SelectItem value="eventual">Eventual Consistency</SelectItem>
                          <SelectItem value="weak">Weak Consistency</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-medium">Auto-scaling Settings</h4>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Scale Up Threshold</label>
                        <Select defaultValue="80">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="70">70% Usage</SelectItem>
                            <SelectItem value="80">80% Usage</SelectItem>
                            <SelectItem value="90">90% Usage</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Scale Down Threshold</label>
                        <Select defaultValue="30">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="20">20% Usage</SelectItem>
                            <SelectItem value="30">30% Usage</SelectItem>
                            <SelectItem value="40">40% Usage</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-medium">Data Management</h4>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Auto-archiving</label>
                        <Select defaultValue="90days">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="30days">30 Days</SelectItem>
                            <SelectItem value="90days">90 Days</SelectItem>
                            <SelectItem value="1year">1 Year</SelectItem>
                            <SelectItem value="never">Never</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Compression</label>
                        <Select defaultValue="lz4">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="none">None</SelectItem>
                            <SelectItem value="lz4">LZ4 (Fast)</SelectItem>
                            <SelectItem value="gzip">GZIP (Balanced)</SelectItem>
                            <SelectItem value="zstd">ZSTD (High Compression)</SelectItem>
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
