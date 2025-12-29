'use client';
import React, { useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const ReactJson = dynamic(() => import('react-json-view-lite').then(m => m.ReactJsonView), { ssr: false });

const agentSchema = z.object({
  name: z.string().min(1),
  version: z.string().min(1),
  sdk: z.string().min(1),
  entry: z.string().min(1),
  capabilities: z.array(z.string()).min(1),
  quotas: z.object({
    cpu_ms: z.number().positive(),
    mem_mb: z.number().positive(),
    wall_ms: z.number().positive(),
    tokens: z.number().positive()
  }),
  policies: z.array(z.string()).min(1),
  eval: z.object({
    suite: z.string().min(1),
    threshold: z.number().min(0).max(1)
  }),
  security: z.object({
    signing: z.string().min(1),
    attestations: z.array(z.string()).min(1)
  }),
}).passthrough();

export default function AgentStudio() {
  const [manifest, setManifest] = useState<any>({
    name: "report-drafter",
    version: "1.0.0",
    sdk: "vortex-agent-sdk@>=1.0",
    entry: "main.wasm",
    capabilities: ["rag.read", "http.request"],
    quotas: {
      cpu_ms: 2000,
      mem_mb: 256,
      wall_ms: 8000,
      tokens: 8000
    },
    policies: ["deny-internet-unknown", "tenant-rls"],
    eval: {
      suite: "vortex/writing@>=1.1",
      threshold: 0.78
    },
    security: {
      signing: "sigstore-dsse",
      attestations: ["sbom", "slsa"]
    }
  });

  const [errors, setErrors] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [activeTab, setActiveTab] = useState('manifest');
  const fileRef = useRef<HTMLInputElement>(null);

  const validate = () => {
    const e: string[] = [];
    const res = agentSchema.safeParse(manifest);
    if (!res.success) {
      res.error.issues.forEach(i => e.push(`${i.path.join('.')}: ${i.message}`));
    }
    setErrors(e);
    return e.length === 0;
  };

  const install = async () => {
    if (!validate()) return;
    try {
      setUploading(true);
      // TODO: Implement actual API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      alert('Agent installed to workspace');
    } catch (e: any) {
      alert(e.message);
    } finally {
      setUploading(false);
    }
  };

  const onFile = (file: File) => {
    const maxWasm = 10 * 1024 * 1024;
    if (file.type !== 'application/wasm') {
      alert('Please upload a .wasm file');
      return;
    }
    if (file.size > maxWasm) {
      alert('WASM too large');
      return;
    }
    alert(`WASM attached: ${file.name} (${Math.round(file.size / 1024)} KB). The binary will be uploaded during publish in backend.`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Agent Studio</h1>
            <p className="text-slate-300">Create → Agent</p>
          </div>
          <div className="flex space-x-4">
            <Button
              onClick={() => fileRef.current?.click()}
              variant="outline"
              className="bg-slate-800/50 border-slate-600 text-white hover:bg-slate-700"
            >
              Attach WASM
            </Button>
            <Button
              onClick={install}
              disabled={uploading || errors.length > 0}
              className="bg-purple-600 hover:bg-purple-700 text-white"
            >
              {uploading ? 'Installing…' : 'Install to Workspace'}
            </Button>
          </div>
        </div>

        <input
          ref={fileRef}
          type="file"
          accept=".wasm,application/wasm"
          onChange={e => e.target.files && onFile(e.target.files[0])}
          className="hidden"
        />

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-slate-800/50">
            <TabsTrigger value="manifest" className="data-[state=active]:bg-purple-600">
              Manifest
            </TabsTrigger>
            <TabsTrigger value="preview" className="data-[state=active]:bg-purple-600">
              Preview
            </TabsTrigger>
            <TabsTrigger value="validation" className="data-[state=active]:bg-purple-600">
              Validation
            </TabsTrigger>
          </TabsList>

          <TabsContent value="manifest" className="space-y-6">
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Agent Manifest (JSON)</CardTitle>
                <CardDescription className="text-slate-400">
                  Schema-validated agent configuration
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-slate-900 rounded-lg p-4">
                  <ReactJson
                    theme="atom"
                    src={manifest}
                    onEdit={(e: any) => setManifest(e.updated_src)}
                    onAdd={(e: any) => setManifest(e.updated_src)}
                    onDelete={(e: any) => setManifest(e.updated_src)}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="preview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">Policy Preview</CardTitle>
                  <CardDescription className="text-slate-400">
                    How this agent will be governed
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-slate-300">Capabilities</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {(manifest.capabilities || []).map((cap: string) => (
                        <Badge key={cap} variant="secondary" className="bg-blue-600/20 text-blue-300">
                          {cap}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <Label className="text-slate-300">Resource Quotas</Label>
                    <div className="bg-slate-900 rounded p-3 mt-2 text-sm">
                      <div>CPU: {manifest.quotas?.cpu_ms}ms</div>
                      <div>Memory: {manifest.quotas?.mem_mb}MB</div>
                      <div>Wall time: {manifest.quotas?.wall_ms}ms</div>
                      <div>Tokens: {manifest.quotas?.tokens}</div>
                    </div>
                  </div>

                  <div>
                    <Label className="text-slate-300">Security Policies</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {(manifest.policies || []).map((policy: string) => (
                        <Badge key={policy} variant="outline" className="border-orange-500/50 text-orange-300">
                          {policy}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">Evaluation & Security</CardTitle>
                  <CardDescription className="text-slate-400">
                    Quality assurance and security posture
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-slate-300">Evaluation Suite</Label>
                    <div className="bg-slate-900 rounded p-3 mt-2 text-sm">
                      <div>Suite: {manifest.eval?.suite}</div>
                      <div>Threshold: {manifest.eval?.threshold}</div>
                    </div>
                  </div>

                  <div>
                    <Label className="text-slate-300">Security</Label>
                    <div className="bg-slate-900 rounded p-3 mt-2 text-sm">
                      <div>Signing: {manifest.security?.signing}</div>
                      <div>Attestations: {(manifest.security?.attestations || []).join(', ')}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="validation" className="space-y-6">
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Validation Results</CardTitle>
                <CardDescription className="text-slate-400">
                  Schema validation and policy compliance
                </CardDescription>
              </CardHeader>
              <CardContent>
                {errors.length > 0 ? (
                  <Alert className="border-red-500/50 bg-red-900/20">
                    <AlertDescription className="text-red-300">
                      <div className="font-semibold mb-2">Fix manifest errors:</div>
                      <ul className="list-disc pl-5 space-y-1">
                        {errors.map((error, i) => (
                          <li key={i}>{error}</li>
                        ))}
                      </ul>
                    </AlertDescription>
                  </Alert>
                ) : (
                  <Alert className="border-green-500/50 bg-green-900/20">
                    <AlertDescription className="text-green-300">
                      ✅ Manifest is valid and ready for deployment
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
