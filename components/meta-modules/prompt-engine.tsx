"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { SimpleModuleSection } from "@/components/ui/simple-module-section"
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
} from "lucide-react"

interface PromptTemplate {
  id: string
  name: string
  category: string
  description: string
  template: string
  parameters: string[]
}

interface OptimizationResult {
  original: string
  optimized: string
  improvements: string[]
  score: number
  timestamp: Date
}

export function PromptEngine() {
  const [prompt, setPrompt] = useState("")
  const [optimizedPrompt, setOptimizedPrompt] = useState("")
  const [isOptimizing, setIsOptimizing] = useState(false)
  const [optimizationType, setOptimizationType] = useState("clarity")
  const [temperature, setTemperature] = useState([0.7])
  const [maxTokens, setMaxTokens] = useState([1000])
  const [optimizationHistory, setOptimizationHistory] = useState<OptimizationResult[]>([])
  const [selectedTemplate, setSelectedTemplate] = useState<PromptTemplate | null>(null)
  const [metaPromptMode, setMetaPromptMode] = useState(false)
  const [chainOfThought, setChainOfThought] = useState(false)
  const [fewShotExamples, setFewShotExamples] = useState<string[]>([])
  const [promptComplexity, setPromptComplexity] = useState("intermediate")
  const [domainSpecialization, setDomainSpecialization] = useState("general")
  const [optimizationMetrics, setOptimizationMetrics] = useState({
    clarity: 85,
    specificity: 78,
    effectiveness: 92,
    coherence: 88,
  })

  const promptTemplates: PromptTemplate[] = [
    {
      id: "meta-prompt",
      name: "Meta-Prompt Generator",
      category: "Meta-Engineering",
      description: "Generate prompts that create other prompts with specific characteristics",
      template:
        "Create a prompt that will generate {output_type} with the following characteristics: {characteristics}. The prompt should be {complexity_level} and optimized for {target_model}.",
      parameters: ["output_type", "characteristics", "complexity_level", "target_model"],
    },
    {
      id: "chain-of-thought",
      name: "Chain of Thought Reasoning",
      category: "Reasoning",
      description: "Structure complex reasoning tasks with step-by-step thinking",
      template:
        "Let's think step by step about {problem}. First, identify the key components: {components}. Then, analyze each step: {analysis_steps}. Finally, synthesize the solution.",
      parameters: ["problem", "components", "analysis_steps"],
    },
    {
      id: "few-shot-learning",
      name: "Few-Shot Learning Template",
      category: "Learning",
      description: "Provide examples to guide AI behavior and output format",
      template:
        "Here are examples of {task_type}:\n\nExample 1: {example_1}\nExample 2: {example_2}\nExample 3: {example_3}\n\nNow, apply this pattern to: {new_input}",
      parameters: ["task_type", "example_1", "example_2", "example_3", "new_input"],
    },
    {
      id: "code-gen",
      name: "Code Generation",
      category: "Development",
      description: "Generate clean, efficient code with proper documentation",
      template:
        "Generate {language} code that {task}. Include comments and follow best practices. Consider edge cases and error handling.",
      parameters: ["language", "task"],
    },
    {
      id: "system-analysis",
      name: "System Analysis",
      category: "Technical",
      description: "Analyze complex systems and provide architectural insights",
      template:
        "Analyze the {system_type} system with focus on {analysis_focus}. Consider scalability, performance, and maintainability. Provide recommendations for {improvement_areas}.",
      parameters: ["system_type", "analysis_focus", "improvement_areas"],
    },
    {
      id: "creative-writing",
      name: "Creative Writing",
      category: "Content",
      description: "Create engaging creative content with specific style and tone",
      template:
        "Write a {content_type} about {topic} in a {tone} tone. Target audience: {audience}. Include {specific_elements} and maintain {style_guidelines}.",
      parameters: ["content_type", "topic", "tone", "audience", "specific_elements", "style_guidelines"],
    },
  ]

  const handleOptimize = async () => {
    setIsOptimizing(true)

    setTimeout(() => {
      const improvements = [
        "Enhanced clarity and specificity",
        "Added contextual framing",
        "Improved instruction structure",
        "Added error handling guidelines",
        "Optimized for better AI understanding",
        "Integrated domain-specific knowledge",
        "Added performance benchmarks",
        "Enhanced output formatting",
      ]

      let optimized = prompt

      // Apply meta-prompt enhancement
      if (metaPromptMode) {
        optimized = `[META-PROMPT MODE ACTIVATED]\n\nYou are an expert prompt engineer. Your task is to execute the following prompt with maximum effectiveness:\n\n${prompt}\n\nApproach this systematically:\n1. Understand the core objective\n2. Identify key requirements\n3. Apply domain expertise\n4. Validate your reasoning\n5. Provide comprehensive output\n\nOptimization Level: ${optimizationType.toUpperCase()}`
      }

      // Apply chain of thought
      if (chainOfThought) {
        optimized += `\n\n[CHAIN OF THOUGHT REASONING]\nLet's approach this step by step:\n1. First, analyze the problem\n2. Break down into components\n3. Consider each element carefully\n4. Synthesize the solution\n5. Validate the approach`
      }

      // Add domain specialization
      if (domainSpecialization !== "general") {
        optimized += `\n\n[DOMAIN SPECIALIZATION: ${domainSpecialization.toUpperCase()}]\nApply specialized knowledge and best practices from the ${domainSpecialization} domain.`
      }

      const result: OptimizationResult = {
        original: prompt,
        optimized,
        improvements: improvements.slice(0, Math.floor(Math.random() * 4) + 4),
        score: Math.floor(Math.random() * 15) + 85, // 85-100 score
        timestamp: new Date(),
      }

      setOptimizedPrompt(optimized)
      setOptimizationHistory((prev) => [result, ...prev.slice(0, 9)])

      // Update metrics
      setOptimizationMetrics({
        clarity: Math.floor(Math.random() * 20) + 80,
        specificity: Math.floor(Math.random() * 20) + 75,
        effectiveness: Math.floor(Math.random() * 15) + 85,
        coherence: Math.floor(Math.random() * 20) + 80,
      })

      setIsOptimizing(false)
    }, 2000)
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const handleTemplateSelection = () => {
    if (selectedTemplate) {
      setPrompt(selectedTemplate.template)
    }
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
          <CardHeader className="pb-3 relative z-10">
            <CardTitle className="text-sm text-green-300 flex items-center gap-2 font-medium">
              <div className="w-8 h-8 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-lg flex items-center justify-center border border-green-500/30 group-hover:from-green-500/40 group-hover:to-emerald-500/40 group-hover:border-green-400/60 group-hover:shadow-lg group-hover:shadow-green-500/30 group-hover:scale-110 transition-all duration-300">
                <Target className="w-4 h-4 text-green-300 group-hover:text-green-100 group-hover:scale-110 transition-all duration-300" />
              </div>
              Clarity Score
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-3xl font-bold text-green-300 mb-3 group-hover:scale-110 transition-transform duration-300">
              {optimizationMetrics.clarity}%
            </div>
            <div className="text-xs text-slate-400 mb-2 group-hover:text-green-200 transition-colors duration-300">+2% from last week</div>
            <p className="text-xs text-slate-400 group-hover:text-green-100 transition-colors duration-300">Prompt clarity and readability</p>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-orange-500/80 hover:shadow-2xl hover:shadow-orange-500/30 hover:scale-[1.05] hover:bg-gradient-to-br hover:from-slate-800/90 hover:to-slate-700/70 transition-all duration-300">
          {/* Shimmer Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-500/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
          <CardHeader className="pb-3 relative z-10">
            <CardTitle className="text-sm text-orange-300 flex items-center gap-2 font-medium">
              <div className="w-8 h-8 bg-gradient-to-br from-orange-500/20 to-amber-500/20 rounded-lg flex items-center justify-center border border-orange-500/30 group-hover:from-orange-500/40 group-hover:to-amber-500/40 group-hover:border-orange-400/60 group-hover:shadow-lg group-hover:shadow-orange-500/30 group-hover:scale-110 transition-all duration-300">
                <Layers className="w-4 h-4 text-orange-300 group-hover:text-orange-100 group-hover:scale-110 transition-all duration-300" />
              </div>
              Specificity
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-3xl font-bold text-orange-300 mb-3 group-hover:scale-110 transition-transform duration-300">
              {optimizationMetrics.specificity}%
            </div>
            <div className="text-xs text-slate-400 mb-2 group-hover:text-orange-200 transition-colors duration-300">+1% from last week</div>
            <p className="text-xs text-slate-400 group-hover:text-orange-100 transition-colors duration-300">Level of detail and precision</p>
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
                <TrendingUp className="w-4 h-4 text-blue-300 group-hover:text-blue-100 group-hover:scale-110 transition-all duration-300" />
              </div>
              Effectiveness
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-3xl font-bold text-blue-300 mb-3 group-hover:scale-110 transition-transform duration-300">
              {optimizationMetrics.effectiveness}%
            </div>
            <div className="text-xs text-slate-400 mb-2 group-hover:text-blue-200 transition-colors duration-300">+3% from last week</div>
            <p className="text-xs text-slate-400 group-hover:text-blue-100 transition-colors duration-300">Expected performance impact</p>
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
                <CheckCircle className="w-4 h-4 text-purple-300 group-hover:text-purple-100 group-hover:scale-110 transition-all duration-300" />
              </div>
              Coherence
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-3xl font-bold text-purple-300 mb-3 group-hover:scale-110 transition-transform duration-300">
              {optimizationMetrics.coherence}%
            </div>
            <div className="text-xs text-slate-400 mb-2 group-hover:text-purple-200 transition-colors duration-300">+2% from last week</div>
            <p className="text-xs text-slate-400 group-hover:text-purple-100 transition-colors duration-300">Logical flow and consistency</p>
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
            <TabsList className="bg-gradient-to-r from-slate-800/50 to-slate-900/50 border border-slate-700/50 hover:border-cyan-500/30 transition-all duration-300">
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
                          className="flex-1 gap-2 bg-transparent border-slate-700 text-slate-200"
                          onClick={() => copyToClipboard(optimizedPrompt)}
                        >
                          <Copy className="h-4 w-4" />
                          Copy Optimized
                        </Button>
                        <Button variant="outline" className="gap-2 bg-transparent border-slate-700 text-slate-200">
                          <FileText className="h-4 w-4" />
                          Export
                        </Button>
                      </div>

                      <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                        <div className="flex items-center gap-2 mb-2">
                          <BarChart3 className="h-4 w-4 text-cyan-400" />
                          <span className="text-sm font-medium text-slate-200">Optimization Score</span>
                        </div>
                        <div className="text-2xl font-bold text-cyan-300">{optimizationHistory[0]?.score || 0}%</div>
                        <div className="text-xs text-slate-400 mt-1">
                          {optimizationHistory[0]?.improvements.slice(0, 2).join(", ")}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="templates" className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">Prompt Templates</h3>
                <Button variant="outline" size="sm" className="gap-2 bg-transparent border-slate-700 text-slate-200">
                  <Sparkles className="h-4 w-4" />
                  Create Template
                </Button>
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {promptTemplates.map((template) => (
                  <Card
                    key={template.id}
                    className="cursor-pointer hover:border-cyan-500/50 transition-colors bg-slate-800/30 border-slate-700"
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base text-white">{template.name}</CardTitle>
                        <Badge variant="outline" className="border-slate-600 text-slate-300">
                          {template.category}
                        </Badge>
                      </div>
                      <CardDescription className="text-sm text-slate-300">{template.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="text-sm font-mono bg-slate-900/50 p-2 rounded text-xs text-slate-300 border border-slate-700">
                          {template.template.substring(0, 100)}...
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {template.parameters.map((param) => (
                            <Badge key={param} variant="outline" className="text-xs border-slate-600 text-slate-400">
                              {param}
                            </Badge>
                          ))}
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full bg-transparent border-slate-700 text-slate-200 hover:bg-cyan-600/20"
                          onClick={() => setSelectedTemplate(template)}
                        >
                          Use Template
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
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
                {optimizationHistory.length === 0 ? (
                  <Card className="bg-slate-800/50 border-slate-700">
                    <CardContent className="pt-6 text-center">
                      <p className="text-slate-400">
                        No optimization history yet. Start optimizing prompts to see results here.
                      </p>
                    </CardContent>
                  </Card>
                ) : (
                  optimizationHistory.map((result, index) => (
                    <Card key={index} className="bg-slate-800/50 border-slate-700">
                      <CardContent className="pt-4">
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <p className="text-sm font-medium text-white">Optimization Session #{index + 1}</p>
                            <p className="text-xs text-slate-400">{result.timestamp.toLocaleString()}</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="text-right">
                              <div className="text-sm font-bold text-cyan-300">{result.score}%</div>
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
                          <strong>Improvements:</strong> {result.improvements.slice(0, 2).join(", ")}
                          {result.improvements.length > 2 && "..."}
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
