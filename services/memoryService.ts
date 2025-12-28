
import { Message, KnowledgeNode, NexusSettings } from "../types";

const SHORT_TERM_KEY = 'nexus_short_term';
const LONG_TERM_KEY = 'nexus_long_term';
const SETTINGS_KEY = 'nexus_settings';

const DEFAULT_SETTINGS: NexusSettings = {
  modelOverride: 'ROUTER',
  thinkingBudget: 32768,
  systemTone: 'sovereign',
  stashingEnabled: true,
  deployedModels: ['gpt-4.1', 'deepseek-r1'],
  currentTenant: 'admingratech.onmicrosoft.com'
};

export const MemoryManager = {
  saveShortTerm: (messages: Message[]) => {
    localStorage.setItem(SHORT_TERM_KEY, JSON.stringify(messages));
  },
  
  getShortTerm: (): Message[] => {
    const data = localStorage.getItem(SHORT_TERM_KEY);
    return data ? JSON.parse(data) : [];
  },

  addKnowledge: (node: KnowledgeNode) => {
    const current = MemoryManager.getLongTerm();
    const updated = [...current, node];
    localStorage.setItem(LONG_TERM_KEY, JSON.stringify(updated));
  },

  getLongTerm: (): KnowledgeNode[] => {
    const data = localStorage.getItem(LONG_TERM_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveSettings: (settings: NexusSettings) => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  },

  getSettings: (): NexusSettings => {
    const data = localStorage.getItem(SETTINGS_KEY);
    return data ? JSON.parse(data) : DEFAULT_SETTINGS;
  },

  exportMemory: () => {
    const data = {
      shortTerm: MemoryManager.getShortTerm(),
      longTerm: MemoryManager.getLongTerm(),
      settings: MemoryManager.getSettings(),
      timestamp: Date.now(),
      version: "4.1.0"
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nexus_sovereign_stash_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  },

  importMemory: async (file: File): Promise<boolean> => {
    try {
      const text = await file.text();
      const data = JSON.parse(text);
      if (data.shortTerm) MemoryManager.saveShortTerm(data.shortTerm);
      if (data.longTerm) localStorage.setItem(LONG_TERM_KEY, JSON.stringify(data.longTerm));
      if (data.settings) MemoryManager.saveSettings(data.settings);
      return true;
    } catch (e) {
      console.error("Memory Import Failed:", e);
      return false;
    }
  },

  clearMemory: () => {
    localStorage.removeItem(SHORT_TERM_KEY);
    localStorage.removeItem(LONG_TERM_KEY);
  }
};
