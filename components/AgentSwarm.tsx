
import React, { useEffect, useState } from 'react';
import { AgentStatus } from '../types';
import { MemoryManager } from '../services/memoryService';

export const AgentSwarm: React.FC = () => {
  const [agents, setAgents] = useState<AgentStatus[]>([
    { id: '1', name: 'Cortex-A1', lobe: 'CORTEX', active: true, load: 45, provider: 'Google' },
    { id: '2', name: 'Cerebellum-V2', lobe: 'CEREBELLUM', active: true, load: 12, provider: 'Google' },
    { id: '4', name: 'Security-Node', lobe: 'ROUTER', active: true, load: 88, provider: 'Google' },
  ]);

  useEffect(() => {
    const settings = MemoryManager.getSettings();
    if (settings.deployedModels.includes('claude-opus-4-5')) {
      const claudeAgent: AgentStatus = {
        id: 'claude-v1',
        name: 'CometOpus-Master',
        lobe: 'CLAUDE_OPUS',
        active: true,
        load: 2,
        provider: 'Anthropic'
      };
      setAgents(prev => {
        if (prev.find(a => a.id === 'claude-v1')) return prev;
        return [...prev, claudeAgent];
      });
    }
  }, []);

  return (
    <div className="p-2 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-black text-white/30 uppercase tracking-[0.3em]">Neural Swarm Matrix</h3>
        <span className="text-[10px] font-mono text-purple-500 font-bold px-3 py-1 bg-purple-500/10 rounded-full border border-purple-500/20">
          {agents.length} Nodes Active
        </span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {agents.map(agent => (
          <div key={agent.id} className="glass-panel p-6 rounded-3xl flex flex-col gap-6 group hover:border-purple-500/40 transition-all">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-3 h-3 rounded-full ${agent.active ? 'bg-green-500 shadow-[0_0_12px_#22c55e]' : 'bg-red-500 opacity-20'}`}></div>
                <div>
                  <div className="text-lg font-black tracking-tight">{agent.name}</div>
                  <div className="text-[10px] text-white/40 uppercase font-mono">{agent.lobe} // {agent.provider}</div>
                </div>
              </div>
              <div className="p-2 rounded-xl bg-white/5 border border-white/5 group-hover:scale-110 transition-transform">
                <Cpu className="w-5 h-5 text-purple-400" />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-[10px] font-black uppercase text-white/30">
                <span>Computational Load</span>
                <span className="font-mono text-purple-400">{agent.load}%</span>
              </div>
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-1000 ${agent.lobe === 'CLAUDE_OPUS' ? 'bg-pink-500 shadow-[0_0_8px_#ec4899]' : 'bg-purple-500 shadow-[0_0_8px_#8b5cf6]'}`}
                  style={{ width: `${agent.load}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Cpu = (props: any) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>
);
