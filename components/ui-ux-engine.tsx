"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Palette, Layout, Type, Zap, Monitor, Smartphone } from "lucide-react"

export function UIUXEngine() {
  const [designMode, setDesignMode] = useState("adaptive")
  const [colorScheme, setColorScheme] = useState("dark")
  const [layoutDensity, setLayoutDensity] = useState([75])
  const [animationLevel, setAnimationLevel] = useState([60])
  const [accessibilityMode, setAccessibilityMode] = useState(false)

  const designTemplates = [
    { id: "minimal", name: "Minimal", description: "Clean, focused interface" },
    { id: "professional", name: "Professional", description: "Corporate-ready design" },
    { id: "creative", name: "Creative", description: "Bold, expressive layouts" },
    { id: "technical", name: "Technical", description: "Data-dense, functional" },
  ]

  const colorPalettes = [
    { id: "dark", name: "Dark Mode", colors: ["#0f172a", "#1e293b", "#334155", "#06b6d4"] },
    { id: "light", name: "Light Mode", colors: ["#ffffff", "#f8fafc", "#e2e8f0", "#3b82f6"] },
    { id: "neon", name: "Neon", colors: ["#000000", "#1a1a2e", "#16213e", "#00f5ff"] },
    { id: "warm", name: "Warm", colors: ["#fef7ed", "#fed7aa", "#fb923c", "#ea580c"] },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-100 mb-2">UI/UX Engine</h2>
          <p className="text-slate-400">Dynamic interface generation and optimization</p>
        </div>
        <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Active</Badge>
      </div>

      <Tabs defaultValue="design" className="space-y-6">
        <TabsList className="grid grid-cols-4 w-full bg-slate-900/50 border border-slate-800">
          <TabsTrigger value="design" className="data-[state=active]:bg-cyan-500/20">
            <Palette className="w-4 h-4 mr-2" />
            Design
          </TabsTrigger>
          <TabsTrigger value="layout" className="data-[state=active]:bg-cyan-500/20">
            <Layout className="w-4 h-4 mr-2" />
            Layout
          </TabsTrigger>
          <TabsTrigger value="typography" className="data-[state=active]:bg-cyan-500/20">
            <Type className="w-4 h-4 mr-2" />
            Typography
          </TabsTrigger>
          <TabsTrigger value="interactions" className="data-[state=active]:bg-cyan-500/20">
            <Zap className="w-4 h-4 mr-2" />
            Interactions
          </TabsTrigger>
        </TabsList>

        <TabsContent value="design" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle className="text-cyan-400">Design Templates</CardTitle>
                <CardDescription>Choose a base design system</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {designTemplates.map((template) => (
                  <div
                    key={template.id}
                    className="flex items-center justify-between p-3 rounded-lg border border-slate-700 hover:border-cyan-500/50 transition-colors"
                  >
                    <div>
                      <h4 className="font-medium text-slate-100">{template.name}</h4>
                      <p className="text-sm text-slate-400">{template.description}</p>
                    </div>
                    <Button variant="outline" size="sm" className="border-slate-600 bg-transparent">
                      Apply
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle className="text-cyan-400">Color Palettes</CardTitle>
                <CardDescription>Select color scheme</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {colorPalettes.map((palette) => (
                  <div
                    key={palette.id}
                    className="flex items-center justify-between p-3 rounded-lg border border-slate-700 hover:border-cyan-500/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex gap-1">
                        {palette.colors.map((color, index) => (
                          <div
                            key={index}
                            className="w-4 h-4 rounded-full border border-slate-600"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                      <span className="font-medium text-slate-100">{palette.name}</span>
                    </div>
                    <Button variant="outline" size="sm" className="border-slate-600 bg-transparent">
                      Select
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="layout" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle className="text-cyan-400">Layout Configuration</CardTitle>
                <CardDescription>Adjust layout parameters</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label className="text-slate-300">Design Mode</Label>
                  <Select value={designMode} onValueChange={setDesignMode}>
                    <SelectTrigger className="bg-slate-800 border-slate-700">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-slate-700">
                      <SelectItem value="adaptive">Adaptive</SelectItem>
                      <SelectItem value="responsive">Responsive</SelectItem>
                      <SelectItem value="fixed">Fixed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-slate-300">Layout Density: {layoutDensity[0]}%</Label>
                  <Slider
                    value={layoutDensity}
                    onValueChange={setLayoutDensity}
                    max={100}
                    step={5}
                    className="w-full"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Label className="text-slate-300">Accessibility Mode</Label>
                  <Switch checked={accessibilityMode} onCheckedChange={setAccessibilityMode} />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle className="text-cyan-400">Viewport Preview</CardTitle>
                <CardDescription>Preview across devices</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="border-slate-600 bg-transparent">
                    <Monitor className="w-4 h-4 mr-2" />
                    Desktop
                  </Button>
                  <Button variant="outline" size="sm" className="border-slate-600 bg-transparent">
                    <Smartphone className="w-4 h-4 mr-2" />
                    Mobile
                  </Button>
                </div>
                <div className="bg-slate-800 rounded-lg p-4 min-h-[200px] border border-slate-700">
                  <div className="text-center text-slate-400 mt-16">Preview Area</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="typography" className="space-y-6">
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle className="text-cyan-400">Typography System</CardTitle>
              <CardDescription>Configure fonts and text styling</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-slate-300">Primary Font</Label>
                    <Select>
                      <SelectTrigger className="bg-slate-800 border-slate-700">
                        <SelectValue placeholder="Select font" />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-800 border-slate-700">
                        <SelectItem value="inter">Inter</SelectItem>
                        <SelectItem value="roboto">Roboto</SelectItem>
                        <SelectItem value="poppins">Poppins</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-slate-300">Secondary Font</Label>
                    <Select>
                      <SelectTrigger className="bg-slate-800 border-slate-700">
                        <SelectValue placeholder="Select font" />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-800 border-slate-700">
                        <SelectItem value="mono">JetBrains Mono</SelectItem>
                        <SelectItem value="source">Source Code Pro</SelectItem>
                        <SelectItem value="fira">Fira Code</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-slate-800 rounded-lg border border-slate-700">
                    <h3 className="text-xl font-bold text-slate-100 mb-2">Typography Preview</h3>
                    <p className="text-slate-300 mb-2">
                      This is how your text will look with the selected typography settings.
                    </p>
                    <code className="text-sm text-cyan-400 bg-slate-900 px-2 py-1 rounded">Code example</code>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="interactions" className="space-y-6">
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle className="text-cyan-400">Interaction Settings</CardTitle>
              <CardDescription>Configure animations and user interactions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label className="text-slate-300">Animation Level: {animationLevel[0]}%</Label>
                <Slider
                  value={animationLevel}
                  onValueChange={setAnimationLevel}
                  max={100}
                  step={10}
                  className="w-full"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium text-slate-100">Hover Effects</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label className="text-slate-300">Scale on Hover</Label>
                      <Switch />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="text-slate-300">Color Transitions</Label>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="text-slate-300">Shadow Effects</Label>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium text-slate-100">Page Transitions</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label className="text-slate-300">Fade Transitions</Label>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="text-slate-300">Slide Animations</Label>
                      <Switch />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="text-slate-300">Loading Indicators</Label>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
