'use client';
import React from 'react';
import Link from 'next/link';

const cards = [
  { 
    href: '/outcome/answer', 
    title: 'Answer Workbench', 
    desc: 'Ask → cite → why‑this → confidence + cost',
    icon: '🔍'
  },
  { 
    href: '/outcome/agent-studio', 
    title: 'Agent Studio', 
    desc: 'Build & install agents (manifest signed, quotas, policies)',
    icon: '🤖'
  },
  { 
    href: '/outcome/team-studio', 
    title: 'Team Studio', 
    desc: 'Design multi‑agent teams with handoffs & guards',
    icon: '👥'
  },
  { 
    href: '/outcome/store', 
    title: 'Agent Store', 
    desc: 'Browse, trial, and install curated agents',
    icon: '🏪'
  },
  { 
    href: '/outcome/control', 
    title: 'Control Room', 
    desc: 'Operate runs, promote/rollback, view provenance',
    icon: '🎛️'
  },
  { 
    href: '/outcome/govern', 
    title: 'Govern Center', 
    desc: 'Budgets, SLOs, supply chain, residency',
    icon: '⚖️'
  },
  { 
    href: '/outcome/wizard', 
    title: 'First‑Run Wizard', 
    desc: 'Workspace → Source → Ingest → Ask',
    icon: '🧙'
  },
];

export default function OutcomeHome() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-6 py-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">
            Outcome OS
          </h1>
          <div className="text-xl text-slate-300 mb-2">
            Create • Deploy • Employ agents & teams • Govern
          </div>
          <div className="text-sm text-slate-400">
            Advanced AI orchestration and contract management platform
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {cards.map((card) => (
            <Link 
              key={card.href} 
              href={card.href} 
              className="group relative overflow-hidden rounded-2xl bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 p-6 hover:bg-slate-700/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20"
            >
              <div className="flex items-start space-x-4">
                <div className="text-4xl">{card.icon}</div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-purple-300 transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </div>
              
              {/* Hover effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
            </Link>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
            <div className="text-2xl font-bold text-white">12</div>
            <div className="text-slate-400 text-sm">Active Agents</div>
          </div>
          <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
            <div className="text-2xl font-bold text-white">3</div>
            <div className="text-slate-400 text-sm">Running Teams</div>
          </div>
          <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
            <div className="text-2xl font-bold text-white">47</div>
            <div className="text-slate-400 text-sm">Contracts</div>
          </div>
          <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
            <div className="text-2xl font-bold text-white">98.7%</div>
            <div className="text-slate-400 text-sm">Uptime</div>
          </div>
        </div>
      </div>
    </div>
  );
}
