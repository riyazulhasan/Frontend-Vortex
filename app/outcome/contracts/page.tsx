'use client';
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';

interface MetaContract {
  id: string;
  name: string;
  version: string;
  description: string;
  policies: string[];
  validators: number;
  negotiators: number;
  createdAt: string;
  status: 'active' | 'draft' | 'deprecated';
}

interface HyperContract {
  id: string;
  name: string;
  version: string;
  description: string;
  intent: string;
  policies: number;
  guards: number;
  oracle: string;
  createdAt: string;
  status: 'active' | 'draft' | 'deprecated';
}

export default function ContractsPage() {
  const [activeTab, setActiveTab] = useState('meta');
  const [selectedContract, setSelectedContract] = useState<string | null>(null);

  const [metaContracts] = useState<MetaContract[]>([
    {
      id: 'meta_1',
      name: 'Data Privacy Contract',
      version: '1.2.0',
      description: 'Ensures GDPR compliance and data protection',
      policies: ['gdpr', 'data_retention', 'consent_management'],
      validators: 3,
      negotiators: 2,
      createdAt: '2024-01-10T10:00:00Z',
      status: 'active'
    },
    {
      id: 'meta_2',
      name: 'API Security Contract',
      version: '2.0.1',
      description: 'Defines security requirements for API interactions',
      policies: ['authentication', 'authorization', 'rate_limiting'],
      validators: 5,
      negotiators: 1,
      createdAt: '2024-01-12T14:30:00Z',
      status: 'active'
    },
    {
      id: 'meta_3',
      name: 'Service Level Agreement',
      version: '1.0.0',
      description: 'Defines uptime and performance guarantees',
      policies: ['uptime_99_9', 'response_time', 'availability'],
      validators: 2,
      negotiators: 3,
      createdAt: '2024-01-08T09:15:00Z',
      status: 'draft'
    }
  ]);

  const [hyperContracts] = useState<HyperContract[]>([
    {
      id: 'hyper_1',
      name: 'Smart Payment Contract',
      version: '1.0.0',
      description: 'Automated payment processing with escrow',
      intent: 'Secure payment processing',
      policies: 4,
      guards: 3,
      oracle: 'price_feed_oracle',
      createdAt: '2024-01-14T16:45:00Z',
      status: 'active'
    },
    {
      id: 'hyper_2',
      name: 'Supply Chain Contract',
      version: '2.1.0',
      description: 'End-to-end supply chain verification',
      intent: 'Supply chain transparency',
      policies: 6,
      guards: 5,
      oracle: 'blockchain_oracle',
      createdAt: '2024-01-13T11:20:00Z',
      status: 'active'
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-600';
      case 'draft': return 'bg-yellow-600';
      case 'deprecated': return 'bg-red-600';
      default: return 'bg-gray-600';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'Active';
      case 'draft': return 'Draft';
      case 'deprecated': return 'Deprecated';
      default: return 'Unknown';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Contract Management</h1>
            <p className="text-slate-300">Meta contracts, hypercontracts, and adaptive governance</p>
          </div>
          <div className="flex space-x-4">
            <Button className="bg-purple-600 hover:bg-purple-700 text-white">
              Create Meta Contract
            </Button>
            <Button variant="outline" className="bg-slate-800/50 border-slate-600 text-white">
              Create HyperContract
            </Button>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-slate-800/50">
            <TabsTrigger value="meta" className="data-[state=active]:bg-purple-600">
              Meta Contracts
            </TabsTrigger>
            <TabsTrigger value="hyper" className="data-[state=active]:bg-purple-600">
              HyperContracts
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-purple-600">
              Analytics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="meta" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {metaContracts.map((contract) => (
                <Card 
                  key={contract.id} 
                  className="bg-slate-800/50 border-slate-700 cursor-pointer transition-all hover:bg-slate-700/50"
                  onClick={() => setSelectedContract(contract.id)}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-white text-lg">{contract.name}</CardTitle>
                        <CardDescription className="text-slate-400">v{contract.version}</CardDescription>
                      </div>
                      <Badge className={`${getStatusColor(contract.status)} text-white`}>
                        {getStatusText(contract.status)}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-300 text-sm mb-4">{contract.description}</p>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Policies:</span>
                        <span className="text-white">{contract.policies.length}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Validators:</span>
                        <span className="text-white">{contract.validators}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Negotiators:</span>
                        <span className="text-white">{contract.negotiators}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Created:</span>
                        <span className="text-white">{formatDate(contract.createdAt)}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1 mt-4">
                      {contract.policies.slice(0, 3).map((policy) => (
                        <Badge key={policy} variant="outline" className="border-blue-500/50 text-blue-300 text-xs">
                          {policy}
                        </Badge>
                      ))}
                      {contract.policies.length > 3 && (
                        <Badge variant="outline" className="border-gray-500/50 text-gray-300 text-xs">
                          +{contract.policies.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="hyper" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {hyperContracts.map((contract) => (
                <Card 
                  key={contract.id} 
                  className="bg-slate-800/50 border-slate-700 cursor-pointer transition-all hover:bg-slate-700/50"
                  onClick={() => setSelectedContract(contract.id)}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-white text-lg">{contract.name}</CardTitle>
                        <CardDescription className="text-slate-400">v{contract.version}</CardDescription>
                      </div>
                      <Badge className={`${getStatusColor(contract.status)} text-white`}>
                        {getStatusText(contract.status)}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-300 text-sm mb-4">{contract.description}</p>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Intent:</span>
                        <span className="text-white text-xs">{contract.intent}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Policies:</span>
                        <span className="text-white">{contract.policies}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Guards:</span>
                        <span className="text-white">{contract.guards}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Oracle:</span>
                        <span className="text-white text-xs">{contract.oracle}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Created:</span>
                        <span className="text-white">{formatDate(contract.createdAt)}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-slate-800/50 border-slate-700">
                <CardContent className="p-6">
                  <div className="text-2xl font-bold text-white">{metaContracts.length + hyperContracts.length}</div>
                  <div className="text-slate-400 text-sm">Total Contracts</div>
                </CardContent>
              </Card>
              
              <Card className="bg-slate-800/50 border-slate-700">
                <CardContent className="p-6">
                  <div className="text-2xl font-bold text-white">
                    {metaContracts.filter(c => c.status === 'active').length + hyperContracts.filter(c => c.status === 'active').length}
                  </div>
                  <div className="text-slate-400 text-sm">Active Contracts</div>
                </CardContent>
              </Card>
              
              <Card className="bg-slate-800/50 border-slate-700">
                <CardContent className="p-6">
                  <div className="text-2xl font-bold text-white">98.7%</div>
                  <div className="text-slate-400 text-sm">Validation Success Rate</div>
                </CardContent>
              </Card>
              
              <Card className="bg-slate-800/50 border-slate-700">
                <CardContent className="p-6">
                  <div className="text-2xl font-bold text-white">1.2s</div>
                  <div className="text-slate-400 text-sm">Avg Execution Time</div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Contract Performance</CardTitle>
                <CardDescription className="text-slate-400">
                  Execution metrics and validation statistics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300">Meta Contract Validations</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-32 bg-slate-700 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: '95%' }}></div>
                      </div>
                      <span className="text-white text-sm">95%</span>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300">HyperContract Executions</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-32 bg-slate-700 rounded-full h-2">
                        <div className="bg-blue-500 h-2 rounded-full" style={{ width: '87%' }}></div>
                      </div>
                      <span className="text-white text-sm">87%</span>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300">Policy Compliance</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-32 bg-slate-700 rounded-full h-2">
                        <div className="bg-purple-500 h-2 rounded-full" style={{ width: '92%' }}></div>
                      </div>
                      <span className="text-white text-sm">92%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
