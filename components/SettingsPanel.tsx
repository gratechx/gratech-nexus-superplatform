
import React, { useState, useEffect, useRef } from 'react';
import { NexusSettings, ModelLobe } from '../types';
import { MemoryManager } from '../services/memoryService';
import { 
  Settings, 
  Cpu, 
  Zap, 
  Shield, 
  Save, 
  RefreshCcw, 
  Brain, 
  MessageSquare,
  Activity,
  Download,
  Upload,
  Trash2,
  Database,
  AlertTriangle,
  ChevronRight,
  CloudLightning
} from 'lucide-react';

export const SettingsPanel: React.FC = () => {
  const [settings, setSettings] = useState<NexusSettings>(MemoryManager.getSettings());
  const [isSaved, setIsSaved] = useState(false);
  const [memoryStats, setMemoryStats] = useState({ short: 0, long: 0 });
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const updateStats = () => {
      setMemoryStats({
        short: MemoryManager.getShortTerm().length,
        long: MemoryManager.getLongTerm().length
      });
    };
    updateStats();
  }, [isSaved]);

  const handleSave = () => {
    MemoryManager.saveSettings(settings);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleExport = () => {
    MemoryManager.exportMemory();
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const success = await MemoryManager.importMemory(file);
      if (success) {
        setIsSaved(true);
        setSettings(MemoryManager.getSettings());
        setTimeout(() => setIsSaved(false), 2000);
      }
    }
  };

  const handleClear = () => {
    if (confirm("تحذير: هل أنت متأكد من مسح جميع بيانات الذاكرة السيادية؟ لا يمكن التراجع عن هذا الإجراء.")) {
      MemoryManager.clearMemory();
      setMemoryStats({ short: 0, long: 0 });
      setIsSaved(true);
      setSettings(MemoryManager.getSettings());
      setTimeout(() => setIsSaved(false), 2000);
    }
  };

  const baseOptions: { id: ModelLobe; label: string; desc: string; icon: React.ReactNode }[] = [
    { id: 'ROUTER', label: 'الراوتر الذكي', desc: 'توزيع تلقائي للمهام حسب النوع واللغة', icon: <Activity className="w-5 h-5" /> },
    { id: 'CORTEX', label: 'CORTEX (Logic)', desc: 'تحسين الأداء للمهام المنطقية والبرمجية', icon: <Cpu className="w-5 h-5" /> },
    { id: 'CEREBELLUM', label: 'CEREBELLUM (Creative)', desc: 'تحسين الأداء للإبداع واللغة العربية', icon: <Brain className="w-5 h-5" /> },
    { id: 'LIMBIC', label: 'LIMBIC (Reasoning)', desc: 'تحسين الأداء للتحليل العميق والتفكير', icon: <Zap className="w-5 h-5" /> },
  ];

  if (settings.deployedModels.includes('claude-opus-4-5')) {
    baseOptions.push({ 
      id: 'CLAUDE_OPUS', 
      label: 'CLAUDE OPUS 4.5', 
      desc: 'النموذج السيادي للمهام المعقدة جداً', 
      icon: <CloudLightning className="w-5 h-5" /> 
    });
  }

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <div className="flex items-center justify-between border-b border-white/5 pb-8">
        <div>
          <h2 className="text-4xl font-black tracking-tightest">إعدادات النظام السيادية</h2>
          <p className="text-white/30 text-xs font-mono uppercase tracking-[0.4em] mt-2">Nexus Config Layer // Admin Level 0</p>
        </div>
        <button 
          onClick={handleSave}
          className={`px-8 py-3 rounded-2xl flex items-center gap-3 font-bold transition-all transform active:scale-95 ${
            isSaved ? 'bg-green-600 text-white shadow-[0_0_20px_rgba(34,197,94,0.4)]' : 'fire-gradient text-white shadow-[0_15px_30px_rgba(255,60,0,0.3)]'
          }`}
        >
          {isSaved ? <Shield className="w-5 h-5" /> : <Save className="w-5 h-5" />}
          <span>{isSaved ? 'تم تحديث المصفوفة' : 'حفظ الإعدادات'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Model Selection */}
        <div className="space-y-6 xl:col-span-1">
          <h3 className="text-sm font-black text-white/40 uppercase tracking-[0.3em] flex items-center gap-3">
            <Cpu className="w-4 h-4 text-purple-500" />
            تحكم النماذج اليدوي
          </h3>
          <div className="grid grid-cols-1 gap-4">
            {baseOptions.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setSettings({ ...settings, modelOverride: opt.id })}
                className={`p-6 rounded-[2rem] border transition-all duration-300 text-right group relative overflow-hidden ${
                  settings.modelOverride === opt.id
                  ? 'bg-purple-500/10 border-purple-500/40 shadow-xl'
                  : 'bg-white/[0.02] border-white/5 hover:border-white/20'
                }`}
              >
                {settings.modelOverride === opt.id && (
                  <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 blur-3xl -mr-16 -mt-16"></div>
                )}
                <div className="flex items-center gap-6 relative z-10">
                  <div className={`p-4 rounded-2xl transition-colors ${settings.modelOverride === opt.id ? 'bg-purple-500 text-white' : 'bg-white/5 text-white/20'}`}>
                    {opt.icon}
                  </div>
                  <div className="flex-1 text-right">
                    <div className="font-bold text-lg mb-1">{opt.label}</div>
                    <div className="text-xs text-white/40">{opt.desc}</div>
                  </div>
                  <div className={`transition-opacity ${settings.modelOverride === opt.id ? 'opacity-100' : 'opacity-0'}`}>
                    <Shield className="w-5 h-5 text-purple-500" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* System Params & Memory Management */}
        <div className="xl:col-span-2 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h3 className="text-sm font-black text-white/40 uppercase tracking-[0.3em] flex items-center gap-3">
                <Zap className="w-4 h-4 text-purple-500" />
                بارامترات العقل العصبي
              </h3>
              
              <div className="glass-panel p-8 rounded-[2.5rem] space-y-8 border-white/5 h-fit">
                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <label className="text-sm font-bold text-white/80">ميزانية التفكير (Thinking Budget)</label>
                    <span className="font-mono text-purple-400 text-sm">{settings.thinkingBudget} Tokens</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="32768" 
                    step="1024"
                    value={settings.thinkingBudget}
                    onChange={(e) => setSettings({ ...settings, thinkingBudget: parseInt(e.target.value) })}
                    className="w-full accent-purple-500 bg-white/5 h-2 rounded-full appearance-none cursor-pointer"
                  />
                  <p className="text-[10px] text-white/20 uppercase tracking-widest leading-relaxed">
                    تؤثر هذه القيمة على عمق التحليل في موديل LIMBIC. القيم الأعلى تعني ذكاءً أعمق ولكن استجابة أبطأ.
                  </p>
                </div>

                <div className="space-y-4">
                  <label className="text-sm font-bold text-white/80 block">نبرة استجابة النظام</label>
                  <div className="grid grid-cols-3 gap-3">
                    {(['sovereign', 'technical', 'concise'] as const).map((tone) => (
                      <button
                        key={tone}
                        onClick={() => setSettings({ ...settings, systemTone: tone })}
                        className={`py-3 rounded-xl border text-[11px] font-black uppercase tracking-widest transition-all ${
                          settings.systemTone === tone
                          ? 'bg-purple-500 text-white border-purple-500 shadow-lg'
                          : 'bg-white/5 border-white/5 text-white/30 hover:border-white/20'
                        }`}
                      >
                        {tone}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-4 bg-purple-500/5 rounded-2xl border border-purple-500/10">
                  <div className="text-[10px] font-black text-purple-400 uppercase tracking-widest mb-1">Active Tenant</div>
                  <div className="text-xs font-mono text-white/60 truncate">{settings.currentTenant}</div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-sm font-black text-white/40 uppercase tracking-[0.3em] flex items-center gap-3">
                <Database className="w-4 h-4 text-purple-500" />
                إدارة نواة الذاكرة السيادية
              </h3>
              
              <div className="glass-panel p-8 rounded-[2.5rem] space-y-6 border-white/5 h-fit relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-purple-600/5 blur-3xl -mr-20 -mt-20"></div>
                
                <div className="grid grid-cols-2 gap-4 relative z-10">
                  <div className="p-4 bg-white/[0.03] rounded-2xl border border-white/5 text-center">
                    <div className="text-[10px] text-white/30 uppercase font-bold mb-1">ذاكرة قصيرة</div>
                    <div className="text-2xl font-black text-white">{memoryStats.short}</div>
                    <div className="text-[9px] text-white/20 uppercase tracking-tighter">Messages</div>
                  </div>
                  <div className="p-4 bg-white/[0.03] rounded-2xl border border-white/5 text-center">
                    <div className="text-[10px] text-white/30 uppercase font-bold mb-1">ذاكرة طويلة</div>
                    <div className="text-2xl font-black text-purple-500">{memoryStats.long}</div>
                    <div className="text-[9px] text-white/20 uppercase tracking-tighter">Nodes</div>
                  </div>
                </div>

                <div className="space-y-3 relative z-10">
                  <button 
                    onClick={handleExport}
                    className="w-full p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-purple-500/40 hover:bg-purple-500/5 transition-all flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-4">
                      <Download className="w-5 h-5 text-purple-400" />
                      <span className="text-sm font-bold text-white/80">تصدير الـ Stash السيادي</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-white/20 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-green-500/40 hover:bg-green-500/5 transition-all flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-4">
                      <Upload className="w-5 h-5 text-green-500" />
                      <span className="text-sm font-bold text-white/80">استيراد حزمة بيانات</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-white/20 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <input type="file" ref={fileInputRef} onChange={handleImport} className="hidden" accept=".json" />

                  <button 
                    onClick={handleClear}
                    className="w-full p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-red-500/40 hover:bg-red-500/5 transition-all flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-4">
                      <Trash2 className="w-5 h-5 text-red-500" />
                      <span className="text-sm font-bold text-white/80">مسح النواة بالكامل</span>
                    </div>
                    <AlertTriangle className="w-4 h-4 text-red-500/40 group-hover:animate-pulse" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
