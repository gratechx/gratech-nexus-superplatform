
export type ModelLobe = 'CORTEX' | 'CEREBELLUM' | 'LIMBIC' | 'ROUTER' | 'CLAUDE_OPUS';

export interface Message {
  id: string;
  role: 'user' | 'model' | 'system';
  content: string;
  timestamp: number;
  lobe?: ModelLobe;
  attachments?: string[];
  type?: 'text' | 'image' | 'video' | 'audio';
}

export interface Memory {
  shortTerm: Message[];
  longTerm: KnowledgeNode[];
}

export interface KnowledgeNode {
  id: string;
  label: string;
  type: 'concept' | 'entity' | 'skill';
  data?: any;
}

export interface KnowledgeEdge {
  source: string;
  target: string;
  relationship: string;
}

export interface AgentStatus {
  id: string;
  name: string;
  lobe: ModelLobe;
  active: boolean;
  load: number;
  provider?: 'Google' | 'Anthropic' | 'OpenAI' | 'DeepSeek';
}

export interface NexusSettings {
  modelOverride: ModelLobe;
  thinkingBudget: number;
  systemTone: 'sovereign' | 'technical' | 'concise';
  stashingEnabled: boolean;
  deployedModels: string[];
  currentTenant: string;
}
