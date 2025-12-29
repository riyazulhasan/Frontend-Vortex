'use client';
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface AgentRun {
  id: string;
  name: string;
  status: 'running' | 'completed' | 'failed' | 'paused';
  progress: number;
  startTime: string;
  duration: number;
  team: string;
  objective: string;
  budget: {
    latency_ms: number;
    tokens: number;
    cost_usd: number;
  };
  events: AgentEvent[];
}

interface AgentEvent {
  type: string;
  timestamp: string;
  data: any;
}

export default function ControlRoom() {
  const [runs, setRuns] = useState<AgentRun[]>([
    {
      id: 'run_1',
      name: 'Research Analysis',
      status: 'running',
      progress: 65,
      startTime: '2024-01-15T10:30:00Z',
      duration: 1200,
      team: 'research_team',
      objective: 'Analyze market trends and generate report',
      budget: {
        latency_ms: 300000,
        tokens: 10000,
        cost_usd: 5.50
      },
      events: [
        { type: 'planning', timestamp: '2024-01-15T10:30:00Z', data: {} },
        { type: 'tool_start', timestamp: '2024-01-15T10:31:00Z', data: { tool: 'web_search' } },
        { type: 'tool_end', timestamp: '2024-01-15T10:32:00Z', data: { tool: 'web_search', status: 'ok' } }
      ]
    },
    {
      id: 'run_2',
      name: 'Content Generation',
      status: 'completed',
      progress: 100,
      startTime: '2024-01-15T09:00:00Z',
      duration: 1800,
      team: 'content_team',
      objective: 'Generate blog post about AI trends',
      budget: {
        latency_ms: 600000,
        tokens: 15000,
        cost_usd: 8.25
      },
      events: []
    },
    {
      id: 'run_3',
      name: 'Data Processing',
      status: 'failed',
      progress: 30,
      startTime: '2024-01-15T11:00:00Z',
      duration: 300,
      team: 'data_team',
      objective: 'Process customer feedback data',
      budget: {
        latency_ms: 900000,
        tokens: 20000,
        cost_usd: 12.00
      },
      events: [
        { type: 'error', timestamp: '2024-01-15T11:05:00Z', data: { message: 'Database connection failed' } }
      ]
    }
  ]);

  const [selectedRun, setSelectedRun] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('overview');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running': return 'bg-blue-600';
      case 'completed': return 'bg-green-600';
      case 'failed': return 'bg-red-600';
      case 'paused': return 'bg-yellow-600';
      default: return 'bg-gray-600';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'running': return 'Running';
      case 'completed': return 'Completed';
      case 'failed': return 'Failed';
      case 'paused': return 'Paused';
      default: return 'Unknown';
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const formatCurrency = (amount: number) => {
    return `$${amount.toFixed(2)}`;
  };

  const cancelRun = (runId: string) => {
    setRuns(prev => prev.map(run => 
      run.id === runId ? { ...run, status: 'paused' as const } : run
    ));
  };

  const resumeRun = (runId: string) => {
    setRuns(prev => prev.map(run => 
      run.id === runId ? { ...run, status: 'running' as const } : run
    ));
  };

  const selectedRunData = runs.find(run => run.id === selectedRun);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Control Room</h1>
            <p className="text-slate-300">Operate runs, promote/rollback, view provenance</p>
          </div>
          <div className="flex space-x-4">
            <Button className="bg-green-600 hover:bg-green-700 text-white">
              Start New Run
            </Button>
            <Button variant="outline" className="bg-slate-800/50 border-slate-600 text-white">
              Bulk Operations
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Runs List */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xl font-semibold text-white mb-4">Active Runs</h2>
            {runs.map((run) => (
              <Card 
                key={run.id} 
                className={`bg-slate-800/50 border-slate-700 cursor-pointer transition-all hover:bg-slate-700/50 ${
                  selectedRun === run.id ? 'ring-2 ring-purple-500' : ''
                }`}
                onClick={() => setSelectedRun(run.id)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-white">{run.name}</h3>
                      <p className="text-slate-400 text-sm">{run.objective}</p>
                    </div>
                    <Badge className={`${getStatusColor(run.status)} text-white`}>
                      {getStatusText(run.status)}
                    </Badge>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm text-slate-300 mb-1">
                        <span>Progress</span>
                        <span>{run.progress}%</span>
                      </div>
                      <Progress value={run.progress} className="h-2" />
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-slate-400">Team:</span>
                        <span className="text-white ml-2">{run.team}</span>
                      </div>
                      <div>
                        <span className="text-slate-400">Duration:</span>
                        <span className="text-white ml-2">{formatDuration(run.duration)}</span>
                      </div>
                      <div>
                        <span className="text-slate-400">Cost:</span>
                        <span className="text-white ml-2">{formatCurrency(run.budget.cost_usd)}</span>
                      </div>
                      <div>
                        <span className="text-slate-400">Tokens:</span>
                        <span className="text-white ml-2">{run.budget.tokens.toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="flex space-x-2 pt-2">
                      {run.status === 'running' && (
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={(e) => {
                            e.stopPropagation();
                            cancelRun(run.id);
                          }}
                          className="text-yellow-400 border-yellow-500/50 hover:bg-yellow-900/20"
                        >
                          Pause
                        </Button>
                      )}
                      {run.status === 'paused' && (
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={(e) => {
                            e.stopPropagation();
                            resumeRun(run.id);
                          }}
                          className="text-green-400 border-green-500/50 hover:bg-green-900/20"
                        >
                          Resume
                        </Button>
                      )}
                      <Button 
                        size="sm" 
                        variant="outline"
                        className="text-blue-400 border-blue-500/50 hover:bg-blue-900/20"
                      >
                        View Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Run Details */}
          <div className="space-y-6">
            {selectedRunData ? (
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-2 bg-slate-800/50">
                  <TabsTrigger value="overview" className="data-[state=active]:bg-purple-600">
                    Overview
                  </TabsTrigger>
                  <TabsTrigger value="events" className="data-[state=active]:bg-purple-600">
                    Events
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-4">
                  <Card className="bg-slate-800/50 border-slate-700">
                    <CardHeader>
                      <CardTitle className="text-white">Run Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <Label className="text-slate-300">Run ID</Label>
                        <Input 
                          value={selectedRunData.id} 
                          className="bg-slate-900 border-slate-600 text-white" 
                          readOnly 
                        />
                      </div>
                      <div>
                        <Label className="text-slate-300">Objective</Label>
                        <p className="text-slate-300 text-sm mt-1">{selectedRunData.objective}</p>
                      </div>
                      <div>
                        <Label className="text-slate-300">Budget Usage</Label>
                        <div className="space-y-2 mt-2">
                          <div className="flex justify-between text-sm">
                            <span>Latency: {formatDuration(selectedRunData.duration * 1000)} / {formatDuration(selectedRunData.budget.latency_ms)}</span>
                            <span>{Math.round((selectedRunData.duration * 1000 / selectedRunData.budget.latency_ms) * 100)}%</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>Cost: {formatCurrency(selectedRunData.budget.cost_usd * (selectedRunData.progress / 100))} / {formatCurrency(selectedRunData.budget.cost_usd)}</span>
                            <span>{selectedRunData.progress}%</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-slate-800/50 border-slate-700">
                    <CardHeader>
                      <CardTitle className="text-white">Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                        Promote to Production
                      </Button>
                      <Button variant="outline" className="w-full bg-slate-800/50 border-slate-600 text-white">
                        Rollback
                      </Button>
                      <Button variant="outline" className="w-full bg-slate-800/50 border-slate-600 text-white">
                        Export Logs
                      </Button>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="events" className="space-y-4">
                  <Card className="bg-slate-800/50 border-slate-700">
                    <CardHeader>
                      <CardTitle className="text-white">Event Timeline</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {selectedRunData.events.map((event, index) => (
                          <div key={index} className="flex items-start space-x-3 p-3 bg-slate-900 rounded-lg">
                            <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                            <div className="flex-1">
                              <div className="flex items-center space-x-2">
                                <Badge variant="outline" className="border-purple-500/50 text-purple-300">
                                  {event.type}
                                </Badge>
                                <span className="text-slate-400 text-sm">
                                  {new Date(event.timestamp).toLocaleTimeString()}
                                </span>
                              </div>
                              <div className="text-slate-300 text-sm mt-1">
                                {JSON.stringify(event.data, null, 2)}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            ) : (
              <Card className="bg-slate-800/50 border-slate-700">
                <CardContent className="p-6 text-center">
                  <p className="text-slate-400">Select a run to view details</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
