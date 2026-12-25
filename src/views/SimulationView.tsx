import React, { useState, useEffect, useLayoutEffect, useMemo, useRef, useCallback } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  SkipForward, 
  SkipBack,
  ShieldAlert, 
  ShieldCheck, 
  Sliders, 
  Info, 
  Radio, 
  Lock, 
  Eye, 
  Sparkles,
  Zap,
  ArrowRight,
  Activity,
  Layers,
  Cpu,
  Copy,
  Check,
  Compass,
  ChevronDown,
  ChevronUp,
  Send,
  Key,
  CheckCircle2,
  AlertTriangle,
  BarChart3,
  Waves,
  HelpCircle,
  Hash,
  Download
} from 'lucide-react';
import { PhotonTransmission, SimulationMode, QuantumBasis } from '../types';
import { generateBB84Photons, computeSimulationMetrics } from '../services/bb84Engine';
import { useLanguage } from '../context/LanguageContext';
import { saveLiveSimulationState } from '../services/simulationStateStore';
import { QberDistanceCalculator } from '../components/simulation/QberDistanceCalculator';
import { ProtocolComparisonCard } from '../components/simulation/ProtocolComparisonCard';

interface SimulationViewProps {
  onOpenAi: () => void;
  onNavigateToDecoder: (key: string) => void;
  onNavigateToAi?: (mode?: string) => void;
}

// Clean Educational Polarization Vector Display
const SimplePolarizationDisplay: React.FC<{
  angle: string;
  basis: QuantumBasis | '+' | 'x' | '×';
  symbol: string;
  size?: number;
}> = ({ angle, basis, symbol, size = 60 }) => {
  const deg = angle === '0°' ? 0 : angle === '90°' ? 90 : angle === '45°' ? 45 : 135;
  const radius = size / 2;
  const color = basis === '+' ? '#00D9FF' : '#A855F7';

  return (
    <div className="flex items-center gap-3">
      <div 
        className="relative flex items-center justify-center rounded-xl bg-[#080D1B] border border-slate-700/70"
        style={{ width: size, height: size }}
      >
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          {/* Reference Crosshair */}
          {basis === '+' ? (
            <>
              <line x1={radius} y1={6} x2={radius} y2={size - 6} stroke="#1E293B" strokeWidth="1.5" strokeDasharray="2 2" />
              <line x1={6} y1={radius} x2={size - 6} y2={radius} stroke="#1E293B" strokeWidth="1.5" strokeDasharray="2 2" />
            </>
          ) : (
            <>
              <line x1={10} y1={10} x2={size - 10} y2={size - 10} stroke="#1E293B" strokeWidth="1.5" strokeDasharray="2 2" />
              <line x1={size - 10} y1={10} x2={10} y2={size - 10} stroke="#1E293B" strokeWidth="1.5" strokeDasharray="2 2" />
            </>
          )}

          {/* Rotating Vector Arrow */}
          <g transform={`rotate(${-deg}, ${radius}, ${radius})`}>
            <line
              x1={8}
              y1={radius}
              x2={size - 8}
              y2={radius}
              stroke={color}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <polygon
              points={`${size - 7},${radius} ${size - 13},${radius - 3.5} ${size - 13},${radius + 3.5}`}
              fill={color}
            />
            <polygon
              points={`7,${radius} 13,${radius - 3.5} 13,${radius + 3.5}`}
              fill={color}
            />
            <circle cx={radius} cy={radius} r="2.5" fill="#FFFFFF" />
          </g>
        </svg>
      </div>

      <div className="font-mono text-xs">
        <div className="text-base font-black text-white flex items-center gap-1.5">
          <span style={{ color }}>{symbol}</span>
          <span className="text-slate-400 font-semibold">({angle})</span>
        </div>
        <div className="text-[11px] text-slate-400 mt-0.5">
          {basis === '+' ? 'Rectilinear Basis (+)' : 'Diagonal Basis (×)'}
        </div>
      </div>
    </div>
  );
};

export const SimulationView: React.FC<SimulationViewProps> = ({
  onOpenAi,
  onNavigateToDecoder,
  onNavigateToAi,
}) => {
  const { t, language } = useLanguage();
  const [mode, setMode] = useState<SimulationMode>('learning');
  const [photonCount, setPhotonCount] = useState<number>(32);
  const [isEveEnabled, setIsEveEnabled] = useState<boolean>(false);
  const [eveRate, setEveRate] = useState<number>(0); // 0.0 to 1.0
  const [fiberNoise, setFiberNoise] = useState<number>(0.01); // 1% baseline optical noise
  const [photons, setPhotons] = useState<PhotonTransmission[]>([]);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1); // 0.5x, 1x, 2x
  const [challengeGuess, setChallengeGuess] = useState<'eve-present' | 'channel-clean' | null>(null);
  const [copiedKey, setCopiedKey] = useState<boolean>(false);
  const [showTheoryDetails, setShowTheoryDetails] = useState<boolean>(false);
  
  // Transit animation state (0 to 100%)
  const [transitPercent, setTransitPercent] = useState<number>(100);
  const [activeTimelineStep, setActiveTimelineStep] = useState<number | null>(null);

  // Dynamic Quantum Channel geometry refs & measurements
  const channelRef = useRef<HTMLDivElement | null>(null);
  const alicePointRef = useRef<HTMLDivElement | null>(null);
  const bobPointRef = useRef<HTMLDivElement | null>(null);
  const transitRafRef = useRef<number | null>(null);
  const playbackSpeedRef = useRef<number>(playbackSpeed);
  playbackSpeedRef.current = playbackSpeed;
  const currentStepRef = useRef<number>(currentStep);
  currentStepRef.current = currentStep;

  const [channelMetrics, setChannelMetrics] = useState<{ startX: number; distance: number }>({
    startX: 13,
    distance: 0,
  });

  const updateChannelMetrics = useCallback(() => {
    const channelEl = channelRef.current;
    const aliceEl = alicePointRef.current;
    const bobEl = bobPointRef.current;
    if (!channelEl || !aliceEl || !bobEl) return;

    const channelRect = channelEl.getBoundingClientRect();
    const aliceRect = aliceEl.getBoundingClientRect();
    const bobRect = bobEl.getBoundingClientRect();

    // Exact center-to-center coordinates relative to Quantum Channel container
    const aliceCenterX = aliceRect.left - channelRect.left + aliceRect.width / 2;
    const bobCenterX = bobRect.left - channelRect.left + bobRect.width / 2;
    const distance = Math.max(0, bobCenterX - aliceCenterX);

    setChannelMetrics((prev) => {
      if (Math.abs(prev.startX - aliceCenterX) < 0.1 && Math.abs(prev.distance - distance) < 0.1) {
        return prev;
      }
      return { startX: aliceCenterX, distance };
    });
  }, []);

  useLayoutEffect(() => {
    updateChannelMetrics();

    const channelEl = channelRef.current;
    let observer: ResizeObserver | null = null;
    if (channelEl && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        updateChannelMetrics();
      });
      observer.observe(channelEl);
    }

    window.addEventListener('resize', updateChannelMetrics);
    return () => {
      if (observer) observer.disconnect();
      window.removeEventListener('resize', updateChannelMetrics);
    };
  }, [updateChannelMetrics]);

  // Sync state to Live Simulation Store for Q-KEY AI & analytics
  const syncTelemetryToStore = (
    photonsList: PhotonTransmission[],
    eveActive: boolean,
    count: number
  ) => {
    try {
      const full = computeSimulationMetrics(photonsList);
      saveLiveSimulationState({
        timestamp: Date.now(),
        totalPhotons: count,
        eveActive,
        eveBasisStrategy: 'random',
        siftedCount: full.siftedCount,
        matchedCount: full.siftedCount,
        errorCount: full.errorCount,
        qber: full.qber,
        aliceKey: full.aliceSiftedKey,
        bobKey: full.bobSiftedKey,
        rawKeyLength: count,
        secretKeyLength: full.isSecure ? Math.max(0, full.siftedCount - full.errorCount) : 0,
        transmissionsSummary: photonsList.slice(0, 32).map((p) => ({
          id: p.id,
          aliceBit: p.aliceBit,
          aliceBasis: p.aliceBasis,
          alicePolarization: p.alicePolarization,
          eveIntercepted: p.eveIntercepted,
          eveBasis: p.eveBasis,
          bobBasis: p.bobBasis,
          bobMeasuredBit: p.bobMeasuredBit,
          basesMatch: p.basesMatch,
          sifted: p.sifted,
          isError: p.isError,
        })),
      });
    } catch {
      // ignore
    }
  };

  // Initialize or re-run simulation
  const runSimulation = (count = photonCount, eveActive = isEveEnabled, rate = eveRate, noise = fiberNoise) => {
    setIsPlaying(false);
    const effectiveRate = eveActive ? (rate > 0 ? rate : 1.0) : 0;
    const newPhotons = generateBB84Photons({
      photonCount: count,
      eveInterceptionRate: effectiveRate,
      opticalChannelNoise: noise,
    });
    setPhotons(newPhotons);
    setCurrentStep(0);
    setChallengeGuess(null);
    triggerPhotonTransit();
    syncTelemetryToStore(newPhotons, eveActive, count);
  };

  useEffect(() => {
    if (mode === 'challenge') {
      const mysteryEve = Math.random() < 0.5;
      setIsEveEnabled(mysteryEve);
      setEveRate(mysteryEve ? 0.75 : 0);
      runSimulation(photonCount, mysteryEve, mysteryEve ? 0.75 : 0, fiberNoise);
    } else {
      runSimulation(photonCount, isEveEnabled, eveRate, fiberNoise);
    }
  }, [mode]);

  // Photon transit animation trigger
  const triggerPhotonTransit = useCallback(() => {
    if (transitRafRef.current !== null) {
      cancelAnimationFrame(transitRafRef.current);
      transitRafRef.current = null;
    }

    updateChannelMetrics();
    setTransitPercent(0);

    const duration = 650 / playbackSpeedRef.current;
    let startTime: number | null = null;

    const animate = (currentTime: number) => {
      if (startTime === null) {
        startTime = currentTime;
      }
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth easeInOut curve
      const eased = progress < 0.5 
        ? 2 * progress * progress 
        : 1 - Math.pow(-2 * progress + 2, 2) / 2;
      
      setTransitPercent(eased * 100);

      if (progress < 1) {
        transitRafRef.current = requestAnimationFrame(animate);
      } else {
        transitRafRef.current = null;
      }
    };

    transitRafRef.current = requestAnimationFrame(animate);
  }, [updateChannelMetrics]);

  // Cancel any pending rAF on unmount
  useEffect(() => {
    return () => {
      if (transitRafRef.current !== null) {
        cancelAnimationFrame(transitRafRef.current);
        transitRafRef.current = null;
      }
    };
  }, []);

  // Step-by-step auto-playback timer
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      const intervalMs = Math.max(800, 1400 / playbackSpeed);
      timer = setInterval(() => {
        const prev = currentStepRef.current;
        if (prev >= photons.length - 1) {
          setIsPlaying(false);
          return;
        }
        const next = prev + 1;
        setCurrentStep(next);
        triggerPhotonTransit();
      }, intervalMs);
    }
    return () => clearInterval(timer);
  }, [isPlaying, photons.length, playbackSpeed, triggerPhotonTransit]);

  const activePhoton = photons[currentStep] || photons[0];
  const metrics = computeSimulationMetrics(photons.slice(0, currentStep + 1));
  const fullMetrics = computeSimulationMetrics(photons);

  // Interactive Alice Bit Selection handler
  const handleSelectAliceBit = (bit: 0 | 1) => {
    if (!activePhoton) return;
    const updatedPhotons = [...photons];
    const cur = { ...updatedPhotons[currentStep] };
    cur.aliceBit = bit;
    
    // Re-encode polarization
    if (cur.aliceBasis === '+') {
      cur.alicePolarization = bit === 0 ? '0°' : '90°';
      cur.aliceStateSymbol = bit === 0 ? '|H⟩' : '|V⟩';
    } else {
      cur.alicePolarization = bit === 0 ? '45°' : '135°';
      cur.aliceStateSymbol = bit === 0 ? '|D⟩' : '|A⟩';
    }

    // If Eve intercepted
    if (cur.eveIntercepted && cur.eveBasis) {
      if (cur.eveBasis === cur.aliceBasis) {
        cur.eveMeasuredBit = bit;
      }
    }

    // Re-evaluate Bob
    const effectiveTransitBasis = cur.eveIntercepted && cur.eveBasis ? cur.eveBasis : cur.aliceBasis;
    const effectiveTransitBit: 0 | 1 = (cur.eveIntercepted && cur.eveMeasuredBit !== undefined) ? cur.eveMeasuredBit : cur.aliceBit;
    if (cur.bobBasis === effectiveTransitBasis) {
      cur.bobMeasuredBit = effectiveTransitBit;
    }
    cur.basesMatch = cur.aliceBasis === cur.bobBasis;
    cur.sifted = cur.basesMatch;
    cur.isError = cur.basesMatch && cur.bobMeasuredBit !== cur.aliceBit;

    updatedPhotons[currentStep] = cur;
    setPhotons(updatedPhotons);
    triggerPhotonTransit();
    syncTelemetryToStore(updatedPhotons, isEveEnabled, photonCount);
  };

  // Interactive Alice Basis Selection handler
  const handleSelectAliceBasis = (basis: QuantumBasis) => {
    if (!activePhoton) return;
    const updatedPhotons = [...photons];
    const cur = { ...updatedPhotons[currentStep] };
    cur.aliceBasis = basis;
    
    // Re-encode polarization
    if (basis === '+') {
      cur.alicePolarization = cur.aliceBit === 0 ? '0°' : '90°';
      cur.aliceStateSymbol = cur.aliceBit === 0 ? '|H⟩' : '|V⟩';
    } else {
      cur.alicePolarization = cur.aliceBit === 0 ? '45°' : '135°';
      cur.aliceStateSymbol = cur.aliceBit === 0 ? '|D⟩' : '|A⟩';
    }

    // If Eve intercepted
    if (cur.eveIntercepted && cur.eveBasis) {
      if (cur.eveBasis === basis) {
        cur.eveMeasuredBit = cur.aliceBit;
      }
    }

    // Re-evaluate Bob
    const effectiveTransitBasis = cur.eveIntercepted && cur.eveBasis ? cur.eveBasis : basis;
    const effectiveTransitBit: 0 | 1 = (cur.eveIntercepted && cur.eveMeasuredBit !== undefined) ? cur.eveMeasuredBit : cur.aliceBit;
    if (cur.bobBasis === effectiveTransitBasis) {
      cur.bobMeasuredBit = effectiveTransitBit;
    }
    cur.basesMatch = basis === cur.bobBasis;
    cur.sifted = cur.basesMatch;
    cur.isError = cur.basesMatch && cur.bobMeasuredBit !== cur.aliceBit;

    updatedPhotons[currentStep] = cur;
    setPhotons(updatedPhotons);
    triggerPhotonTransit();
    syncTelemetryToStore(updatedPhotons, isEveEnabled, photonCount);
  };

  // Interactive Bob Basis Selection handler
  const handleSelectBobBasis = (basis: QuantumBasis) => {
    if (!activePhoton) return;
    const updatedPhotons = [...photons];
    const cur = { ...updatedPhotons[currentStep] };
    cur.bobBasis = basis;

    const effectiveTransitBasis = cur.eveIntercepted && cur.eveBasis ? cur.eveBasis : cur.aliceBasis;
    const effectiveTransitBit: 0 | 1 = (cur.eveIntercepted && cur.eveMeasuredBit !== undefined) ? cur.eveMeasuredBit : cur.aliceBit;

    if (basis === effectiveTransitBasis) {
      cur.bobMeasuredBit = effectiveTransitBit;
    } else {
      cur.bobMeasuredBit = Math.random() < 0.5 ? 0 : 1;
    }
    cur.basesMatch = cur.aliceBasis === basis;
    cur.sifted = cur.basesMatch;
    cur.isError = cur.basesMatch && cur.bobMeasuredBit !== cur.aliceBit;

    updatedPhotons[currentStep] = cur;
    setPhotons(updatedPhotons);
    syncTelemetryToStore(updatedPhotons, isEveEnabled, photonCount);
  };

  // Transport handlers
  const handleNextStep = () => {
    if (currentStep < photons.length - 1) {
      setCurrentStep((c) => c + 1);
      triggerPhotonTransit();
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 0) {
      setCurrentStep((c) => c - 1);
      triggerPhotonTransit();
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
    triggerPhotonTransit();
  };

  const handleToggleEve = () => {
    const nextEveState = !isEveEnabled;
    setIsEveEnabled(nextEveState);
    const nextRate = nextEveState ? (eveRate > 0 ? eveRate : 1.0) : 0;
    setEveRate(nextRate);
    runSimulation(photonCount, nextEveState, nextRate, fiberNoise);
  };

  const handleSelectCount = (count: number) => {
    setPhotonCount(count);
    runSimulation(count, isEveEnabled, eveRate, fiberNoise);
  };

  const handleCopyKey = () => {
    if (fullMetrics.aliceSiftedKey) {
      navigator.clipboard.writeText(fullMetrics.aliceSiftedKey);
      setCopiedKey(true);
      setTimeout(() => setCopiedKey(false), 2000);
    }
  };

  const handleExportCsv = () => {
    if (!photons.length) return;
    const headers = [
      'Index',
      'AliceBit',
      'AliceBasis',
      'Polarization',
      'EveIntercepted',
      'EveBasis',
      'BobBasis',
      'BobBit',
      'BasisMatch',
      'BitError',
    ];
    const rows = photons.map((p, idx) => [
      idx + 1,
      p.aliceBit,
      p.aliceBasis,
      p.polarizationAngle ?? '',
      p.eveIntercepted ? 'YES' : 'NO',
      p.eveBasis ?? '',
      p.bobBasis,
      p.bobBit,
      p.basisMatch ? 'MATCH' : 'DISCARD',
      p.isError ? 'ERROR' : 'OK',
    ]);
    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `qkey-bb84-simulation-${photons.length}photons.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // 7 Process Steps according to BB84 protocol
  const timeline7Steps = useMemo(() => [
    {
      step: 1,
      nameEn: '1. Generate',
      nameTh: '1. สร้างบิต',
      descEn: 'Random 0 or 1',
      descTh: 'สุ่มบิตดิบ',
      status: 'completed',
      icon: Key,
    },
    {
      step: 2,
      nameEn: '2. Encode',
      nameTh: '2. เข้ารหัส',
      descEn: 'Set Polarization',
      descTh: 'กำหนดโพลาไรเซชัน',
      status: 'completed',
      icon: Cpu,
    },
    {
      step: 3,
      nameEn: '3. Transmit',
      nameTh: '3. ส่งสัญญาณ',
      descEn: 'Quantum Channel',
      descTh: 'เดินทางผ่านใยแก้ว',
      status: transitPercent < 80 ? 'active' : 'completed',
      icon: Radio,
    },
    {
      step: 4,
      nameEn: '4. Measure',
      nameTh: '4. วัดค่า',
      descEn: 'Bob Measures',
      descTh: 'Bob เลือกฐานวัดค่า',
      status: transitPercent >= 80 && transitPercent < 95 ? 'active' : transitPercent >= 95 ? 'completed' : 'pending',
      icon: Activity,
    },
    {
      step: 5,
      nameEn: '5. Sift',
      nameTh: '5. ร่อนบิต',
      descEn: 'Match vs Differ',
      descTh: 'เทียบฐานและคัดแยก',
      status: transitPercent >= 95 ? (activePhoton?.basesMatch ? 'completed' : 'discarded') : 'pending',
      icon: Layers,
    },
    {
      step: 6,
      nameEn: '6. Error Analysis',
      nameTh: '6. วิเคราะห์ QBER',
      descEn: 'Threshold ≤ 11%',
      descTh: 'ตรวจอัตราผิดพลาด',
      status: transitPercent >= 95 ? (metrics.isSecure ? 'completed' : 'alert') : 'pending',
      icon: ShieldCheck,
    },
    {
      step: 7,
      nameEn: '7. Secret Key',
      nameTh: '7. กุญแจลับ',
      descEn: 'Distilled OTP Key',
      descTh: 'กุญแจลับสมบูรณ์',
      status: fullMetrics.aliceSiftedKey.length > 0 ? 'completed' : 'pending',
      icon: Lock,
    },
  ], [transitPercent, activePhoton, metrics.isSecure, fullMetrics.aliceSiftedKey]);

  // Section 4: Dynamic Educational Explanation ("เกิดอะไรขึ้นในการทดลองนี้?")
  const experimentExplanation = useMemo(() => {
    if (!activePhoton) return { en: '', th: '', caseType: 'neutral' };

    const isMatch = activePhoton.basesMatch;
    const isErr = activePhoton.isError;
    const isIntercepted = activePhoton.eveIntercepted;

    let th = '';
    let en = '';
    let caseType: 'match' | 'differ' | 'eve' = isMatch ? (isErr ? 'eve' : 'match') : 'differ';

    if (isIntercepted) {
      caseType = 'eve';
      th = 'Eve เข้ามาดักวัด Photon ซึ่งอาจทำให้สถานะของ Photon เปลี่ยนแปลงและเพิ่มโอกาสเกิดข้อผิดพลาด (QBER สูงขึ้น)';
      en = "Eve intercepted the photon, altering its quantum state and increasing the likelihood of bit errors (elevating QBER).";
    } else if (isMatch) {
      if (isErr) {
        caseType = 'eve';
        th = 'Alice และ Bob ใช้ Basis ตรงกัน แต่เกิดข้อผิดพลาดในช่องทาง (บิตสลับ) ส่งผลให้เกิดความคลาดเคลื่อนในกุญแจ';
        en = "Alice and Bob selected matching bases, but a bit error occurred during transmission, raising the error rate.";
      } else {
        caseType = 'match';
        th = 'Alice และ Bob ใช้ Basis ตรงกัน ผลการวัดของ Bob จึงได้ Bit ที่สอดคล้องกับ Alice และสามารถนำไปใช้ในขั้นตอน Sifting ได้';
        en = "Alice and Bob chose the same basis. Bob's measurement yielded a bit matching Alice's, which is preserved in the Sifting phase.";
      }
    } else {
      caseType = 'differ';
      th = 'Alice และ Bob ใช้ Basis ต่างกัน ผลการวัดของ Bob เป็นแบบสุ่ม จึงต้องตัด Bit นี้ออกในขั้นตอน Sifting';
      en = "Alice and Bob chose conjugate bases. Bob's measurement randomly collapsed 50/50, so this bit must be discarded during Sifting.";
    }

    return { th, en, caseType };
  }, [activePhoton]);

  // Channel Status Indicator
  const channelStatusLabel = useMemo(() => {
    if (transitPercent < 20) {
      return language === 'th' ? 'กำลังเข้ารหัสโฟตอน' : 'Encoding Photon';
    }
    if (transitPercent >= 20 && transitPercent < 85) {
      if (isEveEnabled && activePhoton?.eveIntercepted && transitPercent >= 40 && transitPercent <= 65) {
        return language === 'th' ? '⚠️ ถูก Eve ดักวัดกลางทาง' : '⚠️ Intercepted by Eve';
      }
      return language === 'th' ? 'กำลังส่งผ่านช่องทางควอนตัม' : 'Transmitting Photon';
    }
    if (transitPercent >= 85) {
      return language === 'th' ? 'โฟตอนเดินทางถึง Bob แล้ว' : 'Photon Arrived at Bob';
    }
    return language === 'th' ? 'พร้อมส่งโฟตอน' : 'Ready to Send';
  }, [transitPercent, isEveEnabled, activePhoton, language]);

  return (
    <div className="space-y-5 py-2 text-slate-100 font-sans max-w-[1560px] mx-auto">
      
      {/* =========================================================================
          TOP BAR: TITLE & SIMULATION MODES
         ========================================================================= */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#0F172A] border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-sm">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#00D9FF] font-semibold tracking-wider uppercase mb-1">
            <Radio className="w-3.5 h-3.5 text-[#00D9FF]" />
            <span>{language === 'th' ? 'ห้องเรียนรู้การสื่อสารควอนตัม BB84' : 'BB84 Quantum Learning Simulation'}</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            {language === 'th' ? 'แบบจำลองการส่งกุญแจควอนตัม BB84' : 'BB84 Quantum Key Distribution'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5 leading-relaxed">
            {language === 'th' 
              ? 'การส่งกุญแจรหัสลับควอนตัมทีละโฟตอนระหว่าง Alice และ Bob ผ่านใยแก้วนำแสง 50 km' 
              : 'Interactive single-photon quantum key transmission between Alice and Bob.'}
          </p>
        </div>

        {/* Mode Switcher & Top Actions */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1 bg-[#080D1B] p-1 rounded-xl border border-slate-800 text-xs font-mono">
            {(['learning', 'experiment', 'challenge'] as SimulationMode[]).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`px-3 py-1.5 rounded-lg transition-all font-semibold cursor-pointer ${
                  mode === m
                    ? 'bg-[#2563EB] text-white shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                {m === 'learning' ? (language === 'th' ? 'โหมดเรียนรู้' : 'Learning') : m === 'experiment' ? (language === 'th' ? 'โหมดทดลอง' : 'Experiment') : (language === 'th' ? 'โหมดท้าทาย' : 'Challenge')}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowTheoryDetails(!showTheoryDetails)}
            className="px-3 py-1.5 rounded-xl bg-[#080D1B] hover:bg-[#152342] text-slate-300 border border-slate-700 text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5 text-[#00D9FF]" />
            <span>{language === 'th' ? 'ทฤษฎี' : 'Theory'}</span>
            {showTheoryDetails ? <ChevronUp className="w-3 h-3 text-slate-400" /> : <ChevronDown className="w-3 h-3 text-slate-400" />}
          </button>

          <button
            onClick={() => {
              if (onNavigateToAi) {
                onNavigateToAi('simulation_assistant');
              } else {
                onOpenAi();
              }
            }}
            className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-purple-900/60 to-cyan-900/60 hover:from-purple-800 hover:to-cyan-800 text-cyan-200 border border-cyan-500/40 text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#00D9FF]" />
            <span>{language === 'th' ? 'ปรึกษา AI' : 'Ask AI'}</span>
          </button>
        </div>
      </header>

      {/* Expandable Theory Details */}
      {showTheoryDetails && (
        <div className="p-4 rounded-xl bg-[#0F172A] border border-cyan-500/30 text-xs space-y-2 leading-relaxed animate-fadeIn">
          <div className="font-bold text-[#00D9FF] flex items-center gap-2 font-mono">
            <Compass className="w-4 h-4 text-[#00D9FF]" />
            <span>{language === 'th' ? 'หลักการทำงานของโพรโทคอล BB84' : 'BB84 Protocol Core Principles'}</span>
          </div>
          <p className="text-slate-300">
            {language === 'th'
              ? 'โพรโทคอล BB84 ใช้คู่ฐานที่ไม่เอนเอียง (MUBs) สองชุด ได้แก่ ฐานแนวตั้งฉาก (+) [0° / 90°] และฐานแนวทะแยง (×) [45° / 135°] เมื่อ Alice และ Bob สุ่มเลือกฐานตรงกัน จะได้บิตที่แน่นอน 100% แต่หากมีบุคคลที่สาม (Eve) แอบดักฟัง จะบังคับให้สถานะควอนตัมยุบตัว ส่งผลให้อัตราความผิดพลาด (QBER) พุ่งสูงเกินเกณฑ์ 11% ทำให้ตรวจจับการดักฟังได้ทันที'
              : 'BB84 uses two conjugate bases: Rectilinear (+) [0°/90°] and Diagonal (×) [45°/135°]. Matching bases yield deterministic bits; differing bases yield 50/50 indeterminate collapse. Any eavesdropping by Eve induces wavefunction collapse and raises the QBER above the 11% threshold.'}
          </p>
        </div>
      )}

      {/* =========================================================================
          1. MAIN THREE-SECTION VISUALIZATION (ALICE → CHANNEL → BOB)
         ========================================================================= */}
      <main className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        
        {/* =======================================================================
            LEFT: ALICE (SENDER / ผู้ส่ง)
           ======================================================================= */}
        <section className="lg:col-span-3 rounded-2xl bg-[#0F172A] border border-slate-800 p-4 sm:p-5 flex flex-col justify-between shadow-sm space-y-4">
          <div className="space-y-4">
            
            {/* Alice Header */}
            <div className="flex items-center justify-between pb-2.5 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#00D9FF] shadow-[0_0_8px_#00D9FF]" />
                <h2 className="text-sm font-bold text-white tracking-wide">
                  {language === 'th' ? 'Alice (ผู้ส่ง)' : 'Alice (Sender)'}
                </h2>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#080D1B] text-[#00D9FF] border border-slate-800">
                Node A
              </span>
            </div>

            {/* A. Bit Selection (0 / 1) */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-300 font-semibold block">
                {language === 'th' ? 'A. เลือกบิต (Bit Selection):' : 'A. Bit Selection:'}
              </label>
              <div className="grid grid-cols-2 gap-2 font-mono">
                {[0, 1].map((b) => {
                  const isSelected = activePhoton?.aliceBit === b;
                  return (
                    <button
                      key={b}
                      onClick={() => handleSelectAliceBit(b as 0 | 1)}
                      className={`py-2.5 rounded-xl font-bold transition-all border flex items-center justify-center gap-2 cursor-pointer ${
                        isSelected
                          ? 'bg-[#2563EB] text-white border-blue-400 shadow-sm'
                          : 'bg-[#080D1B] text-slate-400 border-slate-800 hover:text-white hover:border-slate-700'
                      }`}
                    >
                      <span className="text-xs font-normal opacity-75">Bit</span>
                      <span className="text-lg font-black">{b}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* B. Basis Selection (+ / ×) */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-300 font-semibold block">
                {language === 'th' ? 'B. เลือกคู่ฐาน (Basis Selection):' : 'B. Basis Selection:'}
              </label>
              <div className="grid grid-cols-2 gap-2 font-mono">
                {(['+', 'x'] as QuantumBasis[]).map((basis) => {
                  const isSelected = activePhoton?.aliceBasis === basis;
                  return (
                    <button
                      key={basis}
                      onClick={() => handleSelectAliceBasis(basis)}
                      className={`py-2 px-2.5 rounded-xl font-bold transition-all border flex flex-col items-center justify-center cursor-pointer ${
                        isSelected
                          ? basis === '+'
                            ? 'bg-[#00D9FF] text-slate-950 border-white shadow-sm'
                            : 'bg-[#A855F7] text-white border-white shadow-sm'
                          : 'bg-[#080D1B] text-slate-400 border-slate-800 hover:text-white hover:border-slate-700'
                      }`}
                    >
                      <span className="text-base font-black">{basis}</span>
                      <span className="text-[10px] opacity-90 font-medium">
                        {basis === '+' ? 'Rectilinear (+)' : 'Diagonal (×)'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* C. Photon Information (Polarization state, angle, wavelength) */}
            <div className="space-y-2 pt-1">
              <label className="text-xs font-mono text-slate-300 font-semibold block">
                {language === 'th' ? 'C. ข้อมูลโฟตอน (Photon Information):' : 'C. Photon Information:'}
              </label>
              
              <div className="p-3 rounded-xl bg-[#080D1B] border border-slate-800 space-y-2">
                {activePhoton && (
                  <SimplePolarizationDisplay
                    angle={activePhoton.alicePolarization}
                    basis={activePhoton.aliceBasis}
                    symbol={activePhoton.aliceStateSymbol}
                    size={52}
                  />
                )}

                <div className="pt-2 border-t border-slate-800/80 text-[11px] font-mono text-slate-400 flex justify-between">
                  <span>Wavelength:</span>
                  <span className="text-[#00D9FF] font-semibold">1550 nm (Telecom)</span>
                </div>
              </div>
            </div>

          </div>

          {/* Prominent Send Photon Button */}
          <div className="pt-2 border-t border-slate-800">
            <button
              onClick={() => triggerPhotonTransit()}
              className="w-full py-3 px-4 rounded-xl bg-[#2563EB] hover:bg-blue-600 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer active:scale-98"
            >
              <Send className="w-4 h-4" />
              <span>{language === 'th' ? 'ส่งโฟตอน (Send Photon)' : 'Send Photon'}</span>
            </button>
          </div>

        </section>

        {/* =======================================================================
            CENTER: QUANTUM CHANNEL (BALANCED INTERACTIVE VISUALIZATION)
           ======================================================================= */}
        <section className="lg:col-span-6 rounded-2xl bg-[#090F1E] border border-slate-800 p-4 sm:p-5 flex flex-col justify-between shadow-sm relative overflow-hidden space-y-4">
          
          {/* Channel Header Flow: ALICE ➔ PHOTON ➔ QUANTUM CHANNEL ➔ BOB */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-800">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-300 font-semibold">
              <span className="text-[#00D9FF]">ALICE</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
              <span className="text-white">PHOTON</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
              <span className="text-slate-400">CHANNEL (50 km)</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
              <span className="text-[#A855F7]">BOB</span>
            </div>

            {/* Clear Status Label */}
            <div className="px-3 py-1 rounded-full bg-[#0F172A] border border-slate-700 text-xs font-mono font-bold text-[#00D9FF]">
              {channelStatusLabel}
            </div>
          </div>

          {/* Compact, Well-Proportioned Channel Chamber (Height ~190px) */}
          <div className="relative my-auto py-4">
            
            {/* Distance markers */}
            <div className="flex justify-between text-[10px] font-mono text-slate-500 mb-2 px-2">
              <span>0 km (Alice)</span>
              <span className={isEveEnabled ? 'text-rose-400 font-bold' : ''}>
                {isEveEnabled ? '25 km (Eve Tap)' : '25 km'}
              </span>
              <span>50 km (Bob)</span>
            </div>

            {/* Horizontal Transmission Path Tube */}
            <div ref={channelRef} className="relative w-full h-24 flex items-center">
              
              {/* Outer Path Wall */}
              <div className="absolute inset-x-0 h-14 bg-[#0F172A] border-y border-dashed border-slate-700 rounded-xl" />
              
              {/* Optical Core Lightguide */}
              <div className="absolute inset-x-0 h-1.5 bg-gradient-to-r from-[#00D9FF] via-[#2563EB] to-[#A855F7] rounded-full" />

              {/* Left Emitter Aperture indicator */}
              <div ref={alicePointRef} className="absolute left-2 w-2.5 h-2.5 rounded-full bg-[#00D9FF] shadow-[0_0_8px_#00D9FF]" />
              {/* Right Receiver Sensor indicator */}
              <div ref={bobPointRef} className="absolute right-2 w-2.5 h-2.5 rounded-full bg-[#A855F7] shadow-[0_0_8px_#A855F7]" />

              {/* Eve Interception Node (Center of channel) */}
              {isEveEnabled && (
                <div className="absolute left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
                  <div className={`p-2 rounded-xl border transition-all ${
                    activePhoton?.eveIntercepted
                      ? 'bg-rose-950 border-rose-500 shadow-md animate-pulse'
                      : 'bg-[#080D1B] border-slate-700'
                  }`}>
                    <Eye className={`w-4 h-4 ${activePhoton?.eveIntercepted ? 'text-rose-400' : 'text-slate-400'}`} />
                  </div>
                  <span className="text-[9px] font-mono font-bold text-rose-400 mt-1 uppercase">
                    {activePhoton?.eveIntercepted ? 'Eve Intercepted' : 'Eve Listening'}
                  </span>
                </div>
              )}

              {/* GLOWING CIRCULAR PHOTON PARTICLE */}
              <div 
                className="absolute left-0 top-1/2 z-30 pointer-events-none will-change-transform"
                style={{
                  transform: `translate3d(${channelMetrics.startX + (transitPercent / 100) * channelMetrics.distance}px, -50%, 0) translateX(-50%)`,
                }}
              >
                <div className="relative flex items-center justify-center">
                  
                  {/* Outer Glow Halo */}
                  <div className={`absolute w-14 h-14 rounded-full blur-sm pointer-events-none ${
                    activePhoton?.eveIntercepted ? 'bg-rose-500/40' : 'bg-[#00D9FF]/40'
                  }`} />

                  {/* Circular Photon Orb */}
                  <div className={`relative w-11 h-11 rounded-full border-2 flex flex-col items-center justify-center text-white shadow-md transition-colors ${
                    activePhoton?.eveIntercepted
                      ? 'bg-gradient-to-tr from-rose-600 to-amber-500 border-rose-200'
                      : 'bg-gradient-to-tr from-[#00D9FF] to-[#2563EB] border-white'
                  }`}>
                    <span className="text-sm font-black leading-none drop-shadow">
                      {activePhoton?.alicePolarization === '0°' && '↔'}
                      {activePhoton?.alicePolarization === '90°' && '↕'}
                      {activePhoton?.alicePolarization === '45°' && '↗'}
                      {activePhoton?.alicePolarization === '135°' && '↖'}
                    </span>
                    <span className="font-mono text-[8px] font-extrabold tracking-tighter text-white">
                      {activePhoton?.alicePolarization}
                    </span>
                  </div>

                  {/* Polarization State Label Badge */}
                  <div
                    className="absolute -bottom-6 left-1/2 whitespace-nowrap px-2 py-0.5 rounded-full bg-[#0F172A] border border-slate-700 text-[9px] font-mono text-[#00D9FF] shadow"
                    style={{
                      transform: `translateX(${
                        transitPercent < 15
                          ? -20 - (transitPercent / 15) * 30
                          : transitPercent > 85
                          ? -50 - ((transitPercent - 85) / 15) * 30
                          : -50
                      }%)`,
                    }}
                  >
                    |ψ⟩ = {activePhoton?.aliceStateSymbol || '|H⟩'}
                  </div>

                </div>
              </div>

            </div>

          </div>

          {/* Integrated Channel Transport & Scrub Controls */}
          <div className="space-y-2 pt-2 border-t border-slate-800">
            
            {/* Playback Controls & Eve Switch */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <div className="flex items-center gap-1.5">
                <button
                  onClick={handlePrevStep}
                  disabled={currentStep === 0}
                  className="p-1.5 rounded-lg bg-[#0F172A] hover:bg-slate-800 text-slate-300 border border-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
                  title="Previous Photon"
                >
                  <SkipBack className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="px-3.5 py-1.5 rounded-lg bg-[#2563EB] hover:bg-blue-600 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                  <span>{isPlaying ? (language === 'th' ? 'หยุด' : 'Pause') : (language === 'th' ? 'เล่นอัตโนมัติ' : 'Auto Step')}</span>
                </button>

                <button
                  onClick={handleNextStep}
                  disabled={currentStep >= photons.length - 1}
                  className="p-1.5 rounded-lg bg-[#0F172A] hover:bg-slate-800 text-slate-300 border border-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
                  title="Next Photon"
                >
                  <SkipForward className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={handleReset}
                  className="p-1.5 rounded-lg bg-[#0F172A] hover:bg-slate-800 text-slate-300 border border-slate-700 transition-all cursor-pointer"
                  title="Reset to Start"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>

                {/* Speed */}
                <div className="flex items-center bg-[#0F172A] p-0.5 rounded-lg border border-slate-800 text-[10px] ml-1">
                  {[0.5, 1, 2].map((s) => (
                    <button
                      key={s}
                      onClick={() => setPlaybackSpeed(s)}
                      className={`px-1.5 py-0.5 rounded cursor-pointer ${playbackSpeed === s ? 'bg-[#2563EB] text-white font-bold' : 'text-slate-400 hover:text-white'}`}
                    >
                      {s}x
                    </button>
                  ))}
                </div>
              </div>

              {/* Eve Switch & Sample Size */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handleToggleEve}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold flex items-center gap-1.5 border transition-all cursor-pointer ${
                    isEveEnabled
                      ? 'bg-rose-950 border-rose-500 text-rose-300'
                      : 'bg-[#0F172A] border-slate-700 text-slate-400 hover:text-white'
                  }`}
                >
                  <Eye className={`w-3.5 h-3.5 ${isEveEnabled ? 'text-rose-400' : 'text-slate-500'}`} />
                  <span>{isEveEnabled ? (language === 'th' ? 'Eve: เปิด' : 'Eve: ON') : (language === 'th' ? 'Eve: ปิด' : 'Eve: OFF')}</span>
                </button>

                <div className="flex items-center gap-1">
                  {[16, 32, 64].map((count) => (
                    <button
                      key={count}
                      onClick={() => handleSelectCount(count)}
                      className={`px-2 py-0.5 rounded border text-[11px] transition-all cursor-pointer ${
                        photonCount === count
                          ? 'bg-[#2563EB] text-white border-blue-400 font-bold'
                          : 'bg-[#0F172A] text-slate-400 border-slate-800 hover:text-white'
                      }`}
                    >
                      {count}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Photon Scrubber Beads */}
            <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-thin">
              {photons.map((p, idx) => {
                const isCur = idx === currentStep;
                const isSifted = p.basesMatch && !p.isError;
                const isErr = p.basesMatch && p.isError;
                return (
                  <button
                    key={p.id}
                    onClick={() => {
                      setCurrentStep(idx);
                      triggerPhotonTransit();
                    }}
                    className={`flex-shrink-0 w-6 h-6 rounded-md font-mono text-[9px] font-bold transition-all border flex items-center justify-center cursor-pointer ${
                      isCur
                        ? 'bg-[#00D9FF] text-slate-950 border-white ring-1 ring-[#00D9FF] scale-105 z-10'
                        : isErr
                        ? 'bg-rose-950 text-rose-300 border-rose-600/60'
                        : isSifted
                        ? 'bg-emerald-950 text-emerald-300 border-emerald-600/60'
                        : 'bg-[#0F172A] text-slate-500 border-slate-800 hover:bg-slate-800'
                    }`}
                    title={`#${p.id} · Bit:${p.aliceBit} · Basis:${p.aliceBasis}`}
                  >
                    <span>{p.id}</span>
                  </button>
                );
              })}
            </div>

          </div>

        </section>

        {/* =======================================================================
            RIGHT: BOB (RECEIVER / ผู้รับ)
           ======================================================================= */}
        <section className="lg:col-span-3 rounded-2xl bg-[#0F172A] border border-slate-800 p-4 sm:p-5 flex flex-col justify-between shadow-sm space-y-4">
          <div className="space-y-4">
            
            {/* Bob Header */}
            <div className="flex items-center justify-between pb-2.5 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#A855F7] shadow-[0_0_8px_#A855F7]" />
                <h2 className="text-sm font-bold text-white tracking-wide">
                  {language === 'th' ? 'Bob (ผู้รับ)' : 'Bob (Receiver)'}
                </h2>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#080D1B] text-[#A855F7] border border-slate-800">
                Node B
              </span>
            </div>

            {/* A. Measurement Basis Selection */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-300 font-semibold block">
                {language === 'th' ? 'A. ฐานที่ Bob วัด (Measurement Basis):' : 'A. Measurement Basis:'}
              </label>
              <div className="grid grid-cols-2 gap-2 font-mono">
                {(['+', 'x'] as QuantumBasis[]).map((basis) => {
                  const isSelected = activePhoton?.bobBasis === basis;
                  return (
                    <button
                      key={basis}
                      onClick={() => handleSelectBobBasis(basis)}
                      className={`py-2 px-2.5 rounded-xl font-bold transition-all border flex flex-col items-center justify-center cursor-pointer ${
                        isSelected
                          ? basis === '+'
                            ? 'bg-[#00D9FF] text-slate-950 border-white shadow-sm'
                            : 'bg-[#A855F7] text-white border-white shadow-sm'
                          : 'bg-[#080D1B] text-slate-400 border-slate-800 hover:text-white hover:border-slate-700'
                      }`}
                    >
                      <span className="text-base font-black">{basis}</span>
                      <span className="text-[10px] opacity-90 font-medium">
                        {basis === '+' ? 'Rectilinear (+)' : 'Diagonal (×)'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* B. Measurement Result */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-300 font-semibold block">
                {language === 'th' ? 'B. ผลการวัดค่า (Measurement Result):' : 'B. Measurement Result:'}
              </label>
              
              <div className="p-3 rounded-xl bg-[#080D1B] border border-slate-800 flex items-center justify-between font-mono">
                <div>
                  <span className="text-[10px] text-slate-400 block">{language === 'th' ? 'บิตที่ตรวจจับได้:' : 'Received Bit:'}</span>
                  <span className="text-2xl font-black text-white mt-0.5 block">
                    {activePhoton?.bobMeasuredBit}
                  </span>
                </div>
                <div className="text-right text-xs">
                  <span className="text-slate-400 text-[10px] block">{language === 'th' ? 'วัดด้วยฐาน:' : 'Basis:'}</span>
                  <span className="text-base font-bold text-[#A855F7]">
                    {activePhoton?.bobBasis === '+' ? '+ Basis' : '× Basis'}
                  </span>
                </div>
              </div>
            </div>

            {/* C. Basis Comparison (MATCH in Green / DIFFERENT BASIS in Orange) */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-300 font-semibold block">
                {language === 'th' ? 'C. เปรียบเทียบฐาน (Basis Comparison):' : 'C. Basis Comparison:'}
              </label>

              <div className={`p-3.5 rounded-xl border text-xs font-mono transition-all ${
                activePhoton?.basesMatch
                  ? activePhoton.isError
                    ? 'bg-rose-950/40 border-rose-500 text-rose-200'
                    : 'bg-emerald-950/40 border-emerald-500 text-emerald-200'
                  : 'bg-amber-950/40 border-amber-500 text-amber-200'
              }`}>
                {/* Basis Compare Row */}
                <div className="flex items-center justify-between pb-1.5 border-b border-current/20 font-bold">
                  <span>Alice: {activePhoton?.aliceBasis}</span>
                  <span>vs</span>
                  <span>Bob: {activePhoton?.bobBasis}</span>
                </div>

                {/* Status Badge */}
                <div className="mt-2 flex items-center justify-between">
                  <span className="font-extrabold uppercase tracking-wide">
                    {activePhoton?.basesMatch 
                      ? (activePhoton.isError ? 'BIT ERROR' : 'MATCH (ฐานตรงกัน)') 
                      : 'DIFFERENT BASIS (ฐานต่างกัน)'}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    activePhoton?.basesMatch
                      ? activePhoton.isError ? 'bg-rose-500 text-slate-950' : 'bg-emerald-500 text-slate-950'
                      : 'bg-amber-500 text-slate-950'
                  }`}>
                    {activePhoton?.basesMatch ? (activePhoton.isError ? 'ERROR' : 'MATCH') : 'DIFFER'}
                  </span>
                </div>

                <p className="text-[11px] opacity-90 mt-1 leading-normal font-sans">
                  {activePhoton?.basesMatch
                    ? (activePhoton.isError
                        ? (language === 'th' ? 'ฐานตรงกันแต่ค่าบิตกลับขั้วเนื่องจากมี Eve หรือ Noise' : 'Bases matched but bit flipped due to noise/Eve.')
                        : (language === 'th' ? 'ฐานตรงกัน ผลการวัดได้บิตตรงกับ Alice 100%' : 'Bases matched. Bob got the exact bit sent by Alice.'))
                    : (language === 'th' ? 'ฐานต่างกัน ค่าบิตสุ่ม 50/50 จึงต้องตัดทิ้ง' : 'Bases differ. Measurement produced a random 50/50 bit (discarded).')}
                </p>
              </div>
            </div>

          </div>

          {/* Bob SPAD Sensor Status */}
          <div className="pt-2 border-t border-slate-800 text-[11px] font-mono text-slate-400 flex items-center justify-between">
            <span>SPAD Efficiency: 85%</span>
            <span className={`w-2 h-2 rounded-full ${activePhoton?.basesMatch ? 'bg-emerald-400' : 'bg-amber-400'}`} />
          </div>

        </section>

      </main>

      {/* =========================================================================
          4. EXPERIMENT EXPLANATION ("เกิดอะไรขึ้นในการทดลองนี้?")
         ========================================================================= */}
      <section className={`p-4 sm:p-5 rounded-2xl border text-xs sm:text-sm font-sans transition-all ${
        experimentExplanation.caseType === 'match'
          ? 'bg-emerald-950/25 border-emerald-500/40 text-emerald-100'
          : experimentExplanation.caseType === 'eve'
          ? 'bg-rose-950/25 border-rose-500/40 text-rose-100'
          : 'bg-amber-950/25 border-amber-500/40 text-amber-100'
      }`}>
        <div className="flex items-start gap-3">
          <div className={`p-2 rounded-xl mt-0.5 shrink-0 ${
            experimentExplanation.caseType === 'match'
              ? 'bg-emerald-500/20 text-emerald-300'
              : experimentExplanation.caseType === 'eve'
              ? 'bg-rose-500/20 text-rose-300'
              : 'bg-amber-500/20 text-amber-300'
          }`}>
            <HelpCircle className="w-5 h-5" />
          </div>

          <div className="space-y-1">
            <h3 className="font-bold text-sm sm:text-base text-white flex items-center gap-2">
              <span>{language === 'th' ? 'เกิดอะไรขึ้นในการทดลองนี้?' : 'What Happened in This Step?'}</span>
              <span className="text-xs font-mono font-normal opacity-70">
                (Photon #{currentStep + 1})
              </span>
            </h3>
            <p className="leading-relaxed">
              {language === 'th' ? experimentExplanation.th : experimentExplanation.en}
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. BB84 PROCESS TIMELINE (7 Steps)
         ========================================================================= */}
      <section className="bg-[#0F172A] border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-800">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#00D9FF] uppercase tracking-wider">
            <Layers className="w-4 h-4 text-[#00D9FF]" />
            <span>{language === 'th' ? 'ขั้นตอนการทำงานของโพรโทคอล BB84 (7 ขั้นตอน)' : 'BB84 Process Timeline (7 Steps)'}</span>
          </div>
          <span className="text-[11px] font-mono text-slate-400">
            {language === 'th' ? 'ลำดับกระบวนการสื่อสารควอนตัม' : 'Sequential quantum communication process'}
          </span>
        </div>

        {/* 7 Step Horizontal Indicators */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 font-mono">
          {timeline7Steps.map((stage) => {
            const isCompleted = stage.status === 'completed';
            const isActive = stage.status === 'active';
            const isDiscarded = stage.status === 'discarded';
            const isAlert = stage.status === 'alert';
            const IconComponent = stage.icon;

            return (
              <div
                key={stage.step}
                className={`p-2.5 rounded-xl border text-left transition-all flex flex-col justify-between min-h-[82px] ${
                  isActive
                    ? 'bg-[#080D1B] border-[#2563EB] shadow-sm'
                    : isCompleted
                    ? 'bg-[#080D1B] border-slate-700'
                    : isDiscarded
                    ? 'bg-[#080D1B] border-amber-900/40 opacity-80'
                    : isAlert
                    ? 'bg-[#080D1B] border-rose-900/40'
                    : 'bg-[#080D1B] border-slate-800 opacity-60'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className={`text-[10px] font-bold ${
                    isActive ? 'text-[#00D9FF]' : isCompleted ? 'text-white' : 'text-slate-500'
                  }`}>
                    0{stage.step}
                  </span>
                  <div className={`p-1 rounded-md ${
                    isActive ? 'bg-[#2563EB] text-white' : isCompleted ? 'bg-slate-800 text-[#00D9FF]' : 'bg-slate-800 text-slate-500'
                  }`}>
                    <IconComponent className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div>
                  <div className="text-xs font-bold text-white line-clamp-1 mt-1 font-sans">
                    {language === 'th' ? stage.nameTh : stage.nameEn}
                  </div>
                  <div className="text-[10px] text-slate-400 truncate mt-0.5">
                    {language === 'th' ? stage.descTh : stage.descEn}
                  </div>
                </div>

                <div className="flex items-center gap-1 mt-1 text-[9px] font-semibold">
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    isActive ? 'bg-[#00D9FF] animate-ping' : isCompleted ? 'bg-emerald-400' : isDiscarded ? 'bg-amber-400' : isAlert ? 'bg-rose-500' : 'bg-slate-600'
                  }`} />
                  <span className={isActive ? 'text-[#00D9FF]' : isCompleted ? 'text-emerald-400' : isDiscarded ? 'text-amber-400' : isAlert ? 'text-rose-400' : 'text-slate-500'}>
                    {isActive ? 'In Transit' : isCompleted ? 'Completed' : isDiscarded ? 'Discarded' : isAlert ? 'Review' : 'Pending'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          6. ESSENTIAL RESULTS PANEL
         ========================================================================= */}
      <section className="bg-[#0F172A] border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-[#00D9FF]" />
            <span className="text-xs font-mono font-bold tracking-wider text-white uppercase">
              {language === 'th' ? 'ผลลัพธ์การทดลอง (Simulation Results)' : 'Simulation Results'}
            </span>
          </div>

          {/* Copy, Export CSV and OTP bridge buttons */}
          <div className="flex flex-wrap items-center gap-2">
            {photons.length > 0 && (
              <button
                onClick={handleExportCsv}
                className="px-3 py-1.5 rounded-lg bg-[#080D1B] hover:bg-slate-800 text-cyan-300 border border-cyan-500/30 font-mono text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{language === 'th' ? 'ส่งออก CSV' : 'Export CSV'}</span>
              </button>
            )}

            {fullMetrics.aliceSiftedKey && (
              <button
                onClick={handleCopyKey}
                className="px-3 py-1.5 rounded-lg bg-[#080D1B] hover:bg-slate-800 text-slate-200 border border-slate-700 font-mono text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
              >
                {copiedKey ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
                <span>{copiedKey ? (language === 'th' ? 'คัดลอกแล้ว' : 'Copied') : (language === 'th' ? 'คัดลอกกุญแจ' : 'Copy Key')}</span>
              </button>
            )}

            {fullMetrics.aliceSiftedKey && (
              <button
                onClick={() => onNavigateToDecoder(fullMetrics.aliceSiftedKey)}
                className="px-3.5 py-1.5 rounded-lg bg-[#2563EB] hover:bg-blue-600 text-white font-mono text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>{t('sim.test_in_otp')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* 5 Clean Statistic Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 font-mono text-xs">
          
          {/* Total Photons */}
          <div className="p-3.5 rounded-xl bg-[#080D1B] border border-slate-800">
            <span className="text-[10px] uppercase text-slate-400 block">{t('sim.total_raw')}</span>
            <span className="text-2xl font-black text-white mt-0.5 block">{metrics.totalRaw}</span>
            <span className="text-[9px] text-slate-500">Photons</span>
          </div>

          {/* Matched Bases */}
          <div className="p-3.5 rounded-xl bg-[#080D1B] border border-slate-800">
            <span className="text-[10px] uppercase text-slate-400 block">{language === 'th' ? 'ฐานตรงกัน' : 'Matched Bases'}</span>
            <span className="text-2xl font-black text-[#00D9FF] mt-0.5 block">
              {metrics.siftedCount} <span className="text-xs font-normal text-slate-400">({metrics.siftYieldPercentage}%)</span>
            </span>
            <span className="text-[9px] text-slate-500">Sift Yield</span>
          </div>

          {/* Sifted Key Length */}
          <div className="p-3.5 rounded-xl bg-[#080D1B] border border-slate-800">
            <span className="text-[10px] uppercase text-slate-400 block">{language === 'th' ? 'ความยาวกุญแจ' : 'Key Length'}</span>
            <span className="text-2xl font-black text-emerald-400 mt-0.5 block">{fullMetrics.aliceSiftedKey.length}</span>
            <span className="text-[9px] text-slate-500">Sifted Bits</span>
          </div>

          {/* QBER */}
          <div className="p-3.5 rounded-xl bg-[#080D1B] border border-slate-800">
            <span className="text-[10px] uppercase text-slate-400 block">{t('sim.qber_label')}</span>
            <span className={`text-2xl font-black mt-0.5 block ${metrics.isSecure ? 'text-emerald-400' : 'text-rose-400'}`}>
              {metrics.qber}%
            </span>
            <span className="text-[9px] text-slate-500">Threshold: ≤ 11.0%</span>
          </div>

          {/* Eve Status */}
          <div className="p-3.5 rounded-xl bg-[#080D1B] border border-slate-800 col-span-2 sm:col-span-1">
            <span className="text-[10px] uppercase text-slate-400 block">{language === 'th' ? 'สถานะ EVE' : 'Eve Status'}</span>
            <span className={`text-base font-bold mt-1 flex items-center gap-1.5 ${
              isEveEnabled ? 'text-rose-400' : 'text-emerald-400'
            }`}>
              {isEveEnabled ? <ShieldAlert className="w-4 h-4 shrink-0" /> : <ShieldCheck className="w-4 h-4 shrink-0" />}
              <span>{isEveEnabled ? (language === 'th' ? 'ดักฟังอยู่' : 'Active Tap') : (language === 'th' ? 'ปลอดภัย' : 'Clean')}</span>
            </span>
            <span className="text-[9px] text-slate-500 block mt-0.5">
              {isEveEnabled ? 'Interception Active' : 'No Eavesdropper'}
            </span>
          </div>

        </div>

        {/* Sifted Key Monospace Display */}
        <div className="space-y-1.5 font-mono text-xs pt-1">
          <div className="flex items-center justify-between text-slate-400">
            <span>{language === 'th' ? 'กุญแจลับที่ร่อนได้ (Sifted Secret Key):' : 'Sifted Secret Key String:'}</span>
            <span className="text-[#00D9FF] font-bold">{fullMetrics.aliceSiftedKey.length} bits</span>
          </div>

          <div className="p-3 rounded-xl bg-[#080D1B] border border-slate-800 text-[#00D9FF] font-bold tracking-widest text-xs overflow-x-auto whitespace-nowrap scrollbar-thin">
            {fullMetrics.aliceSiftedKey || t('sim.awaiting_trans')}
          </div>
        </div>

      </section>

      {/* =========================================================================
          7. EXPERIMENT CONTROLS (If Mode is 'experiment')
         ========================================================================= */}
      {mode === 'experiment' && (
        <section className="p-5 rounded-2xl bg-[#0F172A] border border-slate-800 space-y-4 animate-fadeIn">
          <div className="flex items-center gap-2 text-xs font-mono text-[#00D9FF] font-semibold uppercase tracking-wider">
            <Sliders className="w-4 h-4" />
            <span>{t('sim.exp_params')}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
            {/* Eve Rate */}
            <div className="space-y-2">
              <div className="flex justify-between text-slate-300 font-mono">
                <span>{t('sim.eve_rate_label')}</span>
                <span className="text-rose-400 font-bold text-sm">{Math.round(eveRate * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={eveRate}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  setEveRate(val);
                  setIsEveEnabled(val > 0);
                  runSimulation(photonCount, val > 0, val, fiberNoise);
                }}
                className="w-full accent-rose-500 cursor-pointer"
              />
              <p className="text-[10px] text-slate-400 leading-normal">
                {t('sim.eve_rate_sub')}
              </p>
            </div>

            {/* Fiber Optical Noise */}
            <div className="space-y-2">
              <div className="flex justify-between text-slate-300 font-mono">
                <span>{t('sim.fiber_noise_label')}</span>
                <span className="text-[#00D9FF] font-bold text-sm">{Math.round(fiberNoise * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="0.10"
                step="0.01"
                value={fiberNoise}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  setFiberNoise(val);
                  runSimulation(photonCount, isEveEnabled, eveRate, val);
                }}
                className="w-full accent-[#00D9FF] cursor-pointer"
              />
              <p className="text-[10px] text-slate-400 leading-normal">
                {t('sim.fiber_noise_sub')}
              </p>
            </div>

            {/* Pulse Sample Size */}
            <div className="space-y-2">
              <div className="flex justify-between text-slate-300 font-mono">
                <span>{t('sim.pulse_size_label')}</span>
                <span className="text-[#A855F7] font-bold text-sm">{photonCount}</span>
              </div>
              <div className="flex items-center gap-2 pt-1 font-mono">
                {[16, 32, 64, 100].map((c) => (
                  <button
                    key={c}
                    onClick={() => handleSelectCount(c)}
                    className={`flex-1 py-1.5 rounded-lg border text-xs transition-all cursor-pointer ${
                      photonCount === c
                        ? 'bg-[#A855F7] text-white border-white font-bold'
                        : 'bg-[#080D1B] text-slate-400 border-slate-800 hover:text-white'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
              <p className="text-[10px] text-slate-400 leading-normal">
                {t('sim.pulse_size_sub')}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          8. CHALLENGE MODE AUDIT (If Mode is 'challenge')
         ========================================================================= */}
      {mode === 'challenge' && (
        <section className="p-5 rounded-2xl bg-[#0F172A] border border-purple-500/30 space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-[#A855F7] font-semibold flex items-center gap-1.5 uppercase tracking-wider">
              <Zap className="w-4 h-4 text-[#A855F7]" />
              {t('sim.challenge_title')}
            </span>
            <span className="text-xs font-mono text-slate-400">
              {t('sim.challenge_threshold')}
            </span>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed font-sans">
            {t('sim.challenge_desc')}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setChallengeGuess('eve-present')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                challengeGuess === 'eve-present'
                  ? 'bg-rose-600 text-white border-rose-400 shadow-sm'
                  : 'bg-[#080D1B] text-rose-300 border-rose-500/40 hover:bg-rose-950/40'
              }`}
            >
              {t('sim.btn_eve_present')}
            </button>

            <button
              onClick={() => setChallengeGuess('channel-clean')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                challengeGuess === 'channel-clean'
                  ? 'bg-emerald-600 text-white border-emerald-400 shadow-sm'
                  : 'bg-[#080D1B] text-emerald-300 border-emerald-500/40 hover:bg-emerald-950/40'
              }`}
            >
              {t('sim.btn_channel_clean')}
            </button>
          </div>

          {challengeGuess && (
            <div className="p-3.5 rounded-xl bg-[#080D1B] border border-slate-700 text-xs space-y-1">
              <div className="font-semibold text-white">
                {(challengeGuess === 'eve-present' && fullMetrics.qber > 11.0) ||
                (challengeGuess === 'channel-clean' && fullMetrics.qber <= 11.0) ? (
                  <span className="text-emerald-400 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4" /> {t('sim.challenge_correct')}
                  </span>
                ) : (
                  <span className="text-rose-400 flex items-center gap-1.5">
                    <ShieldAlert className="w-4 h-4" /> {t('sim.challenge_incorrect')}
                  </span>
                )}
              </div>
              <div className="text-slate-300 font-sans">
                {t('sim.challenge_expl')} <span className="font-mono text-[#00D9FF] font-bold">{fullMetrics.qber}%</span>. {t('sim.challenge_threshold')}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Interactive QBER vs Distance Calculator */}
      <QberDistanceCalculator />

      {/* BB84 vs E91 Protocol Comparison */}
      <ProtocolComparisonCard />

    </div>
  );
};
