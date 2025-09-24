'use client';

import { ReactNode } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface SimpleModuleSectionProps {
  title: string;
  description: string;
  icon: ReactNode;
  status: 'active' | 'error' | 'warning' | 'offline';
  performance: number;
  children: ReactNode;
  className?: string;
}

export function SimpleModuleSection({ 
  title, 
  description, 
  icon, 
  status, 
  performance, 
  children, 
  className = '' 
}: SimpleModuleSectionProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500/20 border-green-400/50 text-green-100';
      case 'error': return 'bg-red-500/20 border-red-400/50 text-red-100';
      case 'warning': return 'bg-yellow-500/20 border-yellow-400/50 text-yellow-100';
      case 'offline': return 'bg-gray-500/20 border-gray-400/50 text-gray-100';
      default: return 'bg-gray-500/20 border-gray-400/50 text-gray-100';
    }
  };

  const getPerformanceColor = (performance: number) => {
    if (performance >= 90) return 'text-green-400';
    if (performance >= 70) return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Module Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl flex items-center justify-center border border-cyan-500/30">
            {icon}
          </div>
          <div>
            <h2 className="text-3xl font-bold text-slate-100">{title}</h2>
            <p className="text-slate-400 text-sm">{description}</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className={`text-3xl font-bold ${getPerformanceColor(performance)}`}>
              {performance}%
            </div>
            <p className="text-xs text-slate-400 font-medium">Performance</p>
          </div>
          <Badge className={`${getStatusColor(status)} border text-sm px-3 py-1`}>
            {status}
          </Badge>
        </div>
      </div>

      {/* Performance Bar */}
      <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
        <div 
          className={`h-full transition-all duration-500 ${
            performance >= 90 ? 'bg-gradient-to-r from-green-400 to-emerald-500' :
            performance >= 70 ? 'bg-gradient-to-r from-yellow-400 to-orange-500' :
            'bg-gradient-to-r from-red-400 to-pink-500'
          }`}
          style={{ width: `${performance}%` }}
        ></div>
      </div>

      {/* Module Content */}
      <div className="space-y-6">
        {children}
      </div>
    </div>
  );
}
