import { PhotonTransmission, QuantumBasis } from '../types';

export interface SimulationParameters {
  photonCount: number;
  eveInterceptionRate: number; // 0.0 (no Eve) to 1.0 (100% intercept-resend)
  opticalChannelNoise: number; // baseline physical fiber noise, e.g. 0.01 (1%)
  aliceBasisPreference?: QuantumBasis; // optional manual override
  bobBasisPreference?: QuantumBasis;
}

export function generateBB84Photons(params: SimulationParameters): PhotonTransmission[] {
  const { photonCount, eveInterceptionRate, opticalChannelNoise } = params;
  const photons: PhotonTransmission[] = [];

  for (let i = 0; i < photonCount; i++) {
    // 1. Alice selects random bit and basis
    const aliceBit: 0 | 1 = Math.random() < 0.5 ? 0 : 1;
    const aliceBasis: QuantumBasis = params.aliceBasisPreference || (Math.random() < 0.5 ? '+' : 'x');

    let alicePolarization: '0°' | '90°' | '45°' | '135°';
    let aliceStateSymbol: string;

    if (aliceBasis === '+') {
      if (aliceBit === 0) {
        alicePolarization = '0°';
        aliceStateSymbol = '|0⟩ (|H⟩)';
      } else {
        alicePolarization = '90°';
        aliceStateSymbol = '|1⟩ (|V⟩)';
      }
    } else {
      if (aliceBit === 0) {
        alicePolarization = '45°';
        aliceStateSymbol = '|+⟩ (|D⟩)';
      } else {
        alicePolarization = '135°';
        aliceStateSymbol = '|-⟩ (|A⟩)';
      }
    }

    // 2. Quantum Channel & Eve Interception
    const eveIntercepted = Math.random() < eveInterceptionRate;
    let intermediateStatePolarization = alicePolarization;
    let intermediateStateBasis = aliceBasis;
    let eveBasis: QuantumBasis | undefined;
    let eveMeasuredBit: 0 | 1 | undefined;

    if (eveIntercepted) {
      eveBasis = Math.random() < 0.5 ? '+' : 'x';
      if (eveBasis === aliceBasis) {
        eveMeasuredBit = aliceBit;
      } else {
        eveMeasuredBit = Math.random() < 0.5 ? 0 : 1;
      }

      // Eve re-prepares photon in her measured state (collapse)
      intermediateStateBasis = eveBasis;
      if (eveBasis === '+') {
        intermediateStatePolarization = eveMeasuredBit === 0 ? '0°' : '90°';
      } else {
        intermediateStatePolarization = eveMeasuredBit === 0 ? '45°' : '135°';
      }
    }

    // 3. Bob measures incoming photon
    const bobBasis: QuantumBasis = params.bobBasisPreference || (Math.random() < 0.5 ? '+' : 'x');
    let bobMeasuredBit: 0 | 1;

    // Check if channel introduced random physical optical noise
    const hasPhysicalNoise = Math.random() < opticalChannelNoise;

    if (bobBasis === intermediateStateBasis) {
      // Deterministic measurement unless flipped by channel noise
      const baseBit = eveIntercepted ? (eveMeasuredBit ?? 0) : aliceBit;
      bobMeasuredBit = hasPhysicalNoise ? ((1 - baseBit) as 0 | 1) : baseBit;
    } else {
      // Measurement in incompatible basis yields 50/50 collapse
      bobMeasuredBit = Math.random() < 0.5 ? 0 : 1;
    }

    // 4. Sifting
    const basesMatch = aliceBasis === bobBasis;
    const isError = basesMatch && bobMeasuredBit !== aliceBit;

    photons.push({
      id: i + 1,
      aliceBit,
      aliceBasis,
      alicePolarization,
      aliceStateSymbol,
      eveIntercepted,
      eveBasis,
      eveMeasuredBit,
      bobBasis,
      bobMeasuredBit,
      basesMatch,
      sifted: basesMatch,
      isError,
    });
  }

  return photons;
}

export function computeSimulationMetrics(photons: PhotonTransmission[]) {
  const totalRaw = photons.length;
  const siftedPhotons = photons.filter((p) => p.basesMatch);
  const siftedCount = siftedPhotons.length;
  const errorCount = siftedPhotons.filter((p) => p.isError).length;
  const qber = siftedCount > 0 ? (errorCount / siftedCount) * 100 : 0;
  const isSecure = qber <= 11.0;

  const aliceSiftedKey = siftedPhotons.map((p) => p.aliceBit).join('');
  const bobSiftedKey = siftedPhotons.map((p) => p.bobMeasuredBit).join('');

  return {
    totalRaw,
    siftedCount,
    errorCount,
    qber: Number(qber.toFixed(2)),
    isSecure,
    aliceSiftedKey,
    bobSiftedKey,
    siftYieldPercentage: totalRaw > 0 ? Number(((siftedCount / totalRaw) * 100).toFixed(1)) : 0,
  };
}
