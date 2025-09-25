"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { SimpleModuleSection } from "@/components/ui/simple-module-section"
import { Code, Play, Download, Settings, FileText, Zap, CheckCircle, AlertCircle, Clock } from "lucide-react"

interface CompilationJob {
  id: string
  name: string
  language: string
  status: "pending" | "compiling" | "completed" | "error"
  progress: number
  startTime: Date
  endTime?: Date
  inputSize: number
  outputSize?: number
  errors: string[]
  warnings: string[]
}

interface CodeTemplate {
  id: string
  name: string
  language: string
  description: string
  template: string
  category: string
}

export function MetaCompiler() {
  const [sourceCode, setSourceCode] = useState("")
  const [selectedLanguage, setSelectedLanguage] = useState("typescript")
  const [compiledOutput, setCompiledOutput] = useState("")
  const [isCompiling, setIsCompiling] = useState(false)
  const [optimizationLevel, setOptimizationLevel] = useState("standard")

  const [compilationJobs, setCompilationJobs] = useState<CompilationJob[]>([
    {
      id: "job1",
      name: "React Component",
      language: "typescript",
      status: "completed",
      progress: 100,
      startTime: new Date(Date.now() - 300000),
      endTime: new Date(Date.now() - 280000),
      inputSize: 2048,
      outputSize: 1856,
      errors: [],
      warnings: ["Unused variable 'temp'"],
    },
    {
      id: "job2",
      name: "API Handler",
      language: "javascript",
      status: "compiling",
      progress: 67,
      startTime: new Date(Date.now() - 45000),
      inputSize: 1024,
      errors: [],
      warnings: [],
    },
    {
      id: "job3",
      name: "Data Model",
      language: "python",
      status: "error",
      progress: 0,
      startTime: new Date(Date.now() - 120000),
      endTime: new Date(Date.now() - 100000),
      inputSize: 512,
      errors: ["Syntax error on line 23", "Undefined variable 'config'"],
      warnings: [],
    },
  ])

  const codeTemplates: CodeTemplate[] = [
    {
      id: "react-component",
      name: "React Component",
      language: "typescript",
      description: "Basic React functional component with TypeScript",
      template: `import React from 'react';\n\ninterface Props {\n  // Define props here\n}\n\nexport const Component: React.FC<Props> = (props) => {\n  return (\n    <div>\n      {/* Component content */}\n    </div>\n  );\n};`,
      category: "Frontend",
    },
    {
      id: "api-route",
      name: "API Route Handler",
      language: "typescript",
      description: "Next.js API route handler",
      template: `import { NextRequest, NextResponse } from 'next/server';\n\nexport async function GET(request: NextRequest) {\n  try {\n    // Handle GET request\n    return NextResponse.json({ success: true });\n  } catch (error) {\n    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });\n  }\n}`,
      category: "Backend",
    },
    {
      id: "data-model",
      name: "Data Model",
      language: "typescript",
      description: "TypeScript interface for data modeling",
      template: `export interface DataModel {\n  id: string;\n  name: string;\n  createdAt: Date;\n  updatedAt: Date;\n  // Add more fields as needed\n}\n\nexport type CreateDataModel = Omit<DataModel, 'id' | 'createdAt' | 'updatedAt'>;`,
      category: "Types",
    },
  ]

  const handleCompile = async () => {
    if (!sourceCode.trim()) return

    setIsCompiling(true)

    // Simulate compilation process
    setTimeout(() => {
      const optimizedCode = `// Compiled and optimized code\n${sourceCode}\n\n// Meta Compiler optimizations applied:\n// - Dead code elimination\n// - Variable hoisting optimization\n// - Bundle size reduction\n// - Performance enhancements`

      setCompiledOutput(optimizedCode)

      const newJob: CompilationJob = {
        id: Date.now().toString(),
        name: "Manual Compilation",
        language: selectedLanguage,
        status: "completed",
        progress: 100,
        startTime: new Date(Date.now() - 2000),
        endTime: new Date(),
        inputSize: sourceCode.length,
        outputSize: optimizedCode.length,
        errors: [],
        warnings: sourceCode.includes("console.log") ? ["Consider removing console.log statements"] : [],
      }

      setCompilationJobs((prev) => [newJob, ...prev.slice(0, 9)])
      setIsCompiling(false)
    }, 2000)
  }

  const useTemplate = (template: CodeTemplate) => {
    setSourceCode(template.template)
    setSelectedLanguage(template.language)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "compiling":
        return <Clock className="h-4 w-4 text-yellow-500" />
      case "error":
        return <AlertCircle className="h-4 w-4 text-red-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500"
      case "compiling":
        return "bg-yellow-500"
      case "error":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  }

  const formatDuration = (start: Date, end?: Date) => {
    const duration = (end || new Date()).getTime() - start.getTime()
    return `${(duration / 1000).toFixed(1)}s`
  }

  return (
    <div className="space-y-8">
      {/* Enhanced Header with Animated Title */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl flex items-center justify-center border border-purple-500/30 shadow-lg shadow-purple-500/20">
            <Code className="w-6 h-6 text-purple-300" />
          </div>
          <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-600 animate-pulse">
            Meta Compiler
          </h1>
        </div>
        <p className="text-lg text-slate-300 font-medium max-w-3xl mx-auto">
          Advanced code generation, compilation, and optimization system
        </p>
        <div className="flex items-center justify-center gap-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-sm text-green-400 font-medium">Active</span>
          <span className="text-slate-400">•</span>
          <span className="text-sm text-slate-300">Performance: 92%</span>
        </div>
      </div>

      <div className="space-y-6">
      <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-purple-500/60 hover:shadow-2xl hover:shadow-purple-500/20 hover:scale-[1.01] transition-all duration-300">
        {/* Shimmer Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500/5 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/3 to-pink-500/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
        <CardContent className="pt-6 relative z-10">
          <Tabs defaultValue="compile" className="space-y-4">
            <TabsList className="grid w-full grid-cols-4 bg-gradient-to-r from-slate-800/50 to-slate-900/50 border border-slate-700/50 hover:border-purple-500/30 transition-all duration-300">
              <TabsTrigger 
                value="compile"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500/30 data-[state=active]:to-pink-500/30 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-purple-500/20 text-slate-300 hover:text-white transition-all duration-300"
              >
                Compile
              </TabsTrigger>
              <TabsTrigger 
                value="templates"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500/30 data-[state=active]:to-pink-500/30 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-purple-500/20 text-slate-300 hover:text-white transition-all duration-300"
              >
                Templates
              </TabsTrigger>
              <TabsTrigger 
                value="jobs"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500/30 data-[state=active]:to-pink-500/30 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-purple-500/20 text-slate-300 hover:text-white transition-all duration-300"
              >
                Jobs
              </TabsTrigger>
              <TabsTrigger 
                value="settings"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500/30 data-[state=active]:to-pink-500/30 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-purple-500/20 text-slate-300 hover:text-white transition-all duration-300"
              >
                Settings
              </TabsTrigger>
            </TabsList>

            <TabsContent value="compile" className="space-y-4">
              <div className="grid gap-6 lg:grid-cols-2">
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Source Code</label>
                    <Textarea
                      placeholder="Enter your source code here..."
                      value={sourceCode}
                      onChange={(e) => setSourceCode(e.target.value)}
                      className="min-h-[300px] font-mono text-sm resize-none"
                    />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Language</label>
                      <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="typescript">TypeScript</SelectItem>
                          <SelectItem value="javascript">JavaScript</SelectItem>
                          <SelectItem value="python">Python</SelectItem>
                          <SelectItem value="rust">Rust</SelectItem>
                          <SelectItem value="go">Go</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Optimization</label>
                      <Select value={optimizationLevel} onValueChange={setOptimizationLevel}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="none">No Optimization</SelectItem>
                          <SelectItem value="basic">Basic</SelectItem>
                          <SelectItem value="standard">Standard</SelectItem>
                          <SelectItem value="aggressive">Aggressive</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Button onClick={handleCompile} disabled={!sourceCode.trim() || isCompiling} className="w-full gap-2">
                    <Play className="h-4 w-4" />
                    {isCompiling ? "Compiling..." : "Compile & Optimize"}
                  </Button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Compiled Output</label>
                    <Textarea
                      value={compiledOutput}
                      readOnly
                      className="min-h-[300px] font-mono text-sm resize-none"
                      placeholder="Compiled code will appear here..."
                    />
                  </div>

                  {compiledOutput && (
                    <div className="flex gap-2">
                      <Button variant="outline" className="flex-1 gap-2 bg-transparent">
                        <Download className="h-4 w-4" />
                        Download
                      </Button>
                      <Button variant="outline" className="gap-2 bg-transparent">
                        <FileText className="h-4 w-4" />
                        Export
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="templates" className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Code Templates</h3>
                <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                  <Code className="h-4 w-4" />
                  Create Template
                </Button>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {codeTemplates.map((template) => (
                  <Card key={template.id} className="cursor-pointer hover:bg-muted/50 transition-colors">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base">{template.name}</CardTitle>
                        <Badge variant="secondary">{template.category}</Badge>
                      </div>
                      <CardDescription className="text-sm">{template.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="text-sm font-mono bg-muted p-2 rounded text-xs max-h-20 overflow-hidden">
                          {template.template.split("\n").slice(0, 3).join("\n")}
                          {template.template.split("\n").length > 3 && "..."}
                        </div>
                        <div className="flex items-center justify-between">
                          <Badge variant="outline" className="text-xs">
                            {template.language}
                          </Badge>
                          <Button
                            variant="outline"
                            size="sm"
                            className="bg-transparent"
                            onClick={() => useTemplate(template)}
                          >
                            Use Template
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="jobs" className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Compilation Jobs</h3>
                <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                  <Zap className="h-4 w-4" />
                  Clear Completed
                </Button>
              </div>

              <div className="space-y-3">
                {compilationJobs.map((job) => (
                  <Card key={job.id}>
                    <CardContent className="pt-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          {getStatusIcon(job.status)}
                          <div>
                            <p className="text-sm font-medium">{job.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {job.language} • {formatFileSize(job.inputSize)}
                              {job.outputSize && ` → ${formatFileSize(job.outputSize)}`}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge variant="outline">{job.status}</Badge>
                          <p className="text-xs text-muted-foreground mt-1">
                            {formatDuration(job.startTime, job.endTime)}
                          </p>
                        </div>
                      </div>

                      {job.status === "compiling" && (
                        <div className="space-y-1 mb-3">
                          <div className="flex justify-between text-sm">
                            <span>Progress</span>
                            <span>{job.progress}%</span>
                          </div>
                          <Progress value={job.progress} className="h-2" />
                        </div>
                      )}

                      {(job.errors.length > 0 || job.warnings.length > 0) && (
                        <div className="space-y-2">
                          {job.errors.length > 0 && (
                            <div>
                              <p className="text-xs font-medium text-red-500 mb-1">Errors:</p>
                              {job.errors.map((error, index) => (
                                <p key={index} className="text-xs text-red-400">
                                  {error}
                                </p>
                              ))}
                            </div>
                          )}
                          {job.warnings.length > 0 && (
                            <div>
                              <p className="text-xs font-medium text-yellow-500 mb-1">Warnings:</p>
                              {job.warnings.map((warning, index) => (
                                <p key={index} className="text-xs text-yellow-400">
                                  {warning}
                                </p>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="settings" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="h-5 w-5" />
                    Compiler Configuration
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Default Language</label>
                      <Select defaultValue="typescript">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="typescript">TypeScript</SelectItem>
                          <SelectItem value="javascript">JavaScript</SelectItem>
                          <SelectItem value="python">Python</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Auto-compile</label>
                      <Select defaultValue="disabled">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="enabled">Enabled</SelectItem>
                          <SelectItem value="disabled">Disabled</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-medium">Optimization Settings</h4>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Tree Shaking</label>
                        <Select defaultValue="enabled">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="enabled">Enabled</SelectItem>
                            <SelectItem value="disabled">Disabled</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Minification</label>
                        <Select defaultValue="production">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="always">Always</SelectItem>
                            <SelectItem value="production">Production Only</SelectItem>
                            <SelectItem value="never">Never</SelectItem>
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
