"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { useMetaCompiler } from "@/hooks/use-meta-compiler"
import { Code, Play, Download, Settings, FileText, Zap, CheckCircle, AlertCircle, Clock, TrendingUp, Loader2, X } from "lucide-react"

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
  const [selectedLanguage, setSelectedLanguage] = useState("python")
  const [compiledOutput, setCompiledOutput] = useState("")
  const [optimizationLevel, setOptimizationLevel] = useState("medium")
  const [downloadFeedback, setDownloadFeedback] = useState("")
  const [exportFeedback, setExportFeedback] = useState("")
  const [compilationDetails, setCompilationDetails] = useState<any>(null)

  // Clear output and details
  const handleClear = () => {
    setCompiledOutput("");
    setCompilationDetails(null);
  };

  // Use the Meta Compiler hook
  const { stats, history, isLoading, error, isCompiling, compileCode } = useMetaCompiler()

  // Debug: Monitor compiledOutput state changes
  useEffect(() => {
    console.log('=== STATE CHANGE DEBUG ===');
    console.log('compiledOutput state changed to:', compiledOutput);
    console.log('compiledOutput type:', typeof compiledOutput);
    console.log('compiledOutput length:', compiledOutput?.length);
    console.log('compiledOutput === ""', compiledOutput === "");
    console.log('compiledOutput === null', compiledOutput === null);
    console.log('compiledOutput === undefined', compiledOutput === undefined);
  }, [compiledOutput]);

  // Handle compilation
  const handleCompile = async () => {
    console.log('=== HANDLE COMPILE CALLED ===');
    console.log('Source code:', sourceCode);
    console.log('Selected language:', selectedLanguage);
    console.log('Optimization level:', optimizationLevel);
    
    if (!sourceCode.trim()) return;
    
    console.log('Calling compileCode...');
    const result = await compileCode(sourceCode, selectedLanguage, optimizationLevel);
    console.log('compileCode returned:', result);
    if (result) {
      // Debug logging
      console.log('=== COMPONENT DEBUG ===');
      console.log('Compilation result:', JSON.stringify(result, null, 2));
      console.log('Result.compiledOutput:', result.compiledOutput);
      console.log('Result.compiledOutput type:', typeof result.compiledOutput);
      console.log('Result.compiledOutput length:', result.compiledOutput?.length);
      
      // The result.compiledOutput now contains the actual execution output
      // from the new meta compiler system
      let output = result.compiledOutput;
      
      // If there's no execution output, show the optimized code
      if (!output || output.trim() === '') {
        output = 'No output generated. Check the source code for errors.';
      }
      
      console.log('Final output to display:', output);
      console.log('Final output type:', typeof output);
      console.log('Final output length:', output?.length);
      console.log('Setting compiledOutput state...');
      setCompiledOutput(output);
      setCompilationDetails(result);
      console.log('State set complete');
    }
  };

  // Handle download
  const handleDownload = () => {
    if (!compiledOutput) return;
    
    try {
      const blob = new Blob([compiledOutput], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `compiled_${selectedLanguage}_${Date.now()}.${getFileExtension(selectedLanguage)}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      setDownloadFeedback("Downloaded!");
      setTimeout(() => setDownloadFeedback(""), 2000);
    } catch (error) {
      console.error('Download failed:', error);
    }
  };

  // Handle export
  const handleExport = () => {
    if (!compiledOutput) return;
    
    try {
      const exportData = {
        sourceCode,
        compiledOutput,
        language: selectedLanguage,
        optimizationLevel,
        timestamp: new Date().toISOString(),
        metadata: {
          originalSize: sourceCode.length,
          compiledSize: compiledOutput.length,
          compressionRatio: Math.round((1 - compiledOutput.length / sourceCode.length) * 100)
        }
      };
      
      const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `compilation_export_${Date.now()}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      setExportFeedback("Exported!");
      setTimeout(() => setExportFeedback(""), 2000);
    } catch (error) {
      console.error('Export failed:', error);
    }
  };

  // Get file extension based on language
  const getFileExtension = (language: string): string => {
    const extensions: { [key: string]: string } = {
      'python': 'py',
      'javascript': 'js',
      'typescript': 'ts',
      'java': 'java',
      'cpp': 'cpp',
      'c': 'c'
    };
    return extensions[language] || 'txt';
  };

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

  // handleCompile function is now provided by the useMetaCompiler hook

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

      {/* Statistics Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {isLoading ? (
          // Loading state
          Array.from({ length: 4 }).map((_, index) => (
            <Card key={index} className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <div className="h-4 bg-slate-700/50 rounded animate-pulse"></div>
                    <div className="h-8 bg-slate-700/50 rounded animate-pulse"></div>
                  </div>
                  <div className="h-8 w-8 bg-slate-700/50 rounded animate-pulse"></div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : error ? (
          // Error state
          <div className="col-span-full">
            <Card className="bg-red-500/10 border-red-500/30">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 text-red-400">
                  <AlertCircle className="h-5 w-5" />
                  <span>Failed to load statistics: {error}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : stats ? (
          // Dynamic statistics cards
          [
            {
              id: 'total',
              title: 'Total Compilations',
              value: stats?.totalCompilations || 0,
              icon: 'Code',
              color: 'purple',
              trend: stats?.trends?.totalCompilations || '+',
              description: 'Total compilations processed'
            },
            {
              id: 'success',
              title: 'Success Rate',
              value: `${stats?.successRate || 0}%`,
              icon: 'CheckCircle',
              color: 'green',
              trend: stats?.trends?.successRate || '+',
              description: 'Successful compilation rate'
            },
            {
              id: 'time',
              title: 'Avg. Compile Time',
              value: `${stats?.avgCompileTime || 0}s`,
              icon: 'Clock',
              color: 'blue',
              trend: stats?.trends?.avgCompileTime || '-',
              description: 'Average compilation time'
            },
            {
              id: 'lines',
              title: 'Total Lines',
              value: stats?.totalLines || 0,
              icon: 'FileText',
              color: 'orange',
              trend: stats?.trends?.totalLines || '+',
              description: 'Total lines compiled'
            }
          ].map((card) => {
            const getIcon = (iconName: string) => {
              switch (iconName) {
                case 'Code': return Code;
                case 'CheckCircle': return CheckCircle;
                case 'Clock': return Clock;
                case 'FileText': return FileText;
                default: return Code;
              }
            };

            const getColorClasses = (color: string) => {
              switch (color) {
                case 'purple':
                  return {
                    border: 'hover:border-purple-500/60',
                    shadow: 'hover:shadow-purple-500/20',
                    text: 'group-hover:text-purple-200',
                    value: 'group-hover:text-purple-100',
                    icon: 'text-purple-400 group-hover:text-purple-300',
                    trend: 'text-purple-300',
                    shimmer: 'via-purple-500/10'
                  };
                case 'green':
                  return {
                    border: 'hover:border-green-500/60',
                    shadow: 'hover:shadow-green-500/20',
                    text: 'group-hover:text-green-200',
                    value: 'group-hover:text-green-100',
                    icon: 'text-green-400 group-hover:text-green-300',
                    trend: 'text-green-300',
                    shimmer: 'via-green-500/10'
                  };
                case 'blue':
                  return {
                    border: 'hover:border-blue-500/60',
                    shadow: 'hover:shadow-blue-500/20',
                    text: 'group-hover:text-blue-200',
                    value: 'group-hover:text-blue-100',
                    icon: 'text-blue-400 group-hover:text-blue-300',
                    trend: 'text-blue-300',
                    shimmer: 'via-blue-500/10'
                  };
                case 'orange':
                  return {
                    border: 'hover:border-orange-500/60',
                    shadow: 'hover:shadow-orange-500/20',
                    text: 'group-hover:text-orange-200',
                    value: 'group-hover:text-orange-100',
                    icon: 'text-orange-400 group-hover:text-orange-300',
                    trend: 'text-orange-300',
                    shimmer: 'via-orange-500/10'
                  };
                default:
                  return {
                    border: 'hover:border-cyan-500/60',
                    shadow: 'hover:shadow-cyan-500/20',
                    text: 'group-hover:text-cyan-200',
                    value: 'group-hover:text-cyan-100',
                    icon: 'text-cyan-400 group-hover:text-cyan-300',
                    trend: 'text-cyan-300',
                    shimmer: 'via-cyan-500/10'
                  };
              }
            };

            const IconComponent = getIcon(card.icon);
            const colors = getColorClasses(card.color);

            return (
              <Card 
                key={card.id} 
                className={`group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 ${colors.border} hover:shadow-2xl ${colors.shadow} hover:scale-[1.05] transition-all duration-500`}
              >
                {/* Shimmer Effect */}
                <div className={`absolute inset-0 bg-gradient-to-r from-transparent ${colors.shimmer} to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out`}></div>
                
                {/* Glow Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${colors.shimmer.replace('/10', '/5')} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg`}></div>
                
                <CardContent className="pt-6 relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="space-y-1">
                      <p className={`text-sm font-medium text-slate-300 ${colors.text} transition-colors duration-300`}>
                        {card.title}
                      </p>
                      <p className={`text-xs text-slate-400 group-hover:text-slate-300 transition-colors duration-300`}>
                        {card.description}
                      </p>
                    </div>
                    <div className="relative">
                      <IconComponent className={`h-8 w-8 ${colors.icon} transition-all duration-300 group-hover:scale-110`} />
                      {/* Floating particles around icon */}
                      <div className="absolute -top-1 -right-1 w-2 h-2 bg-white/20 rounded-full animate-ping"></div>
                      <div className="absolute -bottom-1 -left-1 w-1 h-1 bg-white/30 rounded-full animate-pulse"></div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    {/* Auto-shining value */}
                    <div className="relative">
                      <p className={`text-3xl font-black ${colors.value} transition-all duration-300 animate-pulse`}>
                        {card.value}
                      </p>
                      {/* Shining overlay on value */}
                      <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out`}></div>
                    </div>
                    
                    {/* Trend indicator */}
                    <div className="flex items-center gap-2">
                      <TrendingUp className={`h-4 w-4 ${colors.trend}`} />
                      <span className={`text-sm font-medium ${colors.trend}`}>
                        {card.trend}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        ) : (
          // Fallback when stats is null
          <div className="col-span-full">
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 text-slate-400">
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>Loading statistics...</span>
            </div>
              </CardContent>
            </Card>
          </div>
        )}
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

                  <div className="flex gap-2">
                    <Button onClick={handleCompile} disabled={!sourceCode.trim() || isCompiling} className="flex-1 gap-2">
                      <Play className="h-4 w-4" />
                      {isCompiling ? "Compiling..." : "Compile & Optimize"}
                    </Button>
                    <Button 
                      onClick={handleClear}
                      variant="outline"
                      className="gap-2 bg-transparent hover:bg-red-500/10 hover:border-red-500/50 transition-all duration-300"
                    >
                      <X className="h-4 w-4" />
                      Clear
                    </Button>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Execution Output</label>
                    <Textarea
                      value={compiledOutput}
                      readOnly
                      className="min-h-[300px] font-mono text-sm resize-none"
                      placeholder="Code execution output will appear here..."
                    />
                  </div>

                  {compilationDetails && (
                    <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                      <h4 className="text-sm font-medium text-blue-900 dark:text-blue-100 mb-3">Compilation Details</h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                        <div>
                          <span className="text-blue-700 dark:text-blue-300 font-medium">Language:</span>
                          <p className="text-blue-900 dark:text-blue-100">{compilationDetails.language}</p>
                        </div>
                        <div>
                          <span className="text-blue-700 dark:text-blue-300 font-medium">Optimization:</span>
                          <p className="text-blue-900 dark:text-blue-100 capitalize">{compilationDetails.optimizationLevel}</p>
                        </div>
                        <div>
                          <span className="text-blue-700 dark:text-blue-300 font-medium">Compile Time:</span>
                          <p className="text-blue-900 dark:text-blue-100">{compilationDetails.compilationTime}ms</p>
                        </div>
                        <div>
                          <span className="text-blue-700 dark:text-blue-300 font-medium">Status:</span>
                          <p className={`text-blue-900 dark:text-blue-100 ${compilationDetails.success ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                            {compilationDetails.success ? 'Success' : 'Failed'}
                          </p>
                        </div>
                      </div>
                      {compilationDetails.warnings && compilationDetails.warnings.length > 0 && (
                        <div className="mt-3">
                          <span className="text-yellow-700 dark:text-yellow-300 font-medium text-xs">Warnings:</span>
                          <ul className="text-yellow-900 dark:text-yellow-100 text-xs mt-1">
                            {compilationDetails.warnings.map((warning: string, index: number) => (
                              <li key={index}>• {warning}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {compilationDetails.errors && compilationDetails.errors.length > 0 && (
                        <div className="mt-3">
                          <span className="text-red-700 dark:text-red-300 font-medium text-xs">Errors:</span>
                          <ul className="text-red-900 dark:text-red-100 text-xs mt-1">
                            {compilationDetails.errors.map((error: string, index: number) => (
                              <li key={index}>• {error}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}

                  {compiledOutput && (
                      <div className="space-y-2">
                    <div className="flex gap-2">
                          <Button 
                            variant="outline" 
                            className="flex-1 gap-2 bg-transparent hover:bg-purple-500/10 hover:border-purple-500/50 transition-all duration-300"
                            onClick={handleDownload}
                          >
                        <Download className="h-4 w-4" />
                        Download
                      </Button>
                          <Button 
                            variant="outline" 
                            className="gap-2 bg-transparent hover:bg-purple-500/10 hover:border-purple-500/50 transition-all duration-300"
                            onClick={handleExport}
                          >
                        <FileText className="h-4 w-4" />
                        Export
                      </Button>
                        </div>
                        {(downloadFeedback || exportFeedback) && (
                          <div className="flex items-center gap-2 text-sm">
                            {downloadFeedback && (
                              <div className="flex items-center gap-1 text-green-400 animate-pulse">
                                <CheckCircle className="h-4 w-4" />
                                <span>{downloadFeedback}</span>
                              </div>
                            )}
                            {exportFeedback && (
                              <div className="flex items-center gap-1 text-green-400 animate-pulse">
                                <CheckCircle className="h-4 w-4" />
                                <span>{exportFeedback}</span>
                              </div>
                            )}
                          </div>
                        )}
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
