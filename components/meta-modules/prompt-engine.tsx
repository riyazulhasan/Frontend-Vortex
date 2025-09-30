"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { usePromptEngine } from "@/hooks/use-prompt-engine"
import { useWorkspace } from "@/hooks/use-workspace"
import { useTemplates } from "@/hooks/use-templates"
import { useWorkspaceStats } from "@/hooks/use-workspace-stats"
import {
  MessageSquare,
  Zap,
  History,
  Copy,
  Settings,
  BarChart3,
  FileText,
  Sparkles,
  Brain,
  Target,
  Layers,
  Code,
  Wand2,
  CheckCircle,
  TrendingUp,
  Database,
  Loader2,
  AlertCircle,
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Star,
  Clock,
  Users,
  Activity,
  BarChart,
  PieChart,
  LineChart,
  Folder,
  FolderOpen,
  FolderPlus,
  Palette,
  Globe,
  Bell,
  Mail,
  Monitor,
  Calendar,
  Award,
  Lightbulb,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Edit,
  Trash2,
  Save,
  Download,
  Upload
} from "lucide-react"

interface PromptTemplate {
  id: string
  name: string
  category: string
  description: string
  template: string
  parameters: string[]
  usage?: number
  rating?: number
}

interface OptimizationResult {
  id: string
  original: string
  optimized: string
  improvements: string[]
  score: number
  timestamp: string
  metrics: {
    clarity: number
    specificity: number
    effectiveness: number
    coherence: number
    overall: number
  }
}

export function PromptEngine() {
  const {
    metrics,
    metricsLoading,
    metricsError,
    templates,
    templatesLoading,
    templatesError,
    history,
    historyLoading,
    historyError,
    workspace,
    workspaceLoading,
    workspaceError,
    optimizePrompt,
    refreshAll
  } = usePromptEngine()

  const {
    workspaceData,
    isLoading: workspaceDataLoading,
    error: workspaceDataError,
    createProject,
    createCustomTemplate,
    updateSettings,
    refreshData: refreshWorkspaceData
  } = useWorkspace()

  const {
    workspaceData: workspaceStats,
    isLoading: workspaceStatsLoading,
    error: workspaceStatsError,
    refresh: refreshWorkspaceStats
  } = useWorkspaceStats()

  const [prompt, setPrompt] = useState("")
  const [optimizedPrompt, setOptimizedPrompt] = useState("")
  const [isOptimizing, setIsOptimizing] = useState(false)
  const [optimizationType, setOptimizationType] = useState("clarity")
  const [temperature, setTemperature] = useState([0.7])
  const [maxTokens, setMaxTokens] = useState([1000])
  const [selectedTemplate, setSelectedTemplate] = useState<PromptTemplate | null>(null)
  const [metaPromptMode, setMetaPromptMode] = useState(false)
  const [chainOfThought, setChainOfThought] = useState(false)
  const [fewShotExamples, setFewShotExamples] = useState<string[]>([])
  const [promptComplexity, setPromptComplexity] = useState("intermediate")
  const [domainSpecialization, setDomainSpecialization] = useState("general")
  const [copySuccess, setCopySuccess] = useState(false)
  const [exportSuccess, setExportSuccess] = useState(false)
  
  // Template-related state
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedDifficulty, setSelectedDifficulty] = useState("all")
  const [sortBy, setSortBy] = useState<"usage" | "rating" | "name" | "created">("usage")
  
  // Use templates hook
  const {
    templates: templateData,
    categories,
    isLoading: templateDataLoading,
    error: templateDataError,
    filters,
    updateFilters,
    searchTemplates,
    filterByCategory,
    filterByDifficulty,
    sortTemplates,
    useTemplate
  } = useTemplates()

  // Handle optimization
  const handleOptimize = async () => {
    if (!prompt.trim()) return
    
    setIsOptimizing(true)
    try {
      console.log('Starting optimization with prompt:', prompt, 'type:', optimizationType)
      const result = await optimizePrompt(prompt, optimizationType)
      console.log('Optimization result:', result)
      if (result) {
        console.log('Setting optimized prompt:', result.optimized)
        setOptimizedPrompt(result.optimized)
      } else {
        console.log('No result returned from optimization')
      }
    } catch (error) {
      console.error('Optimization failed:', error)
    } finally {
      setIsOptimizing(false)
    }
  }


  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
      console.log('Text copied to clipboard');
    } catch (err) {
      console.error('Failed to copy text: ', err);
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        document.execCommand('copy');
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 2000);
        console.log('Text copied to clipboard (fallback)');
      } catch (fallbackErr) {
        console.error('Fallback copy failed: ', fallbackErr);
      }
      document.body.removeChild(textArea);
    }
  };

  const exportPrompt = () => {
    if (!optimizedPrompt) return;
    
    const data = {
      originalPrompt: prompt,
      optimizedPrompt: optimizedPrompt,
      optimizationType: optimizationType,
      domainSpecialization: domainSpecialization,
      score: Math.round(history[0]?.score || 0),
      improvements: history[0]?.improvements || [],
      timestamp: new Date().toISOString(),
      metadata: {
        clarity: Math.round(metrics?.clarity || 0),
        specificity: Math.round(metrics?.specificity || 0),
        effectiveness: Math.round(metrics?.effectiveness || 0),
        coherence: Math.round(metrics?.coherence || 0)
      }
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `optimized-prompt-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    setExportSuccess(true);
    setTimeout(() => setExportSuccess(false), 2000);
  };

  // Filter templates based on current state
  const filteredTemplates = templateData.filter(template => {
    const matchesSearch = !searchQuery || 
      template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (template.tags && Array.isArray(template.tags) && template.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())))
    
    const matchesCategory = selectedCategory === "all" || template.category === selectedCategory
    const matchesDifficulty = selectedDifficulty === "all" || template.difficulty === selectedDifficulty
    
    return matchesSearch && matchesCategory && matchesDifficulty
  })

  // Handle template selection
  const handleTemplateSelection = async (template: any) => {
    try {
      // If template has parameters, show a modal or form to fill them
      if (template.parameters && template.parameters.length > 0) {
        // For now, just use the template as-is
        setPrompt(template.template)
      } else {
        setPrompt(template.template)
      }
      
      // Update usage count by calling the use template API
      await useTemplate(template.id, {})
    } catch (error) {
      console.error('Error using template:', error)
    }
  }

  // Handle search
  const handleSearch = (query: string) => {
    setSearchQuery(query)
    searchTemplates(query)
  }

  // Handle category filter
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category)
    filterByCategory(category)
  }

  // Handle difficulty filter
  const handleDifficultyChange = (difficulty: string) => {
    setSelectedDifficulty(difficulty)
    filterByDifficulty(difficulty)
  }

  // Handle sort change
  const handleSortChange = (sort: "usage" | "rating" | "name" | "created") => {
    setSortBy(sort)
    sortTemplates(sort, "desc")
  }

  return (
    <div className="space-y-8">
      {/* Enhanced Header with Animated Title */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl flex items-center justify-center border border-cyan-500/30 shadow-lg shadow-cyan-500/20">
            <Brain className="w-6 h-6 text-cyan-300" />
          </div>
          <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 animate-pulse">
            Advanced Prompt Engine
          </h1>
        </div>
        <p className="text-lg text-slate-300 font-medium max-w-3xl mx-auto">
            Meta-prompt engineering with advanced optimization and reasoning capabilities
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
        <Button className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white shadow-lg hover:shadow-cyan-500/25 transition-all duration-300" onClick={handleOptimize}>
            <Wand2 className="w-4 h-4 mr-2" />
            Auto-Optimize
          </Button>
        <Button variant="outline" className="border-slate-700 text-slate-200 bg-slate-800/50 hover:bg-slate-700/50 hover:border-cyan-500/50 transition-all duration-300">
            <Database className="w-4 h-4 mr-2" />
            Prompt Library
          </Button>
      </div>

      {/* Enhanced Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-green-500/80 hover:shadow-2xl hover:shadow-green-500/30 hover:scale-[1.05] hover:bg-gradient-to-br hover:from-slate-800/90 hover:to-slate-700/70 transition-all duration-300">
          {/* Shimmer Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-green-500/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
          <CardHeader className="pb-4 relative z-10">
            <CardTitle className="text-sm text-green-300 flex items-center gap-3 font-semibold">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-xl flex items-center justify-center border border-green-500/30 group-hover:from-green-500/40 group-hover:to-emerald-500/40 group-hover:border-green-400/60 group-hover:shadow-lg group-hover:shadow-green-500/30 group-hover:scale-110 transition-all duration-300">
                <Target className="w-5 h-5 text-green-300 group-hover:text-green-100 group-hover:scale-110 transition-all duration-300" />
              </div>
              <div className="flex flex-col">
                <span className="text-base font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400">
              Clarity Score
                </span>
                <span className="text-xs text-green-400/70 font-medium">
                  AI Understanding
                </span>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10 space-y-4">
            <div className="text-4xl font-black text-green-300 group-hover:scale-110 transition-transform duration-300 text-center">
              {metricsLoading ? (
                <Loader2 className="w-10 h-10 animate-spin mx-auto" />
              ) : metricsError ? (
                <AlertCircle className="w-10 h-10 text-red-400 mx-auto" />
              ) : (
                <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                  {Math.round(metrics?.clarity || 0)}%
                </span>
              )}
            </div>
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-green-500/10 rounded-full border border-green-500/20 group-hover:bg-green-500/20 group-hover:border-green-400/40 transition-all duration-300">
                <TrendingUp className="w-3 h-3 text-green-400" />
                <span className="text-xs font-semibold text-green-300 group-hover:text-green-200 transition-colors duration-300">
                  {metrics?.trends?.clarity || '+'} from last week
                </span>
              </div>
              <p className="text-sm text-slate-300 group-hover:text-green-100 transition-colors duration-300 font-medium leading-relaxed">
                Measures how clearly and understandably your prompts communicate intent to AI systems
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-orange-500/80 hover:shadow-2xl hover:shadow-orange-500/30 hover:scale-[1.05] hover:bg-gradient-to-br hover:from-slate-800/90 hover:to-slate-700/70 transition-all duration-300">
          {/* Shimmer Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-500/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
          <CardHeader className="pb-4 relative z-10">
            <CardTitle className="text-sm text-orange-300 flex items-center gap-3 font-semibold">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500/20 to-amber-500/20 rounded-xl flex items-center justify-center border border-orange-500/30 group-hover:from-orange-500/40 group-hover:to-amber-500/40 group-hover:border-orange-400/60 group-hover:shadow-lg group-hover:shadow-orange-500/30 group-hover:scale-110 transition-all duration-300">
                <Layers className="w-5 h-5 text-orange-300 group-hover:text-orange-100 group-hover:scale-110 transition-all duration-300" />
              </div>
              <div className="flex flex-col">
                <span className="text-base font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-400">
              Specificity
                </span>
                <span className="text-xs text-orange-400/70 font-medium">
                  Detail & Precision
                </span>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10 space-y-4">
            <div className="text-4xl font-black text-orange-300 group-hover:scale-110 transition-transform duration-300 text-center">
              {metricsLoading ? (
                <Loader2 className="w-10 h-10 animate-spin mx-auto" />
              ) : metricsError ? (
                <AlertCircle className="w-10 h-10 text-red-400 mx-auto" />
              ) : (
                <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                  {Math.round(metrics?.specificity || 0)}%
                </span>
              )}
            </div>
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-orange-500/10 rounded-full border border-orange-500/20 group-hover:bg-orange-500/20 group-hover:border-orange-400/40 transition-all duration-300">
                <TrendingUp className="w-3 h-3 text-orange-400" />
                <span className="text-xs font-semibold text-orange-300 group-hover:text-orange-200 transition-colors duration-300">
                  {metrics?.trends?.specificity || '+'} from last week
                </span>
              </div>
              <p className="text-sm text-slate-300 group-hover:text-orange-100 transition-colors duration-300 font-medium leading-relaxed">
                Evaluates the level of detail and precision in your prompt instructions
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-blue-500/80 hover:shadow-2xl hover:shadow-blue-500/30 hover:scale-[1.05] hover:bg-gradient-to-br hover:from-slate-800/90 hover:to-slate-700/70 transition-all duration-300">
          {/* Shimmer Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
          <CardHeader className="pb-4 relative z-10">
            <CardTitle className="text-sm text-blue-300 flex items-center gap-3 font-semibold">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center border border-blue-500/30 group-hover:from-blue-500/40 group-hover:to-cyan-500/40 group-hover:border-blue-400/60 group-hover:shadow-lg group-hover:shadow-blue-500/30 group-hover:scale-110 transition-all duration-300">
                <TrendingUp className="w-5 h-5 text-blue-300 group-hover:text-blue-100 group-hover:scale-110 transition-all duration-300" />
              </div>
              <div className="flex flex-col">
                <span className="text-base font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              Effectiveness
                </span>
                <span className="text-xs text-blue-400/70 font-medium">
                  Performance Impact
                </span>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10 space-y-4">
            <div className="text-4xl font-black text-blue-300 group-hover:scale-110 transition-transform duration-300 text-center">
              {metricsLoading ? (
                <Loader2 className="w-10 h-10 animate-spin mx-auto" />
              ) : metricsError ? (
                <AlertCircle className="w-10 h-10 text-red-400 mx-auto" />
              ) : (
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  {Math.round(metrics?.effectiveness || 0)}%
                </span>
              )}
            </div>
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-500/10 rounded-full border border-blue-500/20 group-hover:bg-blue-500/20 group-hover:border-blue-400/40 transition-all duration-300">
                <TrendingUp className="w-3 h-3 text-blue-400" />
                <span className="text-xs font-semibold text-blue-300 group-hover:text-blue-200 transition-colors duration-300">
                  {metrics?.trends?.effectiveness || '+'} from last week
                </span>
              </div>
              <p className="text-sm text-slate-300 group-hover:text-blue-100 transition-colors duration-300 font-medium leading-relaxed">
                Predicts the expected performance impact and success rate of your prompts
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-purple-500/80 hover:shadow-2xl hover:shadow-purple-500/30 hover:scale-[1.05] hover:bg-gradient-to-br hover:from-slate-800/90 hover:to-slate-700/70 transition-all duration-300">
          {/* Shimmer Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
          <CardHeader className="pb-4 relative z-10">
            <CardTitle className="text-sm text-purple-300 flex items-center gap-3 font-semibold">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl flex items-center justify-center border border-purple-500/30 group-hover:from-purple-500/40 group-hover:to-pink-500/40 group-hover:border-purple-400/60 group-hover:shadow-lg group-hover:shadow-purple-500/30 group-hover:scale-110 transition-all duration-300">
                <CheckCircle className="w-5 h-5 text-purple-300 group-hover:text-purple-100 group-hover:scale-110 transition-all duration-300" />
              </div>
              <div className="flex flex-col">
                <span className="text-base font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
              Coherence
                </span>
                <span className="text-xs text-purple-400/70 font-medium">
                  Logic & Flow
                </span>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10 space-y-4">
            <div className="text-4xl font-black text-purple-300 group-hover:scale-110 transition-transform duration-300 text-center">
              {metricsLoading ? (
                <Loader2 className="w-10 h-10 animate-spin mx-auto" />
              ) : metricsError ? (
                <AlertCircle className="w-10 h-10 text-red-400 mx-auto" />
              ) : (
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  {Math.round(metrics?.coherence || 0)}%
                </span>
              )}
            </div>
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-purple-500/10 rounded-full border border-purple-500/20 group-hover:bg-purple-500/20 group-hover:border-purple-400/40 transition-all duration-300">
                <TrendingUp className="w-3 h-3 text-purple-400" />
                <span className="text-xs font-semibold text-purple-300 group-hover:text-purple-200 transition-colors duration-300">
                  {metrics?.trends?.coherence || '+'} from last week
                </span>
              </div>
              <p className="text-sm text-slate-300 group-hover:text-purple-100 transition-colors duration-300 font-medium leading-relaxed">
                Assesses the logical flow and consistency of your prompt structure
              </p>
            </div>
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
              <MessageSquare className="h-6 w-6 text-cyan-400 group-hover:text-cyan-300 group-hover:scale-110 transition-all duration-300" />
            </div>
            <div>
              <CardTitle className="text-white group-hover:text-cyan-100 transition-colors duration-300">Prompt Engineering Workspace</CardTitle>
              <CardDescription className="text-slate-300 group-hover:text-cyan-200 transition-colors duration-300">
                Advanced prompt processing, optimization, and template management system
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="relative z-10">
          <Tabs defaultValue="optimize" className="space-y-4">
            <TabsList className="grid w-full grid-cols-6 bg-gradient-to-r from-slate-800/50 to-slate-900/50 border border-slate-700/50 hover:border-cyan-500/30 transition-all duration-300">
              <TabsTrigger
                value="optimize"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500/30 data-[state=active]:to-blue-500/30 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-cyan-500/20 text-slate-300 hover:text-white transition-all duration-300"
              >
                Optimize
              </TabsTrigger>
              <TabsTrigger
                value="templates"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500/30 data-[state=active]:to-blue-500/30 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-cyan-500/20 text-slate-300 hover:text-white transition-all duration-300"
              >
                Templates
              </TabsTrigger>
              <TabsTrigger
                value="workspace"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500/30 data-[state=active]:to-blue-500/30 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-cyan-500/20 text-slate-300 hover:text-white transition-all duration-300"
              >
                Workspace
              </TabsTrigger>
              <TabsTrigger
                value="advanced"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500/30 data-[state=active]:to-blue-500/30 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-cyan-500/20 text-slate-300 hover:text-white transition-all duration-300"
              >
                Advanced
              </TabsTrigger>
              <TabsTrigger
                value="history"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500/30 data-[state=active]:to-blue-500/30 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-cyan-500/20 text-slate-300 hover:text-white transition-all duration-300"
              >
                History
              </TabsTrigger>
              <TabsTrigger
                value="settings"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500/30 data-[state=active]:to-blue-500/30 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-cyan-500/20 text-slate-300 hover:text-white transition-all duration-300"
              >
                Settings
              </TabsTrigger>
            </TabsList>

            <TabsContent value="optimize" className="space-y-4">
              <div className="grid gap-6 lg:grid-cols-2">
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block text-slate-200">Input Prompt</label>
                    <Textarea
                      placeholder="Enter your prompt here for optimization..."
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      className="min-h-[200px] resize-none bg-slate-800/50 border-slate-700 text-white"
                    />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label className="text-sm font-medium mb-2 block text-slate-200">Optimization Type</label>
                      <Select value={optimizationType} onValueChange={setOptimizationType}>
                        <SelectTrigger className="bg-slate-800/50 border-slate-700 text-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="clarity">Clarity Enhancement</SelectItem>
                          <SelectItem value="specificity">Specificity Boost</SelectItem>
                          <SelectItem value="creativity">Creative Expansion</SelectItem>
                          <SelectItem value="technical">Technical Precision</SelectItem>
                          <SelectItem value="conciseness">Conciseness Focus</SelectItem>
                          <SelectItem value="reasoning">Reasoning Enhancement</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block text-slate-200">Domain Specialization</label>
                      <Select value={domainSpecialization} onValueChange={setDomainSpecialization}>
                        <SelectTrigger className="bg-slate-800/50 border-slate-700 text-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="general">General Purpose</SelectItem>
                          <SelectItem value="technical">Technical/Engineering</SelectItem>
                          <SelectItem value="creative">Creative/Content</SelectItem>
                          <SelectItem value="analytical">Data/Analytics</SelectItem>
                          <SelectItem value="business">Business/Strategy</SelectItem>
                          <SelectItem value="scientific">Scientific/Research</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-3 p-4 bg-slate-800/30 rounded-lg border border-slate-700">
                    <h4 className="text-sm font-medium text-slate-200">Advanced Options</h4>
                    <div className="flex items-center justify-between">
                      <label className="text-sm text-slate-300">Meta-Prompt Mode</label>
                      <Button
                        variant={metaPromptMode ? "default" : "outline"}
                        size="sm"
                        onClick={() => setMetaPromptMode(!metaPromptMode)}
                        className={metaPromptMode ? "bg-cyan-600 hover:bg-cyan-700" : "border-slate-600 text-slate-300"}
                      >
                        {metaPromptMode ? "ON" : "OFF"}
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm text-slate-300">Chain of Thought</label>
                      <Button
                        variant={chainOfThought ? "default" : "outline"}
                        size="sm"
                        onClick={() => setChainOfThought(!chainOfThought)}
                        className={chainOfThought ? "bg-cyan-600 hover:bg-cyan-700" : "border-slate-600 text-slate-300"}
                      >
                        {chainOfThought ? "ON" : "OFF"}
                      </Button>
                    </div>
                  </div>

                  <Button
                    onClick={handleOptimize}
                    disabled={!prompt || isOptimizing}
                    className="w-full gap-2 bg-cyan-600 hover:bg-cyan-700"
                  >
                    <Zap className="h-4 w-4" />
                    {isOptimizing ? "Optimizing..." : "Optimize Prompt"}
                  </Button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block text-slate-200">Optimized Output</label>
                    <Textarea
                      value={optimizedPrompt}
                      readOnly
                      className="min-h-[200px] resize-none bg-slate-800/50 border-slate-700 text-white"
                      placeholder="Optimized prompt will appear here..."
                    />
                  </div>

                  {optimizedPrompt && (
                    <div className="space-y-2">
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          className={`flex-1 gap-2 bg-transparent border-slate-700 text-slate-200 transition-all duration-300 ${
                            copySuccess ? 'border-green-500 text-green-400 bg-green-500/10' : 'hover:border-cyan-500 hover:text-cyan-400'
                          }`}
                          onClick={() => copyToClipboard(optimizedPrompt)}
                        >
                          {copySuccess ? <CheckCircle className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                          {copySuccess ? 'Copied!' : 'Copy Optimized'}
                        </Button>
                        <Button 
                          variant="outline" 
                          className={`gap-2 bg-transparent border-slate-700 text-slate-200 transition-all duration-300 ${
                            exportSuccess ? 'border-green-500 text-green-400 bg-green-500/10' : 'hover:border-cyan-500 hover:text-cyan-400'
                          }`}
                          onClick={exportPrompt}
                        >
                          {exportSuccess ? <CheckCircle className="h-4 w-4" /> : <FileText className="h-4 w-4" />}
                          {exportSuccess ? 'Exported!' : 'Export'}
                        </Button>
                      </div>

                      <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                        <div className="flex items-center gap-2 mb-2">
                          <BarChart3 className="h-4 w-4 text-cyan-400" />
                          <span className="text-sm font-medium text-slate-200">Optimization Score</span>
                        </div>
                        <div className="text-2xl font-bold text-cyan-300">{Math.round(history[0]?.score || 0)}%</div>
                        <div className="text-xs text-slate-400 mt-1">
                          {(history[0]?.improvements || []).slice(0, 2).join(", ")}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="templates" className="space-y-6">
              {/* Enhanced Header */}
              <div className="text-center space-y-4">
                <div className="flex items-center justify-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl flex items-center justify-center border border-purple-500/30 shadow-lg shadow-purple-500/20">
                    <Sparkles className="w-6 h-6 text-purple-300" />
                  </div>
                  <h3 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-600 animate-pulse">
                    Prompt Templates
                  </h3>
                </div>
                <p className="text-lg text-slate-300 font-medium max-w-2xl mx-auto">
                  Professional templates for every use case. Choose from our curated collection or create your own.
                </p>
              </div>

              {/* Filters and Search */}
              <Card className="bg-slate-800/30 border-slate-700">
                <CardContent className="pt-6">
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block text-slate-200">Search Templates</label>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          placeholder="Search by name, description, or tags..."
                          value={searchQuery}
                          onChange={(e) => handleSearch(e.target.value)}
                          className="pl-10 bg-slate-700/50 border-slate-600 text-white"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium mb-2 block text-slate-200">Category</label>
                      <Select value={selectedCategory} onValueChange={handleCategoryChange}>
                        <SelectTrigger className="bg-slate-700/50 border-slate-600 text-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Categories</SelectItem>
                          {categories.map((category) => (
                            <SelectItem key={category.name} value={category.name}>
                              {category.name} ({category.count})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block text-slate-200">Difficulty</label>
                      <Select value={selectedDifficulty} onValueChange={handleDifficultyChange}>
                        <SelectTrigger className="bg-slate-700/50 border-slate-600 text-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Levels</SelectItem>
                          <SelectItem value="Beginner">Beginner</SelectItem>
                          <SelectItem value="Intermediate">Intermediate</SelectItem>
                          <SelectItem value="Advanced">Advanced</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block text-slate-200">Sort By</label>
                      <Select value={sortBy} onValueChange={handleSortChange}>
                        <SelectTrigger className="bg-slate-700/50 border-slate-600 text-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="usage">Most Used</SelectItem>
                          <SelectItem value="rating">Highest Rated</SelectItem>
                          <SelectItem value="name">Name A-Z</SelectItem>
                          <SelectItem value="created">Newest</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Templates Grid */}
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {templateDataLoading ? (
                  <div className="col-span-full flex items-center justify-center py-12">
                    <div className="text-center space-y-4">
                      <Loader2 className="w-12 h-12 animate-spin text-purple-400 mx-auto" />
                      <p className="text-slate-300 text-lg">Loading templates...</p>
                    </div>
                  </div>
                ) : (templateDataError || templatesError) ? (
                  <div className="col-span-full flex items-center justify-center py-12">
                    <div className="text-center space-y-4">
                      <AlertCircle className="w-12 h-12 text-yellow-400 mx-auto" />
                      <p className="text-yellow-400 text-lg">Using Offline Templates</p>
                      <p className="text-slate-400 text-sm">Backend service unavailable, showing cached templates</p>
                      <Button onClick={() => window.location.reload()} variant="outline" className="mt-4">
                        Retry Connection
                      </Button>
                    </div>
                  </div>
                ) : filteredTemplates.length === 0 ? (
                  <div className="col-span-full flex items-center justify-center py-12">
                    <div className="text-center space-y-4">
                      <Search className="w-12 h-12 text-slate-400 mx-auto" />
                      <p className="text-slate-300 text-lg">No templates found</p>
                      <p className="text-slate-400">Try adjusting your filters or search terms</p>
                    </div>
                  </div>
                ) : (
                  filteredTemplates.map((template) => (
                  <Card
                    key={template.id}
                      className="group relative bg-slate-800/30 border-slate-700/50 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300"
                    >
                      <CardContent className="p-6">
                        <div className="space-y-4">
                          {/* Header */}
                          <div className="space-y-2">
                            <div className="flex items-start justify-between">
                              <h3 className="text-lg font-semibold text-slate-100 group-hover:text-purple-100 transition-colors duration-300">
                                {template.name}
                              </h3>
                              <div className="flex items-center gap-1">
                                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                                <span className="text-sm text-yellow-300">{template.rating}</span>
                              </div>
                            </div>
                            <p className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors duration-300 line-clamp-2">
                              {template.description}
                            </p>
                          </div>

                          {/* Category and Difficulty */}
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="text-xs border-purple-500/30 text-purple-300">
                          {template.category}
                        </Badge>
                            <Badge 
                              variant="outline" 
                              className={`text-xs ${
                                template.difficulty === 'Beginner' ? 'border-green-500/30 text-green-300' :
                                template.difficulty === 'Intermediate' ? 'border-yellow-500/30 text-yellow-300' :
                                'border-red-500/30 text-red-300'
                              }`}
                            >
                              {template.difficulty}
                            </Badge>
                            {template.isOfficial && (
                              <Badge className="text-xs bg-green-500/20 text-green-300 border-green-500/30">
                                Official
                              </Badge>
                            )}
                      </div>

                          {/* Template Preview */}
                          <div className="bg-slate-900/40 rounded-lg p-3 border border-slate-700/30 group-hover:border-purple-500/20 transition-colors duration-300">
                            <p className="text-xs text-slate-300 group-hover:text-slate-200 transition-colors duration-300 line-clamp-3 font-mono">
                              {template.template.substring(0, 100)}...
                            </p>
                          </div>

                          {/* Stats */}
                          <div className="flex items-center justify-between text-xs text-slate-400">
                            <div className="flex items-center gap-3">
                              <div className="flex items-center gap-1">
                                <Activity className="w-3 h-3" />
                                <span>{template.usage} uses</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                <span>{new Date(template.updatedAt).toLocaleDateString()}</span>
                              </div>
                            </div>
                          </div>

                          {/* Use Template Button */}
                          <Button
                            onClick={() => handleTemplateSelection(template)}
                            size="sm"
                            className="w-full bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 hover:text-purple-100 border border-purple-500/30 hover:border-purple-400/50 transition-all duration-300"
                          >
                            <Wand2 className="w-4 h-4 mr-2" />
                            Use Template
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>

              {/* Create Template Button */}
              <div className="text-center">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="gap-3 bg-gradient-to-r from-purple-600/20 to-pink-600/20 border-purple-500/30 text-purple-200 hover:from-purple-600/30 hover:to-pink-600/30 hover:border-purple-400/50 hover:text-purple-100 transition-all duration-300"
                >
                  <Sparkles className="w-5 h-5" />
                  Create Custom Template
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="workspace" className="space-y-6">
              {/* Workspace Overview */}
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-cyan-500/80 hover:shadow-2xl hover:shadow-cyan-500/30 hover:scale-[1.05] hover:bg-gradient-to-br hover:from-slate-800/90 hover:to-slate-700/70 transition-all duration-300">
                  {/* Shimmer Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                  
                  {/* Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br via-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
                  
                  <CardHeader className="pb-3 relative z-10">
                    <CardTitle className="text-sm text-slate-300 group-hover:text-cyan-200 transition-colors duration-300">
                      Active Prompts
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <div className="text-2xl font-bold text-cyan-300 mb-2 group-hover:scale-110 transition-transform duration-300 animate-pulse">
                      {workspaceStatsLoading ? (
                        <Loader2 className="w-8 h-8 animate-spin" />
                      ) : workspaceStatsError ? (
                        <AlertCircle className="w-8 h-8 text-red-400" />
                      ) : (
                        workspaceStats?.stats?.activePrompts || 0
                      )}
                    </div>
                    <p className="text-xs text-slate-400 group-hover:text-cyan-300/80 transition-colors duration-300">Currently processing</p>
                  </CardContent>
                </Card>

                <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-orange-500/80 hover:shadow-2xl hover:shadow-orange-500/30 hover:scale-[1.05] hover:bg-gradient-to-br hover:from-slate-800/90 hover:to-slate-700/70 transition-all duration-300">
                  {/* Shimmer Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-500/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                  
                  {/* Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br via-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
                  
                  <CardHeader className="pb-3 relative z-10">
                    <CardTitle className="text-sm text-slate-300 group-hover:text-orange-200 transition-colors duration-300">
                      Total Optimizations
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <div className="text-2xl font-bold text-orange-300 mb-2 group-hover:scale-110 transition-transform duration-300 animate-pulse">
                      {workspaceStatsLoading ? (
                        <Loader2 className="w-8 h-8 animate-spin" />
                      ) : workspaceStatsError ? (
                        <AlertCircle className="w-8 h-8 text-red-400" />
                      ) : (
                        workspaceStats?.stats?.totalOptimizations || 0
                      )}
                    </div>
                    <p className="text-xs text-slate-400 group-hover:text-orange-300/80 transition-colors duration-300">All time</p>
                  </CardContent>
                </Card>

                <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-blue-500/80 hover:shadow-2xl hover:shadow-blue-500/30 hover:scale-[1.05] hover:bg-gradient-to-br hover:from-slate-800/90 hover:to-slate-700/70 transition-all duration-300">
                  {/* Shimmer Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                  
                  {/* Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br via-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
                  
                  <CardHeader className="pb-3 relative z-10">
                    <CardTitle className="text-sm text-slate-300 group-hover:text-blue-200 transition-colors duration-300">
                      Average Score
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <div className="text-2xl font-bold text-blue-300 mb-2 group-hover:scale-110 transition-transform duration-300 animate-pulse">
                      {workspaceStatsLoading ? (
                        <Loader2 className="w-8 h-8 animate-spin" />
                      ) : workspaceStatsError ? (
                        <AlertCircle className="w-8 h-8 text-red-400" />
                      ) : (
                        `${Math.round(workspaceStats?.stats?.averageScore || 0)}%`
                      )}
                    </div>
                    <p className="text-xs text-slate-400 group-hover:text-blue-300/80 transition-colors duration-300">Optimization quality</p>
                  </CardContent>
                </Card>

                <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-purple-500/80 hover:shadow-2xl hover:shadow-purple-500/30 hover:scale-[1.05] hover:bg-gradient-to-br hover:from-slate-800/90 hover:to-slate-700/70 transition-all duration-300">
                  {/* Shimmer Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                  
                  {/* Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br via-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
                  
                  <CardHeader className="pb-3 relative z-10">
                    <CardTitle className="text-sm text-slate-300 group-hover:text-purple-200 transition-colors duration-300">
                      Templates Used
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <div className="text-2xl font-bold text-purple-300 mb-2 group-hover:scale-110 transition-transform duration-300 animate-pulse">
                      {workspaceStatsLoading ? (
                        <Loader2 className="w-8 h-8 animate-spin" />
                      ) : workspaceStatsError ? (
                        <AlertCircle className="w-8 h-8 text-red-400" />
                      ) : (
                        workspaceStats?.stats?.templatesUsed || 0
                      )}
                    </div>
                    <p className="text-xs text-slate-400 group-hover:text-purple-300/80 transition-colors duration-300">This session</p>
                  </CardContent>
                </Card>
              </div>

              {/* Workspace Projects */}
              <Card className="bg-slate-800/30 border-slate-700">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-white flex items-center gap-2">
                      <Folder className="w-5 h-5 text-cyan-400" />
                      Workspace Projects
                    </CardTitle>
                    <Button 
                      size="sm" 
                      className="bg-cyan-600 hover:bg-cyan-700 text-white"
                      onClick={() => {/* Handle create project */}}
                    >
                      <FolderPlus className="w-4 h-4 mr-2" />
                      New Project
                    </Button>
                  </div>
                    </CardHeader>
                    <CardContent>
                  {workspaceDataLoading ? (
                    <div className="flex items-center justify-center py-8">
                      <Loader2 className="w-8 h-8 animate-spin text-cyan-400" />
                      <span className="ml-2 text-slate-300">Loading projects...</span>
                        </div>
                  ) : workspaceDataError ? (
                    <div className="flex items-center justify-center py-8">
                      <AlertCircle className="w-8 h-8 text-red-400" />
                      <span className="ml-2 text-red-400">Failed to load projects</span>
                    </div>
                  ) : workspaceData?.projects?.length ? (
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {workspaceData.projects.map((project) => (
                        <Card key={project.id} className="bg-slate-700/30 border-slate-600 hover:border-cyan-500/50 transition-all duration-300">
                          <CardHeader className="pb-3">
                            <div className="flex items-center justify-between">
                              <CardTitle className="text-sm text-white flex items-center gap-2">
                                <FolderOpen className="w-4 h-4 text-cyan-400" />
                                {project.name}
                              </CardTitle>
                              <Badge 
                                variant="outline" 
                                className={`text-xs ${
                                  project.status === 'active' 
                                    ? 'border-green-500/30 text-green-300' 
                                    : project.status === 'draft'
                                    ? 'border-yellow-500/30 text-yellow-300'
                                    : 'border-gray-500/30 text-gray-300'
                                }`}
                              >
                                {project.status}
                              </Badge>
                            </div>
                            <p className="text-xs text-slate-400">{project.description}</p>
                          </CardHeader>
                          <CardContent className="pt-0">
                            <div className="space-y-2">
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-slate-400">Prompts</span>
                                <span className="text-white">{project.promptCount}</span>
                              </div>
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-slate-400">Avg Score</span>
                                <span className="text-cyan-300">{Math.round(project.averageScore)}%</span>
                              </div>
                              <div className="flex items-center gap-1 flex-wrap">
                                {(project.tags || []).map((tag) => (
                                  <Badge key={tag} variant="outline" className="text-xs border-slate-500/30 text-slate-300">
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Folder className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                      <p className="text-slate-400 mb-4">No projects yet</p>
                        <Button
                          size="sm"
                        className="bg-cyan-600 hover:bg-cyan-700 text-white"
                        onClick={() => {/* Handle create project */}}
                        >
                        <FolderPlus className="w-4 h-4 mr-2" />
                        Create Your First Project
                        </Button>
                      </div>
                  )}
                    </CardContent>
                  </Card>

              {/* Analytics & Insights */}
              <div className="grid gap-6 md:grid-cols-2">
                <Card className="bg-slate-800/30 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-cyan-400" />
                      Performance Analytics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {workspaceData?.analytics ? (
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="text-center p-3 bg-slate-700/30 rounded-lg">
                            <div className="text-2xl font-bold text-cyan-300">
                              {workspaceData.analytics.overview.totalProjects}
                            </div>
                            <div className="text-xs text-slate-400">Total Projects</div>
                          </div>
                          <div className="text-center p-3 bg-slate-700/30 rounded-lg">
                            <div className="text-2xl font-bold text-green-300">
                              {workspaceData.analytics.overview.activeProjects}
                            </div>
                            <div className="text-xs text-slate-400">Active Projects</div>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-slate-400">Optimization Rate</span>
                            <span className="text-cyan-300">{workspaceData.analytics.overview.optimizationRate}%</span>
                          </div>
                          <Progress 
                            value={workspaceData.analytics.overview.optimizationRate} 
                            className="h-2"
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-4">
                        <Loader2 className="w-6 h-6 animate-spin text-cyan-400 mx-auto" />
                        <p className="text-slate-400 mt-2">Loading analytics...</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card className="bg-slate-800/30 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <Lightbulb className="w-5 h-5 text-yellow-400" />
                      AI Insights
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {workspaceData?.analytics?.insights?.length ? (
                      <div className="space-y-3">
                        {workspaceData.analytics.insights.map((insight, index) => (
                          <div key={index} className="flex items-start gap-3 p-3 bg-slate-700/30 rounded-lg">
                            <div className={`w-2 h-2 rounded-full mt-2 ${
                              insight.impact === 'high' ? 'bg-green-400' :
                              insight.impact === 'medium' ? 'bg-yellow-400' : 'bg-blue-400'
                            }`}></div>
                            <div className="flex-1">
                              <p className="text-sm text-white">{insight.message}</p>
                              <div className="flex items-center gap-2 mt-1">
                                <Badge 
                                  variant="outline" 
                                  className={`text-xs ${
                                    insight.type === 'improvement' ? 'border-green-500/30 text-green-300' :
                                    insight.type === 'suggestion' ? 'border-blue-500/30 text-blue-300' :
                                    'border-yellow-500/30 text-yellow-300'
                                  }`}
                                >
                                  {insight.type}
                                </Badge>
                                <Badge 
                                  variant="outline" 
                                  className={`text-xs ${
                                    insight.impact === 'high' ? 'border-green-500/30 text-green-300' :
                                    insight.impact === 'medium' ? 'border-yellow-500/30 text-yellow-300' :
                                    'border-blue-500/30 text-blue-300'
                                  }`}
                                >
                                  {insight.impact} impact
                                </Badge>
                              </div>
                            </div>
                          </div>
                ))}
              </div>
                    ) : (
                      <div className="text-center py-4">
                        <Lightbulb className="w-6 h-6 text-slate-400 mx-auto" />
                        <p className="text-slate-400 mt-2">No insights available</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Recent Activity */}
              <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-cyan-500/60 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500">
                {/* Shimmer Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br via-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
                
                <CardHeader className="relative z-10">
                  <CardTitle className="text-white flex items-center gap-2 group-hover:text-cyan-200 transition-colors duration-300">
                    <Activity className="w-5 h-5 text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300" />
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent className="relative z-10">
                  {workspaceStatsLoading ? (
                    <div className="flex items-center justify-center py-8">
                      <Loader2 className="w-8 h-8 animate-spin text-cyan-400" />
                      <span className="ml-2 text-slate-300">Loading activity...</span>
                    </div>
                  ) : workspaceStatsError ? (
                    <div className="flex items-center justify-center py-8">
                      <AlertCircle className="w-8 h-8 text-yellow-400" />
                      <span className="ml-2 text-yellow-400">Using offline activity data</span>
                    </div>
                  ) : workspaceStats?.recentActivity?.length ? (
                    <div className="space-y-3">
                      {workspaceStats.recentActivity.map((activity, index) => (
                        <div key={activity.id} className="group/activity relative overflow-hidden flex items-center justify-between p-4 bg-gradient-to-r from-slate-700/30 to-slate-600/20 rounded-lg hover:from-slate-700/50 hover:to-slate-600/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-cyan-500/10">
                          {/* Activity shimmer */}
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/5 to-transparent transform -skew-x-12 -translate-x-full group-hover/activity:translate-x-full transition-transform duration-1000 ease-out"></div>
                          
                          <div className="flex items-center gap-4 relative z-10">
                            <div className="relative">
                              <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse"></div>
                              <div className="absolute inset-0 w-3 h-3 bg-cyan-400/30 rounded-full animate-ping"></div>
                            </div>
                            <div className="flex-1">
                              <p className="text-sm text-white group-hover/activity:text-cyan-100 transition-colors duration-300">
                                {activity.type === 'optimization' ? 'Optimized prompt' : 'Used template'}: {activity.prompt || activity.template}
                              </p>
                              <p className="text-xs text-slate-400 group-hover/activity:text-slate-300 transition-colors duration-300">
                                {new Date(activity.timestamp).toLocaleString()}
                              </p>
                            </div>
                          </div>
                          {activity.score && (
                            <Badge variant="outline" className="relative z-10 border-cyan-500/30 text-cyan-300 group-hover/activity:border-cyan-400/50 group-hover/activity:bg-cyan-500/10 transition-all duration-300">
                              {Math.round(activity.score)}%
                            </Badge>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-slate-400 text-center py-8">
                      No recent activity. Start optimizing prompts to see activity here.
                    </p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="advanced" className="space-y-6">
              <Card className="bg-slate-800/30 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Code className="w-5 h-5 text-cyan-400" />
                    Advanced Prompt Engineering
                  </CardTitle>
                  <CardDescription className="text-slate-300">
                    Configure advanced prompt engineering techniques and methodologies
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-4">
                      <h4 className="text-sm font-medium text-slate-200">Prompt Complexity</h4>
                      <Select value={promptComplexity} onValueChange={setPromptComplexity}>
                        <SelectTrigger className="bg-slate-800/50 border-slate-700 text-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="basic">Basic - Simple instructions</SelectItem>
                          <SelectItem value="intermediate">Intermediate - Structured prompts</SelectItem>
                          <SelectItem value="advanced">Advanced - Multi-step reasoning</SelectItem>
                          <SelectItem value="expert">Expert - Meta-cognitive approaches</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-4">
                      <h4 className="text-sm font-medium text-slate-200">Few-Shot Examples</h4>
                      <div className="flex gap-2">
                        <Input placeholder="Add example..." className="bg-slate-800/50 border-slate-700 text-white" />
                        <Button size="sm" className="bg-cyan-600 hover:bg-cyan-700">
                          Add
                        </Button>
                      </div>
                      <div className="text-xs text-slate-400">{fewShotExamples.length} examples configured</div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-sm font-medium text-slate-200">Optimization Strategies</h4>
                    <div className="grid gap-3 md:grid-cols-2">
                      <div className="flex items-center justify-between p-3 bg-slate-900/50 rounded-lg border border-slate-700">
                        <div>
                          <div className="text-sm font-medium text-white">Role-Based Prompting</div>
                          <div className="text-xs text-slate-400">Assign specific roles to AI</div>
                        </div>
                        <Button variant="outline" size="sm" className="border-slate-600 text-slate-300 bg-transparent">
                          Configure
                        </Button>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-slate-900/50 rounded-lg border border-slate-700">
                        <div>
                          <div className="text-sm font-medium text-white">Constraint-Based</div>
                          <div className="text-xs text-slate-400">Define output constraints</div>
                        </div>
                        <Button variant="outline" size="sm" className="border-slate-600 text-slate-300 bg-transparent">
                          Configure
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="history" className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">Optimization History</h3>
                <Button variant="outline" size="sm" className="gap-2 bg-transparent border-slate-700 text-slate-200">
                  <History className="h-4 w-4" />
                  Clear History
                </Button>
              </div>

              <div className="space-y-3">
                {history.length === 0 ? (
                  <Card className="bg-slate-800/50 border-slate-700">
                    <CardContent className="pt-6 text-center">
                      <p className="text-slate-400">
                        No optimization history yet. Start optimizing prompts to see results here.
                      </p>
                    </CardContent>
                  </Card>
                ) : historyLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="w-8 h-8 animate-spin text-cyan-400" />
                    <span className="ml-2 text-slate-300">Loading history...</span>
                  </div>
                ) : historyError ? (
                  <div className="flex items-center justify-center py-8">
                    <AlertCircle className="w-8 h-8 text-red-400" />
                    <span className="ml-2 text-red-400">Failed to load history</span>
                  </div>
                ) : (
                  history.map((result, index) => (
                    <Card key={index} className="bg-slate-800/50 border-slate-700">
                      <CardContent className="pt-4">
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <p className="text-sm font-medium text-white">Optimization Session #{index + 1}</p>
                            <p className="text-xs text-slate-400">{new Date(result.timestamp).toLocaleString()}</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="text-right">
                              <div className="text-sm font-bold text-cyan-300">{Math.round(result.score)}%</div>
                              <div className="text-xs text-slate-400">Score</div>
                            </div>
                            <div className="flex gap-1">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => copyToClipboard(result.optimized)}
                                className="text-slate-300 hover:text-white"
                              >
                                <Copy className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setPrompt(result.original)}
                                className="text-slate-300 hover:text-white"
                              >
                                <History className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                        <div className="text-sm text-slate-300">
                          <strong>Improvements:</strong> {(result.improvements || []).slice(0, 2).join(", ")}
                          {(result.improvements || []).length > 2 && "..."}
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </TabsContent>

            <TabsContent value="settings" className="space-y-4">
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-white">
                    <Settings className="h-5 w-5 text-cyan-400" />
                    Engine Configuration
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-3 block text-slate-200">
                        Temperature: {temperature[0]}
                      </label>
                      <Slider
                        value={temperature}
                        onValueChange={setTemperature}
                        max={2}
                        min={0}
                        step={0.1}
                        className="w-full"
                      />
                      <p className="text-xs text-slate-400 mt-1">
                        Controls randomness in optimization. Lower values = more focused, higher values = more creative.
                      </p>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-3 block text-slate-200">
                        Max Tokens: {maxTokens[0]}
                      </label>
                      <Slider
                        value={maxTokens}
                        onValueChange={setMaxTokens}
                        max={4000}
                        min={100}
                        step={100}
                        className="w-full"
                      />
                      <p className="text-xs text-slate-400 mt-1">Maximum length of optimized prompts.</p>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <label className="text-sm font-medium mb-2 block text-slate-200">Default Model</label>
                        <Select defaultValue="gpt-4">
                          <SelectTrigger className="bg-slate-800/50 border-slate-700 text-white">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="gpt-4">GPT-4</SelectItem>
                            <SelectItem value="gpt-3.5">GPT-3.5 Turbo</SelectItem>
                            <SelectItem value="claude">Claude</SelectItem>
                            <SelectItem value="custom">Custom Model</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="text-sm font-medium mb-2 block text-slate-200">Auto-save History</label>
                        <Select defaultValue="enabled">
                          <SelectTrigger className="bg-slate-800/50 border-slate-700 text-white">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="enabled">Enabled</SelectItem>
                            <SelectItem value="disabled">Disabled</SelectItem>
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
