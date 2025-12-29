'use client';
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';

interface TeamMember {
  id: string;
  role: string;
  agent: string;
  capabilities: string[];
  tools: string[];
  limits: Record<string, any>;
}

interface Team {
  id: string;
  name: string;
  pattern: 'homogeneous' | 'heterogeneous' | 'hierarchical' | 'market';
  members: TeamMember[];
  handoffs: Array<{
    from: string;
    to: string;
    condition: string;
    guard: string;
  }>;
  policies: string[];
}

export default function TeamStudio() {
  const [team, setTeam] = useState<Team>({
    id: 'team_' + Date.now(),
    name: 'Research Team',
    pattern: 'heterogeneous',
    members: [
      {
        id: 'member_1',
        role: 'researcher',
        agent: 'research-agent',
        capabilities: ['web_search', 'data_analysis'],
        tools: ['search', 'analyze'],
        limits: { max_queries: 100 }
      },
      {
        id: 'member_2',
        role: 'writer',
        agent: 'writing-agent',
        capabilities: ['text_generation', 'editing'],
        tools: ['generate', 'edit'],
        limits: { max_tokens: 5000 }
      }
    ],
    handoffs: [
      {
        from: 'researcher',
        to: 'writer',
        condition: 'research_complete',
        guard: 'quality_check'
      }
    ],
    policies: ['data_privacy', 'output_quality']
  });

  const [activeTab, setActiveTab] = useState('design');
  const [selectedMember, setSelectedMember] = useState<string | null>(null);

  const addMember = () => {
    const newMember: TeamMember = {
      id: 'member_' + Date.now(),
      role: 'new_role',
      agent: 'new_agent',
      capabilities: [],
      tools: [],
      limits: {}
    };
    setTeam(prev => ({
      ...prev,
      members: [...prev.members, newMember]
    }));
  };

  const updateMember = (memberId: string, updates: Partial<TeamMember>) => {
    setTeam(prev => ({
      ...prev,
      members: prev.members.map(m => 
        m.id === memberId ? { ...m, ...updates } : m
      )
    }));
  };

  const removeMember = (memberId: string) => {
    setTeam(prev => ({
      ...prev,
      members: prev.members.filter(m => m.id !== memberId)
    }));
  };

  const addHandoff = () => {
    setTeam(prev => ({
      ...prev,
      handoffs: [...prev.handoffs, {
        from: '',
        to: '',
        condition: '',
        guard: ''
      }]
    }));
  };

  const updateHandoff = (index: number, updates: Partial<Team['handoffs'][0]>) => {
    setTeam(prev => ({
      ...prev,
      handoffs: prev.handoffs.map((h, i) => 
        i === index ? { ...h, ...updates } : h
      )
    }));
  };

  const deployTeam = async () => {
    try {
      // TODO: Implement actual API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      alert('Team deployed successfully');
    } catch (error) {
      alert('Failed to deploy team');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Team Studio</h1>
            <p className="text-slate-300">Design multi-agent teams with handoffs & guards</p>
          </div>
          <Button
            onClick={deployTeam}
            className="bg-purple-600 hover:bg-purple-700 text-white"
          >
            Deploy Team
          </Button>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-slate-800/50">
            <TabsTrigger value="design" className="data-[state=active]:bg-purple-600">
              Design
            </TabsTrigger>
            <TabsTrigger value="members" className="data-[state=active]:bg-purple-600">
              Members
            </TabsTrigger>
            <TabsTrigger value="handoffs" className="data-[state=active]:bg-purple-600">
              Handoffs
            </TabsTrigger>
            <TabsTrigger value="policies" className="data-[state=active]:bg-purple-600">
              Policies
            </TabsTrigger>
          </TabsList>

          <TabsContent value="design" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">Team Configuration</CardTitle>
                  <CardDescription className="text-slate-400">
                    Basic team settings and pattern
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-slate-300">Team Name</Label>
                    <Input
                      value={team.name}
                      onChange={(e) => setTeam(prev => ({ ...prev, name: e.target.value }))}
                      className="bg-slate-900 border-slate-600 text-white"
                    />
                  </div>
                  
                  <div>
                    <Label className="text-slate-300">Team Pattern</Label>
                    <Select
                      value={team.pattern}
                      onValueChange={(value: any) => setTeam(prev => ({ ...prev, pattern: value }))}
                    >
                      <SelectTrigger className="bg-slate-900 border-slate-600 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="homogeneous">Homogeneous</SelectItem>
                        <SelectItem value="heterogeneous">Heterogeneous</SelectItem>
                        <SelectItem value="hierarchical">Hierarchical</SelectItem>
                        <SelectItem value="market">Market</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-slate-300">Team ID</Label>
                    <Input
                      value={team.id}
                      onChange={(e) => setTeam(prev => ({ ...prev, id: e.target.value }))}
                      className="bg-slate-900 border-slate-600 text-white"
                      disabled
                    />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">Team Overview</CardTitle>
                  <CardDescription className="text-slate-400">
                    Current team composition
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-slate-300">Members:</span>
                      <Badge variant="secondary">{team.members.length}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Handoffs:</span>
                      <Badge variant="secondary">{team.handoffs.length}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Policies:</span>
                      <Badge variant="secondary">{team.policies.length}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Pattern:</span>
                      <Badge variant="outline" className="border-purple-500/50 text-purple-300">
                        {team.pattern}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="members" className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-semibold text-white">Team Members</h3>
              <Button onClick={addMember} className="bg-blue-600 hover:bg-blue-700 text-white">
                Add Member
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {team.members.map((member) => (
                <Card key={member.id} className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-white text-lg">{member.role}</CardTitle>
                        <CardDescription className="text-slate-400">{member.agent}</CardDescription>
                      </div>
                      <Button
                        onClick={() => removeMember(member.id)}
                        variant="outline"
                        size="sm"
                        className="text-red-400 border-red-500/50 hover:bg-red-900/20"
                      >
                        Remove
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-slate-300">Role</Label>
                      <Input
                        value={member.role}
                        onChange={(e) => updateMember(member.id, { role: e.target.value })}
                        className="bg-slate-900 border-slate-600 text-white"
                      />
                    </div>
                    
                    <div>
                      <Label className="text-slate-300">Agent</Label>
                      <Input
                        value={member.agent}
                        onChange={(e) => updateMember(member.id, { agent: e.target.value })}
                        className="bg-slate-900 border-slate-600 text-white"
                      />
                    </div>

                    <div>
                      <Label className="text-slate-300">Capabilities</Label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {member.capabilities.map((cap, index) => (
                          <Badge key={index} variant="secondary" className="bg-blue-600/20 text-blue-300">
                            {cap}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <Label className="text-slate-300">Tools</Label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {member.tools.map((tool, index) => (
                          <Badge key={index} variant="outline" className="border-green-500/50 text-green-300">
                            {tool}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="handoffs" className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-semibold text-white">Handoff Configuration</h3>
              <Button onClick={addHandoff} className="bg-blue-600 hover:bg-blue-700 text-white">
                Add Handoff
              </Button>
            </div>

            <div className="space-y-4">
              {team.handoffs.map((handoff, index) => (
                <Card key={index} className="bg-slate-800/50 border-slate-700">
                  <CardContent className="pt-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div>
                        <Label className="text-slate-300">From</Label>
                        <Input
                          value={handoff.from}
                          onChange={(e) => updateHandoff(index, { from: e.target.value })}
                          className="bg-slate-900 border-slate-600 text-white"
                          placeholder="Source role"
                        />
                      </div>
                      <div>
                        <Label className="text-slate-300">To</Label>
                        <Input
                          value={handoff.to}
                          onChange={(e) => updateHandoff(index, { to: e.target.value })}
                          className="bg-slate-900 border-slate-600 text-white"
                          placeholder="Target role"
                        />
                      </div>
                      <div>
                        <Label className="text-slate-300">Condition</Label>
                        <Input
                          value={handoff.condition}
                          onChange={(e) => updateHandoff(index, { condition: e.target.value })}
                          className="bg-slate-900 border-slate-600 text-white"
                          placeholder="Handoff trigger"
                        />
                      </div>
                      <div>
                        <Label className="text-slate-300">Guard</Label>
                        <Input
                          value={handoff.guard}
                          onChange={(e) => updateHandoff(index, { guard: e.target.value })}
                          className="bg-slate-900 border-slate-600 text-white"
                          placeholder="Guard function"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="policies" className="space-y-6">
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Team Policies</CardTitle>
                <CardDescription className="text-slate-400">
                  Security and operational policies for the team
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {team.policies.map((policy, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-slate-900 rounded-lg">
                      <span className="text-slate-300">{policy}</span>
                      <Switch defaultChecked />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
