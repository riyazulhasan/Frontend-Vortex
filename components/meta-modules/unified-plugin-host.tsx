"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { SimpleModuleSection } from "@/components/ui/simple-module-section"
import {
  Plug,
  Package,
  Download,
  Upload,
  Settings,
  Play,
  Pause,
  RefreshCw,
  Search,
  AlertTriangle,
  CheckCircle,
  Clock,
  Cpu,
  MemoryStick,
  Network,
} from "lucide-react"

interface Plugin {
  id: string
  name: string
  version: string
  author: string
  description: string
  status: "active" | "inactive" | "loading" | "error"
  category: string
  size: string
  lastUpdated: string
  dependencies: string[]
  permissions: string[]
  performance: {
    cpu: number
    memory: number
    network: number
  }
}

export function UnifiedPluginHost() {
  const [plugins, setPlugins] = useState<Plugin[]>([
    {
      id: "nlp-processor",
      name: "Advanced NLP Processor",
      version: "2.1.4",
      author: "Meta AI Labs",
      description: "Advanced natural language processing with multi-language support and sentiment analysis",
      status: "active",
      category: "Language Processing",
      size: "45.2 MB",
      lastUpdated: "2024-01-15",
      dependencies: ["transformers", "torch", "numpy"],
      permissions: ["network", "storage", "compute"],
      performance: { cpu: 23, memory: 156, network: 12 },
    },
    {
      id: "vision-analyzer",
      name: "Computer Vision Analyzer",
      version: "1.8.2",
      author: "Vision Systems Inc",
      description: "Real-time image and video analysis with object detection and classification",
      status: "active",
      category: "Computer Vision",
      size: "78.9 MB",
      lastUpdated: "2024-01-12",
      dependencies: ["opencv", "tensorflow", "pillow"],
      permissions: ["camera", "storage", "compute"],
      performance: { cpu: 45, memory: 234, network: 8 },
    },
    {
      id: "data-connector",
      name: "Universal Data Connector",
      version: "3.0.1",
      author: "DataFlow Solutions",
      description: "Connect to multiple data sources including databases, APIs, and file systems",
      status: "inactive",
      category: "Data Integration",
      size: "23.7 MB",
      lastUpdated: "2024-01-10",
      dependencies: ["requests", "sqlalchemy", "pandas"],
      permissions: ["network", "storage"],
      performance: { cpu: 12, memory: 89, network: 34 },
    },
    {
      id: "ml-optimizer",
      name: "ML Model Optimizer",
      version: "1.5.0",
      author: "OptimizeAI",
      description: "Automatic model optimization and hyperparameter tuning for machine learning models",
      status: "loading",
      category: "Machine Learning",
      size: "67.3 MB",
      lastUpdated: "2024-01-08",
      dependencies: ["scikit-learn", "optuna", "joblib"],
      permissions: ["compute", "storage"],
      performance: { cpu: 67, memory: 445, network: 5 },
    },
    {
      id: "security-scanner",
      name: "Security Vulnerability Scanner",
      version: "2.3.1",
      author: "SecureCode Labs",
      description: "Automated security scanning and vulnerability detection for code and systems",
      status: "error",
      category: "Security",
      size: "34.1 MB",
      lastUpdated: "2024-01-05",
      dependencies: ["bandit", "safety", "semgrep"],
      permissions: ["filesystem", "network"],
      performance: { cpu: 0, memory: 0, network: 0 },
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedPlugin, setSelectedPlugin] = useState<Plugin | null>(null)

  const categories = ["all", ...Array.from(new Set(plugins.map((p) => p.category)))]

  const filteredPlugins = plugins.filter((plugin) => {
    const matchesSearch =
      plugin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      plugin.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || plugin.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-600/40 text-white border-green-400/60"
      case "inactive":
        return "bg-gray-600/40 text-white border-gray-400/60"
      case "loading":
        return "bg-yellow-600/40 text-white border-yellow-400/60"
      case "error":
        return "bg-red-600/40 text-white border-red-400/60"
      default:
        return "bg-gray-600/40 text-white border-gray-400/60"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <CheckCircle className="w-4 h-4" />
      case "inactive":
        return <Pause className="w-4 h-4" />
      case "loading":
        return <Clock className="w-4 h-4 animate-spin" />
      case "error":
        return <AlertTriangle className="w-4 h-4" />
      default:
        return <Pause className="w-4 h-4" />
    }
  }

  const togglePlugin = (pluginId: string) => {
    setPlugins((prev) =>
      prev.map((plugin) =>
        plugin.id === pluginId ? { ...plugin, status: plugin.status === "active" ? "inactive" : "active" } : plugin,
      ),
    )
  }

  const totalPlugins = plugins.length
  const activePlugins = plugins.filter((p) => p.status === "active").length
  const totalMemoryUsage = plugins.reduce((sum, p) => sum + p.performance.memory, 0)
  const totalCpuUsage = plugins.reduce((sum, p) => sum + p.performance.cpu, 0)

  return (
    <div className="space-y-8">
      {/* Enhanced Header with Animated Title */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl flex items-center justify-center border border-cyan-500/30 shadow-lg shadow-cyan-500/20">
            <Plug className="w-6 h-6 text-cyan-300" />
          </div>
          <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 animate-pulse">
            Unified Plugin Host
          </h1>
        </div>
        <p className="text-lg text-slate-300 font-medium max-w-3xl mx-auto">
          Dynamic plugin management and execution environment
        </p>
        <div className="flex items-center justify-center gap-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-sm text-green-400 font-medium">Active</span>
          <span className="text-slate-400">•</span>
          <span className="text-sm text-slate-300">Performance: 89%</span>
        </div>
      </div>

      <div className="space-y-6">
      {/* Action Buttons */}
      <div className="flex gap-3 mb-6">
        <Button className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white shadow-lg hover:shadow-cyan-500/25 transition-all duration-300">
          <Download className="w-4 h-4 mr-2" />
          Install Plugin
        </Button>
        <Button variant="outline" className="border-slate-700 text-slate-200 bg-transparent hover:bg-slate-800/50 transition-all duration-300">
          <Upload className="w-4 h-4 mr-2" />
          Upload Plugin
        </Button>
      </div>

      {/* System Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-cyan-500/80 hover:shadow-2xl hover:shadow-cyan-500/30 hover:scale-[1.05] hover:bg-gradient-to-br hover:from-slate-800/90 hover:to-slate-700/70 transition-all duration-300">
          {/* Shimmer effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
          
          {/* Enhanced glow effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
          
          <CardHeader className="pb-3 relative z-10">
            <CardTitle className="text-sm text-cyan-300 group-hover:text-cyan-100 transition-colors duration-300 flex items-center gap-2">
              <Package className="w-4 h-4" />
              Total Plugins
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-2xl font-bold text-white group-hover:text-cyan-100 transition-colors duration-300">{totalPlugins}</div>
            <p className="text-xs text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">{activePlugins} active</p>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-cyan-500/80 hover:shadow-2xl hover:shadow-cyan-500/30 hover:scale-[1.05] hover:bg-gradient-to-br hover:from-slate-800/90 hover:to-slate-700/70 transition-all duration-300">
          {/* Shimmer effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
          
          {/* Enhanced glow effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
          
          <CardHeader className="pb-3 relative z-10">
            <CardTitle className="text-sm text-cyan-300 group-hover:text-cyan-100 transition-colors duration-300 flex items-center gap-2">
              <Cpu className="w-4 h-4" />
              CPU Usage
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-2xl font-bold text-amber-300 group-hover:text-cyan-100 transition-colors duration-300">{totalCpuUsage}%</div>
            <Progress value={totalCpuUsage} className="h-2 mt-2 bg-slate-700 group-hover:bg-cyan-500/20 transition-colors duration-300" />
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-cyan-500/80 hover:shadow-2xl hover:shadow-cyan-500/30 hover:scale-[1.05] hover:bg-gradient-to-br hover:from-slate-800/90 hover:to-slate-700/70 transition-all duration-300">
          {/* Shimmer effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
          
          {/* Enhanced glow effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
          
          <CardHeader className="pb-3 relative z-10">
            <CardTitle className="text-sm text-cyan-300 group-hover:text-cyan-100 transition-colors duration-300 flex items-center gap-2">
              <MemoryStick className="w-4 h-4" />
              Memory Usage
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-2xl font-bold text-blue-300 group-hover:text-cyan-100 transition-colors duration-300">{totalMemoryUsage} MB</div>
            <p className="text-xs text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Allocated memory</p>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-cyan-500/80 hover:shadow-2xl hover:shadow-cyan-500/30 hover:scale-[1.05] hover:bg-gradient-to-br hover:from-slate-800/90 hover:to-slate-700/70 transition-all duration-300">
          {/* Shimmer effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
          
          {/* Enhanced glow effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
          
          <CardHeader className="pb-3 relative z-10">
            <CardTitle className="text-sm text-cyan-300 group-hover:text-cyan-100 transition-colors duration-300 flex items-center gap-2">
              <Network className="w-4 h-4" />
              Network I/O
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-2xl font-bold text-green-300 group-hover:text-cyan-100 transition-colors duration-300">
              {plugins.reduce((sum, p) => sum + p.performance.network, 0)} KB/s
            </div>
            <p className="text-xs text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Data transfer</p>
          </CardContent>
        </Card>
      </div>

      <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-cyan-500/60 hover:shadow-2xl hover:shadow-cyan-500/20 hover:scale-[1.01] transition-all duration-300">
        {/* Shimmer Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/5 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/3 to-blue-500/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
        <CardContent className="pt-6 relative z-10">
          <Tabs defaultValue="installed" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 bg-gradient-to-r from-slate-800/50 to-slate-900/50 border border-slate-700/50 hover:border-cyan-500/30 transition-all duration-300">
              <TabsTrigger 
                value="installed"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500/30 data-[state=active]:to-blue-500/30 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-cyan-500/20 text-slate-300 hover:text-white transition-all duration-300"
              >
                Installed Plugins
              </TabsTrigger>
              <TabsTrigger 
                value="marketplace"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500/30 data-[state=active]:to-blue-500/30 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-cyan-500/20 text-slate-300 hover:text-white transition-all duration-300"
              >
                Plugin Marketplace
              </TabsTrigger>
              <TabsTrigger 
                value="development"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500/30 data-[state=active]:to-blue-500/30 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-cyan-500/20 text-slate-300 hover:text-white transition-all duration-300"
              >
                Development Tools
              </TabsTrigger>
            </TabsList>

        <TabsContent value="installed" className="space-y-6">
          {/* Search and Filter */}
          <div className="flex gap-4 items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Search plugins..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-slate-900/50 border-slate-700 text-white"
              />
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 bg-slate-900/50 border border-slate-700 rounded-md text-white"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category === "all" ? "All Categories" : category}
                </option>
              ))}
            </select>
          </div>

          {/* Plugin Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredPlugins.map((plugin) => (
              <Card
                key={plugin.id}
                className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-cyan-500/80 hover:shadow-2xl hover:shadow-cyan-500/30 hover:scale-[1.02] hover:bg-gradient-to-br hover:from-slate-800/90 hover:to-slate-700/70 transition-all duration-300"
              >
                {/* Shimmer effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                
                {/* Enhanced glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
                
                <CardHeader className="relative z-10">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg flex items-center justify-center border border-cyan-500/30 group-hover:from-cyan-500/40 group-hover:to-blue-500/40 group-hover:border-cyan-400/60 group-hover:shadow-lg group-hover:shadow-cyan-500/30 group-hover:scale-110 transition-all duration-300">
                        <Package className="w-6 h-6 text-cyan-300 group-hover:text-cyan-100 group-hover:scale-110 transition-all duration-300" />
                      </div>
                      <div>
                        <CardTitle className="text-lg text-white group-hover:text-cyan-100 transition-colors duration-300">{plugin.name}</CardTitle>
                        <p className="text-sm text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">
                          v{plugin.version} by {plugin.author}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={`${getStatusColor(plugin.status)} border text-xs group-hover:shadow-lg group-hover:shadow-cyan-500/20 transition-all duration-300`}>
                        {getStatusIcon(plugin.status)}
                        <span className="ml-1">{plugin.status}</span>
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4 relative z-10">
                  <CardDescription className="text-slate-300 group-hover:text-cyan-200 transition-colors duration-300">{plugin.description}</CardDescription>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Category: {plugin.category}</span>
                    <span className="text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Size: {plugin.size}</span>
                  </div>

                  {/* Performance Metrics */}
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <div className="text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">CPU</div>
                      <div className="text-amber-300 group-hover:text-cyan-100 font-semibold transition-colors duration-300">{plugin.performance.cpu}%</div>
                    </div>
                    <div>
                      <div className="text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Memory</div>
                      <div className="text-blue-300 group-hover:text-cyan-100 font-semibold transition-colors duration-300">{plugin.performance.memory} MB</div>
                    </div>
                    <div>
                      <div className="text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Network</div>
                      <div className="text-green-300 group-hover:text-cyan-100 font-semibold transition-colors duration-300">{plugin.performance.network} KB/s</div>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button
                      size="sm"
                      onClick={() => togglePlugin(plugin.id)}
                      className={
                        plugin.status === "active"
                          ? "bg-red-600 hover:bg-red-700 text-white hover:shadow-lg hover:shadow-red-500/20 transition-all duration-300"
                          : "bg-green-600 hover:bg-green-700 text-white hover:shadow-lg hover:shadow-green-500/20 transition-all duration-300"
                      }
                    >
                      {plugin.status === "active" ? (
                        <>
                          <Pause className="w-4 h-4 mr-1" />
                          Stop
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4 mr-1" />
                          Start
                        </>
                      )}
                    </Button>
                    <Button size="sm" variant="outline" className="bg-slate-800/50 border-slate-600/50 text-slate-300 hover:bg-cyan-500/20 hover:border-cyan-500/50 hover:text-cyan-200 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300">
                      <Settings className="w-4 h-4 mr-1" />
                      Configure
                    </Button>
                    <Button size="sm" variant="outline" className="bg-slate-800/50 border-slate-600/50 text-slate-300 hover:bg-cyan-500/20 hover:border-cyan-500/50 hover:text-cyan-200 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300">
                      <RefreshCw className="w-4 h-4 mr-1" />
                      Update
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="marketplace" className="space-y-6">
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle className="text-xl text-white">Plugin Marketplace</CardTitle>
              <CardDescription className="text-slate-300">
                Discover and install new plugins to extend system capabilities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Package className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                <p className="text-slate-400">Marketplace integration coming soon...</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="development" className="space-y-6">
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle className="text-xl text-white">Plugin Development Tools</CardTitle>
              <CardDescription className="text-slate-300">
                Tools and utilities for developing custom plugins
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Settings className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                <p className="text-slate-400">Development tools coming soon...</p>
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
