"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { useAgentOrchestrator } from "@/hooks/use-agent-orchestrator"
import { SimpleModuleSection } from "@/components/ui/simple-module-section"
import { TokenUtils } from "@/lib/token-utils"
import { useAuthContext } from "@/contexts/auth-context"
import {
  Bot,
  Users,
  Settings,
  Plus,
  MessageSquare,
  Brain,
  Target,
  Zap,
  Activity,
  Clock,
  GitBranch,
  CheckCircle,
} from "lucide-react"

interface Agent {
  id: string
  name: string
  type: "specialist" | "coordinator" | "executor" | "monitor"
  status: "active" | "idle" | "busy" | "error"
  capabilities: string[]
  currentTask?: string
  performance: {
    tasksCompleted: number
    successRate: number
    avgResponseTime: number
  }
  lastActivity: string
}

interface Task {
  id: string
  title: string
  description: string
  status: "pending" | "in-progress" | "completed" | "failed"
  priority: "low" | "medium" | "high" | "critical"
  assignedAgents: string[]
  progress: number
  createdAt: string
  estimatedCompletion?: string
}

interface WorkflowItem {
  id: string
  name: string
  description: string
  status: "active" | "paused" | "completed"
  steps: Array<{
    id: string
    name: string
    agentType: string
    status: "pending" | "in-progress" | "completed"
    dependencies: string[]
  }>
  progress: number
}

export function SuperAgentOrchestrator() {
  const router = useRouter()
  const { logout, forceResetAuth } = useAuthContext()
  const { 
    agents, 
    tasks, 
    workflows, 
    loading, 
    error, 
    createAgent, 
    createTask, 
    createWorkflow, 
    deployAgent, 
    assignTask, 
    startWorkflow, 
    refreshData 
  } = useAgentOrchestrator()

  const [newTaskTitle, setNewTaskTitle] = useState("")
  const [newTaskDescription, setNewTaskDescription] = useState("")
  const [tokenValid, setTokenValid] = useState<boolean | null>(null)

  // Token validation effect
  useEffect(() => {
    const checkToken = () => {
      const accessToken = TokenUtils.getAccessToken()
      
      if (!accessToken) {
        console.log('🔐 No access token found in Super Agent, redirecting to login')
        setTokenValid(false)
        return
      }

      const tokenInfo = TokenUtils.getTokenInfo(accessToken)
      console.log('🔐 Super Agent token check:', tokenInfo)

      if (!tokenInfo.isValid) {
        console.log('🔐 Token is invalid or expired in Super Agent, redirecting to login')
        setTokenValid(false)
        
        // Clear tokens and logout
        TokenUtils.clearTokens()
        logout()
        forceResetAuth()
        
        // Redirect to login page
        setTimeout(() => {
          router.push('/auth')
        }, 100)
        
        return
      }

      if (tokenInfo.isExpiringSoon) {
        console.log('🔐 Token is expiring soon in Super Agent, attempting refresh...')
        
        // Try to refresh the token
        const refreshToken = TokenUtils.getRefreshToken()
        if (refreshToken) {
          fetch('/api/auth/refresh', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ refreshToken }),
          })
          .then(response => response.json())
          .then(data => {
            if (data.success && data.tokens) {
              TokenUtils.storeTokens(data.tokens.accessToken, data.tokens.refreshToken)
              console.log('🔐 Token refreshed successfully in Super Agent')
              setTokenValid(true)
            } else {
              throw new Error('Token refresh failed')
            }
          })
          .catch(error => {
            console.error('🔐 Token refresh failed in Super Agent:', error)
            setTokenValid(false)
            TokenUtils.clearTokens()
            logout()
            forceResetAuth()
            
            setTimeout(() => {
              router.push('/auth')
            }, 100)
          })
        } else {
          console.log('🔐 No refresh token available in Super Agent, redirecting to login')
          setTokenValid(false)
          TokenUtils.clearTokens()
          logout()
          forceResetAuth()
          
          setTimeout(() => {
            router.push('/auth')
          }, 100)
        }
        
        return
      }

      setTokenValid(true)
    }

    // Check token on mount
    checkToken()

    // Set up periodic token checking (every 30 seconds)
    const interval = setInterval(checkToken, 30000)

    return () => clearInterval(interval)
  }, [router, logout, forceResetAuth])

  // Show loading state while checking token
  if (tokenValid === null) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center space-y-6">
          <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl flex items-center justify-center border border-cyan-500/30 shadow-lg shadow-cyan-500/20 animate-pulse">
            <Bot className="w-6 h-6 text-cyan-300" />
          </div>
          <p className="text-slate-300 font-medium tracking-wide">Validating authentication...</p>
        </div>
      </div>
    )
  }

  // Show unauthorized state if token is invalid
  if (tokenValid === false) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center space-y-6">
          <div className="w-12 h-12 bg-gradient-to-br from-red-500/20 to-pink-500/20 rounded-2xl flex items-center justify-center border border-red-500/30 shadow-lg shadow-red-500/20">
            <Bot className="w-6 h-6 text-red-300" />
          </div>
          <div className="space-y-4">
            <h1 className="text-2xl font-bold text-white">Authentication Required</h1>
            <p className="text-slate-300 max-w-md mx-auto">
              Your session has expired. Please log in again to access the Super Agent module.
            </p>
            <button
              onClick={() => router.push('/auth')}
              className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-cyan-500/25"
            >
              Go to Login
            </button>
          </div>
        </div>
      </div>
    )
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-600/40 text-white border-green-400/60"
      case "busy":
        return "bg-yellow-600/40 text-white border-yellow-400/60"
      case "idle":
        return "bg-blue-600/40 text-white border-blue-400/60"
      case "error":
        return "bg-red-600/40 text-white border-red-400/60"
      case "completed":
        return "bg-green-600/40 text-white border-green-400/60"
      case "in-progress":
        return "bg-yellow-600/40 text-white border-yellow-400/60"
      case "pending":
        return "bg-gray-600/40 text-white border-gray-400/60"
      case "failed":
        return "bg-red-600/40 text-white border-red-400/60"
      default:
        return "bg-gray-600/40 text-white border-gray-400/60"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical":
        return "text-red-300"
      case "high":
        return "text-orange-300"
      case "medium":
        return "text-yellow-300"
      case "low":
        return "text-green-300"
      default:
        return "text-gray-300"
    }
  }

  const getAgentTypeIcon = (type: string) => {
    switch (type) {
      case "specialist":
        return <Brain className="w-4 h-4" />
      case "coordinator":
        return <Users className="w-4 h-4" />
      case "executor":
        return <Zap className="w-4 h-4" />
      case "monitor":
        return <Activity className="w-4 h-4" />
      default:
        return <Bot className="w-4 h-4" />
    }
  }

  const createNewTask = async () => {
    if (!newTaskTitle.trim()) return

    try {
      await createTask({
        title: newTaskTitle,
        description: newTaskDescription,
        status: "pending",
        priority: "medium",
        assignedAgents: [],
        progress: 0,
      })
      setNewTaskTitle("")
      setNewTaskDescription("")
    } catch (err) {
      console.error('Failed to create task:', err)
    }
  }

  const totalAgents = agents?.length || 0
  const activeAgents = agents?.filter((a) => a.status === "active" || a.status === "busy").length || 0
  const completedTasks = tasks?.filter((t) => t.status === "completed").length || 0
  const avgSuccessRate = agents && agents.length > 0 ? agents.reduce((sum, a) => sum + a.performance.successRate, 0) / agents.length : 0

  return (
    <div className="space-y-8">
      {/* Enhanced Header with Animated Title */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl flex items-center justify-center border border-cyan-500/30 shadow-lg shadow-cyan-500/20">
            <Bot className="w-6 h-6 text-cyan-300" />
          </div>
          <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 animate-pulse">
            Super Agent Orchestrator
          </h1>
        </div>
        <p className="text-lg text-slate-300 font-medium max-w-3xl mx-auto">
          Advanced multi-agent coordination and task management system
        </p>
        <div className="flex items-center justify-center gap-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-sm text-green-400 font-medium">Active</span>
          <span className="text-slate-400">•</span>
          <span className="text-sm text-slate-300">Performance: 93%</span>
        </div>
      </div>

      <div className="space-y-6">
      {/* Action Buttons */}
      <div className="flex gap-3 mb-6">
        <Button className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white shadow-lg hover:shadow-cyan-500/25 transition-all duration-300">
          <Plus className="w-4 h-4 mr-2" />
          Deploy Agent
        </Button>
        <Button variant="outline" className="border-slate-700 text-slate-200 bg-transparent hover:bg-slate-800/50 transition-all duration-300">
          <GitBranch className="w-4 h-4 mr-2" />
          Create Workflow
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
              <Bot className="w-4 h-4" />
              Active Agents
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-2xl font-bold text-white group-hover:text-cyan-100 transition-colors duration-300">
              {activeAgents}/{totalAgents}
            </div>
            <p className="text-xs text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Operational agents</p>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-cyan-500/80 hover:shadow-2xl hover:shadow-cyan-500/30 hover:scale-[1.05] hover:bg-gradient-to-br hover:from-slate-800/90 hover:to-slate-700/70 transition-all duration-300">
          {/* Shimmer effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
          
          {/* Enhanced glow effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
          
          <CardHeader className="pb-3 relative z-10">
            <CardTitle className="text-sm text-cyan-300 group-hover:text-cyan-100 transition-colors duration-300 flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              Tasks Completed
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-2xl font-bold text-green-300 group-hover:text-cyan-100 transition-colors duration-300">{completedTasks}</div>
            <p className="text-xs text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Total completed</p>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-cyan-500/80 hover:shadow-2xl hover:shadow-cyan-500/30 hover:scale-[1.05] hover:bg-gradient-to-br hover:from-slate-800/90 hover:to-slate-700/70 transition-all duration-300">
          {/* Shimmer effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
          
          {/* Enhanced glow effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
          
          <CardHeader className="pb-3 relative z-10">
            <CardTitle className="text-sm text-cyan-300 group-hover:text-cyan-100 transition-colors duration-300 flex items-center gap-2">
              <Target className="w-4 h-4" />
              Success Rate
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-2xl font-bold text-amber-300 group-hover:text-cyan-100 transition-colors duration-300">{avgSuccessRate.toFixed(1)}%</div>
            <Progress value={avgSuccessRate} className="h-2 mt-2 bg-slate-700 group-hover:bg-cyan-500/20 transition-colors duration-300" />
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-cyan-500/80 hover:shadow-2xl hover:shadow-cyan-500/30 hover:scale-[1.05] hover:bg-gradient-to-br hover:from-slate-800/90 hover:to-slate-700/70 transition-all duration-300">
          {/* Shimmer effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
          
          {/* Enhanced glow effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
          
          <CardHeader className="pb-3 relative z-10">
            <CardTitle className="text-sm text-cyan-300 group-hover:text-cyan-100 transition-colors duration-300 flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Avg Response
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-2xl font-bold text-blue-300 group-hover:text-cyan-100 transition-colors duration-300">
              {agents && agents.length > 0 ? (agents.reduce((sum, a) => sum + a.performance.avgResponseTime, 0) / agents.length).toFixed(1) : '0.0'}s
            </div>
            <p className="text-xs text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Response time</p>
          </CardContent>
        </Card>
      </div>

      <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-cyan-500/60 hover:shadow-2xl hover:shadow-cyan-500/20 hover:scale-[1.01] transition-all duration-300">
        {/* Shimmer Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/5 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/3 to-blue-500/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
        <CardContent className="pt-6 relative z-10">
          <Tabs defaultValue="agents" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 bg-gradient-to-r from-slate-800/50 to-slate-900/50 border border-slate-700/50 hover:border-cyan-500/30 transition-all duration-300">
              <TabsTrigger 
                value="agents"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500/30 data-[state=active]:to-blue-500/30 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-cyan-500/20 text-slate-300 hover:text-white transition-all duration-300"
              >
                Agents
              </TabsTrigger>
              <TabsTrigger 
                value="tasks"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500/30 data-[state=active]:to-blue-500/30 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-cyan-500/20 text-slate-300 hover:text-white transition-all duration-300"
              >
                Tasks
              </TabsTrigger>
              <TabsTrigger 
                value="workflows"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500/30 data-[state=active]:to-blue-500/30 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-cyan-500/20 text-slate-300 hover:text-white transition-all duration-300"
              >
                Workflows
              </TabsTrigger>
              <TabsTrigger 
                value="analytics"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500/30 data-[state=active]:to-blue-500/30 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-cyan-500/20 text-slate-300 hover:text-white transition-all duration-300"
              >
                Analytics
              </TabsTrigger>
            </TabsList>

        <TabsContent value="agents" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {agents?.map((agent) => (
              <Card key={agent.id} className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-cyan-500/80 hover:shadow-2xl hover:shadow-cyan-500/30 hover:scale-[1.02] hover:bg-gradient-to-br hover:from-slate-800/90 hover:to-slate-700/70 transition-all duration-300">
                {/* Shimmer effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                
                {/* Enhanced glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
                
                <CardHeader className="relative z-10">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg flex items-center justify-center border border-cyan-500/30 group-hover:from-cyan-500/40 group-hover:to-blue-500/40 group-hover:border-cyan-400/60 group-hover:shadow-lg group-hover:shadow-cyan-500/30 group-hover:scale-110 transition-all duration-300">
                        <div className="text-cyan-300 group-hover:text-cyan-100 group-hover:scale-110 transition-all duration-300">
                          {getAgentTypeIcon(agent.type)}
                        </div>
                      </div>
                      <div>
                        <CardTitle className="text-lg text-white group-hover:text-cyan-100 transition-colors duration-300">{agent.name}</CardTitle>
                        <p className="text-sm text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300 capitalize">{agent.type} Agent</p>
                      </div>
                    </div>
                    <Badge className={`${getStatusColor(agent.status)} border text-xs group-hover:shadow-lg group-hover:shadow-cyan-500/20 transition-all duration-300`}>{agent.status}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4 relative z-10">
                  {agent.currentTask && (
                    <div className="p-3 bg-slate-800/50 rounded-lg group-hover:bg-cyan-500/10 transition-colors duration-300">
                      <p className="text-sm text-slate-300 group-hover:text-cyan-200 transition-colors duration-300">Current Task:</p>
                      <p className="text-sm text-white group-hover:text-cyan-100 font-medium transition-colors duration-300">{agent.currentTask}</p>
                    </div>
                  )}

                  <div className="space-y-2">
                    <p className="text-sm text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Capabilities:</p>
                    <div className="flex flex-wrap gap-1">
                      {agent.capabilities.map((capability) => (
                        <Badge key={capability} variant="outline" className="text-xs border-slate-600 text-slate-300 group-hover:border-cyan-500/50 group-hover:text-cyan-200 transition-all duration-300">
                          {capability}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <div className="text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Tasks</div>
                      <div className="text-white group-hover:text-cyan-100 font-semibold transition-colors duration-300">{agent.performance.tasksCompleted}</div>
                    </div>
                    <div>
                      <div className="text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Success Rate</div>
                      <div className="text-green-300 group-hover:text-cyan-100 font-semibold transition-colors duration-300">{agent.performance.successRate}%</div>
                    </div>
                    <div>
                      <div className="text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Avg Time</div>
                      <div className="text-blue-300 group-hover:text-cyan-100 font-semibold transition-colors duration-300">{agent.performance.avgResponseTime}s</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="group-hover:text-cyan-300/80 transition-colors duration-300">Last activity: {agent.lastActivity}</span>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="bg-slate-800/50 border-slate-600/50 text-slate-300 hover:bg-cyan-500/20 hover:border-cyan-500/50 hover:text-cyan-200 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300">
                        <Settings className="w-3 h-3" />
                      </Button>
                      <Button size="sm" variant="outline" className="bg-slate-800/50 border-slate-600/50 text-slate-300 hover:bg-cyan-500/20 hover:border-cyan-500/50 hover:text-cyan-200 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300">
                        <MessageSquare className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="tasks" className="space-y-6">
          {/* Create New Task */}
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle className="text-lg text-white">Create New Task</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                placeholder="Task title..."
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                className="bg-slate-800/50 border-slate-700 text-white"
              />
              <Textarea
                placeholder="Task description..."
                value={newTaskDescription}
                onChange={(e) => setNewTaskDescription(e.target.value)}
                className="bg-slate-800/50 border-slate-700 text-white"
                rows={3}
              />
              <Button onClick={createNewTask} className="bg-cyan-600 hover:bg-cyan-700 text-white">
                <Plus className="w-4 h-4 mr-2" />
                Create Task
              </Button>
            </CardContent>
          </Card>

          {/* Task List */}
          <div className="space-y-4">
            {tasks?.map((task) => (
              <Card key={task.id} className="bg-slate-900/50 border-slate-800">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg text-white">{task.title}</CardTitle>
                      <CardDescription className="text-slate-300 mt-1">{task.description}</CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={`${getPriorityColor(task.priority)} border text-xs`}>{task.priority}</Badge>
                      <Badge className={`${getStatusColor(task.status)} border text-xs`}>{task.status}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Progress</span>
                      <span className="text-white">{task.progress}%</span>
                    </div>
                    <Progress value={task.progress} className="h-2" />
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div className="text-slate-400">Assigned: {task.assignedAgents.length} agents</div>
                    <div className="text-slate-400">Created: {new Date(task.createdAt).toLocaleDateString()}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="workflows" className="space-y-6">
          {workflows?.map((workflow) => (
            <Card key={workflow.id} className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg text-white flex items-center gap-2">
                      <GitBranch className="w-5 h-5 text-cyan-400" />
                      {workflow.name}
                    </CardTitle>
                    <CardDescription className="text-slate-300 mt-1">{workflow.description}</CardDescription>
                  </div>
                  <Badge className={`${getStatusColor(workflow.status)} border text-xs`}>{workflow.status}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Overall Progress</span>
                    <span className="text-white">{workflow.progress}%</span>
                  </div>
                  <Progress value={workflow.progress} className="h-2" />
                </div>

                <div className="space-y-3">
                  <p className="text-sm text-slate-400">Workflow Steps:</p>
                  {workflow.steps.map((step, index) => (
                    <div key={step.id} className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                            step.status === "completed"
                              ? "bg-green-600 text-white"
                              : step.status === "in-progress"
                                ? "bg-yellow-600 text-white"
                                : "bg-slate-600 text-slate-300"
                          }`}
                        >
                          {index + 1}
                        </div>
                        <span className="text-white font-medium">{step.name}</span>
                      </div>
                      <Badge className={`${getStatusColor(step.status)} border text-xs ml-auto`}>{step.status}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle className="text-xl text-white">System Analytics</CardTitle>
              <CardDescription className="text-slate-300">
                Performance metrics and insights for the agent orchestration system
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Activity className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                <p className="text-slate-400">Advanced analytics dashboard coming soon...</p>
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
