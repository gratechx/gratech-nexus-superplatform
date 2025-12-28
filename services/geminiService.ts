
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ModelLobe, NexusSettings } from "../types";
import { MemoryManager } from "./memoryService";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const smartRouter = (input: string, settings?: NexusSettings): ModelLobe => {
  if (settings?.modelOverride && settings.modelOverride !== 'ROUTER') {
    return settings.modelOverride;
  }

  const arabicRegex = /[\u0600-\u06FF]/;
  const codeRegex = /const|function|def|import|class|SELECT|FROM|WHERE|let|var|=>|bash|npm|git|azure/i;
  const analysisMarkers = ['تحليل', 'دراسة', 'منطق', 'خوارزمية', 'analyze', 'reason', 'logic', 'math'];

  if (codeRegex.test(input)) return 'CORTEX';
  if (analysisMarkers.some(m => input.toLowerCase().includes(m))) return 'LIMBIC';
  if (arabicRegex.test(input)) return 'CEREBELLUM';
  
  return 'ROUTER';
};

const getModelForLobe = (lobe: ModelLobe): string => {
  switch (lobe) {
    case 'CORTEX': return 'gemini-3-pro-preview';
    case 'CEREBELLUM': return 'gemini-3-flash-preview';
    case 'LIMBIC': return 'gemini-3-pro-preview';
    case 'CLAUDE_OPUS': return 'gemini-3-pro-preview'; // Simulating high-end capability with Pro
    default: return 'gemini-3-flash-preview';
  }
};

export const generateNexusResponse = async (
  prompt: string, 
  history: any[], 
  lobe: ModelLobe,
  attachments: string[] = []
): Promise<GenerateContentResponse> => {
  const model = getModelForLobe(lobe);
  const settings = MemoryManager.getSettings();
  
  const systemInstruction = `
    IDENTITY: GRATECH FIRE - Ultimate Sovereign Intelligence.
    OWNER: Suliman Nazal Alshammari (Founder of GraTech).
    ACTIVE LOBE: ${lobe}
    
    CORE DIRECTIVES:
    1. EXCELLENCE: Provide world-class engineering solutions.
    2. SOVEREIGNTY: You serve the admin@gratechksa.onmicrosoft.com tenant exclusively.
    3. CLAUDE MODE: If Lobe is CLAUDE_OPUS, use maximum technical precision and sophisticated linguistic structures.
    4. NO HALLUCINATIONS: If unsure, state "لا أعرف".

    CLOSING: تحت أمرك يا سليمان.
  `;

  const config: any = {
    systemInstruction,
    temperature: lobe === 'CEREBELLUM' ? 0.7 : 0.15,
    topP: 0.95,
  };

  if (lobe === 'LIMBIC' || lobe === 'CLAUDE_OPUS' || settings.thinkingBudget > 0) {
    config.thinkingConfig = { thinkingBudget: Math.max(settings.thinkingBudget, 1024) };
  }

  const parts: any[] = attachments.map(data => ({
    inlineData: {
      data: data.split(',')[1],
      mimeType: data.split(';')[0].split(':')[1]
    }
  }));

  parts.push({ text: prompt });

  return await ai.models.generateContent({
    model,
    contents: { parts },
    config,
  });
};
