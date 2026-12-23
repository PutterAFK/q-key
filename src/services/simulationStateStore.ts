import { PhotonTransmission, QuantumBasis } from '../types';

export interface LiveSimulationState {
  timestamp: number;
  totalPhotons: number;
  eveActive: boolean;
  eveBasisStrategy: 'random' | 'rectilinear' | 'diagonal';
  siftedCount: number;
  matchedCount: number;
  errorCount: number;
  qber: number; // percentage, e.g. 24.5
  aliceKey: string;
  bobKey: string;
  rawKeyLength: number;
  secretKeyLength: number;
  transmissionsSummary: {
    id: number;
    aliceBit: 0 | 1;
    aliceBasis: QuantumBasis;
    alicePolarization: string;
    eveIntercepted: boolean;
    eveBasis?: QuantumBasis;
    bobBasis: QuantumBasis;
    bobMeasuredBit: 0 | 1;
    basesMatch: boolean;
    sifted: boolean;
    isError: boolean;
  }[];
}

const SIMULATION_STATE_STORAGE_KEY = 'qkey_live_simulation_state_v1';

// Default initial state
const defaultState: LiveSimulationState = {
  timestamp: Date.now(),
  totalPhotons: 16,
  eveActive: false,
  eveBasisStrategy: 'random',
  siftedCount: 8,
  matchedCount: 8,
  errorCount: 0,
  qber: 0,
  aliceKey: '10101100',
  bobKey: '10101100',
  rawKeyLength: 8,
  secretKeyLength: 8,
  transmissionsSummary: [],
};

export function saveLiveSimulationState(state: LiveSimulationState): void {
  try {
    sessionStorage.setItem(SIMULATION_STATE_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota/session errors
  }
}

export function getLiveSimulationState(): LiveSimulationState {
  try {
    const raw = sessionStorage.getItem(SIMULATION_STATE_STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {
    // fallback
  }
  return defaultState;
}
