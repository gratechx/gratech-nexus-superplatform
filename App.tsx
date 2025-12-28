
import React, { useState } from 'react';
import { ChatInterface } from './components/ChatInterface';
import { AgentSwarm } from './components/AgentSwarm';
import { KnowledgeGraph } from './components/KnowledgeGraph';
import { ExecutiveTerminal } from './components/ExecutiveTerminal';
import { SettingsPanel } from './components/SettingsPanel';
import { 
  MessageSquareCode, 
  Terminal, 
  Network, 
  ShieldAlert, 
  Settings, 
  Layers,
  Cpu,
  Zap,
  Lock,
  Menu,
  ChevronLeft,
  RefreshCcw,
  Cloud,
  Github,
  LayoutDashboard,
  Brain
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'chat' | 'swarm' | 'knowledge' | 'terminal' | 'settings'>('chat');
  const [isSidebarCollapsed, setSidebarCollapsed] = useState(false);

  const navItems = [
    { id: 'chat', label: 'المركز العصبي', icon: <MessageSquareCode className="w-6 h-6" />, desc: 'Neural Core' },
    { id: 'terminal', label: 'كلاود شل', icon: <Terminal className="w-6 h-6" />, desc: 'Sovereign CLI' },
    { id: 'swarm', label: 'سرب الأجنات', icon: <Layers className="w-6 h-6" />, desc: 'Agent Matrix' },
    { id: 'knowledge', label: 'المعرفة السيادية', icon: <Network className="w-6 h-6" />, desc: 'Knowledge Mesh' },
    { id: 'settings', label: 'الإعدادات', icon: <Settings className="w-6 h-6" />, desc: 'System Config' },
  ];

  return (
    <div className="flex h-full w-full bg-transparent overflow-hidden">
      {/* SIDEBAR */}
      <motion.nav 
        animate={{ width: isSidebarCollapsed ? 80 : 320 }}
        className="glass-panel border-l border-white/5 flex flex-col z-50 relative"
      >
        {/* Brand */}
        <div className="p-8 mb-4">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => setActiveTab('chat')}>
            <div className="w-12 h-12 rounded-2xl fire-gradient flex items-center justify-center shadow-lg shadow-purple-500/30">
                <ShieldAlert className="text-white w-6 h-6" />
            </div>
            {!isSidebarCollapsed && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h1 className="text-2xl font-black tracking-tightest leading-none text-glow">FIRE</h1>
                <span className="text-[9px] text-purple-400 font-bold uppercase tracking-[0.3em] mt-1 block">Sovereign Edition</span>
              </motion.div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 px-4 space-y-2 overflow-y-auto custom-scrollbar">
          {navItems.map((tab) => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full flex items-center gap-5 p-4 rounded-2xl transition-all duration-300 relative group ${
                activeTab === tab.id 
                ? 'bg-purple-600/20 text-purple-400 border border-purple-500/20' 
                : 'hover:bg-white/[0.04] text-white/30 hover:text-white/70'
              }`}
            >
              <div className={`${activeTab === tab.id ? 'text-purple-400' : 'group-hover:text-white'}`}>
                {tab.icon}
              </div>
              {!isSidebarCollapsed && (
                <div className="flex flex-col items-start">
                  <span className="font-bold text-lg tracking-tight">{tab.label}</span>
                  <span className="text-[8px] uppercase font-mono opacity-40 tracking-widest">{tab.desc}</span>
                </div>
              )}
              {activeTab === tab.id && (
                <motion.div layoutId="active-pill" className="absolute left-2 w-1 h-8 bg-purple-500 rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* Footer info */}
        <div className="p-6 border-t border-white/5 space-y-4">
            {!isSidebarCollapsed && (
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-600/20 flex items-center justify-center text-xs font-black text-purple-400">SN</div>
                <div>
                  <div className="text-[9px] font-black text-white/20 uppercase tracking-widest">Commander</div>
                  <div className="text-sm font-bold truncate">سليمان الشمري</div>
                </div>
              </div>
            )}
            <div className="flex justify-around items-center text-white/20">
                <button onClick={() => setSidebarCollapsed(!isSidebarCollapsed)} className="p-2 hover:text-white transition-colors">
                  {isSidebarCollapsed ? <Menu className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
                </button>
                <Lock className="w-5 h-5 hover:text-purple-400 cursor-pointer" />
                <Settings className="w-5 h-5 hover:text-purple-400 cursor-pointer" onClick={() => setActiveTab('settings')} />
            </div>
        </div>
      </motion.nav>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 relative flex flex-col overflow-hidden">
        {/* Background FX */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-pink-600/5 rounded-full blur-[120px] pointer-events-none" />
        
        {/* Content Layer */}
        <div className="relative z-10 flex-1 h-full">
            <AnimatePresence mode="wait">
              {activeTab === 'chat' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full">
                  <ChatInterface />
                </motion.div>
              )}
              {activeTab === 'terminal' && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="h-full p-8 md:p-12">
                  <ExecutiveTerminal />
                </motion.div>
              )}
              {activeTab === 'swarm' && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="h-full p-8 md:p-12 overflow-y-auto custom-scrollbar">
                  <AgentSwarm />
                </motion.div>
              )}
              {activeTab === 'knowledge' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full p-8 md:p-12 overflow-y-auto custom-scrollbar">
                  <div className="max-w-7xl mx-auto space-y-12">
                      <div>
                          <h2 className="text-4xl font-black tracking-tightest mb-2">Knowledge Graph Mesh</h2>
                          <p className="text-white/30 text-xs font-mono uppercase tracking-[0.4em]">Real-time Semantic Intelligence</p>
                      </div>
                      <KnowledgeGraph 
                        nodes={[
                          { id: '1', label: 'GraTech Fire', type: 'concept' },
                          { id: '2', label: 'Azure Foundry', type: 'entity' },
                          { id: '3', label: 'Sovereignty', type: 'concept' },
                          { id: '4', label: 'Claude Opus', type: 'entity' },
                          { id: '5', label: 'DeepSeek R1', type: 'entity' },
                          { id: '6', label: 'Suliman Alshammari', type: 'entity' }
                        ]} 
                        edges={[
                          { source: '1', target: '3', relationship: 'ethos' },
                          { source: '1', target: '2', relationship: 'infrastructure' },
                          { source: '2', target: '4', relationship: 'hosts' },
                          { source: '2', target: '5', relationship: 'hosts' },
                          { source: '1', target: '6', relationship: 'founded_by' }
                        ]}
                      />
                  </div>
                </motion.div>
              )}
              {activeTab === 'settings' && (
                <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="h-full p-8 md:p-12 overflow-y-auto custom-scrollbar">
                  <SettingsPanel />
                </motion.div>
              )}
            </AnimatePresence>
        </div>
      </main>

      {/* DASHBOARD TELEMETRY (Right Side) */}
      {!isSidebarCollapsed && (
        <aside className="hidden xl:flex w-[380px] glass-panel border-r border-white/5 flex-col p-8 space-y-10 z-40 overflow-y-auto shadow-2xl">
          <section className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                   <Cpu className="w-4 h-4 text-purple-500" />
                   <h3 className="text-[10px] font-black text-white/50 uppercase tracking-[0.3em] font-mono">Kernel_Health</h3>
                </div>
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              </div>
              
              <div className="grid grid-cols-1 gap-4">
                  <div className="p-5 rounded-3xl bg-white/[0.02] border border-white/5 space-y-3">
                      <div className="flex justify-between text-[10px] font-black uppercase text-white/40">
                          <span>Memory Stash</span>
                          <span className="text-purple-400 font-mono">74.2 GB</span>
                      </div>
                      <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                          <motion.div initial={{ width: 0 }} animate={{ width: "74.2%" }} className="h-full bg-purple-500 shadow-[0_0_8px_#8B5CF6]" />
                      </div>
                  </div>
                  <div className="p-5 rounded-3xl bg-white/[0.02] border border-white/5 space-y-3">
                      <div className="flex justify-between text-[10px] font-black uppercase text-white/40">
                          <span>Neural Latency</span>
                          <span className="text-pink-400 font-mono">14 ms</span>
                      </div>
                      <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                          <motion.div initial={{ width: 0 }} animate={{ width: "14%" }} className="h-full bg-pink-500 shadow-[0_0_8px_#EC4899]" />
                      </div>
                  </div>
              </div>
          </section>

          <section className="space-y-6">
              <div className="flex items-center gap-3">
                  <Zap className="w-4 h-4 text-yellow-500" />
                  <h3 className="text-[10px] font-black text-white/50 uppercase tracking-[0.3em] font-mono">Quick_Exec</h3>
              </div>
              <div className="space-y-3">
                  {[
                    { label: 'Azure Login', cmd: 'az login', icon: <Cloud className="w-4 h-4" /> },
                    { label: 'Sync Repo', cmd: 'gh sync', icon: <Github className="w-4 h-4" /> },
                    { label: 'Hard Reboot', cmd: 'nexus --reset', icon: <RefreshCcw className="w-4 h-4" /> }
                  ].map(item => (
                    <button key={item.label} className="w-full flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-purple-500/40 transition-all group">
                        <div className="flex items-center gap-3">
                           <div className="text-white/20 group-hover:text-purple-400 transition-colors">{item.icon}</div>
                           <span className="text-xs font-bold text-white/60">{item.label}</span>
                        </div>
                        <span className="text-[9px] font-mono text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity bg-black/50 px-2 py-1 rounded-lg">{item.cmd}</span>
                    </button>
                  ))}
              </div>
          </section>

          <div className="mt-auto">
              <div className="p-8 rounded-[2rem] bg-gradient-to-br from-purple-600/10 to-transparent border border-purple-500/20 text-center relative overflow-hidden group">
                  <ShieldAlert className="w-10 h-10 text-purple-500 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                  <div className="text-lg font-black text-white mb-1 uppercase tracking-tighter">Sovereignty Shield</div>
                  <div className="text-[9px] text-purple-400 font-bold uppercase tracking-[0.4em]">Encrypted Link Active</div>
              </div>
          </div>
        </aside>
      )}
    </div>
  );
};

export default App;
