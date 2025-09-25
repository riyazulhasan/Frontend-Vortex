"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { useContextEngine } from "@/hooks/use-context-engine"
import { SimpleModuleSection } from "@/components/ui/simple-module-section"
import {
  Brain,
  Database,
  Layers,
  Search,
  RefreshCw,
  Activity,
  Settings,
  Network,
  FileText,
  Eye,
  BarChart3,
  Zap,
  Target,
  GitBranch,
  Clock,
  TrendingUp,
  Shield,
  Cpu,
} from "lucide-react"

interface ContextLayer {
  id: string
  name: string
  active: boolean
  weight: number
  items: number
  type: "user" | "session" | "domain" | "historical" | "semantic"
  lastUpdated: Date
  description: string
}

interface ContextQuery {
  id: string
  query: string
  results: number
  relevanceScore: number
  timestamp: Date
  layers: string[]
}

interface MemoryNode {
  id: string
  content: string
  connections: number
  strength: number
  category: string
  lastAccessed: Date
}

export function ContextEngine() {
  const { 
    sessions, 
    currentSession, 
    messages, 
    loading, 
    error, 
    createSession, 
    getSession, 
    getUserSessions, 
    addMessage, 
    getContext, 
    getMemoryVaultStats 
  } = useContextEngine()

  const [contextLayers, setContextLayers] = useState<ContextLayer[]>([])
  const [memoryVaultStats, setMemoryVaultStats] = useState<any>(null)
  const [userId] = useState("demo-user") // In a real app, this would come from auth

  // Load data on component mount
  useEffect(() => {
    getUserSessions(userId)
    getMemoryVaultStats(userId).then(setMemoryVaultStats)
  }, [userId, getUserSessions, getMemoryVaultStats])

  // Update context layers based on current session
  useEffect(() => {
    if (currentSession) {
      setContextLayers([
        {
          id: "user",
          name: "User Context",
          active: true,
          weight: 85,
          items: sessions.length,
          type: "user",
          lastUpdated: new Date(),
          description: "Personal preferences, behavior patterns, and user-specific data",
        },
        {
          id: "session",
          name: "Session Context",
          active: true,
          weight: 92,
          items: messages.length,
          type: "session",
          lastUpdated: new Date(),
          description: "Current conversation flow, recent interactions, and session state",
        },
        {
          id: "domain",
          name: "Domain Context",
          active: false,
          weight: 67,
          items: 24,
          type: "domain",
          lastUpdated: new Date(Date.now() - 1800000),
          description: "Subject matter expertise, domain-specific knowledge, and terminology",
        },
        {
          id: "historical",
          name: "Historical Context",
          active: true,
          weight: 78,
          items: memoryVaultStats?.totalMessages || 0,
          type: "historical",
          lastUpdated: new Date(Date.now() - 900000),
          description: "Past interactions, learned patterns, and historical data analysis",
        },
        {
          id: "semantic",
          name: "Semantic Context",
          active: true,
          weight: 89,
          items: 43,
          type: "semantic",
          lastUpdated: new Date(Date.now() - 120000),
          description: "Meaning relationships, concept mappings, and semantic understanding",
        },
      ])
    }
  }, [currentSession, sessions.length, messages.length, memoryVaultStats])

  const contextMetrics = [
    { label: "Context Accuracy", value: 94, trend: "+2%", description: "Relevance of retrieved context" },
    { label: "Retrieval Speed", value: 87, trend: "+5%", description: "Context lookup performance" },
    { label: "Memory Usage", value: memoryVaultStats?.averageCompressionRatio ? Math.round(memoryVaultStats.averageCompressionRatio * 100) : 68, trend: "-3%", description: "System resource utilization" },
    { label: "Cache Hit Rate", value: 91, trend: "+1%", description: "Context cache efficiency" },
  ]

  const [queryHistory, setQueryHistory] = useState<ContextQuery[]>([
    {
      id: "1",
      query: "user preferences for AI assistance",
      results: 8,
      relevanceScore: 94,
      timestamp: new Date(Date.now() - 180000),
      layers: ["user", "session"],
    },
    {
      id: "2",
      query: "technical documentation context",
      results: 15,
      relevanceScore: 87,
      timestamp: new Date(Date.now() - 420000),
      layers: ["domain", "semantic"],
    },
    {
      id: "3",
      query: "conversation history analysis",
      results: 23,
      relevanceScore: 91,
      timestamp: new Date(Date.now() - 600000),
      layers: ["historical", "session"],
    },
  ])

  const [memoryNodes] = useState<MemoryNode[]>([
    {
      id: "node1",
      content: "User prefers detailed technical explanations",
      connections: 12,
      strength: 0.89,
      category: "preference",
      lastAccessed: new Date(Date.now() - 120000),
    },
    {
      id: "node2",
      content: "Frequently asks about AI development",
      connections: 8,
      strength: 0.76,
      category: "interest",
      lastAccessed: new Date(Date.now() - 300000),
    },
    {
      id: "node3",
      content: "Works with React and TypeScript",
      connections: 15,
      strength: 0.92,
      category: "skill",
      lastAccessed: new Date(Date.now() - 60000),
    },
  ])

  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [isSearching, setIsSearching] = useState(false)

  const toggleLayer = (layerId: string) => {
    setContextLayers((prev) =>
      prev.map((layer) => (layer.id === layerId ? { ...layer, active: !layer.active } : layer)),
    )
  }

  const refreshLayer = (layerId: string) => {
    setContextLayers((prev) =>
      prev.map((layer) => (layer.id === layerId ? { ...layer, lastUpdated: new Date() } : layer)),
    )
  }

  const handleContextSearch = async () => {
    if (!searchQuery.trim()) return

    setIsSearching(true)

    // Simulate context search
    setTimeout(() => {
      const mockResults = [
        { content: `Context about: ${searchQuery}`, relevance: 0.95, layer: "semantic" },
        { content: `Related information for: ${searchQuery}`, relevance: 0.87, layer: "domain" },
        { content: `Historical data on: ${searchQuery}`, relevance: 0.82, layer: "historical" },
      ]

      setSearchResults(mockResults)

      const newQuery: ContextQuery = {
        id: Date.now().toString(),
        query: searchQuery,
        results: mockResults.length,
        relevanceScore: Math.max(...mockResults.map((r) => r.relevance * 100)),
        timestamp: new Date(),
        layers: [...new Set(mockResults.map((r) => r.layer))],
      }

      setQueryHistory((prev) => [newQuery, ...prev.slice(0, 9)])
      setIsSearching(false)
    }, 1500)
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
          <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl flex items-center justify-center border border-cyan-500/30 shadow-lg shadow-cyan-500/20">
            <Network className="w-6 h-6 text-cyan-300" />
          </div>
          <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 animate-pulse">
            Context Management Engine
          </h1>
        </div>
        <p className="text-lg text-slate-300 font-medium max-w-3xl mx-auto">
          Dynamic context analysis, intelligent retrieval, and contextual reasoning
        </p>
        <div className="flex items-center justify-center gap-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-sm text-green-400 font-medium">Active</span>
          <span className="text-slate-400">•</span>
          <span className="text-sm text-slate-300">Performance: 94%</span>
        </div>
      </div>

      <div className="space-y-6">
      {/* Action Buttons */}
      <div className="flex gap-3 mb-6">
        <Button className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white shadow-lg hover:shadow-cyan-500/25 transition-all duration-300">
          <Zap className="w-4 h-4 mr-2" />
          Auto-Context
        </Button>
        <Button variant="outline" className="border-slate-700 text-slate-200 bg-transparent hover:bg-slate-800/50 transition-all duration-300">
          <GitBranch className="w-4 h-4 mr-2" />
          Context Graph
        </Button>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-green-500/80 hover:shadow-2xl hover:shadow-green-500/30 hover:scale-[1.05] hover:bg-gradient-to-br hover:from-slate-800/90 hover:to-slate-700/70 transition-all duration-300">
          {/* Shimmer Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-green-500/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
          <CardHeader className="pb-3 relative z-10">
            <CardTitle className="text-sm text-green-300 flex items-center gap-2 font-medium">
              <div className="w-8 h-8 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-lg flex items-center justify-center border border-green-500/30 group-hover:from-green-500/40 group-hover:to-emerald-500/40 group-hover:border-green-400/60 group-hover:shadow-lg group-hover:shadow-green-500/30 group-hover:scale-110 transition-all duration-300">
                <Target className="w-4 h-4 text-green-300 group-hover:text-green-100 group-hover:scale-110 transition-all duration-300" />
              </div>
              Context Accuracy
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-3xl font-bold text-green-300 mb-3 group-hover:scale-110 transition-transform duration-300">
              {contextMetrics[0].value}%
            </div>
            <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden mb-2 group-hover:bg-slate-600/50 transition-colors duration-300">
              <div 
                className="h-full bg-gradient-to-r from-green-400 to-emerald-500 transition-all duration-500 group-hover:from-green-300 group-hover:to-emerald-400"
                style={{ width: `${contextMetrics[0].value}%` }}
              ></div>
            </div>
            <p className="text-xs text-slate-400 group-hover:text-green-100 transition-colors duration-300">{contextMetrics[0].description}</p>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-amber-500/80 hover:shadow-2xl hover:shadow-amber-500/30 hover:scale-[1.05] hover:bg-gradient-to-br hover:from-slate-800/90 hover:to-slate-700/70 transition-all duration-300">
          {/* Shimmer Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-500/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
          <CardHeader className="pb-3 relative z-10">
            <CardTitle className="text-sm text-amber-300 flex items-center gap-2 font-medium">
              <div className="w-8 h-8 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-lg flex items-center justify-center border border-amber-500/30 group-hover:from-amber-500/40 group-hover:to-orange-500/40 group-hover:border-amber-400/60 group-hover:shadow-lg group-hover:shadow-amber-500/30 group-hover:scale-110 transition-all duration-300">
                <Clock className="w-4 h-4 text-amber-300 group-hover:text-amber-100 group-hover:scale-110 transition-all duration-300" />
              </div>
              Retrieval Speed
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-3xl font-bold text-amber-300 mb-3 group-hover:scale-110 transition-transform duration-300">
              {contextMetrics[1].value}ms
            </div>
            <p className="text-xs text-slate-400 group-hover:text-amber-100 transition-colors duration-300">{contextMetrics[1].description}</p>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-blue-500/80 hover:shadow-2xl hover:shadow-blue-500/30 hover:scale-[1.05] hover:bg-gradient-to-br hover:from-slate-800/90 hover:to-slate-700/70 transition-all duration-300">
          {/* Shimmer Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
          <CardHeader className="pb-3 relative z-10">
            <CardTitle className="text-sm text-blue-300 flex items-center gap-2 font-medium">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-lg flex items-center justify-center border border-blue-500/30 group-hover:from-blue-500/40 group-hover:to-cyan-500/40 group-hover:border-blue-400/60 group-hover:shadow-lg group-hover:shadow-blue-500/30 group-hover:scale-110 transition-all duration-300">
                <Cpu className="w-4 h-4 text-blue-300 group-hover:text-blue-100 group-hover:scale-110 transition-all duration-300" />
              </div>
              Memory Usage
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-3xl font-bold text-blue-300 mb-3 group-hover:scale-110 transition-transform duration-300">
              {contextMetrics[2].value}%
            </div>
            <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden mb-2 group-hover:bg-slate-600/50 transition-colors duration-300">
              <div 
                className={`h-full transition-all duration-500 ${
                  contextMetrics[2].value >= 80 ? 'bg-gradient-to-r from-red-400 to-pink-500 group-hover:from-red-300 group-hover:to-pink-400' :
                  contextMetrics[2].value >= 60 ? 'bg-gradient-to-r from-yellow-400 to-orange-500 group-hover:from-yellow-300 group-hover:to-orange-400' :
                  'bg-gradient-to-r from-blue-400 to-cyan-500 group-hover:from-blue-300 group-hover:to-cyan-400'
                }`}
                style={{ width: `${contextMetrics[2].value}%` }}
              ></div>
            </div>
            <p className="text-xs text-slate-400 group-hover:text-blue-100 transition-colors duration-300">{contextMetrics[2].description}</p>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-purple-500/80 hover:shadow-2xl hover:shadow-purple-500/30 hover:scale-[1.05] hover:bg-gradient-to-br hover:from-slate-800/90 hover:to-slate-700/70 transition-all duration-300">
          {/* Shimmer Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
          <CardHeader className="pb-3 relative z-10">
            <CardTitle className="text-sm text-purple-300 flex items-center gap-2 font-medium">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg flex items-center justify-center border border-purple-500/30 group-hover:from-purple-500/40 group-hover:to-pink-500/40 group-hover:border-purple-400/60 group-hover:shadow-lg group-hover:shadow-purple-500/30 group-hover:scale-110 transition-all duration-300">
                <TrendingUp className="w-4 h-4 text-purple-300 group-hover:text-purple-100 group-hover:scale-110 transition-all duration-300" />
              </div>
              Cache Hit Rate
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-3xl font-bold text-purple-300 mb-3 group-hover:scale-110 transition-transform duration-300">
              {contextMetrics[3].value}%
            </div>
            <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden mb-2 group-hover:bg-slate-600/50 transition-colors duration-300">
              <div 
                className="h-full bg-gradient-to-r from-purple-400 to-pink-500 transition-all duration-500 group-hover:from-purple-300 group-hover:to-pink-400"
                style={{ width: `${contextMetrics[3].value}%` }}
              ></div>
            </div>
            <p className="text-xs text-slate-400 group-hover:text-purple-100 transition-colors duration-300">{contextMetrics[3].description}</p>
          </CardContent>
        </Card>
      </div>

      <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-cyan-500/60 hover:shadow-2xl hover:shadow-cyan-500/20 hover:scale-[1.01] transition-all duration-300">
        {/* Shimmer Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/5 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/3 to-blue-500/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
        <CardHeader className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl flex items-center justify-center border border-cyan-500/30 group-hover:from-cyan-500/30 group-hover:to-blue-500/30 group-hover:border-cyan-400/50 group-hover:shadow-lg group-hover:shadow-cyan-500/30 group-hover:scale-110 transition-all duration-300">
              <Brain className="h-6 w-6 text-cyan-400 group-hover:text-cyan-300 group-hover:scale-110 transition-all duration-300" />
            </div>
            <div>
              <CardTitle className="text-white group-hover:text-cyan-100 transition-colors duration-300">Context Management Workspace</CardTitle>
              <CardDescription className="text-slate-300 group-hover:text-cyan-200 transition-colors duration-300">
                Dynamic context management and intelligent retrieval system
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="layers" className="space-y-4">
            <TabsList className="bg-slate-800/50 border border-slate-700">
              <TabsTrigger
                value="layers"
                className="data-[state=active]:bg-cyan-500/30 data-[state=active]:text-white text-white"
              >
                Context Layers
              </TabsTrigger>
              <TabsTrigger
                value="search"
                className="data-[state=active]:bg-cyan-500/30 data-[state=active]:text-white text-white"
              >
                Context Search
              </TabsTrigger>
              <TabsTrigger
                value="memory"
                className="data-[state=active]:bg-cyan-500/30 data-[state=active]:text-white text-white"
              >
                Memory Map
              </TabsTrigger>
              <TabsTrigger
                value="reasoning"
                className="data-[state=active]:bg-cyan-500/30 data-[state=active]:text-white text-white"
              >
                Contextual Reasoning
              </TabsTrigger>
              <TabsTrigger
                value="analytics"
                className="data-[state=active]:bg-cyan-500/30 data-[state=active]:text-white text-white"
              >
                Analytics
              </TabsTrigger>
            </TabsList>

            <TabsContent value="layers" className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">Active Context Layers</h3>
                <Button variant="outline" size="sm" className="gap-2 bg-transparent border-slate-700 text-slate-200">
                  <RefreshCw className="h-4 w-4" />
                  Refresh All
                </Button>
              </div>

              <div className="space-y-4">
                {contextLayers.map((layer) => (
                  <Card
                    key={layer.id}
                    className={`${layer.active ? "border-cyan-500/50" : "border-slate-700"} bg-slate-800/30`}
                  >
                    <CardContent className="pt-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg flex items-center justify-center border border-cyan-500/30">
                            <Layers className="h-5 w-5 text-cyan-300" />
                          </div>
                          <div>
                            <h4 className="font-medium text-white">{layer.name}</h4>
                            <p className="text-sm text-slate-400">
                              {layer.items} items • {layer.type} context
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge
                            className={
                              layer.active
                                ? "bg-green-600/40 text-white border-green-400/60"
                                : "bg-gray-600/40 text-white border-gray-400/60"
                            }
                          >
                            {layer.active ? "Active" : "Inactive"}
                          </Badge>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => refreshLayer(layer.id)}
                            className="text-slate-300 hover:text-white"
                          >
                            <RefreshCw className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleLayer(layer.id)}
                            className="text-slate-300 hover:text-white"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      <p className="text-sm text-slate-300 mb-3">{layer.description}</p>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-400">Weight</span>
                          <span className="text-white">{layer.weight}%</span>
                        </div>
                        <Progress value={layer.weight} className="h-2" />
                        <div className="flex justify-between text-xs text-slate-400">
                          <span>Last updated: {formatTimeAgo(layer.lastUpdated)}</span>
                          <span className="capitalize">{layer.type} context</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="search" className="space-y-4">
              <Card className="bg-slate-800/30 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2 text-white">
                    <Search className="h-5 w-5 text-cyan-400" />
                    Context Search
                  </CardTitle>
                  <CardDescription className="text-slate-300">
                    Query the context engine for relevant information
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Search context layers..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && handleContextSearch()}
                      className="bg-slate-800/50 border-slate-700 text-white"
                    />
                    <Button
                      onClick={handleContextSearch}
                      disabled={isSearching || !searchQuery.trim()}
                      className="gap-2 bg-cyan-600 hover:bg-cyan-700"
                    >
                      <Search className="h-4 w-4" />
                      {isSearching ? "Searching..." : "Search"}
                    </Button>
                  </div>

                  {searchResults.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="font-medium text-white">Search Results</h4>
                      {searchResults.map((result, index) => (
                        <Card key={index} className="bg-slate-900/50 border-slate-700">
                          <CardContent className="pt-3">
                            <div className="flex items-center justify-between mb-2">
                              <Badge variant="outline" className="border-slate-600 text-slate-300">
                                {result.layer}
                              </Badge>
                              <span className="text-sm font-medium text-cyan-300">
                                {Math.round(result.relevance * 100)}%
                              </span>
                            </div>
                            <p className="text-sm text-slate-300">{result.content}</p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}

                  <div className="space-y-3">
                    <h4 className="font-medium text-white">Recent Queries</h4>
                    {queryHistory.map((query) => (
                      <Card key={query.id} className="bg-slate-900/50 border-slate-700">
                        <CardContent className="pt-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-white">{query.query}</span>
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className="border-slate-600 text-slate-300">
                                {query.relevanceScore}%
                              </Badge>
                              <span className="text-xs text-slate-400">{formatTimeAgo(query.timestamp)}</span>
                            </div>
                          </div>
                          <div className="flex gap-1">
                            {query.layers.map((layer) => (
                              <Badge key={layer} variant="outline" className="text-xs border-slate-600 text-slate-400">
                                {layer}
                              </Badge>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="memory" className="space-y-4">
              <Card className="bg-slate-800/30 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2 text-white">
                    <Database className="h-5 w-5 text-cyan-400" />
                    Memory Distribution
                  </CardTitle>
                  <CardDescription className="text-slate-300">
                    Context memory nodes and their relationships
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-3">
                      <div className="text-center p-4 bg-slate-900/50 rounded-lg border border-slate-700">
                        <div className="text-2xl font-bold text-cyan-300">2.4GB</div>
                        <p className="text-sm text-slate-400">Active Memory</p>
                      </div>
                      <div className="text-center p-4 bg-slate-900/50 rounded-lg border border-slate-700">
                        <div className="text-2xl font-bold text-amber-300">1.8GB</div>
                        <p className="text-sm text-slate-400">Cached Data</p>
                      </div>
                      <div className="text-center p-4 bg-slate-900/50 rounded-lg border border-slate-700">
                        <div className="text-2xl font-bold text-slate-400">0.6GB</div>
                        <p className="text-sm text-slate-400">Reserved</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-medium text-white">Memory Nodes</h4>
                      {memoryNodes.map((node) => (
                        <Card key={node.id} className="bg-slate-900/50 border-slate-700">
                          <CardContent className="pt-3">
                            <div className="flex items-center justify-between mb-2">
                              <Badge variant="outline" className="border-slate-600 text-slate-300">
                                {node.category}
                              </Badge>
                              <div className="flex items-center gap-2">
                                <Network className="h-4 w-4 text-cyan-400" />
                                <span className="text-sm text-white">{node.connections}</span>
                              </div>
                            </div>
                            <p className="text-sm mb-2 text-slate-300">{node.content}</p>
                            <div className="flex justify-between items-center">
                              <div className="flex items-center gap-2">
                                <span className="text-xs text-slate-400">Strength:</span>
                                <Progress value={node.strength * 100} className="w-16 h-1" />
                                <span className="text-xs text-slate-300">{Math.round(node.strength * 100)}%</span>
                              </div>
                              <span className="text-xs text-slate-400">{formatTimeAgo(node.lastAccessed)}</span>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>

                    <div className="flex gap-2">
                      <Button className="gap-2 bg-cyan-600 hover:bg-cyan-700">
                        <Search className="h-4 w-4" />
                        Query Context
                      </Button>
                      <Button variant="outline" className="gap-2 bg-transparent border-slate-700 text-slate-200">
                        <RefreshCw className="h-4 w-4" />
                        Refresh Cache
                      </Button>
                      <Button variant="outline" className="gap-2 bg-transparent border-slate-700 text-slate-200">
                        <Settings className="h-4 w-4" />
                        Configure
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reasoning" className="space-y-4">
              <Card className="bg-slate-800/30 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2 text-white">
                    <Brain className="h-5 w-5 text-cyan-400" />
                    Contextual Reasoning Engine
                  </CardTitle>
                  <CardDescription className="text-slate-300">
                    Advanced contextual analysis and reasoning capabilities
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-700">
                        <h4 className="font-medium text-white mb-2">Inference Patterns</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-sm text-slate-400">Causal Reasoning</span>
                            <span className="text-sm text-green-300">92%</span>
                          </div>
                          <Progress value={92} className="h-2" />
                        </div>
                      </div>

                      <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-700">
                        <h4 className="font-medium text-white mb-2">Context Coherence</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-sm text-slate-400">Logical Consistency</span>
                            <span className="text-sm text-amber-300">87%</span>
                          </div>
                          <Progress value={87} className="h-2" />
                        </div>
                      </div>
                    </div>

                    <div className="text-center py-8">
                      <Shield className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                      <p className="text-slate-400">Advanced contextual reasoning features coming soon...</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="analytics" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                {contextMetrics.map((metric, index) => (
                  <Card key={index} className="bg-slate-800/30 border-slate-700">
                    <CardContent className="pt-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-white">{metric.label}</span>
                        <Badge variant="outline" className="text-xs border-slate-600 text-slate-300">
                          {metric.trend}
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="text-2xl font-bold text-cyan-300">{metric.value}%</div>
                        <Progress value={metric.value} className="h-2" />
                        <p className="text-xs text-slate-400">{metric.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="bg-slate-800/30 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2 text-white">
                    <BarChart3 className="h-5 w-5 text-cyan-400" />
                    Performance Trends
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-700">
                        <h4 className="font-medium mb-2 text-white">Query Volume</h4>
                        <div className="text-2xl font-bold text-cyan-300">1,247</div>
                        <p className="text-sm text-slate-400">Queries processed today</p>
                      </div>
                      <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-700">
                        <h4 className="font-medium mb-2 text-white">Avg Response Time</h4>
                        <div className="text-2xl font-bold text-amber-300">89ms</div>
                        <p className="text-sm text-slate-400">Context retrieval speed</p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" className="gap-2 bg-transparent border-slate-700 text-slate-200">
                        <FileText className="h-4 w-4" />
                        Export Report
                      </Button>
                      <Button variant="outline" className="gap-2 bg-transparent border-slate-700 text-slate-200">
                        <Activity className="h-4 w-4" />
                        Real-time Monitor
                      </Button>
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
