import { NavigationPage } from '../types';
import { getLiveSimulationState, LiveSimulationState } from './simulationStateStore';

export interface AiActiveContext {
  currentPage: NavigationPage;
  targetMode?: 'tutor' | 'researcher' | 'paper_analyzer' | 'simulation_assistant' | 'explorer';
  lesson?: {
    id: string;
    title: string;
    level: number;
    overview?: string;
    keyConcepts?: string[];
    quickCheck?: {
      question: string;
      explanation: string;
    };
  };
  simulation?: LiveSimulationState;
  mission?: {
    id: string;
    title: string;
    tier: number;
    difficulty: string;
  };
  initialPrompt?: string;
}

const AI_CONTEXT_STORAGE_KEY = 'qkey_ai_active_context_v1';

export function setAiActiveContext(ctx: Partial<AiActiveContext>): void {
  try {
    const existing = getAiActiveContext();
    const updated = { ...existing, ...ctx };
    sessionStorage.setItem(AI_CONTEXT_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // ignore
  }
}

export function getAiActiveContext(): AiActiveContext {
  try {
    const raw = sessionStorage.getItem(AI_CONTEXT_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      // Ensure simulation is fresh
      parsed.simulation = getLiveSimulationState();
      return parsed;
    }
  } catch {
    // fallback
  }

  return {
    currentPage: 'home',
    targetMode: 'tutor',
    simulation: getLiveSimulationState(),
  };
}
