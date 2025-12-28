
import React, { useState, useEffect, useRef } from 'react';
import { Message, ModelLobe } from '../types';
import { smartRouter, generateNexusResponse } from '../services/geminiService';
import { MemoryManager } from '../services/memoryService';
import { 
  Brain, 
  Paperclip, 
  Send, 
  Trash2, 
  ShieldCheck, 
  Zap, 
  X, 
  Maximize2, 
  Copy, 
  RefreshCcw,
  User,
  Bot
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [activeLobe, setActiveLobe] = useState<ModelLobe>('ROUTER');
  const [attachments, setAttachments] = useState<string[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const saved = MemoryManager.getShortTerm();
    if (saved.length > 0) setMessages(saved);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
    MemoryManager.saveShortTerm(messages);
  }, [messages]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file: File) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setAttachments(prev => [...prev, event.target!.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleSend = async () => {
    if ((!input.trim() && attachments.length === 0) || isThinking) return;

    const lobe = smartRouter(input);
    setActiveLobe(lobe);
    
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: Date.now(),
      attachments: [...attachments],
      type: attachments.length > 0 ? 'image' : 'text'
    };

    setMessages(prev => [...prev, userMsg]);
    const currentInput = input;
    const currentAttachments = [...attachments];
    
    setInput('');
    setAttachments([]);
    setIsThinking(true);

    try {
      const response = await generateNexusResponse(currentInput, messages, lobe, currentAttachments);
      const text = response.text || "Neural Link Error: Connection stashed.";
      
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: text,
        timestamp: Date.now(),
        lobe,
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsThinking(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="flex flex-col h-full relative overflow-hidden">
      {/* Dynamic Lobe Indicator */}
      <div className="absolute top-0 left-0 w-full h-1 z-50">
        <motion.div 
          className="h-full fire-gradient shadow-[0_0_10px_rgba(139,92,246,0.8)]"
          initial={{ width: "0%" }}
          animate={{ width: isThinking ? "100%" : "0%" }}
          transition={{ duration: isThinking ? 2 : 0.5, repeat: isThinking ? Infinity : 0 }}
        />
      </div>

      {/* Header */}
      <div className="flex items-center justify-between px-8 py-4 glass-panel border-b border-white/5 sticky top-0 z-40">
        <div className="flex items-center gap-4">
          <div className="p-2 rounded-xl bg-purple-500/20 text-purple-400">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-black uppercase tracking-[0.2em] text-white/40">Active Neural Matrix</div>
            <div className="text-sm font-bold text-purple-400 font-mono tracking-tighter uppercase">{activeLobe} UNIT 4.1</div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={() => { MemoryManager.clearMemory(); setMessages([]); }}
            className="p-2.5 rounded-xl hover:bg-red-500/10 text-white/20 hover:text-red-400 transition-all border border-transparent hover:border-red-500/20"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 md:p-10 space-y-8 custom-scrollbar">
        <AnimatePresence mode="popLayout">
          {messages.length === 0 && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center min-h-[50vh] text-center"
            >
              <div className="w-32 h-32 rounded-[2.5rem] fire-gradient flex items-center justify-center shadow-2xl mb-8 group hover:rotate-12 transition-transform duration-500">
                <Brain className="w-16 h-16 text-white" />
              </div>
              <h2 className="text-4xl font-black tracking-tightest mb-4">GraTech Fire</h2>
              <p className="text-white/40 font-mono text-xs uppercase tracking-[0.6em] mb-8">Ultimate Sovereign Intelligence</p>
              <div className="max-w-md p-6 rounded-3xl bg-white/[0.02] border border-white/5 text-white/60 leading-relaxed italic">
                "مرحباً يا سليمان. مصفوفة النواة الذكية جاهزة لإدارة الموارد السحابية وتنفيذ الأوامر السيادية بدقة كوانتية."
              </div>
            </motion.div>
          )}

          {messages.map((msg) => (
            <motion.div 
              key={msg.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`group relative max-w-[85%] md:max-w-[75%] p-6 rounded-[2rem] transition-all ${
                msg.role === 'user' 
                ? 'bg-purple-600/10 border border-purple-500/20 rounded-tr-none' 
                : 'glass-panel rounded-tl-none border-l-4 border-l-purple-500'
              }`}>
                {/* Meta Header */}
                <div className="flex items-center justify-between mb-4 opacity-40 text-[10px] font-black uppercase tracking-widest font-mono">
                  <div className="flex items-center gap-2">
                    {msg.role === 'user' ? <User className="w-3 h-3" /> : <Bot className="w-3 h-3" />}
                    {msg.role === 'user' ? 'Commander_SN' : `Kernel_01 / ${msg.lobe}`}
                  </div>
                  <span>{new Date(msg.timestamp).toLocaleTimeString('ar-SA')}</span>
                </div>

                {/* Content */}
                <div className="text-lg md:text-xl leading-relaxed whitespace-pre-wrap font-medium tracking-tight">
                  {msg.content}
                </div>

                {/* Attachments */}
                {msg.attachments && msg.attachments.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {msg.attachments.map((at, i) => (
                      <img key={i} src={at} className="max-w-[300px] rounded-2xl border border-white/10 shadow-lg" />
                    ))}
                  </div>
                )}

                {/* Action Bar */}
                <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                   <button onClick={() => copyToClipboard(msg.content)} className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/40 hover:text-white transition-colors">
                     <Copy className="w-3 h-3" />
                   </button>
                </div>
              </div>
            </motion.div>
          ))}

          {isThinking && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start"
            >
              <div className="glass-panel px-6 py-4 rounded-[1.5rem] flex items-center gap-4 border-l-4 border-l-pink-500">
                <div className="flex gap-1.5">
                  <div className="w-1.5 h-1.5 bg-pink-500 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-pink-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  <div className="w-1.5 h-1.5 bg-pink-500 rounded-full animate-bounce [animation-delay:-0.5s]"></div>
                </div>
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-pink-400">Deep Reasoning Active...</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Input Unit */}
      <div className="p-6 md:p-10">
        <div className="max-w-5xl mx-auto glass-panel p-3 rounded-[2.5rem] shadow-2xl focus-within:ring-2 ring-purple-500/20 transition-all border-white/10 relative group">
          {/* Files Preview */}
          {attachments.length > 0 && (
            <div className="flex gap-3 p-4 mb-2 overflow-x-auto custom-scrollbar">
              {attachments.map((at, i) => (
                <div key={i} className="relative group shrink-0">
                  <img src={at} className="w-16 h-16 rounded-xl object-cover border border-white/10" />
                  <button onClick={() => setAttachments(prev => prev.filter((_, idx) => idx !== i))} className="absolute -top-2 -right-2 bg-red-500 rounded-full p-1 shadow-lg">
                    <X className="w-3 h-3 text-white" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="flex items-end gap-3 p-2">
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="p-4 rounded-full bg-white/[0.03] hover:bg-white/[0.08] text-white/30 hover:text-purple-400 transition-all"
            >
              <Paperclip className="w-6 h-6" />
            </button>
            <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" multiple accept="image/*" />
            
            <textarea
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if(e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
              placeholder="أدخل الأوامر السيادية يا سليمان..."
              className="flex-1 bg-transparent border-none outline-none py-4 px-2 text-xl placeholder:text-white/10 resize-none max-h-48 custom-scrollbar leading-relaxed"
            />
            
            <button 
              onClick={handleSend}
              disabled={(!input.trim() && attachments.length === 0) || isThinking}
              className="w-16 h-16 rounded-3xl fire-gradient flex items-center justify-center text-white shadow-xl transform active:scale-95 disabled:opacity-20 transition-all group-hover:shadow-purple-500/20"
            >
              <Send className="w-8 h-8" />
            </button>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-center gap-6 opacity-20 text-[9px] font-black uppercase tracking-[0.6em]">
          <div className="flex items-center gap-2"><Maximize2 className="w-3 h-3" /> Full Cloud Link</div>
          <div className="flex items-center gap-2"><RefreshCcw className="w-3 h-3" /> Real-time Sync</div>
          <div className="flex items-center gap-2"><Zap className="w-3 h-3" /> Quantum Edge</div>
        </div>
      </div>
    </div>
  );
};
