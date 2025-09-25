"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SimpleModuleSection } from "@/components/ui/simple-module-section"
import { Search, Database, FileText, Upload, Download, Settings, Zap, Brain, BookOpen, Filter } from "lucide-react"

interface Document {
  id: string
  title: string
  content: string
  type: string
  size: number
  indexed: boolean
  lastModified: Date
  embeddings: number
  relevanceScore?: number
}

interface KnowledgeBase {
  id: string
  name: string
  description: string
  documents: number
  size: string
  lastUpdated: Date
  status: "active" | "indexing" | "error"
}

interface RAGQuery {
  id: string
  query: string
  results: number
  avgRelevance: number
  timestamp: Date
  processingTime: number
}

export function RAGEngine() {
  const [query, setQuery] = useState("")
  const [searchResults, setSearchResults] = useState<Document[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [selectedKB, setSelectedKB] = useState("general")
  const [generatedResponse, setGeneratedResponse] = useState("")

  const [knowledgeBases, setKnowledgeBases] = useState<KnowledgeBase[]>([
    {
      id: "general",
      name: "General Knowledge",
      description: "Comprehensive general knowledge base",
      documents: 1247,
      size: "2.4 GB",
      lastUpdated: new Date(Date.now() - 3600000),
      status: "active",
    },
    {
      id: "technical",
      name: "Technical Documentation",
      description: "Programming and technical resources",
      documents: 892,
      size: "1.8 GB",
      lastUpdated: new Date(Date.now() - 7200000),
      status: "active",
    },
    {
      id: "research",
      name: "Research Papers",
      description: "Academic and research publications",
      documents: 456,
      size: "3.1 GB",
      lastUpdated: new Date(Date.now() - 1800000),
      status: "indexing",
    },
  ])

  const [documents, setDocuments] = useState<Document[]>([
    {
      id: "doc1",
      title: "Introduction to Machine Learning",
      content: "Machine learning is a subset of artificial intelligence that focuses on algorithms...",
      type: "PDF",
      size: 2048000,
      indexed: true,
      lastModified: new Date(Date.now() - 86400000),
      embeddings: 1024,
    },
    {
      id: "doc2",
      title: "React Best Practices",
      content: "React is a JavaScript library for building user interfaces...",
      type: "Markdown",
      size: 512000,
      indexed: true,
      lastModified: new Date(Date.now() - 172800000),
      embeddings: 512,
    },
    {
      id: "doc3",
      title: "Database Design Principles",
      content: "Database design is the process of producing a detailed data model...",
      type: "DOCX",
      size: 1024000,
      indexed: false,
      lastModified: new Date(Date.now() - 259200000),
      embeddings: 0,
    },
  ])

  const [queryHistory, setQueryHistory] = useState<RAGQuery[]>([
    {
      id: "q1",
      query: "machine learning algorithms",
      results: 15,
      avgRelevance: 0.89,
      timestamp: new Date(Date.now() - 1800000),
      processingTime: 234,
    },
    {
      id: "q2",
      query: "react component patterns",
      results: 8,
      avgRelevance: 0.92,
      timestamp: new Date(Date.now() - 3600000),
      processingTime: 187,
    },
  ])

  const ragMetrics = [
    { label: "Total Documents", value: "2,595", trend: "+127", description: "Indexed documents" },
    { label: "Knowledge Bases", value: "3", trend: "+1", description: "Active collections" },
    { label: "Avg Relevance", value: "91%", trend: "+2%", description: "Search accuracy" },
    { label: "Query Speed", value: "210ms", trend: "-15ms", description: "Average response time" },
  ]

  const handleSearch = async () => {
    if (!query.trim()) return

    setIsSearching(true)

    // Simulate RAG search
    setTimeout(() => {
      const mockResults: Document[] = [
        {
          id: "result1",
          title: `Relevant document for: ${query}`,
          content: `This document contains information about ${query}. It provides comprehensive coverage of the topic with detailed explanations and examples.`,
          type: "PDF",
          size: 1024000,
          indexed: true,
          lastModified: new Date(Date.now() - 86400000),
          embeddings: 768,
          relevanceScore: 0.94,
        },
        {
          id: "result2",
          title: `Secondary resource: ${query}`,
          content: `Additional context and information related to ${query}. This resource complements the primary findings.`,
          type: "Markdown",
          size: 512000,
          indexed: true,
          lastModified: new Date(Date.now() - 172800000),
          embeddings: 512,
          relevanceScore: 0.87,
        },
      ]

      setSearchResults(mockResults)

      // Generate response based on retrieved documents
      const response = `Based on the retrieved documents, here's what I found about "${query}":\n\n${mockResults.map((doc) => `• ${doc.content}`).join("\n\n")}\n\nThis information is synthesized from ${mockResults.length} relevant documents with an average relevance score of ${((mockResults.reduce((sum, doc) => sum + (doc.relevanceScore || 0), 0) / mockResults.length) * 100).toFixed(1)}%.`

      setGeneratedResponse(response)

      // Add to query history
      const newQuery: RAGQuery = {
        id: Date.now().toString(),
        query,
        results: mockResults.length,
        avgRelevance: mockResults.reduce((sum, doc) => sum + (doc.relevanceScore || 0), 0) / mockResults.length,
        timestamp: new Date(),
        processingTime: Math.floor(Math.random() * 200) + 150,
      }

      setQueryHistory((prev) => [newQuery, ...prev.slice(0, 9)])
      setIsSearching(false)
    }, 1500)
  }

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  }

  const formatTimeAgo = (date: Date) => {
    const minutes = Math.floor((Date.now() - date.getTime()) / 60000)
    if (minutes < 1) return "Just now"
    if (minutes < 60) return `${minutes}m ago`
    const hours = Math.floor(minutes / 60)
    if (hours < 24) return `${hours}h ago`
    return `${Math.floor(hours / 24)}d ago`
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500"
      case "indexing":
        return "bg-yellow-500"
      case "error":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "active":
        return "default"
      case "indexing":
        return "secondary"
      case "error":
        return "destructive"
      default:
        return "outline"
    }
  }

  return (
    <div className="space-y-8">
      {/* Enhanced Header with Animated Title */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-emerald-500/20 to-green-500/20 rounded-2xl flex items-center justify-center border border-emerald-500/30 shadow-lg shadow-emerald-500/20">
            <Search className="w-6 h-6 text-emerald-300" />
          </div>
          <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-green-500 to-teal-600 animate-pulse">
            RAG Engine
          </h1>
        </div>
        <p className="text-lg text-slate-300 font-medium max-w-3xl mx-auto">
          Retrieval-Augmented Generation system for intelligent document search and synthesis
        </p>
        <div className="flex items-center justify-center gap-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-sm text-green-400 font-medium">Active</span>
          <span className="text-slate-400">•</span>
          <span className="text-sm text-slate-300">Performance: 88%</span>
        </div>
      </div>

      <div className="space-y-6">
      <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 hover:border-emerald-500/60 hover:shadow-2xl hover:shadow-emerald-500/20 hover:scale-[1.01] transition-all duration-300">
        {/* Shimmer Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-500/5 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/3 to-green-500/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
        <CardContent className="pt-6 relative z-10">
          <Tabs defaultValue="search" className="space-y-4">
            <TabsList className="grid w-full grid-cols-4 bg-gradient-to-r from-slate-800/50 to-slate-900/50 border border-slate-700/50 hover:border-emerald-500/30 transition-all duration-300">
              <TabsTrigger 
                value="search"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500/30 data-[state=active]:to-green-500/30 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-emerald-500/20 text-slate-300 hover:text-white transition-all duration-300"
              >
                Search & Generate
              </TabsTrigger>
              <TabsTrigger 
                value="knowledge"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500/30 data-[state=active]:to-green-500/30 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-emerald-500/20 text-slate-300 hover:text-white transition-all duration-300"
              >
                Knowledge Bases
              </TabsTrigger>
              <TabsTrigger 
                value="documents"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500/30 data-[state=active]:to-green-500/30 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-emerald-500/20 text-slate-300 hover:text-white transition-all duration-300"
              >
                Documents
              </TabsTrigger>
              <TabsTrigger 
                value="analytics"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500/30 data-[state=active]:to-green-500/30 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-emerald-500/20 text-slate-300 hover:text-white transition-all duration-300"
              >
                Analytics
              </TabsTrigger>
            </TabsList>

            <TabsContent value="search" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Query Interface</CardTitle>
                  <CardDescription>Search knowledge bases and generate responses</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-2">
                    <div className="flex-1">
                      <Input
                        placeholder="Enter your query..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                      />
                    </div>
                    <Select value={selectedKB} onValueChange={setSelectedKB}>
                      <SelectTrigger className="w-48">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">General Knowledge</SelectItem>
                        <SelectItem value="technical">Technical Docs</SelectItem>
                        <SelectItem value="research">Research Papers</SelectItem>
                        <SelectItem value="all">All Knowledge Bases</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button onClick={handleSearch} disabled={isSearching || !query.trim()} className="gap-2">
                      <Search className="h-4 w-4" />
                      {isSearching ? "Searching..." : "Search"}
                    </Button>
                  </div>

                  {searchResults.length > 0 && (
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-medium mb-3">Retrieved Documents</h4>
                        <div className="space-y-2">
                          {searchResults.map((doc) => (
                            <Card key={doc.id}>
                              <CardContent className="pt-3">
                                <div className="flex items-center justify-between mb-2">
                                  <div className="flex items-center gap-2">
                                    <FileText className="h-4 w-4" />
                                    <span className="font-medium text-sm">{doc.title}</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Badge variant="outline">{doc.type}</Badge>
                                    {doc.relevanceScore && (
                                      <Badge variant="secondary">{Math.round(doc.relevanceScore * 100)}% match</Badge>
                                    )}
                                  </div>
                                </div>
                                <p className="text-sm text-muted-foreground">{doc.content}</p>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </div>

                      {generatedResponse && (
                        <div>
                          <h4 className="font-medium mb-3">Generated Response</h4>
                          <Card>
                            <CardContent className="pt-4">
                              <Textarea value={generatedResponse} readOnly className="min-h-[200px] resize-none" />
                              <div className="flex gap-2 mt-3">
                                <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                                  <Download className="h-4 w-4" />
                                  Export
                                </Button>
                                <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                                  <Brain className="h-4 w-4" />
                                  Refine
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="space-y-3">
                    <h4 className="font-medium">Recent Queries</h4>
                    {queryHistory.map((q) => (
                      <Card key={q.id}>
                        <CardContent className="pt-3">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium">{q.query}</p>
                              <p className="text-xs text-muted-foreground">
                                {q.results} results • {Math.round(q.avgRelevance * 100)}% relevance • {q.processingTime}
                                ms
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-xs text-muted-foreground">{formatTimeAgo(q.timestamp)}</p>
                              <Button variant="ghost" size="sm" onClick={() => setQuery(q.query)}>
                                Rerun
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="knowledge" className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Knowledge Bases</h3>
                <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                  <Database className="h-4 w-4" />
                  Create Knowledge Base
                </Button>
              </div>

              <div className="space-y-4">
                {knowledgeBases.map((kb) => (
                  <Card key={kb.id}>
                    <CardContent className="pt-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <BookOpen className="h-5 w-5" />
                          <div>
                            <h4 className="font-medium">{kb.name}</h4>
                            <p className="text-sm text-muted-foreground">{kb.description}</p>
                          </div>
                        </div>
                        <Badge variant={getStatusBadgeVariant(kb.status)}>{kb.status}</Badge>
                      </div>

                      <div className="grid gap-4 md:grid-cols-4 mb-4">
                        <div>
                          <p className="text-xs text-muted-foreground">Documents</p>
                          <p className="text-sm font-medium">{kb.documents.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Size</p>
                          <p className="text-sm font-medium">{kb.size}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Last Updated</p>
                          <p className="text-sm font-medium">{formatTimeAgo(kb.lastUpdated)}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Status</p>
                          <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${getStatusColor(kb.status)}`} />
                            <span className="text-sm">{kb.status}</span>
                          </div>
                        </div>
                      </div>

                      {kb.status === "indexing" && (
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Indexing Progress</span>
                            <span>67%</span>
                          </div>
                          <Progress value={67} className="h-2" />
                        </div>
                      )}

                      <div className="flex gap-2 mt-4">
                        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                          <Settings className="h-4 w-4" />
                          Configure
                        </Button>
                        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                          <Upload className="h-4 w-4" />
                          Add Documents
                        </Button>
                        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                          <Zap className="h-4 w-4" />
                          Reindex
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="documents" className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Document Library</h3>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                    <Filter className="h-4 w-4" />
                    Filter
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                    <Upload className="h-4 w-4" />
                    Upload
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                {documents.map((doc) => (
                  <Card key={doc.id}>
                    <CardContent className="pt-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <FileText className="h-5 w-5" />
                          <div>
                            <h4 className="font-medium">{doc.title}</h4>
                            <p className="text-sm text-muted-foreground">
                              {doc.type} • {formatFileSize(doc.size)} • {formatTimeAgo(doc.lastModified)}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={doc.indexed ? "default" : "secondary"}>
                            {doc.indexed ? "Indexed" : "Pending"}
                          </Badge>
                          {doc.indexed && <Badge variant="outline">{doc.embeddings} embeddings</Badge>}
                        </div>
                      </div>

                      <p className="text-sm text-muted-foreground mb-3">{doc.content.substring(0, 150)}...</p>

                      {!doc.indexed && (
                        <div className="space-y-2 mb-3">
                          <div className="flex justify-between text-sm">
                            <span>Indexing Progress</span>
                            <span>0%</span>
                          </div>
                          <Progress value={0} className="h-2" />
                        </div>
                      )}

                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                          <Search className="h-4 w-4" />
                          Search in Document
                        </Button>
                        {!doc.indexed && (
                          <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                            <Zap className="h-4 w-4" />
                            Index Now
                          </Button>
                        )}
                        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                          <Download className="h-4 w-4" />
                          Download
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="analytics" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {ragMetrics.map((metric, index) => (
                  <Card key={index}>
                    <CardContent className="pt-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">{metric.label}</span>
                        <Badge variant="outline" className="text-xs">
                          {metric.trend}
                        </Badge>
                      </div>
                      <div className="space-y-1">
                        <div className="text-2xl font-bold">{metric.value}</div>
                        <p className="text-xs text-muted-foreground">{metric.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Usage Analytics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <h4 className="font-medium mb-2">Most Queried Topics</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Machine Learning</span>
                            <span>234 queries</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>React Development</span>
                            <span>189 queries</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>Database Design</span>
                            <span>156 queries</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-medium mb-2">Performance Metrics</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Avg Query Time</span>
                            <span>210ms</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>Cache Hit Rate</span>
                            <span>87%</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>Success Rate</span>
                            <span>96%</span>
                          </div>
                        </div>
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
