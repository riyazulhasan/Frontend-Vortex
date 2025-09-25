"use client"

import React from 'react'
import { Zap, Brain, Network, Layers, Sparkles, Cpu, Hexagon, Orbit, Atom, CircuitBoard } from 'lucide-react'

interface VortexLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  showSubtitle?: boolean
  className?: string
}

export const VortexLogo: React.FC<VortexLogoProps> = ({ 
  size = 'lg', 
  showSubtitle = true, 
  className = '' 
}) => {
  const sizeClasses = {
    sm: 'text-2xl',
    md: 'text-3xl', 
    lg: 'text-4xl',
    xl: 'text-5xl'
  }

  const iconSizes = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-10 h-10', 
    xl: 'w-12 h-12'
  }

  const containerSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
    xl: 'w-14 h-14'
  }

  return (
    <div className={`flex items-center gap-4 ${className}`}>
      {/* Animated Logo Icon */}
      <div className={`relative ${containerSizes[size]} group`}>
        {/* Main Icon Container */}
        <div className={`
          absolute inset-0 
          bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 
          rounded-xl 
          shadow-2xl shadow-cyan-500/30
          group-hover:shadow-cyan-500/50
          transition-all duration-500
          group-hover:scale-110
          group-hover:rotate-3
          flex items-center justify-center
          overflow-hidden
        `}>
          {/* Shimmer Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
          
          {/* Main Icon - Enhanced AI Design */}
          <div className="relative z-10 group-hover:scale-110 transition-transform duration-300">
            {/* Background Layer - Circuit Board */}
            <CircuitBoard className={`${iconSizes[size]} text-white/15 absolute inset-0`} />
            {/* Second Layer - Hexagon */}
            <Hexagon className={`${iconSizes[size]} text-white/25 absolute inset-0`} style={{ transform: 'translate(1px, 1px)' }} />
            {/* Third Layer - Network */}
            <Network className={`${iconSizes[size]} text-white/40 absolute inset-0`} style={{ transform: 'translate(2px, 2px)' }} />
            {/* Fourth Layer - Brain */}
            <Brain className={`${iconSizes[size]} text-white/70 absolute inset-0`} style={{ transform: 'translate(3px, 3px)' }} />
            {/* Foreground Layer - Atom */}
            <Atom className={`${iconSizes[size]} text-white absolute inset-0`} style={{ transform: 'translate(4px, 4px)' }} />
            
            {/* Enhanced Neural Network Connections */}
            <div className="absolute -top-2 -right-2 w-4 h-4 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full animate-pulse opacity-90 flex items-center justify-center shadow-lg shadow-cyan-400/50">
              <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
            </div>
            <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-ping opacity-80 flex items-center justify-center shadow-lg shadow-purple-400/50">
              <div className="w-1 h-1 bg-white rounded-full"></div>
            </div>
            <div className="absolute top-1/2 -right-3 w-2 h-2 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full animate-pulse opacity-85 shadow-lg shadow-emerald-400/50"></div>
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full animate-bounce opacity-75 shadow-lg shadow-yellow-400/50"></div>
          </div>
          
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-purple-600/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        </div>

        {/* Enhanced Orbiting Elements */}
        <div className="absolute -top-3 -right-3 w-5 h-5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full animate-ping opacity-85 flex items-center justify-center shadow-xl shadow-cyan-400/60">
          <Zap className="w-2.5 h-2.5 text-white drop-shadow-lg" />
        </div>
        <div className="absolute -bottom-3 -left-3 w-4 h-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse flex items-center justify-center shadow-xl shadow-purple-400/60">
          <Sparkles className="w-2 h-2 text-white drop-shadow-lg" />
        </div>
        <div className="absolute top-1/2 -left-4 w-3 h-3 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full animate-bounce opacity-75 flex items-center justify-center shadow-lg shadow-emerald-400/50">
          <Orbit className="w-1.5 h-1.5 text-white" />
        </div>
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-2.5 h-2.5 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full animate-ping opacity-70 flex items-center justify-center shadow-lg shadow-yellow-400/50">
          <Hexagon className="w-1.5 h-1.5 text-white" />
        </div>
        <div className="absolute bottom-1/4 -right-4 w-2 h-2 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full animate-pulse opacity-65 flex items-center justify-center shadow-lg shadow-indigo-400/50">
          <Layers className="w-1 h-1 text-white" />
        </div>
        
        {/* Rotating Ring */}
        <div className="absolute inset-0 border-2 border-cyan-400/30 rounded-xl animate-spin" style={{ animationDuration: '8s' }}></div>
      </div>

      {/* Logo Text */}
      <div className="relative">
        {/* Main Text */}
        <h1 className={`
          ${sizeClasses[size]} 
          font-black 
          text-transparent 
          bg-clip-text 
          bg-gradient-to-r 
          from-cyan-400 
          via-blue-500 
          to-purple-600 
          tracking-tight 
          leading-tight 
          drop-shadow-2xl 
          hover:scale-105 
          transition-all 
          duration-500 
          cursor-default 
          relative 
          z-10
          group-hover:from-cyan-300
          group-hover:via-blue-400
          group-hover:to-purple-500
        `}>
          VORTEX
        </h1>
        
        {/* AI Platform Subtitle */}
        {showSubtitle && (
          <div className="flex items-center gap-2 mt-1">
            <div className="flex items-center gap-1">
              <Brain className="w-3 h-3 text-cyan-400 animate-pulse" />
              <span className="text-xs font-semibold text-cyan-400 tracking-wider">AI</span>
            </div>
            <span className="text-xs font-medium text-slate-300 tracking-wide">Platform</span>
          </div>
        )}

        {/* Animated Underline */}
        <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        {/* Glow Effect */}
        <h1 className={`
          absolute top-0 left-0 
          ${sizeClasses[size]} 
          font-black 
          text-transparent 
          bg-clip-text 
          bg-gradient-to-r 
          from-cyan-400 
          via-blue-500 
          to-purple-600 
          tracking-tight 
          leading-tight 
          opacity-20 
          blur-sm 
          -z-10
          group-hover:opacity-30
          transition-opacity duration-500
        `}>
          VORTEX
        </h1>
      </div>

      {/* Enhanced Floating Particles */}
      <div className="absolute -top-3 -right-3 w-1 h-1 bg-cyan-400 rounded-full animate-ping opacity-60" style={{ animationDelay: '0.5s' }}></div>
      <div className="absolute -bottom-3 -left-3 w-1 h-1 bg-purple-400 rounded-full animate-ping opacity-60" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/4 -right-4 w-0.5 h-0.5 bg-blue-300 rounded-full animate-pulse opacity-40" style={{ animationDelay: '1.5s' }}></div>
      <div className="absolute bottom-1/4 -left-4 w-0.5 h-0.5 bg-pink-300 rounded-full animate-pulse opacity-40" style={{ animationDelay: '2s' }}></div>
      <div className="absolute -top-4 left-1/3 w-0.5 h-0.5 bg-emerald-300 rounded-full animate-ping opacity-30" style={{ animationDelay: '2.5s' }}></div>
    </div>
  )
}

export default VortexLogo
