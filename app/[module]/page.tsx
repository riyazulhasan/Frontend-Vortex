"use client"

import { useParams } from "next/navigation"
import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { PromptEngine } from "@/components/meta-modules/prompt-engine"
import { ContextEngine } from "@/components/meta-modules/context-engine"
import { MetaCompiler } from "@/components/meta-modules/meta-compiler"
import { RouterSystem } from "@/components/meta-modules/router-system"
import { RAGEngine } from "@/components/meta-modules/rag-engine"
import { MemoryMesh } from "@/components/meta-modules/memory-mesh"
import { UnifiedPluginHost } from "@/components/meta-modules/unified-plugin-host"
import { SuperAgentOrchestrator } from "@/components/meta-modules/super-agent-orchestrator"
import { MetaIntegrationOS } from "@/components/meta-modules/meta-integration-os"
import { useSystemHealth } from "@/hooks/use-system-health"
import { useAuthContext } from "@/contexts/auth-context"
import {
  Activity,
  Brain,
  Code,
  Network,
  Database,
  Zap,
  Settings,
  Monitor,
  Cpu,
  Plug,
  Bot,
  Server,
  Shield,
  User,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Info,
  Mail,
  Github,
  Linkedin,
  Twitter,
  Globe,
  Rocket,
  Users,
  Award,
  Route,
} from "lucide-react"

// About Section Component
function AboutSection() {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-6 py-12">
        <div className="relative">
          <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 tracking-tight leading-tight">
            About VORTEX AI Platform
          </h1>
          <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full"></div>
        </div>
        <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
          Revolutionizing AI orchestration through advanced module management, intelligent context processing, and seamless integration capabilities.
        </p>
      </div>

      {/* Mission & Vision */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="bg-gradient-to-br from-slate-900/80 to-slate-800/50 border-slate-700/50 hover:border-cyan-500/60 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/20">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center">
                <Rocket className="w-6 h-6 text-white" />
              </div>
              <CardTitle className="text-2xl text-white">Our Mission</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-slate-300 leading-relaxed">
              To democratize AI technology by providing a comprehensive, modular platform that enables seamless integration, 
              intelligent orchestration, and scalable deployment of advanced AI systems across diverse industries and use cases.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-slate-900/80 to-slate-800/50 border-slate-700/50 hover:border-purple-500/60 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/20">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl flex items-center justify-center">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <CardTitle className="text-2xl text-white">Our Vision</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-slate-300 leading-relaxed">
              To create a world where AI systems work in perfect harmony, where complex workflows are simplified, 
              and where every organization can harness the power of artificial intelligence to drive innovation and growth.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Key Features */}
      <div className="space-y-6">
        <h2 className="text-3xl font-bold text-center text-white mb-8">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: Brain,
              title: "Intelligent Orchestration",
              description: "Advanced AI module coordination and workflow management",
              color: "from-cyan-400 to-blue-500"
            },
            {
              icon: Network,
              title: "Seamless Integration",
              description: "Connect and integrate with existing systems effortlessly",
              color: "from-blue-400 to-purple-500"
            },
            {
              icon: Shield,
              title: "Enterprise Security",
              description: "Bank-grade security with comprehensive access controls",
              color: "from-purple-400 to-pink-500"
            },
            {
              icon: Zap,
              title: "Real-time Processing",
              description: "Lightning-fast AI processing and response times",
              color: "from-pink-400 to-red-500"
            },
            {
              icon: Users,
              title: "Scalable Architecture",
              description: "Grows with your organization's needs and demands",
              color: "from-red-400 to-orange-500"
            },
            {
              icon: Award,
              title: "Industry Leading",
              description: "Cutting-edge technology and best practices",
              color: "from-orange-400 to-yellow-500"
            }
          ].map((feature, index) => (
            <Card key={index} className="bg-gradient-to-br from-slate-900/80 to-slate-800/50 border-slate-700/50 hover:border-cyan-500/60 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/20 group">
              <CardHeader>
                <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-lg text-white">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300 text-sm leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-gradient-to-r from-slate-900/50 to-slate-800/50 rounded-2xl p-8 border border-slate-700/50">
        <h2 className="text-3xl font-bold text-center text-white mb-8">Platform Statistics</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { label: "Active Modules", value: "12+", icon: Cpu },
            { label: "API Endpoints", value: "50+", icon: Network },
            { label: "Uptime", value: "99.9%", icon: Shield },
            { label: "Response Time", value: "< 100ms", icon: Zap }
          ].map((stat, index) => (
            <div key={index} className="text-center space-y-3">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center mx-auto">
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              <div className="text-3xl font-bold text-white">{stat.value}</div>
              <div className="text-slate-300 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function ModulePage() {
  const params = useParams()
  const router = useRouter()
  const { isAuthenticated, isLoading, user, logout, forceResetAuth } = useAuthContext()
  const [activeModule, setActiveModule] = useState("overview")
  const [currentIndex, setCurrentIndex] = useState(0)
  const [visibleItems, setVisibleItems] = useState(4)
  const navbarRef = useRef<HTMLDivElement>(null)

  // Get module from URL params
  const moduleParam = params?.module as string
  const currentModule = moduleParam || "overview"

  // Handle URL routing - seamless navigation without page refresh
  const handleModuleChange = (moduleId: string) => {
    // Prevent multiple rapid clicks
    if (activeModule === moduleId) return
    
    setActiveModule(moduleId)
    
    // Update URL using Next.js router for seamless navigation
    const newUrl = moduleId === "overview" ? "/" : `/${moduleId}`
    router.push(newUrl, { scroll: false })
    
    // Auto-scroll the selected item into view
    requestAnimationFrame(() => {
      if (navbarRef.current) {
        const selectedIndex = allNavItems.findIndex(item => item.id === moduleId)
        if (selectedIndex !== -1) {
          const itemWidth = 200 // Approximate width of each item
          const scrollPosition = selectedIndex * itemWidth - (navbarRef.current.clientWidth / 2) + (itemWidth / 2)
          navbarRef.current.scrollTo({
            left: Math.max(0, scrollPosition),
            behavior: 'smooth'
          })
        }
      }
    })
  }

  // Initialize active module from URL
  useEffect(() => {
    if (currentModule && currentModule !== "overview") {
      setActiveModule(currentModule)
    }
  }, [currentModule])

  // Handle browser back/forward navigation via URL changes
  useEffect(() => {
    const handleRouteChange = () => {
      const path = window.location.pathname
      const moduleFromUrl = path === "/" ? "overview" : path.slice(1)
      setActiveModule(moduleFromUrl)
    }

    // Listen for popstate events (browser back/forward)
    window.addEventListener('popstate', handleRouteChange)
    return () => window.removeEventListener('popstate', handleRouteChange)
  }, [])

  // Auto-scroll to selected item when activeModule changes
  useEffect(() => {
    if (navbarRef.current && activeModule) {
      const selectedIndex = allNavItems.findIndex(item => item.id === activeModule)
      if (selectedIndex !== -1) {
        const itemWidth = 200 // Approximate width of each item
        const scrollPosition = selectedIndex * itemWidth - (navbarRef.current.clientWidth / 2) + (itemWidth / 2)
        navbarRef.current.scrollTo({
          left: Math.max(0, scrollPosition),
          behavior: 'smooth'
        })
      }
    }
  }, [activeModule])

  // Responsive visible items based on screen size
  useEffect(() => {
    const updateVisibleItems = () => {
      if (window.innerWidth < 640) {
        setVisibleItems(2)
      } else if (window.innerWidth < 768) {
        setVisibleItems(3)
      } else if (window.innerWidth < 1024) {
        setVisibleItems(4)
      } else {
        setVisibleItems(6)
      }
    }

    updateVisibleItems()
    window.addEventListener('resize', updateVisibleItems)
    return () => window.removeEventListener('resize', updateVisibleItems)
  }, [])

  // System health hook
  const { healthStatus, systemMetrics, loading: healthLoading, getOverallHealth } = useSystemHealth(isAuthenticated)

  // Helper functions
  const getPerformanceColor = (performance: number) => {
    if (performance >= 90) return "text-green-400"
    if (performance >= 70) return "text-yellow-400"
    return "text-red-400"
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500/30 border-green-400/50 text-green-100"
      case "error":
        return "bg-red-500/30 border-red-400/50 text-red-100"
      case "warning":
        return "bg-yellow-500/30 border-yellow-400/50 text-yellow-100"
      default:
        return "bg-slate-500/30 border-slate-400/50 text-slate-100"
    }
  }

  const modules = [
    {
      id: "prompt-engine",
      name: "Prompt Engine",
      icon: Brain,
      status: healthStatus?.contextEngine === 'healthy' ? "active" : "error",
      performance: healthStatus?.contextEngine === 'healthy' ? 94 : 0,
      description: "Advanced prompt optimization, generation, and meta-prompting capabilities",
      component: PromptEngine,
      category: "core",
    },
    {
      id: "context-engine",
      name: "Context Engine",
      icon: Network,
      status: healthStatus?.contextEngine === 'healthy' ? "active" : "error",
      performance: healthStatus?.contextEngine === 'healthy' ? 87 : 0,
      description: "Dynamic context management, analysis, and contextual reasoning",
      component: ContextEngine,
      category: "core",
    },
    {
      id: "meta-compiler",
      name: "Meta Compiler",
      icon: Code,
      status: healthStatus?.semanticChunker === 'healthy' ? "active" : "error",
      performance: healthStatus?.semanticChunker === 'healthy' ? 91 : 0,
      description: "Advanced code generation, optimization, and meta-compilation",
      component: MetaCompiler,
      category: "core",
    },
    {
      id: "router-system",
      name: "Router System",
      icon: Route,
      status: healthStatus?.contextEngine === 'healthy' ? "active" : "error",
      performance: healthStatus?.contextEngine === 'healthy' ? 89 : 0,
      description: "Intelligent routing and load balancing for optimal performance",
      component: RouterSystem,
      category: "core",
    },
    {
      id: "rag-engine",
      name: "RAG Engine",
      icon: Database,
      status: healthStatus?.multimodalContext === 'healthy' ? "active" : "error",
      performance: healthStatus?.multimodalContext === 'healthy' ? 92 : 0,
      description: "Advanced Retrieval-Augmented Generation with RAG 2.0 capabilities",
      component: RAGEngine,
      category: "intelligence",
    },
    {
      id: "memory-mesh",
      name: "Memory Mesh",
      icon: Activity,
      status: healthStatus?.contextEngine === 'healthy' ? "active" : "error",
      performance: healthStatus?.contextEngine === 'healthy' ? 88 : 0,
      description: "Distributed persistent memory network with mesh topology",
      component: MemoryMesh,
      category: "infrastructure",
    },
    {
      id: "plugin-host",
      name: "Plugin Host",
      icon: Plug,
      status: healthStatus?.unifiedPluginHost === 'healthy' ? "active" : "error",
      performance: healthStatus?.unifiedPluginHost === 'healthy' ? 85 : 0,
      description: "Unified plugin hosting system with dynamic loading capabilities",
      component: UnifiedPluginHost,
      category: "platform",
    },
    {
      id: "super-agent",
      name: "Super Agent",
      icon: Bot,
      status: healthStatus?.mcpHub === 'healthy' ? "active" : "error",
      performance: healthStatus?.mcpHub === 'healthy' ? 96 : 0,
      description: "Advanced agent orchestration and multi-agent coordination",
      component: SuperAgentOrchestrator,
      category: "orchestration",
    },
    {
      id: "integration-os",
      name: "Integration OS",
      icon: Server,
      status: healthStatus?.unifiedPluginHost === 'healthy' ? "active" : "error",
      performance: healthStatus?.unifiedPluginHost === 'healthy' ? 90 : 0,
      description: "Meta-integration operating system module for seamless connectivity",
      component: MetaIntegrationOS,
      category: "platform",
    },
    {
      id: "about",
      name: "About",
      icon: Info,
      status: "active",
      performance: 100,
      description: "Learn about VORTEX AI Platform and our mission",
      component: AboutSection,
      category: "info",
    },
  ]

  // Create all navigation items including overview
  const allNavItems = [
    {
      id: "overview",
      name: "Overview",
      icon: Monitor,
      status: "active",
      performance: 100,
      description: "System overview and monitoring dashboard",
      category: "overview",
    },
    ...modules
  ]

  // Navigation functions
  const goToPrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }

  const goToNext = () => {
    if (currentIndex < allNavItems.length - visibleItems) {
      setCurrentIndex(currentIndex + 1)
    }
  }

  const canGoPrevious = currentIndex > 0
  const canGoNext = currentIndex < allNavItems.length - visibleItems

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft' && canGoPrevious) {
        event.preventDefault()
        goToPrevious()
      } else if (event.key === 'ArrowRight' && canGoNext) {
        event.preventDefault()
        goToNext()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [canGoPrevious, canGoNext, goToPrevious, goToNext])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center space-y-6">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-cyan-400 mx-auto"></div>
          <div>
            <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 tracking-tight">
              VORTEX AI Platform
            </h2>
            <p className="text-slate-300 font-medium tracking-wide mt-2">Loading Advanced AI Module Management...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }


  // Handle logout
  const handleLogout = () => {
    logout()
    forceResetAuth()
    setTimeout(() => {
      router.push('/auth')
    }, 100)
  }

  // Find the current module component
  const currentModuleData = modules.find(item => item.id === currentModule)
  const ModuleComponent = currentModuleData?.component

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header */}
      <header className="bg-slate-800/50 border-b border-slate-700/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <Monitor className="w-6 h-6 text-white" />
              </div>
              <div className="relative">
                <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 tracking-tight leading-tight drop-shadow-2xl hover:scale-105 transition-transform duration-300 cursor-default relative z-10">
                  VORTEX AI Platform
                </h1>
                {/* Subtle glow effect */}
                <h1 className="absolute top-0 left-0 text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 tracking-tight leading-tight opacity-30 blur-sm -z-10">
                  VORTEX AI Platform
                </h1>
                <p className="text-sm text-slate-300 font-medium tracking-wide">Advanced AI Module Management & Orchestration Platform</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm">
                <div className={`w-2 h-2 rounded-full animate-pulse ${
                  getOverallHealth() === 'excellent' ? 'bg-green-400' :
                  getOverallHealth() === 'good' ? 'bg-yellow-400' :
                  getOverallHealth() === 'fair' ? 'bg-orange-400' :
                  'bg-red-400'
                }`}></div>
                <span className="text-slate-300">
                  {getOverallHealth() === 'excellent' ? 'All Systems Operational' :
                   getOverallHealth() === 'good' ? 'Systems Running Smoothly' :
                   getOverallHealth() === 'fair' ? 'Minor Issues Detected' :
                   'System Issues Detected'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <div className="text-sm">
                  <div className="text-slate-200 font-medium">{user?.email}</div>
                  <div className="text-slate-400 text-xs">{user?.organization}</div>
                </div>
                <Button
                  onClick={handleLogout}
                  variant="ghost"
                  size="sm"
                  className="text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors duration-200"
                >
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-slate-800/30 border-b border-slate-700/30 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="relative">
            <div className="flex items-center justify-center relative">
              {/* Background glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-blue-500/5 to-cyan-500/5 rounded-3xl blur-xl -z-10"></div>
              
              {/* Scrollable Navigation Items Container */}
              <div 
                ref={navbarRef}
                className="flex items-center gap-4 bg-gradient-to-r from-slate-900/95 via-slate-800/80 to-slate-900/95 border-2 border-slate-600/40 p-4 rounded-3xl backdrop-blur-xl shadow-2xl shadow-slate-900/50 hover:border-cyan-400/30 transition-all duration-300 overflow-x-auto scrollbar-hide w-full max-w-6xl"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {allNavItems.map((item) => {
                  const IconComponent = item.icon
                  const isActive = currentModule === item.id
                  
                  return (
                    <div
                      key={item.id}
                      className="flex-shrink-0"
                    >
                      <button
                        onClick={() => handleModuleChange(item.id)}
                        className={`group relative px-4 py-3 rounded-xl transition-all duration-500 font-semibold whitespace-nowrap overflow-hidden min-w-[140px] ${
                          isActive
                            ? 'bg-gradient-to-r from-cyan-500/70 to-blue-500/70 text-white shadow-2xl shadow-cyan-500/50 border-2 border-cyan-400/50 scale-110 ring-4 ring-cyan-400/30'
                            : 'text-slate-300 hover:text-cyan-100 hover:bg-gradient-to-r hover:from-slate-700/80 hover:to-slate-600/80 hover:shadow-xl hover:shadow-cyan-500/30 hover:border-2 hover:border-cyan-400/30 hover:scale-105'
                        }`}
                      >
                        {/* Card-style background with enhanced depth */}
                        <div className={`absolute inset-0 rounded-xl border transition-all duration-300 ${
                          isActive 
                            ? 'bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border-cyan-400/40 shadow-inner' 
                            : 'bg-gradient-to-br from-slate-800/60 to-slate-700/40 border-slate-600/30 group-hover:border-cyan-400/40 group-hover:shadow-lg'
                        }`}></div>
                        
                        <div className="relative flex flex-col items-center gap-2">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-500 ${
                            isActive
                              ? 'bg-gradient-to-br from-cyan-300/80 to-blue-400/80 shadow-lg shadow-cyan-400/40'
                              : 'bg-gradient-to-br from-cyan-400/40 to-blue-500/40 group-hover:from-cyan-400/60 group-hover:to-blue-500/60 group-hover:shadow-md'
                          }`}>
                            <IconComponent className={`w-4 h-4 transition-transform duration-500 ${
                              isActive ? 'scale-110' : 'group-hover:scale-110'
                            }`} />
                          </div>
                          <span className="text-xs font-bold text-center leading-tight">{item.name}</span>
                        </div>
                        
                        {/* Enhanced Active State Visual Cues */}
                        {isActive && (
                          <>
                            {/* Top border indicator */}
                            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full shadow-lg shadow-cyan-400/60"></div>
                            
                            {/* Side glow effects */}
                            <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-cyan-400 to-blue-500 rounded-full shadow-lg shadow-cyan-400/60"></div>
                            <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-cyan-400 to-blue-500 rounded-full shadow-lg shadow-cyan-400/60"></div>
                            
                            {/* Corner accents */}
                            <div className="absolute top-1 left-1 w-2 h-2 bg-cyan-400 rounded-full shadow-lg shadow-cyan-400/60"></div>
                            <div className="absolute top-1 right-1 w-2 h-2 bg-blue-500 rounded-full shadow-lg shadow-blue-500/60"></div>
                            <div className="absolute bottom-1 left-1 w-2 h-2 bg-blue-500 rounded-full shadow-lg shadow-blue-500/60"></div>
                            <div className="absolute bottom-1 right-1 w-2 h-2 bg-cyan-400 rounded-full shadow-lg shadow-cyan-400/60"></div>
                          </>
                        )}
                        
                        {/* Bottom Indicator */}
                        <div className={`absolute bottom-1 left-1/2 transform -translate-x-1/2 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full shadow-lg shadow-cyan-400/50 transition-all duration-500 ${
                          isActive ? 'w-3/4' : 'w-0 group-hover:w-1/2'
                        }`}></div>
                        
                        {/* Hover Background */}
                        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        
                        {/* Enhanced Shining Effect for Active Item */}
                        {isActive && (
                          <div className="absolute inset-0 rounded-xl overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent transform -skew-x-12 -translate-x-full animate-[shimmer_2s_ease-in-out_infinite]"></div>
                          </div>
                        )}
                        
                        {/* Enhanced pulse effect for active item */}
                        {isActive && (
                          <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 animate-pulse"></div>
                        )}
                      </button>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {ModuleComponent && (
          <div className="relative">
            {/* Active Section Visual Indicator */}
            <div className="absolute -top-2 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-500 rounded-full shadow-lg shadow-cyan-500/50"></div>
            <div className="absolute -top-1 left-4 right-4 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full"></div>
            <ModuleComponent />
          </div>
        )}
      </main>

      {/* Footer Section */}
      <footer className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-t border-slate-700/50 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Monitor className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600">
                    VORTEX AI
                  </h3>
                  <p className="text-sm text-slate-400">Platform</p>
                </div>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Advanced AI Module Management & Orchestration Platform for the future of intelligent systems.
              </p>
              <div className="flex space-x-4">
                {[
                  { icon: Github, href: "#", label: "GitHub" },
                  { icon: Linkedin, href: "#", label: "LinkedIn" },
                  { icon: Twitter, href: "#", label: "Twitter" },
                  { icon: Mail, href: "#", label: "Email" }
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="w-10 h-10 bg-slate-700/50 hover:bg-cyan-500/20 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 group"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5 text-slate-300 group-hover:text-cyan-400 transition-colors duration-300" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white">Quick Links</h4>
              <ul className="space-y-2">
                {allNavItems.slice(0, 6).map((item, index) => (
                  <li key={index}>
                    <button
                      onClick={() => handleModuleChange(item.id)}
                      className="text-slate-300 hover:text-cyan-400 transition-colors duration-300 text-sm text-left"
                    >
                      {item.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white">Resources</h4>
              <ul className="space-y-2">
                {[
                  { name: "Documentation", href: "#docs" },
                  { name: "API Reference", href: "#api" },
                  { name: "Tutorials", href: "#tutorials" },
                  { name: "Community", href: "#community" },
                  { name: "Support", href: "#support" }
                ].map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-slate-300 hover:text-cyan-400 transition-colors duration-300 text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white">Contact</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-cyan-400" />
                  <span className="text-slate-300 text-sm">contact@vortex-ai.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-cyan-400" />
                  <span className="text-slate-300 text-sm">www.vortex-ai.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-cyan-400" />
                  <span className="text-slate-300 text-sm">Enterprise Security</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-slate-700/50 mt-8 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-slate-400 text-sm">
                © 2025 VORTEX AI Platform. All rights reserved.
              </div>
              <div className="flex space-x-6 text-sm">
                <a href="#privacy" className="text-slate-400 hover:text-cyan-400 transition-colors duration-300">
                  Privacy Policy
                </a>
                <a href="#terms" className="text-slate-400 hover:text-cyan-400 transition-colors duration-300">
                  Terms of Service
                </a>
                <a href="#cookies" className="text-slate-400 hover:text-cyan-400 transition-colors duration-300">
                  Cookie Policy
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
