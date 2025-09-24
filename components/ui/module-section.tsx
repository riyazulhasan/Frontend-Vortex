'use client';

import { ReactNode } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface ModuleSectionProps {
  title: string;
  description: string;
  icon: ReactNode;
  status: 'active' | 'error' | 'warning' | 'offline';
  performance: number;
  children: ReactNode;
  className?: string;
}

export function ModuleSection({ 
  title, 
  description, 
  icon, 
  status, 
  performance, 
  children, 
  className = '' 
}: ModuleSectionProps) {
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

interface MetricCardProps {
  title: string;
  value: string | number;
  trend?: string;
  description?: string;
  icon: ReactNode;
  color: 'green' | 'blue' | 'purple' | 'orange' | 'red' | 'cyan';
  className?: string;
}

export function MetricCard({ 
  title, 
  value, 
  trend, 
  description, 
  icon, 
  color,
  className = '' 
}: MetricCardProps) {
  const getColorClasses = (color: string) => {
    switch (color) {
      case 'green': return {
        card: 'hover:border-green-500/60 hover:shadow-green-500/20',
        icon: 'bg-green-500/20 text-green-300',
        value: 'text-green-300',
        bar: 'from-green-400 to-emerald-500'
      };
      case 'blue': return {
        card: 'hover:border-blue-500/60 hover:shadow-blue-500/20',
        icon: 'bg-blue-500/20 text-blue-300',
        value: 'text-blue-300',
        bar: 'from-blue-400 to-cyan-500'
      };
      case 'purple': return {
        card: 'hover:border-purple-500/60 hover:shadow-purple-500/20',
        icon: 'bg-purple-500/20 text-purple-300',
        value: 'text-purple-300',
        bar: 'from-purple-400 to-pink-500'
      };
      case 'orange': return {
        card: 'hover:border-orange-500/60 hover:shadow-orange-500/20',
        icon: 'bg-orange-500/20 text-orange-300',
        value: 'text-orange-300',
        bar: 'from-orange-400 to-red-500'
      };
      case 'red': return {
        card: 'hover:border-red-500/60 hover:shadow-red-500/20',
        icon: 'bg-red-500/20 text-red-300',
        value: 'text-red-300',
        bar: 'from-red-400 to-pink-500'
      };
      case 'cyan': return {
        card: 'hover:border-cyan-500/60 hover:shadow-cyan-500/20',
        icon: 'bg-cyan-500/20 text-cyan-300',
        value: 'text-cyan-300',
        bar: 'from-cyan-400 to-blue-500'
      };
      default: return {
        card: 'hover:border-gray-500/60 hover:shadow-gray-500/20',
        icon: 'bg-gray-500/20 text-gray-300',
        value: 'text-gray-300',
        bar: 'from-gray-400 to-gray-500'
      };
    }
  };

  const colors = getColorClasses(color);

  return (
    <Card className={`group bg-gradient-to-br from-slate-900/80 to-slate-800/50 border-slate-700/50 ${colors.card} transition-all duration-300 hover:shadow-xl hover:scale-[1.02] backdrop-blur-sm ${className}`}>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm flex items-center gap-2 font-medium">
          <div className={`w-8 h-8 ${colors.icon} rounded-lg flex items-center justify-center`}>
            {icon}
          </div>
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className={`text-3xl font-bold ${colors.value} mb-3 group-hover:scale-110 transition-transform duration-300`}>
          {value}
        </div>
        {trend && (
          <div className="text-xs text-slate-400 mb-2">
            {trend}
          </div>
        )}
        {description && (
          <p className="text-xs text-slate-400">{description}</p>
        )}
      </CardContent>
    </Card>
  );
}

export default ModuleSection;
export { MetricCard };
