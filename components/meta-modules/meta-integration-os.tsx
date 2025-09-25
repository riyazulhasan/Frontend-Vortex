"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { useIntegrationOS } from "@/hooks/use-integration-os"
import { SimpleModuleSection } from "@/components/ui/simple-module-section"
import {
  Server,
  Database,
  Cloud,
  Wifi,
  Shield,
  Settings,
  CheckCircle,
  AlertTriangle,
  XCircle,
  RefreshCw,
  Network,
  Layers,
  GitBranch,
  Zap,
  Monitor,
  Lock,
} from "lucide-react"

interface Integration {
  id: string
  name: string
  type: "database" | "api" | "cloud" | "messaging" | "security" | "monitoring"
  status: "connected" | "disconnected" | "error" | "syncing"
  provider: string
  version: string
  lastSync: string
  health: number
  throughput: number
  latency: number
  errorRate: number
}

interface SystemModule {
  id: string
  name: string
  status: "online" | "offline" | "maintenance"
  cpu: number
  memory: number
  disk: number
  network: number
  uptime: string
}

export function MetaIntegrationOS() {
  const { 
    integrations, 
    systemModules, 
    systemOverview, 
    loading, 
    error, 
    createIntegration, 
    updateIntegration, 
    syncIntegration, 
    refreshData 
  } = useIntegrationOS()

  const getStatusColor = (status: string) => {
    switch (status) {
      case "connected":
      case "online":
        return "bg-green-600/40 text-white border-green-400/60"
      case "syncing":
      case "maintenance":
        return "bg-yellow-600/40 text-white border-yellow-400/60"
      case "disconnected":
      case "offline":
        return "bg-gray-600/40 text-white border-gray-400/60"
      case "error":
        return "bg-red-600/40 text-white border-red-400/60"
      default:
        return "bg-gray-600/40 text-white border-gray-400/60"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "connected":
      case "online":
        return <CheckCircle className="w-4 h-4" />
      case "syncing":
      case "maintenance":
        return <RefreshCw className="w-4 h-4 animate-spin" />
      case "disconnected":
      case "offline":
        return <XCircle className="w-4 h-4" />
      case "error":
        return <AlertTriangle className="w-4 h-4" />
      default:
        return <XCircle className="w-4 h-4" />
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "database":
        return <Database className="w-5 h-5" />
      case "api":
        return <Network className="w-5 h-5" />
      case "cloud":
        return <Cloud className="w-5 h-5" />
      case "messaging":
        return <GitBranch className="w-5 h-5" />
      case "security":
        return <Shield className="w-5 h-5" />
      case "monitoring":
        return <Monitor className="w-5 h-5" />
      default:
        return <Server className="w-5 h-5" />
    }
  }

  const getHealthColor = (health: number) => {
    if (health >= 90) return "text-green-300"
    if (health >= 70) return "text-yellow-300"
    return "text-red-300"
  }

  const connectedIntegrations = integrations.filter((i) => i.status === "connected").length
  const totalIntegrations = integrations.length
  const avgHealth = integrations.length > 0 ? integrations.reduce((sum, i) => sum + i.health, 0) / integrations.length : 0
  const onlineModules = systemModules.filter((m) => m.status === "online").length

  return (
    <div className="space-y-8">
      {/* Enhanced Header with Animated Title */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl flex items-center justify-center border border-cyan-500/30 shadow-lg shadow-cyan-500/20">
            <Server className="w-6 h-6 text-cyan-300" />
          </div>
          <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 animate-pulse">
            Meta Integration OS
          </h1>
        </div>
        <p className="text-lg text-slate-300 font-medium max-w-3xl mx-auto">
          Unified integration and system management platform
        </p>
        <div className="flex items-center justify-center gap-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-sm text-green-400 font-medium">Active</span>
          <span className="text-slate-400">•</span>
          <span className="text-sm text-slate-300">Performance: 87%</span>
        </div>
      </div>

      <div className="space-y-6">
      {/* Action Buttons */}
      <div className="flex gap-3 mb-6">
        <Button className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white shadow-lg hover:shadow-cyan-500/25 transition-all duration-300">
          <Wifi className="w-4 h-4 mr-2" />
          Add Integration
        </Button>
        <Button variant="outline" className="border-slate-700 text-slate-200 bg-transparent hover:bg-slate-800/50 transition-all duration-300">
          <Settings className="w-4 h-4 mr-2" />
          System Config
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
              <Network className="w-4 h-4" />
              Integrations
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-2xl font-bold text-white group-hover:text-cyan-100 transition-colors duration-300">
              {connectedIntegrations}/{totalIntegrations}
            </div>
            <p className="text-xs text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Connected services</p>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-cyan-500/80 hover:shadow-2xl hover:shadow-cyan-500/30 hover:scale-[1.05] hover:bg-gradient-to-br hover:from-slate-800/90 hover:to-slate-700/70 transition-all duration-300">
          {/* Shimmer effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
          
          {/* Enhanced glow effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
          
          <CardHeader className="pb-3 relative z-10">
            <CardTitle className="text-sm text-cyan-300 group-hover:text-cyan-100 transition-colors duration-300 flex items-center gap-2">
              <Shield className="w-4 h-4" />
              System Health
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-2xl font-bold text-green-300 group-hover:text-cyan-100 transition-colors duration-300">{avgHealth.toFixed(1)}%</div>
            <Progress value={avgHealth} className="h-2 mt-2 bg-slate-700 group-hover:bg-cyan-500/20 transition-colors duration-300" />
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-cyan-500/80 hover:shadow-2xl hover:shadow-cyan-500/30 hover:scale-[1.05] hover:bg-gradient-to-br hover:from-slate-800/90 hover:to-slate-700/70 transition-all duration-300">
          {/* Shimmer effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
          
          {/* Enhanced glow effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
          
          <CardHeader className="pb-3 relative z-10">
            <CardTitle className="text-sm text-cyan-300 group-hover:text-cyan-100 transition-colors duration-300 flex items-center gap-2">
              <Layers className="w-4 h-4" />
              Active Modules
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-2xl font-bold text-amber-300 group-hover:text-cyan-100 transition-colors duration-300">
              {onlineModules}/{systemModules.length}
            </div>
            <p className="text-xs text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">System modules</p>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-cyan-500/80 hover:shadow-2xl hover:shadow-cyan-500/30 hover:scale-[1.05] hover:bg-gradient-to-br hover:from-slate-800/90 hover:to-slate-700/70 transition-all duration-300">
          {/* Shimmer effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
          
          {/* Enhanced glow effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
          
          <CardHeader className="pb-3 relative z-10">
            <CardTitle className="text-sm text-cyan-300 group-hover:text-cyan-100 transition-colors duration-300 flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Total Throughput
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-2xl font-bold text-blue-300 group-hover:text-cyan-100 transition-colors duration-300">
              {integrations.reduce((sum, i) => sum + i.throughput, 0).toLocaleString()}
            </div>
            <p className="text-xs text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Requests/min</p>
          </CardContent>
        </Card>
      </div>

      <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-cyan-500/60 hover:shadow-2xl hover:shadow-cyan-500/20 hover:scale-[1.01] transition-all duration-300">
        {/* Shimmer Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/5 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/3 to-blue-500/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
        <CardContent className="pt-6 relative z-10">
          <Tabs defaultValue="integrations" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 bg-gradient-to-r from-slate-800/50 to-slate-900/50 border border-slate-700/50 hover:border-cyan-500/30 transition-all duration-300">
              <TabsTrigger 
                value="integrations"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500/30 data-[state=active]:to-blue-500/30 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-cyan-500/20 text-slate-300 hover:text-white transition-all duration-300"
              >
                Integrations
              </TabsTrigger>
              <TabsTrigger 
                value="modules"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500/30 data-[state=active]:to-blue-500/30 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-cyan-500/20 text-slate-300 hover:text-white transition-all duration-300"
              >
                System Modules
              </TabsTrigger>
              <TabsTrigger 
                value="security"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500/30 data-[state=active]:to-blue-500/30 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-cyan-500/20 text-slate-300 hover:text-white transition-all duration-300"
              >
                Security
              </TabsTrigger>
              <TabsTrigger 
                value="monitoring"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500/30 data-[state=active]:to-blue-500/30 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-cyan-500/20 text-slate-300 hover:text-white transition-all duration-300"
              >
                Monitoring
              </TabsTrigger>
            </TabsList>

        <TabsContent value="integrations" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {integrations.map((integration) => (
              <Card key={integration.id} className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-cyan-500/80 hover:shadow-2xl hover:shadow-cyan-500/30 hover:scale-[1.02] hover:bg-gradient-to-br hover:from-slate-800/90 hover:to-slate-700/70 transition-all duration-300">
                {/* Shimmer effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                
                {/* Enhanced glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
                
                <CardHeader className="relative z-10">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg flex items-center justify-center border border-cyan-500/30 group-hover:from-cyan-500/40 group-hover:to-blue-500/40 group-hover:border-cyan-400/60 group-hover:shadow-lg group-hover:shadow-cyan-500/30 group-hover:scale-110 transition-all duration-300">
                        <div className="text-cyan-300 group-hover:text-cyan-100 group-hover:scale-110 transition-all duration-300">
                          {getTypeIcon(integration.type)}
                        </div>
                      </div>
                      <div>
                        <CardTitle className="text-lg text-white group-hover:text-cyan-100 transition-colors duration-300">{integration.name}</CardTitle>
                        <p className="text-sm text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">
                          {integration.provider} • v{integration.version}
                        </p>
                      </div>
                    </div>
                    <Badge className={`${getStatusColor(integration.status)} border text-xs group-hover:shadow-lg group-hover:shadow-cyan-500/20 transition-all duration-300`}>
                      {getStatusIcon(integration.status)}
                      <span className="ml-1">{integration.status}</span>
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4 relative z-10">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Health</div>
                      <div className={`text-lg font-semibold group-hover:text-cyan-100 transition-colors duration-300 ${getHealthColor(integration.health)}`}>
                        {integration.health}%
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Throughput</div>
                      <div className="text-lg font-semibold text-blue-300 group-hover:text-cyan-100 transition-colors duration-300">
                        {integration.throughput.toLocaleString()}/min
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Latency</div>
                      <div className="text-lg font-semibold text-amber-300 group-hover:text-cyan-100 transition-colors duration-300">{integration.latency}ms</div>
                    </div>
                    <div>
                      <div className="text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Error Rate</div>
                      <div
                        className={`text-lg font-semibold group-hover:text-cyan-100 transition-colors duration-300 ${integration.errorRate > 5 ? "text-red-300" : "text-green-300"}`}
                      >
                        {integration.errorRate}%
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-700 group-hover:border-cyan-500/30 transition-colors duration-300">
                    <span className="group-hover:text-cyan-300/80 transition-colors duration-300">Last sync: {integration.lastSync}</span>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="bg-slate-800/50 border-slate-600/50 text-slate-300 hover:bg-cyan-500/20 hover:border-cyan-500/50 hover:text-cyan-200 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300">
                        <Settings className="w-3 h-3" />
                      </Button>
                      <Button size="sm" variant="outline" className="bg-slate-800/50 border-slate-600/50 text-slate-300 hover:bg-cyan-500/20 hover:border-cyan-500/50 hover:text-cyan-200 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300">
                        <RefreshCw className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="modules" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {systemModules.map((module) => (
              <Card key={module.id} className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-cyan-500/80 hover:shadow-2xl hover:shadow-cyan-500/30 hover:scale-[1.02] hover:bg-gradient-to-br hover:from-slate-800/90 hover:to-slate-700/70 transition-all duration-300">
                {/* Shimmer effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                
                {/* Enhanced glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
                
                <CardHeader className="relative z-10">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg flex items-center justify-center border border-cyan-500/30 group-hover:from-cyan-500/40 group-hover:to-blue-500/40 group-hover:border-cyan-400/60 group-hover:shadow-lg group-hover:shadow-cyan-500/30 group-hover:scale-110 transition-all duration-300">
                        <Server className="w-6 h-6 text-cyan-300 group-hover:text-cyan-100 group-hover:scale-110 transition-all duration-300" />
                      </div>
                      <div>
                        <CardTitle className="text-lg text-white group-hover:text-cyan-100 transition-colors duration-300">{module.name}</CardTitle>
                        <p className="text-sm text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Uptime: {module.uptime}</p>
                      </div>
                    </div>
                    <Badge className={`${getStatusColor(module.status)} border text-xs group-hover:shadow-lg group-hover:shadow-cyan-500/20 transition-all duration-300`}>
                      {getStatusIcon(module.status)}
                      <span className="ml-1">{module.status}</span>
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4 relative z-10">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">CPU Usage</span>
                      <span className="text-sm text-white group-hover:text-cyan-100 transition-colors duration-300">{module.cpu}%</span>
                    </div>
                    <Progress value={module.cpu} className="h-2 bg-slate-700 group-hover:bg-cyan-500/20 transition-colors duration-300" />
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Memory Usage</span>
                      <span className="text-sm text-white group-hover:text-cyan-100 transition-colors duration-300">{module.memory}%</span>
                    </div>
                    <Progress value={module.memory} className="h-2 bg-slate-700 group-hover:bg-cyan-500/20 transition-colors duration-300" />
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Disk I/O</div>
                      <div className="text-lg font-semibold text-purple-300 group-hover:text-cyan-100 transition-colors duration-300">{module.disk}%</div>
                    </div>
                    <div>
                      <div className="text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Network I/O</div>
                      <div className="text-lg font-semibold text-orange-300 group-hover:text-cyan-100 transition-colors duration-300">{module.network}%</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle className="text-xl text-white flex items-center gap-2">
                <Lock className="w-6 h-6 text-cyan-400" />
                Security Management
              </CardTitle>
              <CardDescription className="text-slate-300">
                Security policies, access control, and threat monitoring
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Shield className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                <p className="text-slate-400">Security management interface coming soon...</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="monitoring" className="space-y-6">
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle className="text-xl text-white flex items-center gap-2">
                <Monitor className="w-6 h-6 text-cyan-400" />
                System Monitoring
              </CardTitle>
              <CardDescription className="text-slate-300">
                Real-time monitoring, alerts, and performance analytics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Monitor className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                <p className="text-slate-400">Advanced monitoring dashboard coming soon...</p>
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
