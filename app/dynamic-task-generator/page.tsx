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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAuthContext } from "@/contexts/auth-context"
import { TokenUtils } from "@/lib/token-utils"
import { VortexLogo } from "@/components/ui/vortex-logo"
import {
  Bot,
  Users,
  Settings,
  Plus,
  Zap,
  Activity,
  Clock,
  GitBranch,
  CheckCircle,
  Target,
  Brain,
  FileText,
  BarChart3,
  Search,
  Edit,
  Play,
  Pause,
  RotateCcw,
  Database,
  Server,
  RefreshCw,
  Trash2,
  Save,
  Upload,
  Download,
  Eye,
  EyeOff,
} from "lucide-react"

interface TaskTemplate {
  id: string;
  name: string;
  description: string;
  category: 'research' | 'analysis' | 'generation' | 'review' | 'coordination' | 'execution';
  requiredCapabilities: string[];
  requiredTools: string[];
  estimatedDuration: number;
  complexity: 'low' | 'medium' | 'high';
  dependencies?: string[];
  outputs: string[];
  parameters: Record<string, any>;
}

interface GeneratedTask {
  id: string;
  title: string;
  description: string;
  status: "pending" | "in-progress" | "completed" | "failed";
  priority: "low" | "medium" | "high" | "critical";
  assignedAgents: string[];
  progress: number;
  createdAt: string;
  estimatedCompletion?: string;
  metadata?: Record<string, any>;
}

interface GeneratedWorkflow {
  id: string;
  name: string;
  description: string;
  status: "active" | "paused" | "completed";
  steps: Array<{
    id: string;
    name: string;
    agentType: string;
    status: "pending" | "in-progress" | "completed";
    dependencies: string[];
  }>;
  progress: number;
}

interface DatabaseConnection {
  status: 'connected' | 'disconnected' | 'connecting';
  lastSync: string;
  recordCount: number;
  error?: string;
}

export default function DynamicTaskGeneratorPage() {
  const router = useRouter()
  const { isAuthenticated, isLoading, user, logout, forceResetAuth } = useAuthContext()
  const [tokenValid, setTokenValid] = useState<boolean | null>(null)
  const [activeTab, setActiveTab] = useState("generator")
  
  // Data states
  const [templates, setTemplates] = useState<TaskTemplate[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [generatedTasks, setGeneratedTasks] = useState<GeneratedTask[]>([])
  const [generatedWorkflows, setGeneratedWorkflows] = useState<GeneratedWorkflow[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  // Database connection state
  const [dbConnection, setDbConnection] = useState<DatabaseConnection>({
    status: 'disconnected',
    lastSync: '',
    recordCount: 0
  })
  
  // Form states
  const [agentName, setAgentName] = useState('')
  const [teamId, setTeamId] = useState('')
  const [objective, setObjective] = useState('')
  const [context, setContext] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedComplexity, setSelectedComplexity] = useState('')

  // Token validation effect
  useEffect(() => {
    const checkToken = () => {
      const accessToken = TokenUtils.getAccessToken()
      
      if (!accessToken) {
        console.log('🔐 No access token found in Dynamic Task Generator, redirecting to login')
        setTokenValid(false)
        return
      }

      const tokenInfo = TokenUtils.getTokenInfo(accessToken)
      console.log('🔐 Dynamic Task Generator token check:', tokenInfo)

      if (!tokenInfo.isValid) {
        console.log('🔐 Token is invalid or expired in Dynamic Task Generator, redirecting to login')
        setTokenValid(false)
        
        TokenUtils.clearTokens()
        logout()
        forceResetAuth()
        
        setTimeout(() => {
          router.push('/auth')
        }, 100)
        
        return
      }

      if (tokenInfo.isExpiringSoon) {
        console.log('🔐 Token is expiring soon in Dynamic Task Generator, attempting refresh...')
        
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
              console.log('🔐 Token refreshed successfully in Dynamic Task Generator')
              setTokenValid(true)
            } else {
              throw new Error('Token refresh failed')
            }
          })
          .catch(error => {
            console.error('🔐 Token refresh failed in Dynamic Task Generator:', error)
            setTokenValid(false)
            TokenUtils.clearTokens()
            logout()
            forceResetAuth()
            
            setTimeout(() => {
              router.push('/auth')
            }, 100)
          })
        } else {
          console.log('🔐 No refresh token available in Dynamic Task Generator, redirecting to login')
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

    checkToken()
    const interval = setInterval(checkToken, 30000)
    return () => clearInterval(interval)
  }, [router, logout, forceResetAuth])

  // Load data on mount
  useEffect(() => {
    if (tokenValid) {
      loadTemplates()
      loadCategories()
      checkDatabaseConnection()
    }
  }, [tokenValid])

  const loadTemplates = async () => {
    try {
      setLoading(true)
      const response = await fetch('http://localhost:8080/api/v2/dynamic-tasks/templates')
      const data = await response.json()
      
      if (data.success) {
        setTemplates(data.templates)
      } else {
        setError(data.error || 'Failed to load templates')
      }
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const loadCategories = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/v2/dynamic-tasks/templates/categories')
      const data = await response.json()
      
      if (data.success) {
        setCategories(data.categories)
      }
    } catch (err: any) {
      console.error('Failed to load categories:', err)
    }
  }

  const checkDatabaseConnection = async () => {
    try {
      setDbConnection(prev => ({ ...prev, status: 'connecting' }))
      
      const response = await fetch('http://localhost:8080/api/v2/dynamic-tasks/database/status')
      const data = await response.json()
      
      if (data.success) {
        setDbConnection({
          status: 'connected',
          lastSync: data.lastSync || new Date().toISOString(),
          recordCount: data.recordCount || 0
        })
      } else {
        setDbConnection({
          status: 'disconnected',
          lastSync: '',
          recordCount: 0,
          error: data.error
        })
      }
    } catch (err: any) {
      setDbConnection({
        status: 'disconnected',
        lastSync: '',
        recordCount: 0,
        error: err.message
      })
    }
  }

  const generateAgentTasks = async () => {
    if (!agentName.trim()) {
      setError('Please enter an agent name')
      return
    }

    try {
      setLoading(true)
      setError(null)

      const response = await fetch(`http://localhost:8080/api/v2/dynamic-tasks/agents/${encodeURIComponent(agentName)}/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          context: context ? JSON.parse(context) : {}
        }),
      })

      const data = await response.json()
      
      if (data.success) {
        setGeneratedTasks(data.tasks)
        // Save to database
        await saveTasksToDatabase(data.tasks)
      } else {
        setError(data.error || 'Failed to generate tasks')
      }
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const generateTeamTasks = async () => {
    if (!teamId.trim() || !objective.trim()) {
      setError('Please enter team ID and objective')
      return
    }

    try {
      setLoading(true)
      setError(null)

      const response = await fetch(`http://localhost:8080/api/v2/dynamic-tasks/teams/${encodeURIComponent(teamId)}/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          objective,
          context: context ? JSON.parse(context) : {}
        }),
      })

      const data = await response.json()
      
      if (data.success) {
        setGeneratedTasks(data.tasks)
        // Save to database
        await saveTasksToDatabase(data.tasks)
      } else {
        setError(data.error || 'Failed to generate team tasks')
      }
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const saveTasksToDatabase = async (tasks: GeneratedTask[]) => {
    try {
      const response = await fetch('http://localhost:8080/api/v2/dynamic-tasks/database/save', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ tasks }),
      })

      const data = await response.json()
      if (data.success) {
        console.log('✅ Tasks saved to database successfully')
        checkDatabaseConnection() // Refresh connection status
      } else {
        console.error('❌ Failed to save tasks to database:', data.error)
      }
    } catch (err: any) {
      console.error('❌ Error saving tasks to database:', err.message)
    }
  }

  const loadTasksFromDatabase = async () => {
    try {
      setLoading(true)
      const response = await fetch('http://localhost:8080/api/v2/dynamic-tasks/database/load')
      const data = await response.json()
      
      if (data.success) {
        setGeneratedTasks(data.tasks || [])
        setGeneratedWorkflows(data.workflows || [])
      } else {
        setError(data.error || 'Failed to load tasks from database')
      }
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const clearDatabase = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/v2/dynamic-tasks/database/clear', {
        method: 'DELETE',
      })

      const data = await response.json()
      if (data.success) {
        setGeneratedTasks([])
        setGeneratedWorkflows([])
        checkDatabaseConnection()
      } else {
        setError(data.error || 'Failed to clear database')
      }
    } catch (err: any) {
      setError(err.message)
    }
  }

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case 'high': return 'bg-red-600/40 text-white border-red-400/60'
      case 'medium': return 'bg-yellow-600/40 text-white border-yellow-400/60'
      case 'low': return 'bg-green-600/40 text-white border-green-400/60'
      default: return 'bg-gray-600/40 text-white border-gray-400/60'
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'research': return <Search className="w-4 h-4" />
      case 'analysis': return <BarChart3 className="w-4 h-4" />
      case 'generation': return <FileText className="w-4 h-4" />
      case 'review': return <Edit className="w-4 h-4" />
      case 'coordination': return <Users className="w-4 h-4" />
      case 'execution': return <Zap className="w-4 h-4" />
      default: return <Target className="w-4 h-4" />
    }
  }

  const getDbStatusColor = (status: string) => {
    switch (status) {
      case 'connected': return 'bg-green-600/40 text-white border-green-400/60'
      case 'connecting': return 'bg-yellow-600/40 text-white border-yellow-400/60'
      case 'disconnected': return 'bg-red-600/40 text-white border-red-400/60'
      default: return 'bg-gray-600/40 text-white border-gray-400/60'
    }
  }

  const filteredTemplates = templates.filter(template => {
    const categoryMatch = !selectedCategory || template.category === selectedCategory
    const complexityMatch = !selectedComplexity || template.complexity === selectedComplexity
    return categoryMatch && complexityMatch
  })

  // Show loading state while checking token
  if (isLoading || tokenValid === null) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center space-y-6">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl flex items-center justify-center border border-purple-500/30 shadow-lg shadow-purple-500/20 animate-pulse">
            <Zap className="w-6 h-6 text-purple-300" />
          </div>
          <p className="text-slate-300 font-medium tracking-wide">
            {tokenValid === null ? 'Validating authentication...' : 'Loading Dynamic Task Generator...'}
          </p>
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
            <Zap className="w-6 h-6 text-red-300" />
          </div>
          <div className="space-y-4">
            <h1 className="text-2xl font-bold text-white">Authentication Required</h1>
            <p className="text-slate-300 max-w-md mx-auto">
              Your session has expired. Please log in again to access the Dynamic Task Generator.
            </p>
            <button
              onClick={() => router.push('/auth')}
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-purple-500/25"
            >
              Go to Login
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header */}
      <header className="bg-slate-800/50 border-b border-slate-700/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 group">
              <VortexLogo size="lg" showSubtitle={true} className="group-hover:scale-105 transition-transform duration-300" />
              <div className="hidden sm:block">
                <p className="text-sm text-slate-300 font-medium tracking-wide">Dynamic Task Generator & Database Integration</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm">
                <div className={`w-2 h-2 rounded-full animate-pulse ${
                  dbConnection.status === 'connected' ? 'bg-green-400' :
                  dbConnection.status === 'connecting' ? 'bg-yellow-400' :
                  'bg-red-400'
                }`}></div>
                <span className="text-slate-300">
                  {dbConnection.status === 'connected' ? 'Database Connected' :
                   dbConnection.status === 'connecting' ? 'Connecting...' :
                   'Database Disconnected'}
                </span>
              </div>
              <div className="text-sm text-slate-400">
                {dbConnection.recordCount} records
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="space-y-8">
          {/* Enhanced Header */}
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl flex items-center justify-center border border-purple-500/30 shadow-lg shadow-purple-500/20">
                <Zap className="w-6 h-6 text-purple-300" />
              </div>
              <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-600 animate-pulse">
                Dynamic Task Generator
              </h1>
            </div>
            <p className="text-lg text-slate-300 font-medium max-w-3xl mx-auto">
              Generate agent tasks dynamically with real-time database integration
            </p>
            <div className="flex items-center justify-center gap-2">
              <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-purple-400 font-medium">Active</span>
              <span className="text-slate-400">•</span>
              <span className="text-sm text-slate-300">Templates: {templates.length}</span>
              <span className="text-slate-400">•</span>
              <span className="text-sm text-slate-300">Database: {dbConnection.recordCount} records</span>
            </div>
          </div>

          {error && (
            <Card className="bg-red-900/20 border-red-500/50">
              <CardContent className="pt-6">
                <div className="text-red-300">{error}</div>
              </CardContent>
            </Card>
          )}

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-5 bg-gradient-to-r from-slate-800/50 to-slate-900/50 border border-slate-700/50">
              <TabsTrigger value="generator" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500/30 data-[state=active]:to-pink-500/30">
                Generator
              </TabsTrigger>
              <TabsTrigger value="templates" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500/30 data-[state=active]:to-pink-500/30">
                Templates
              </TabsTrigger>
              <TabsTrigger value="database" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500/30 data-[state=active]:to-pink-500/30">
                Database
              </TabsTrigger>
              <TabsTrigger value="results" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500/30 data-[state=active]:to-pink-500/30">
                Results
              </TabsTrigger>
              <TabsTrigger value="workflows" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500/30 data-[state=active]:to-pink-500/30">
                Workflows
              </TabsTrigger>
            </TabsList>

            <TabsContent value="generator" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Agent Task Generation */}
                <Card className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50">
                  <CardHeader>
                    <CardTitle className="text-xl text-white flex items-center gap-2">
                      <Bot className="w-5 h-5 text-purple-400" />
                      Agent Task Generation
                    </CardTitle>
                    <CardDescription className="text-slate-300">
                      Generate tasks based on agent capabilities
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-sm text-slate-300 mb-2 block">Agent Name</label>
                      <Input
                        placeholder="e.g., report-drafter, research-specialist"
                        value={agentName}
                        onChange={(e) => setAgentName(e.target.value)}
                        className="bg-slate-800/50 border-slate-700 text-white"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-slate-300 mb-2 block">Context (JSON)</label>
                      <Textarea
                        placeholder='{"urgent": true, "deadline": "2024-01-20"}'
                        value={context}
                        onChange={(e) => setContext(e.target.value)}
                        className="bg-slate-800/50 border-slate-700 text-white"
                        rows={3}
                      />
                    </div>
                    <Button 
                      onClick={generateAgentTasks} 
                      disabled={loading || !agentName.trim()}
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                    >
                      {loading ? 'Generating...' : 'Generate Agent Tasks'}
                    </Button>
                  </CardContent>
                </Card>

                {/* Team Task Generation */}
                <Card className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50">
                  <CardHeader>
                    <CardTitle className="text-xl text-white flex items-center gap-2">
                      <Users className="w-5 h-5 text-purple-400" />
                      Team Task Generation
                    </CardTitle>
                    <CardDescription className="text-slate-300">
                      Generate coordinated tasks for teams
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-sm text-slate-300 mb-2 block">Team ID</label>
                      <Input
                        placeholder="e.g., quarterly_report_team, data_analysis_team"
                        value={teamId}
                        onChange={(e) => setTeamId(e.target.value)}
                        className="bg-slate-800/50 border-slate-700 text-white"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-slate-300 mb-2 block">Objective</label>
                      <Textarea
                        placeholder="Describe what the team should accomplish..."
                        value={objective}
                        onChange={(e) => setObjective(e.target.value)}
                        className="bg-slate-800/50 border-slate-700 text-white"
                        rows={2}
                      />
                    </div>
                    <Button 
                      onClick={generateTeamTasks} 
                      disabled={loading || !teamId.trim() || !objective.trim()}
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                    >
                      {loading ? 'Generating...' : 'Generate Team Tasks'}
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="templates" className="space-y-6">
              {/* Template Filters */}
              <Card className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50">
                <CardContent className="pt-6">
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <label className="text-sm text-slate-300 mb-2 block">Category</label>
                      <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                        <SelectTrigger className="bg-slate-800/50 border-slate-700 text-white">
                          <SelectValue placeholder="All categories" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="">All categories</SelectItem>
                          {categories.map(category => (
                            <SelectItem key={category} value={category}>
                              {category}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex-1">
                      <label className="text-sm text-slate-300 mb-2 block">Complexity</label>
                      <Select value={selectedComplexity} onValueChange={setSelectedComplexity}>
                        <SelectTrigger className="bg-slate-800/50 border-slate-700 text-white">
                          <SelectValue placeholder="All complexities" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="">All complexities</SelectItem>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-end">
                      <Button 
                        onClick={() => { setSelectedCategory(''); setSelectedComplexity(''); }}
                        variant="outline"
                        className="border-slate-600 text-slate-300"
                      >
                        Clear
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Template Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredTemplates.map((template) => (
                  <Card key={template.id} className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-purple-500/50 transition-all duration-300">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          {getCategoryIcon(template.category)}
                          <CardTitle className="text-lg text-white">{template.name}</CardTitle>
                        </div>
                        <Badge className={getComplexityColor(template.complexity)}>
                          {template.complexity}
                        </Badge>
                      </div>
                      <CardDescription className="text-slate-300 text-sm">
                        {template.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center gap-2 text-sm text-slate-400">
                        <Clock className="w-4 h-4" />
                        <span>{Math.round(template.estimatedDuration / 60)} min</span>
                        <span className="text-slate-600">•</span>
                        <span>{template.outputs.length} outputs</span>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="text-xs text-slate-400">Required Capabilities:</div>
                        <div className="flex flex-wrap gap-1">
                          {template.requiredCapabilities.slice(0, 3).map((capability) => (
                            <Badge key={capability} variant="outline" className="text-xs border-slate-600 text-slate-300">
                              {capability}
                            </Badge>
                          ))}
                          {template.requiredCapabilities.length > 3 && (
                            <Badge variant="outline" className="text-xs border-slate-600 text-slate-300">
                              +{template.requiredCapabilities.length - 3} more
                            </Badge>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="text-xs text-slate-400">Outputs:</div>
                        <div className="flex flex-wrap gap-1">
                          {template.outputs.slice(0, 2).map((output) => (
                            <Badge key={output} variant="outline" className="text-xs border-green-600/50 text-green-300">
                              {output}
                            </Badge>
                          ))}
                          {template.outputs.length > 2 && (
                            <Badge variant="outline" className="text-xs border-green-600/50 text-green-300">
                              +{template.outputs.length - 2} more
                            </Badge>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="database" className="space-y-6">
              {/* Database Status */}
              <Card className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-xl text-white flex items-center gap-2">
                    <Database className="w-5 h-5 text-purple-400" />
                    Database Connection
                  </CardTitle>
                  <CardDescription className="text-slate-300">
                    Real-time database integration status and management
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white mb-2">
                        <Badge className={getDbStatusColor(dbConnection.status)}>
                          {dbConnection.status.toUpperCase()}
                        </Badge>
                      </div>
                      <p className="text-sm text-slate-400">Connection Status</p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white mb-2">{dbConnection.recordCount}</div>
                      <p className="text-sm text-slate-400">Total Records</p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white mb-2">
                        {dbConnection.lastSync ? new Date(dbConnection.lastSync).toLocaleTimeString() : 'Never'}
                      </div>
                      <p className="text-sm text-slate-400">Last Sync</p>
                    </div>
                  </div>

                  {dbConnection.error && (
                    <div className="bg-red-900/20 border border-red-500/50 rounded-lg p-3">
                      <p className="text-red-300 text-sm">Error: {dbConnection.error}</p>
                    </div>
                  )}

                  <div className="flex gap-3">
                    <Button 
                      onClick={checkDatabaseConnection}
                      className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                    >
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Refresh Connection
                    </Button>
                    <Button 
                      onClick={loadTasksFromDatabase}
                      variant="outline"
                      className="border-purple-500/50 text-purple-300 hover:bg-purple-500/20"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Load from DB
                    </Button>
                    <Button 
                      onClick={clearDatabase}
                      variant="outline"
                      className="border-red-500/50 text-red-300 hover:bg-red-500/20"
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Clear Database
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Database Operations */}
              <Card className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-xl text-white flex items-center gap-2">
                    <Server className="w-5 h-5 text-purple-400" />
                    Database Operations
                  </CardTitle>
                  <CardDescription className="text-slate-300">
                    Manage your generated tasks and workflows in the database
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <h4 className="text-lg font-semibold text-white">Tasks</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-400">Generated Tasks:</span>
                          <span className="text-white">{generatedTasks.length}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-400">Completed:</span>
                          <span className="text-green-400">{generatedTasks.filter(t => t.status === 'completed').length}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-400">In Progress:</span>
                          <span className="text-yellow-400">{generatedTasks.filter(t => t.status === 'in-progress').length}</span>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <h4 className="text-lg font-semibold text-white">Workflows</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-400">Active Workflows:</span>
                          <span className="text-white">{generatedWorkflows.length}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-400">Completed:</span>
                          <span className="text-green-400">{generatedWorkflows.filter(w => w.status === 'completed').length}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-400">Paused:</span>
                          <span className="text-yellow-400">{generatedWorkflows.filter(w => w.status === 'paused').length}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="results" className="space-y-6">
              <div className="space-y-4">
                {generatedTasks.length > 0 ? (
                  generatedTasks.map((task) => (
                    <Card key={task.id} className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-lg text-white">{task.title}</CardTitle>
                            <CardDescription className="text-slate-300 mt-1">{task.description}</CardDescription>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className="bg-purple-600/40 text-white border-purple-400/60">
                              {task.priority}
                            </Badge>
                            <Badge className="bg-slate-600/40 text-white border-slate-400/60">
                              {task.status}
                            </Badge>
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
                          <div className="text-slate-400">
                            Assigned: {task.assignedAgents.length} agents
                          </div>
                          <div className="text-slate-400">
                            Created: {new Date(task.createdAt).toLocaleDateString()}
                          </div>
                        </div>

                        {task.metadata && (
                          <div className="space-y-2">
                            <div className="text-xs text-slate-400">Metadata:</div>
                            <div className="bg-slate-900/50 p-3 rounded text-xs text-slate-300">
                              <pre>{JSON.stringify(task.metadata, null, 2)}</pre>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <Card className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50">
                    <CardContent className="pt-6">
                      <div className="text-center py-12">
                        <Target className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                        <p className="text-slate-400">No tasks generated yet. Use the Generator tab to create tasks.</p>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>

            <TabsContent value="workflows" className="space-y-6">
              <div className="space-y-4">
                {generatedWorkflows.length > 0 ? (
                  generatedWorkflows.map((workflow) => (
                    <Card key={workflow.id} className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-lg text-white flex items-center gap-2">
                              <GitBranch className="w-5 h-5 text-purple-400" />
                              {workflow.name}
                            </CardTitle>
                            <CardDescription className="text-slate-300 mt-1">{workflow.description}</CardDescription>
                          </div>
                          <Badge className="bg-purple-600/40 text-white border-purple-400/60">
                            {workflow.status}
                          </Badge>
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
                              <Badge className="bg-slate-600/40 text-white border-slate-400/60 ml-auto">
                                {step.status}
                              </Badge>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <Card className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50">
                    <CardContent className="pt-6">
                      <div className="text-center py-12">
                        <GitBranch className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                        <p className="text-slate-400">No workflows generated yet. Use the Generator tab to create workflows.</p>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
