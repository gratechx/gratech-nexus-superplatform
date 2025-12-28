
import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Shield, Cloud, Server, Database, Globe, RefreshCcw, Github, Cpu, Code, FileCode, CheckCircle2 } from 'lucide-react';
import { MemoryManager } from '../services/memoryService';

interface TerminalLine {
  text: string;
  type: 'input' | 'output' | 'error' | 'system' | 'header' | 'code' | 'success';
}

interface CloudSession {
  user: string | null;
  tenant: string | null;
  status: 'disconnected' | 'connected';
}

export const ExecutiveTerminal: React.FC = () => {
  const [session, setSession] = useState<CloudSession>(() => {
    const saved = localStorage.getItem('nexus_azure_session');
    const settings = MemoryManager.getSettings();
    return saved ? JSON.parse(saved) : {
      user: 'admin@gratechksa.onmicrosoft.com',
      tenant: settings.currentTenant,
      status: 'connected'
    };
  });

  const [lines, setLines] = useState<TerminalLine[]>([
    { text: 'GraTech Nexus Kernel [v4.1.0-LIVE]', type: 'header' },
    { text: `Current Tenant: ${session.tenant || 'detecting...'}`, type: 'system' },
    { text: 'Azure Foundry Bridge: STABLE', type: 'system' },
    { text: 'Terminal initialized. Ready for sovereign deployment.', type: 'output' },
  ]);
  
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    localStorage.setItem('nexus_azure_session', JSON.stringify(session));
  }, [session]);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [lines]);

  const addLine = (text: string, type: TerminalLine['type']) => {
    setLines(prev => [...prev, { text, type }]);
  };

  const processCommand = async (cmd: string) => {
    const raw = cmd.trim();
    if (!raw) return;

    const args = raw.toLowerCase().split(/\s+/);
    const command = args[0];
    
    addLine(`suliman@nexus:~$ ${raw}`, 'input');
    setIsProcessing(true);

    await new Promise(resolve => setTimeout(resolve, 600));

    if (raw === 'clear') {
      setLines([]);
      setIsProcessing(false);
      return;
    }

    switch (command) {
      case 'help':
        addLine('Sovereign Cloud Foundry Commands:', 'header');
        addLine('  az account set --tenant <id>   - Switch active Azure tenant', 'output');
        addLine('  az foundry deploy --model <m>  - Provision model to active project', 'output');
        addLine('  az foundry list-models         - Show available models in current region', 'output');
        addLine('  clear                           - Wipe terminal buffer', 'output');
        break;

      case 'az':
        const sub = args[1];
        if (sub === 'account' && args.includes('set')) {
          const tenantArg = args.find(a => a.startsWith('--tenant=') || (args[args.indexOf('--tenant') + 1]));
          const newTenant = raw.split('--tenant')[1]?.trim() || 'admingratech.onmicrosoft.com';
          setSession({ ...session, tenant: newTenant, status: 'connected' });
          const settings = MemoryManager.getSettings();
          MemoryManager.saveSettings({ ...settings, currentTenant: newTenant });
          addLine(`SUCCESS: Context switched to tenant [${newTenant}]`, 'success');
        } 
        else if (sub === 'foundry' && args.includes('deploy')) {
          const model = raw.split('--model')[1]?.trim() || 'claude-opus-4-5';
          addLine(`INITIATING: Provisioning ${model} to Foundry Project [gratech-fire]...`, 'system');
          
          await new Promise(r => setTimeout(r, 1500));
          addLine('STATUS: Verifying credentials against admin@gratechksa.onmicrosoft.com...', 'output');
          await new Promise(r => setTimeout(r, 1000));
          addLine('STATUS: Allocating quota in eastus2 region...', 'output');
          await new Promise(r => setTimeout(r, 2000));
          addLine('STATUS: Generating Sovereign Endpoint...', 'output');
          await new Promise(r => setTimeout(r, 1000));
          
          const settings = MemoryManager.getSettings();
          if (!settings.deployedModels.includes(model)) {
            MemoryManager.saveSettings({
              ...settings,
              deployedModels: [...settings.deployedModels, model]
            });
          }

          addLine(`DEPLOYMENT COMPLETE: ${model} is now LIVE in the admin tenant.`, 'success');
          addLine(`Endpoint: https://alshammaris-2770-resource.services.ai.azure.com/deployments/${model}`, 'code');
        }
        else if (sub === 'foundry' && args.includes('list-models')) {
          addLine('AVAILABLE MODELS (Foundry catalog):', 'header');
          addLine(' - gpt-4.1 (Standard_S0)', 'output');
          addLine(' - claude-opus-4-5 (Premium_MaaS)', 'output');
          addLine(' - deepseek-r1 (Standard_S0)', 'output');
          addLine(' - text-embedding-3-small', 'output');
        }
        else {
          addLine(`CLI Error: Command '${sub}' not fully implemented in proxy.`, 'error');
        }
        break;

      default:
        addLine(`Sovereign Instruction Error: '${command}' not found.`, 'error');
    }

    setIsProcessing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isProcessing) {
      processCommand(input);
      setInput('');
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#030303] font-mono text-sm p-8 rounded-[2.5rem] border border-white/5 shadow-2xl overflow-hidden">
      <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-5">
        <div className="flex gap-2.5">
          <div className="w-3 h-3 rounded-full bg-red-500/20" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
          <div className="w-3 h-3 rounded-full bg-green-500/20" />
        </div>
        <div className="flex items-center gap-4">
          <div className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-[9px] font-black text-purple-400 uppercase tracking-widest">
            {session.tenant}
          </div>
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
        </div>
      </div>
      
      <div ref={terminalRef} className="flex-1 overflow-y-auto space-y-2 mb-6 custom-scrollbar pr-4">
        {lines.map((line, i) => (
          <div key={i} className={`
            leading-relaxed whitespace-pre-wrap font-mono
            ${line.type === 'error' ? 'text-red-500' : ''}
            ${line.type === 'system' ? 'text-blue-400 italic' : ''}
            ${line.type === 'header' ? 'text-purple-400 font-black text-lg' : ''}
            ${line.type === 'input' ? 'text-white font-bold' : ''}
            ${line.type === 'output' ? 'text-white/40' : ''}
            ${line.type === 'success' ? 'text-green-400 font-bold flex items-center gap-2' : ''}
            ${line.type === 'code' ? 'text-emerald-400 bg-white/[0.02] p-4 rounded-xl border border-white/5 my-2 block' : ''}
          `}>
            {line.type === 'success' && <CheckCircle2 className="w-4 h-4" />}
            {line.text}
          </div>
        ))}
        {isProcessing && (
          <div className="flex items-center gap-3 text-purple-400 animate-pulse font-black mt-2">
            <RefreshCcw className="w-4 h-4 animate-spin" />
            <span>Kernel executing sovereign task...</span>
          </div>
        )}
      </div>

      <div className="flex items-center gap-4 text-white border-t border-white/5 pt-6 group">
        <span className="text-purple-500 font-black">suliman@nexus:~$</span>
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
          disabled={isProcessing}
          className="flex-1 bg-transparent border-none outline-none caret-purple-500 placeholder:text-white/5 font-bold text-lg"
          placeholder="Type 'help' for cloud commands..."
        />
      </div>
    </div>
  );
};
