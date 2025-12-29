"use client"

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
import { DynamicTaskGenerator } from "@/components/meta-modules/dynamic-task-generator"
import { MetaIntegrationOS } from "@/components/meta-modules/meta-integration-os"
import { useSystemHealth } from "@/hooks/use-system-health"
import { useOverviewData } from "@/hooks/use-overview-data"
import { useAuthContext } from "@/contexts/auth-context"
import { VortexLogo } from "@/components/ui/vortex-logo"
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
} from "lucide-react"

// About Section Component
function AboutSection() {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-6 py-12">
        <div className="flex flex-col items-center space-y-4">
          <VortexLogo size="xl" showSubtitle={true} className="hover:scale-110 transition-transform duration-500" />
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full"></div>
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
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-400/30 group-hover:shadow-cyan-400/50 transition-all duration-300 group-hover:scale-110">
                <Rocket className="w-6 h-6 text-white drop-shadow-lg" />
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
              <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl flex items-center justify-center shadow-lg shadow-purple-400/30 group-hover:shadow-purple-400/50 transition-all duration-300 group-hover:scale-110">
                <Globe className="w-6 h-6 text-white drop-shadow-lg" />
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
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center mx-auto shadow-xl shadow-cyan-400/30 group-hover:shadow-cyan-400/50 transition-all duration-300 group-hover:scale-110">
                <stat.icon className="w-8 h-8 text-white drop-shadow-lg" />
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

export default function MetaAIDashboard() {
  const router = useRouter()
  const { isAuthenticated, isLoading, user, logout, forceResetAuth } = useAuthContext()
  const [activeModule, setActiveModule] = useState("overview")
  const [currentIndex, setCurrentIndex] = useState(0)
  const [visibleItems, setVisibleItems] = useState(4) // Number of visible items
  const navbarRef = useRef<HTMLDivElement>(null)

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

  // Initialize active module from URL on component mount
  useEffect(() => {
    const path = window.location.pathname
    const moduleFromUrl = path === "/" ? "overview" : path.slice(1)
    if (moduleFromUrl && moduleFromUrl !== "overview") {
      setActiveModule(moduleFromUrl)
    }
  }, [router])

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
        setVisibleItems(2) // Mobile: 2 items
      } else if (window.innerWidth < 1024) {
        setVisibleItems(3) // Tablet: 3 items
      } else if (window.innerWidth < 1280) {
        setVisibleItems(4) // Desktop: 4 items
      } else {
        setVisibleItems(5) // Large desktop: 5 items
      }
    }

    updateVisibleItems()
    window.addEventListener('resize', updateVisibleItems)
    return () => window.removeEventListener('resize', updateVisibleItems)
  }, [])
  const { systemMetrics, healthStatus, getOverallHealth, getServiceCount, error } = useSystemHealth(isAuthenticated)
  const { 
    overviewData, 
    loading: overviewLoading, 
    error: overviewError, 
    lastUpdated,
    isRefreshing,
    formatBytes, 
    formatUptime, 
    getHealthStatus, 
    getServiceStatus 
  } = useOverviewData(isAuthenticated)

  // Handle logout with same logic as Sign Out button
  const handleLogout = async () => {
    console.log('🚪 Logout initiated');
    await logout();
    console.log('🚪 Logout completed, force resetting auth state...');
    // Force reset authentication state to ensure clean state
    forceResetAuth();
    console.log('🚪 Force reset completed, redirecting to auth page');
    // Add a small delay to ensure auth state is properly cleared
    setTimeout(() => {
      router.push('/auth');
    }, 100);
  };
  
  const systemStatus = getOverallHealth()
  const { healthy: healthyServices, total: totalServices } = getServiceCount()

  // Debug authentication state
  useEffect(() => {
    console.log('🏠 Dashboard - Auth State:', { isAuthenticated, isLoading, user });
  }, [isAuthenticated, isLoading, user]);

  useEffect(() => {
    console.log('🏠 Dashboard - Checking auth state:', { isLoading, isAuthenticated, user });
    
    // Only redirect if we're not loading AND not authenticated AND we don't have user data
    // This prevents premature redirects during the authentication process
    if (!isLoading && !isAuthenticated && !user) {
      console.log('🏠 Dashboard - Redirecting to auth page');
      router.push('/auth')
    } else if (!isLoading && isAuthenticated && user) {
      console.log('🏠 Dashboard - User authenticated, rendering Overview page');
    }
  }, [isAuthenticated, isLoading, user, router])

  // Force re-render when authentication state changes to ensure Overview renders
  useEffect(() => {
    if (isAuthenticated && !isLoading) {
      console.log('🏠 Dashboard - Authentication confirmed, Overview page should render');
      // Force a small delay to ensure all state updates are processed
      const timer = setTimeout(() => {
        console.log('🏠 Dashboard - Overview page rendering confirmed');
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [isAuthenticated, isLoading])

  // Additional effect to handle login after logout scenario
  useEffect(() => {
    if (isAuthenticated && !isLoading && user) {
      console.log('🏠 Dashboard - User authenticated with data, forcing component update');
      // Force a component update to ensure Overview renders
      const timer = setTimeout(() => {
        console.log('🏠 Dashboard - Component update triggered for Overview rendering');
        // Trigger a state update to force re-render
        setActiveModule(prev => prev);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isAuthenticated, isLoading, user])

  // Force re-render when user data changes (handles verify API success)
  useEffect(() => {
    if (user && isAuthenticated && !isLoading) {
      console.log('🏠 Dashboard - User data available, forcing Overview render');
      const timer = setTimeout(() => {
        console.log('🏠 Dashboard - Forcing Overview render with user data');
        setActiveModule(prev => prev);
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [user?.id, user?.email, isAuthenticated, isLoading])

  // Navigation functions for scrollable navbar
  const goToPrevious = () => {
    if (navbarRef.current) {
      navbarRef.current.scrollBy({ left: -200, behavior: 'smooth' })
    }
  }

  const goToNext = () => {
    if (navbarRef.current) {
      navbarRef.current.scrollBy({ left: 200, behavior: 'smooth' })
    }
  }

  const canGoPrevious = true // Always allow scrolling
  const canGoNext = true // Always allow scrolling

  // Keyboard navigation - moved to top to avoid hook order issues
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
          <VortexLogo size="xl" showSubtitle={true} className="mx-auto animate-pulse" />
          <p className="text-slate-300 font-medium tracking-wide">Loading Advanced AI Module Management...</p>
        </div>
      </div>
    )
  }

  // Show loading state while authentication is being verified
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-slate-300 text-lg">Verifying authentication...</p>
          <p className="text-slate-400 text-sm">Please wait while we verify your session</p>
        </div>
      </div>
    )
  }

  // Show nothing if not authenticated (will redirect to auth page)
  if (!isAuthenticated) {
    return null
  }

  const modules = [
    {
      id: "outcome",
      name: "Outcome OS",
      icon: Bot,
      status: "active",
      performance: 100,
      description: "Advanced AI orchestration and contract management platform",
      component: () => <div className="text-center py-8"><p className="text-slate-300">Navigate to <a href="/outcome" className="text-cyan-400 hover:text-cyan-300">/outcome</a> for the full Outcome OS experience</p></div>,
      category: "platform",
    },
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
      name: "Meta Router",
      icon: Zap,
      status: healthStatus?.mcpHub === 'healthy' ? "active" : "error",
      performance: healthStatus?.mcpHub === 'healthy' ? 89 : 0,
      description: "Intelligent request routing, load balancing, and traffic management",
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
      id: "dynamic-task-generator",
      name: "Dynamic Task Generator",
      icon: Zap,
      status: "active",
      performance: 98,
      description: "Generate agent tasks dynamically based on ZIP file definitions",
      component: DynamicTaskGenerator,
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

  // Remove the useEffect since metrics are now managed by the useSystemHealth hook

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-600/40 text-white border-green-400/60"
      case "warning":
        return "bg-yellow-600/40 text-white border-yellow-400/60"
      case "error":
        return "bg-red-600/40 text-white border-red-400/60"
      default:
        return "bg-gray-600/40 text-white border-gray-400/60"
    }
  }

  const getPerformanceColor = (performance: number) => {
    if (performance >= 90) return "text-green-300"
    if (performance >= 70) return "text-yellow-300"
    return "text-red-300"
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "core":
        return "bg-cyan-500/30 border-cyan-400/50 text-cyan-100"
      case "intelligence":
        return "bg-purple-500/30 border-purple-400/50 text-purple-100"
      case "infrastructure":
        return "bg-orange-500/30 border-orange-400/50 text-orange-100"
      case "platform":
        return "bg-green-500/30 border-green-400/50 text-green-100"
      case "orchestration":
        return "bg-blue-500/30 border-blue-400/50 text-blue-100"
      default:
        return "bg-gray-500/30 border-gray-400/50 text-gray-100"
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Enhanced Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 group">
              <VortexLogo size="lg" showSubtitle={true} className="group-hover:scale-105 transition-transform duration-300" />
              <div className="hidden sm:block">
                <p className="text-sm text-slate-300 font-medium tracking-wide">Advanced AI Module Management & Orchestration Platform</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm">
                <div className={`w-2 h-2 rounded-full animate-pulse ${
                  systemStatus === 'excellent' ? 'bg-green-400' :
                  systemStatus === 'good' ? 'bg-yellow-400' :
                  systemStatus === 'fair' ? 'bg-orange-400' : 'bg-red-400'
                }`}></div>
                <span className="text-slate-300">Services: {healthyServices}/{totalServices}</span>
              </div>
              <Badge className={`${getStatusColor(systemStatus)} border`}>System {systemStatus.toUpperCase()}</Badge>
              
              {/* User Menu */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <User className="w-4 h-4" />
                  <span>{user?.name || 'User'}</span>
                  <Badge variant="outline" className="text-xs">
                    {user?.plan || 'free'}
                  </Badge>
                </div>
              <Button
                variant="outline"
                size="sm"
                className="border-slate-700 hover:bg-slate-800 text-slate-200 bg-transparent"
                  onClick={() => router.push('/profile')}
              >
                <Settings className="w-4 h-4 mr-2" />
                  Profile
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-slate-700 hover:bg-slate-800 text-slate-200 bg-transparent"
                  onClick={handleLogout}
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
              </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Health API Warning Banner */}
        {error && (
          <div className="mb-6 p-4 bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30 rounded-lg backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-amber-500/20 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <div>
                <h3 className="text-amber-200 font-semibold">Health API Unavailable</h3>
                <p className="text-amber-300/80 text-sm">Using fallback data. Some metrics may not reflect real-time status.</p>
              </div>
            </div>
          </div>
        )}

        <Tabs value={activeModule} onValueChange={setActiveModule} className="space-y-6">
          {/* Ultra-Modern Scrollable Tab Navigation */}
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
                  const isActive = activeModule === item.id
                  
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

          <TabsContent value="overview" className="space-y-6 relative">
            {/* Active Section Visual Indicator */}
            <div className="absolute -top-1 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent"></div>
            <div className="absolute -top-0.5 left-1/2 transform -translate-x-1/2 w-16 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full shadow-sm shadow-cyan-400/30"></div>
            
            {/* Real-time Status Indicator */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${isRefreshing ? 'bg-green-400 animate-pulse' : 'bg-green-500'}`}></div>
                  <span className="text-sm text-slate-400">
                    {isRefreshing ? 'Updating...' : 'Live Data'}
                  </span>
                </div>
                {lastUpdated && (
                  <span className="text-xs text-slate-500">
                    Last updated: {lastUpdated.toLocaleTimeString()}
                  </span>
                )}
              </div>
              <div className="text-xs text-slate-500">
                Auto-refresh every 10s
              </div>
            </div>

            {/* Loading State */}
            {overviewLoading && (
              <div className="flex items-center justify-center py-8">
                <div className="flex items-center gap-3 text-cyan-400">
                  <div className="w-6 h-6 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-lg font-medium">Loading system metrics...</span>
                </div>
              </div>
            )}
            
            {/* Error State */}
            {overviewError && (
              <div className="bg-red-900/20 border border-red-500/50 rounded-lg p-4 mb-6">
                <div className="flex items-center gap-3 text-red-400">
                  <div className="w-5 h-5 bg-red-500/20 rounded-full flex items-center justify-center">
                    <span className="text-xs">!</span>
                  </div>
                  <div>
                    <p className="font-medium">Failed to load system metrics</p>
                    <p className="text-sm text-red-300 mt-1">{overviewError}</p>
                  </div>
                </div>
              </div>
            )}
            {/* Enhanced System Metrics with Modern Design */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
              <Card className="group bg-gradient-to-br from-slate-900/80 to-slate-800/50 border-slate-700/50 hover:border-green-500/60 transition-all duration-300 hover:shadow-xl hover:shadow-green-500/20">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm text-green-300 flex items-center gap-2 font-medium">
                    <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center shadow-lg shadow-green-500/30 group-hover:shadow-green-500/50 transition-all duration-300 group-hover:scale-110">
                    <Shield className="w-4 h-4 text-green-300 drop-shadow-sm" />
                    </div>
                    System Health
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-green-300 mb-3 group-hover:scale-110 transition-all duration-500">
                    <span className="transition-all duration-500 ease-in-out">
                      {overviewData ? overviewData.system.overallHealth.toFixed(1) : '--'}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-green-400 to-emerald-500 transition-all duration-500"
                      style={{ width: `${overviewData?.system.overallHealth || 0}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-slate-400 mt-2">
                    {overviewData ? getHealthStatus(overviewData.system.overallHealth).status : 'Loading...'}
                  </p>
                </CardContent>
              </Card>

              <Card className="group bg-gradient-to-br from-slate-900/80 to-slate-800/50 border-slate-700/50 hover:border-amber-500/60 transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/20">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm text-amber-300 flex items-center gap-2 font-medium">
                    <div className="w-8 h-8 bg-amber-500/20 rounded-lg flex items-center justify-center shadow-lg shadow-amber-500/30 group-hover:shadow-amber-500/50 transition-all duration-300 group-hover:scale-110">
                    <Cpu className="w-4 h-4 text-amber-300 drop-shadow-sm" />
                    </div>
                    Active Processes
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-amber-300 mb-3 group-hover:scale-110 transition-all duration-500">
                    <span className="transition-all duration-500 ease-in-out">
                      {overviewData ? overviewData.system.activeProcesses : '--'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">Concurrent operations</p>
                  <div className="mt-2 flex items-center gap-1">
                    <div className="w-1 h-1 bg-amber-400 rounded-full animate-pulse"></div>
                    <div className="w-1 h-1 bg-amber-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-1 h-1 bg-amber-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </CardContent>
              </Card>

              <Card className="group bg-gradient-to-br from-slate-900/80 to-slate-800/50 border-slate-700/50 hover:border-blue-500/60 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/20">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm text-blue-300 flex items-center gap-2 font-medium">
                    <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:shadow-blue-500/50 transition-all duration-300 group-hover:scale-110">
                    <Activity className="w-4 h-4 text-blue-300 drop-shadow-sm" />
                    </div>
                    Memory Usage
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-blue-300 mb-3 group-hover:scale-110 transition-all duration-500">
                    <span className="transition-all duration-500 ease-in-out">
                      {overviewData ? overviewData.system.memoryUsage.percentage.toFixed(1) : '--'}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-500 ${
                        (overviewData?.system.memoryUsage.percentage || 0) >= 80 ? 'bg-gradient-to-r from-red-400 to-pink-500' :
                        (overviewData?.system.memoryUsage.percentage || 0) >= 60 ? 'bg-gradient-to-r from-yellow-400 to-orange-500' :
                        'bg-gradient-to-r from-blue-400 to-cyan-500'
                      }`}
                      style={{ width: `${overviewData?.system.memoryUsage.percentage || 0}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-slate-400 mt-2">
                    {overviewData ? `${formatBytes(overviewData.system.memoryUsage.used)} / ${formatBytes(overviewData.system.memoryUsage.total)}` : 'RAM utilization'}
                  </p>
                </CardContent>
              </Card>

              <Card className="group bg-gradient-to-br from-slate-900/80 to-slate-800/50 border-slate-700/50 hover:border-purple-500/60 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/20">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm text-purple-300 flex items-center gap-2 font-medium">
                    <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center shadow-lg shadow-purple-500/30 group-hover:shadow-purple-500/50 transition-all duration-300 group-hover:scale-110">
                    <Zap className="w-4 h-4 text-purple-300 drop-shadow-sm" />
                    </div>
                    Throughput
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-purple-300 mb-3 group-hover:scale-110 transition-all duration-500">
                    <span className="transition-all duration-500 ease-in-out">
                      {overviewData ? overviewData.system.throughput.requestsPerSecond.toFixed(1) : '--'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">Requests/sec</p>
                  <div className="mt-2 flex items-center gap-1">
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-ping"></div>
                    <span className="text-xs text-purple-300 font-medium">Live</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="group bg-gradient-to-br from-slate-900/80 to-slate-800/50 border-slate-700/50 hover:border-orange-500/60 transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/20">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm text-orange-300 flex items-center gap-2 font-medium">
                    <div className="w-8 h-8 bg-orange-500/20 rounded-lg flex items-center justify-center shadow-lg shadow-orange-500/30 group-hover:shadow-orange-500/50 transition-all duration-300 group-hover:scale-110">
                    <Network className="w-4 h-4 text-orange-300 drop-shadow-sm" />
                    </div>
                    Latency
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-orange-300 mb-3 group-hover:scale-110 transition-all duration-500">
                    <span className="transition-all duration-500 ease-in-out">
                      {overviewData ? overviewData.system.latency.average.toFixed(1) : '--'}ms
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">Average response</p>
                  <div className="mt-2 flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${
                      (overviewData?.system.latency.average || 0) < 100 ? 'bg-green-400' :
                      (overviewData?.system.latency.average || 0) < 300 ? 'bg-yellow-400' : 'bg-red-400'
                    }`}></div>
                    <span className="text-xs text-slate-400">
                      {(overviewData?.system.latency.average || 0) < 100 ? 'Excellent' :
                       (overviewData?.system.latency.average || 0) < 300 ? 'Good' : 'Slow'}
                    </span>
                  </div>
                </CardContent>
              </Card>

              <Card className="group bg-gradient-to-br from-slate-900/80 to-slate-800/50 border-slate-700/50 hover:border-green-500/60 transition-all duration-300 hover:shadow-xl hover:shadow-green-500/20">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm text-green-300 flex items-center gap-2 font-medium">
                    <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center shadow-lg shadow-green-500/30 group-hover:shadow-green-500/50 transition-all duration-300 group-hover:scale-110">
                    <Server className="w-4 h-4 text-green-300 drop-shadow-sm" />
                    </div>
                    Uptime
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-green-300 mb-3 group-hover:scale-110 transition-all duration-500">
                    <span className="transition-all duration-500 ease-in-out">
                      {overviewData ? formatUptime(overviewData.system.uptime.system) : '--'}
                    </span>
                  </div>
                  <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-green-400 to-emerald-500 transition-all duration-500"
                      style={{ width: '100%' }}
                    ></div>
                  </div>
                  <p className="text-xs text-slate-400 mt-2">
                    {overviewData ? `Service: ${formatUptime(overviewData.system.uptime.service)}` : 'System availability'}
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Enhanced Module Grid with Custom Layout */}
            <div className="space-y-8">
              {/* Core Modules Row */}
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-1 h-8 rounded-full bg-cyan-500/30"></div>
                    <div>
                      <h3 className="text-2xl font-bold text-slate-100">Core Modules</h3>
                      <p className="text-slate-400 text-sm">Essential system components and engines</p>
                    </div>
                  </div>
                  <Badge className="bg-cyan-500/30 border-cyan-400/50 text-cyan-100 border text-sm px-3 py-1">
                    {modules.filter(m => m.category === 'core').length} Active
                      </Badge>
                    </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {modules.filter(m => m.category === 'core').map((module) => {
                        const IconComponent = module.icon
                        return (
                          <Card
                            key={module.id}
                        className="group bg-gradient-to-br from-slate-900/80 to-slate-800/50 border-slate-700/50 hover:border-cyan-500/60 transition-all duration-300 cursor-pointer hover:shadow-2xl hover:shadow-cyan-500/20 hover:scale-[1.02] backdrop-blur-sm"
                            onClick={() => handleModuleChange(module.id)}
                          >
                        <CardHeader className="pb-4">
                          <div className="flex items-start justify-between mb-4">
                            <div className="w-14 h-14 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl flex items-center justify-center border border-cyan-500/30 group-hover:from-cyan-500/30 group-hover:to-blue-500/30 transition-all duration-300 shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-500/40 group-hover:scale-110">
                              <IconComponent className="w-7 h-7 text-cyan-300 group-hover:text-cyan-200 transition-colors duration-300 drop-shadow-lg" />
                            </div>
                            <div className="text-right">
                              <div className={`text-3xl font-bold ${getPerformanceColor(module.performance)} group-hover:scale-110 transition-transform duration-300`}>
                                {module.performance}%
                              </div>
                              <p className="text-xs text-slate-400 font-medium">Performance</p>
                            </div>
                          </div>
                          
                          <div className="space-y-3">
                              <div className="flex items-center justify-between">
                              <CardTitle className="text-xl text-slate-100 group-hover:text-white transition-colors duration-300">
                                {module.name}
                              </CardTitle>
                              <Badge className={`${getStatusColor(module.status)} border text-xs px-2 py-1 font-medium`}>
                                      {module.status}
                                    </Badge>
                                  </div>
                            
                            <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
                              <div 
                                className={`h-full transition-all duration-500 ${
                                  module.performance >= 90 ? 'bg-gradient-to-r from-green-400 to-emerald-500' :
                                  module.performance >= 70 ? 'bg-gradient-to-r from-yellow-400 to-orange-500' :
                                  'bg-gradient-to-r from-red-400 to-pink-500'
                                }`}
                                style={{ width: `${module.performance}%` }}
                              ></div>
                            </div>
                          </div>
                        </CardHeader>
                        
                        <CardContent className="pt-0">
                          <CardDescription className="text-slate-300 text-sm leading-relaxed group-hover:text-slate-200 transition-colors duration-300">
                            {module.description}
                          </CardDescription>
                          
                          <div className="mt-4 flex items-center justify-between">
                            <div className="flex items-center gap-2 text-xs text-slate-400">
                              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
                              <span>Click to explore</span>
                            </div>
                            <div className="text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300">
                              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                              </svg>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </div>

              {/* Intelligence & Infrastructure Modules Row */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-1 h-8 rounded-full bg-purple-500/30"></div>
                                  <div>
                      <h3 className="text-2xl font-bold text-slate-100">Intelligence & Infrastructure</h3>
                      <p className="text-slate-400 text-sm">AI-powered intelligence and system infrastructure</p>
                    </div>
                  </div>
                  <Badge className="bg-purple-500/30 border-purple-400/50 text-purple-100 border text-sm px-3 py-1">
                    {modules.filter(m => m.category === 'intelligence' || m.category === 'infrastructure').length} Active
                                    </Badge>
                                  </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {modules.filter(m => m.category === 'intelligence' || m.category === 'infrastructure').map((module) => {
                    const IconComponent = module.icon
                    const isSpecialCard = ['memory-mesh', 'plugin-host', 'super-agent', 'integration-os'].includes(module.id)
                    return (
                      <Card
                        key={module.id}
                        className={`group relative bg-gradient-to-br from-slate-900/80 to-slate-800/50 border-slate-700/50 transition-all duration-500 cursor-pointer backdrop-blur-sm overflow-hidden ${
                          isSpecialCard 
                            ? 'hover:border-cyan-500/80 hover:shadow-2xl hover:shadow-cyan-500/30 hover:scale-[1.05] hover:bg-gradient-to-br hover:from-slate-800/90 hover:to-slate-700/70' 
                            : 'hover:border-purple-500/60 hover:shadow-2xl hover:shadow-purple-500/20 hover:scale-[1.02]'
                        }`}
                        onClick={() => handleModuleChange(module.id)}
                      >
                        {/* Special shimmer effect for enhanced cards */}
                        {isSpecialCard && (
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                        )}
                        
                        {/* Enhanced glow effect for special cards */}
                        {isSpecialCard && (
                          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
                        )}
                        
                        <CardHeader className="pb-4 relative z-10">
                          <div className="flex items-start justify-between mb-4">
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border transition-all duration-500 ${
                              isSpecialCard 
                                ? 'bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border-cyan-500/30 group-hover:from-cyan-500/40 group-hover:to-blue-500/40 group-hover:border-cyan-400/60 group-hover:shadow-lg group-hover:shadow-cyan-500/30 group-hover:scale-110' 
                                : 'bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-purple-500/30 group-hover:from-purple-500/30 group-hover:to-pink-500/30'
                            }`}>
                              <IconComponent className={`w-7 h-7 transition-all duration-500 ${
                                isSpecialCard 
                                  ? 'text-cyan-300 group-hover:text-cyan-100 group-hover:scale-110' 
                                  : 'text-purple-300 group-hover:text-purple-200'
                              }`} />
                                </div>
                                <div className="text-right">
                              <div className={`text-3xl font-bold ${getPerformanceColor(module.performance)} group-hover:scale-110 transition-transform duration-300`}>
                                    {module.performance}%
                                  </div>
                              <p className="text-xs text-slate-400 font-medium">Performance</p>
                            </div>
                          </div>
                          
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <CardTitle className="text-xl text-slate-100 group-hover:text-white transition-colors duration-300">
                                {module.name}
                              </CardTitle>
                              <Badge className={`${getStatusColor(module.status)} border text-xs px-2 py-1 font-medium`}>
                                {module.status}
                              </Badge>
                            </div>
                            
                            <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
                              <div 
                                className={`h-full transition-all duration-500 ${
                                  module.performance >= 90 ? 'bg-gradient-to-r from-green-400 to-emerald-500' :
                                  module.performance >= 70 ? 'bg-gradient-to-r from-yellow-400 to-orange-500' :
                                  'bg-gradient-to-r from-red-400 to-pink-500'
                                }`}
                                style={{ width: `${module.performance}%` }}
                              ></div>
                                </div>
                              </div>
                            </CardHeader>
                        
                        <CardContent className="pt-0 relative z-10">
                          <CardDescription className={`text-sm leading-relaxed transition-colors duration-300 ${
                            isSpecialCard 
                              ? 'text-slate-300 group-hover:text-cyan-100' 
                              : 'text-slate-300 group-hover:text-slate-200'
                          }`}>
                                {module.description}
                              </CardDescription>
                          
                          <div className="mt-4 flex items-center justify-between">
                            <div className="flex items-center gap-2 text-xs text-slate-400">
                              <div className={`w-2 h-2 rounded-full animate-pulse ${
                                isSpecialCard ? 'bg-cyan-400' : 'bg-purple-400'
                              }`}></div>
                              <span>Click to explore</span>
                            </div>
                            <div className={`transition-colors duration-300 ${
                              isSpecialCard 
                                ? 'text-cyan-400 group-hover:text-cyan-300' 
                                : 'text-purple-400 group-hover:text-purple-300'
                            }`}>
                              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                              </svg>
                            </div>
                          </div>
                            </CardContent>
                          </Card>
                        )
                      })}
                    </div>
                  </div>

              {/* Platform & Orchestration Modules Row */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-1 h-8 rounded-full bg-green-500/30"></div>
                    <div>
                      <h3 className="text-2xl font-bold text-slate-100">Platform & Orchestration</h3>
                      <p className="text-slate-400 text-sm">Advanced platform services and orchestration tools</p>
                    </div>
                  </div>
                  <Badge className="bg-green-500/30 border-green-400/50 text-green-100 border text-sm px-3 py-1">
                    {modules.filter(m => m.category === 'platform' || m.category === 'orchestration').length} Active
                  </Badge>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {modules.filter(m => m.category === 'platform' || m.category === 'orchestration').map((module) => {
                    const IconComponent = module.icon
                    const isSpecialCard = ['memory-mesh', 'plugin-host', 'super-agent', 'integration-os'].includes(module.id)
                    return (
                      <Card
                        key={module.id}
                        className={`group relative bg-gradient-to-br from-slate-900/80 to-slate-800/50 border-slate-700/50 transition-all duration-500 cursor-pointer backdrop-blur-sm overflow-hidden ${
                          isSpecialCard 
                            ? 'hover:border-cyan-500/80 hover:shadow-2xl hover:shadow-cyan-500/30 hover:scale-[1.05] hover:bg-gradient-to-br hover:from-slate-800/90 hover:to-slate-700/70' 
                            : 'hover:border-green-500/60 hover:shadow-2xl hover:shadow-green-500/20 hover:scale-[1.02]'
                        }`}
                        onClick={() => handleModuleChange(module.id)}
                      >
                        {/* Special shimmer effect for enhanced cards */}
                        {isSpecialCard && (
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                        )}
                        
                        {/* Enhanced glow effect for special cards */}
                        {isSpecialCard && (
                          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
                        )}
                        
                        <CardHeader className="pb-4 relative z-10">
                          <div className="flex items-start justify-between mb-4">
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border transition-all duration-500 ${
                              isSpecialCard 
                                ? 'bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border-cyan-500/30 group-hover:from-cyan-500/40 group-hover:to-blue-500/40 group-hover:border-cyan-400/60 group-hover:shadow-lg group-hover:shadow-cyan-500/30 group-hover:scale-110' 
                                : 'bg-gradient-to-br from-green-500/20 to-emerald-500/20 border-green-500/30 group-hover:from-green-500/30 group-hover:to-emerald-500/30'
                            }`}>
                              <IconComponent className={`w-7 h-7 transition-all duration-500 ${
                                isSpecialCard 
                                  ? 'text-cyan-300 group-hover:text-cyan-100 group-hover:scale-110' 
                                  : 'text-green-300 group-hover:text-green-200'
                              }`} />
                            </div>
                            <div className="text-right">
                              <div className={`text-3xl font-bold ${getPerformanceColor(module.performance)} group-hover:scale-110 transition-transform duration-300`}>
                                {module.performance}%
                              </div>
                              <p className="text-xs text-slate-400 font-medium">Performance</p>
                            </div>
                          </div>
                          
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <CardTitle className="text-xl text-slate-100 group-hover:text-white transition-colors duration-300">
                                {module.name}
                              </CardTitle>
                              <Badge className={`${getStatusColor(module.status)} border text-xs px-2 py-1 font-medium`}>
                                {module.status}
                              </Badge>
                            </div>
                            
                            <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
                              <div 
                                className={`h-full transition-all duration-500 ${
                                  module.performance >= 90 ? 'bg-gradient-to-r from-green-400 to-emerald-500' :
                                  module.performance >= 70 ? 'bg-gradient-to-r from-yellow-400 to-orange-500' :
                                  'bg-gradient-to-r from-red-400 to-pink-500'
                                }`}
                                style={{ width: `${module.performance}%` }}
                              ></div>
                            </div>
                          </div>
                        </CardHeader>
                        
                        <CardContent className="pt-0 relative z-10">
                          <CardDescription className={`text-sm leading-relaxed transition-colors duration-300 ${
                            isSpecialCard 
                              ? 'text-slate-300 group-hover:text-cyan-100' 
                              : 'text-slate-300 group-hover:text-slate-200'
                          }`}>
                            {module.description}
                          </CardDescription>
                          
                          <div className="mt-4 flex items-center justify-between">
                            <div className="flex items-center gap-2 text-xs text-slate-400">
                              <div className={`w-2 h-2 rounded-full animate-pulse ${
                                isSpecialCard ? 'bg-cyan-400' : 'bg-green-400'
                              }`}></div>
                              <span>Click to explore</span>
                            </div>
                            <div className={`transition-colors duration-300 ${
                              isSpecialCard 
                                ? 'text-cyan-400 group-hover:text-cyan-300' 
                                : 'text-green-400 group-hover:text-green-300'
                            }`}>
                              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                              </svg>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Individual Module Tabs */}
          {modules.map((module) => (
            <TabsContent key={module.id} value={module.id} className="relative">
              {/* Active Section Visual Indicator */}
              <div className="absolute -top-1 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent"></div>
              <div className="absolute -top-0.5 left-1/2 transform -translate-x-1/2 w-16 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full shadow-sm shadow-cyan-400/30"></div>
              <module.component />
            </TabsContent>
          ))}
        </Tabs>
      </div>

      {/* Footer Section */}
      <footer className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-t border-slate-700/50 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <VortexLogo size="md" showSubtitle={false} className="group-hover:scale-110 transition-transform duration-300" />
                  <div>
                    <p className="text-sm text-slate-300 font-medium bg-gradient-to-r from-cyan-300 to-purple-400 bg-clip-text text-transparent">
                      AI Platform
                    </p>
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
                    className="w-10 h-10 bg-slate-700/50 hover:bg-cyan-500/20 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 group shadow-lg shadow-slate-700/30 hover:shadow-cyan-500/30"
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
              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <VortexLogo size="sm" showSubtitle={false} className="opacity-60" />
                <span>© 2025. All rights reserved.</span>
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
