import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, HelpCircle, Activity, Play, Plus, X, ArrowRight, ShieldCheck, Sparkles, Check, ChevronDown } from 'lucide-react';
import { SiftingRound, Basis, Bit, Language, translations, UserProfile, MISSIONS } from '../types';
import { sound } from './SoundManager';
import GuideAI from './GuideAI';

interface SimulatorTabProps {
  lang: Language;
  siftingHistory: SiftingRound[];
  setSiftingHistory: React.Dispatch<React.SetStateAction<SiftingRound[]>>;
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  onSaveKey: (key: string) => void;
  onTriggerActivity?: (activityType: string, options?: any) => void;
}

export default function SimulatorTab({
  lang,
  siftingHistory,
  setSiftingHistory,
  profile,
  setProfile,
  onSaveKey,
  onTriggerActivity,
}: SimulatorTabProps) {
  const t = translations[lang];

  // Simulation speed control ('slow' | 'normal' | 'fast')
  const [simSpeed, setSimSpeed] = useState<'slow' | 'normal' | 'fast'>('normal');

  // Interactive Learning Mode: step-by-step vs auto
  const [isStepByStep, setIsStepByStep] = useState(false);

  // Alice inputs
  const [aliceBit, setAliceBit] = useState<Bit>(1);
  const [aliceBasis, setAliceBasis] = useState<Basis>('+');

  // Transmission flight states
  const [isTransmitting, setIsTransmitting] = useState(false);
  const [flightProgress, setFlightProgress] = useState(0);
  const [flyingPhotonPolar, setFlyingPhotonPolar] = useState('');

  // Bob inputs & outcomes
  const [bobBasis, setBobBasis] = useState<Basis>('+');
  const [bobMeasuredBit, setBobMeasuredBit] = useState<Bit | null>(null);
  const [measurementResultText, setMeasurementResultText] = useState<'match' | 'mismatch' | null>(null);

  // Eve intercepts toggles
  const [eveEnabled, setEveEnabled] = useState(false);
  const [eveSnoopedState, setEveSnoopedState] = useState<string | null>(null);

  // Eve Interception flow indicators
  const [isEveIntercepting, setIsEveIntercepting] = useState(false);
  const [isEveReTransmitting, setIsEveReTransmitting] = useState(false);

  // Bob arrival indicator
  const [showBobArrival, setShowBobArrival] = useState(false);

  // Guide Chat panel
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  // Active step highlighter (1-6)
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(1);

  // Helper to determine polarization text
  const getPolarizationLabel = (bit: Bit, basis: Basis): string => {
    if (basis === '+') {
      return bit === 1 ? t.polarH : t.polarV;
    } else {
      return bit === 1 ? t.polarD45 : t.polarD135;
    }
  };

  const getPolarizationSymbol = (bit: Bit, basis: Basis): string => {
    if (basis === '+') {
      return bit === 1 ? '↔' : '↕';
    } else {
      return bit === 1 ? '↘' : '↗';
    }
  };

  const [eveSiftBasis, setEveSiftBasis] = useState<Basis | null>(null);
  const [eveSiftBit, setEveSiftBit] = useState<Bit | null>(null);

  const handleLaunchPhoton = () => {
    if (isTransmitting) return;

    sound.playPhoton();
    setIsTransmitting(true);
    setFlightProgress(0);
    setActiveWorkflowStep(3); // Step 3: Transmit
    setBobMeasuredBit(null);
    setMeasurementResultText(null);
    setEveSnoopedState(null);
    setEveSiftBasis(null);
    setEveSiftBit(null);
    setIsEveIntercepting(false);
    setIsEveReTransmitting(false);
    setShowBobArrival(false);

    if (onTriggerActivity) {
      onTriggerActivity('create_photon');
    }

    // Determine interval loop delay and pause based on selected simulator speed
    const speedDelay = simSpeed === 'slow' ? 240 : simSpeed === 'fast' ? 30 : 80;
    const pauseLength = simSpeed === 'slow' ? 2500 : simSpeed === 'fast' ? 500 : 1300;

    // If Eve is active, she intercepts during transmit
    let simulatedEveBasis: Basis | undefined;
    let simulatedEveBit: Bit | undefined;

    if (eveEnabled) {
      // Eve randomly chooses basis to intercept
      simulatedEveBasis = Math.random() > 0.5 ? '+' : 'x';
      if (simulatedEveBasis === aliceBasis) {
        simulatedEveBit = aliceBit;
      } else {
        simulatedEveBit = Math.random() > 0.5 ? 1 : 0;
      }
      setEveSiftBasis(simulatedEveBasis);
      setEveSiftBit(simulatedEveBit);
    }

    // Set flying polarization parameters
    setFlyingPhotonPolar(getPolarizationSymbol(aliceBit, aliceBasis));

    // Progress animation loop
    let currentProgress = 0;
    let isPausedForEve = false;

    const interval = setInterval(() => {
      if (isPausedForEve) return;

      currentProgress += 5;
      setFlightProgress(currentProgress);

      if (currentProgress === 50 && eveEnabled) {
        isPausedForEve = true;
        setIsEveIntercepting(true);
        sound.playMeasure(); // Eve measures mid-air
        setEveSnoopedState(
          lang === 'th'
            ? `อีฟหักหน้าต่างดักสเตต: บิต ${simulatedEveBit} ในเบส ${simulatedEveBasis}`
            : `Eve caught: Bit ${simulatedEveBit} in basis ${simulatedEveBasis}`
        );

        if (onTriggerActivity) {
          onTriggerActivity('detect_eve');
        }

        setTimeout(() => {
          setIsEveIntercepting(false);
          setIsEveReTransmitting(true);
          isPausedForEve = false;
        }, pauseLength);
      }

      if (currentProgress >= 100) {
        clearInterval(interval);
        setIsTransmitting(false);
        setIsEveReTransmitting(false);
        setShowBobArrival(true);
        setActiveWorkflowStep(4); // Step 4: Measure

        setTimeout(() => {
          setShowBobArrival(false);
        }, 1200);

        if (onTriggerActivity) {
          onTriggerActivity('send_photon_success');
        }

        // Now compute Bob's physics measurement outcomes
        let resultingBobBit: Bit;

        if (eveEnabled && simulatedEveBasis && simulatedEveBit !== undefined) {
          // Bob measures whatever Eve re-sent (which is in Eve's basis)
          if (bobBasis === simulatedEveBasis) {
            resultingBobBit = simulatedEveBit;
          } else {
            // Bob measures a random 50/50 result
            resultingBobBit = Math.random() > 0.5 ? 1 : 0;
          }
        } else {
          // Normal secure QKD channels
          if (bobBasis === aliceBasis) {
            resultingBobBit = aliceBit;
          } else {
            // Random superposition collapse
            resultingBobBit = Math.random() > 0.5 ? 1 : 0;
          }
        }

        setBobMeasuredBit(resultingBobBit);
        sound.playMeasure();

        // Check if Bob's basis matched Alice's
        if (bobBasis === aliceBasis) {
          setMeasurementResultText('match');
          if (onTriggerActivity) {
            onTriggerActivity('basis_match');
          }
        } else {
          setMeasurementResultText('mismatch');
        }
      }
    }, speedDelay);
  };

  const handleNextStep = () => {
    sound.playClick();

    if (activeWorkflowStep === 1) {
      // Step 1: Generate values completed. Advance to Step 2 (Encode)
      setActiveWorkflowStep(2);
    } 
    else if (activeWorkflowStep === 2) {
      // Step 2: Encode properties into Photon. Setup flight parameters and launch Step 3.
      setIsTransmitting(true);
      setFlightProgress(0);
      setActiveWorkflowStep(3); // Step 3: Transmit
      setBobMeasuredBit(null);
      setMeasurementResultText(null);
      setEveSnoopedState(null);
      setEveSiftBasis(null);
      setEveSiftBit(null);
      setIsEveIntercepting(false);
      setIsEveReTransmitting(false);
      setShowBobArrival(false);

      if (onTriggerActivity) {
        onTriggerActivity('create_photon');
      }

      // Check Eve's interception setup
      let simulatedEveBasis: Basis | undefined;
      let simulatedEveBit: Bit | undefined;

      if (eveEnabled) {
        simulatedEveBasis = Math.random() > 0.5 ? '+' : 'x';
        if (simulatedEveBasis === aliceBasis) {
          simulatedEveBit = aliceBit;
        } else {
          simulatedEveBit = Math.random() > 0.5 ? 1 : 0;
        }
        setEveSiftBasis(simulatedEveBasis);
        setEveSiftBit(simulatedEveBit);
      }

      setFlyingPhotonPolar(getPolarizationSymbol(aliceBit, aliceBasis));

      const speedDelay = simSpeed === 'slow' ? 240 : simSpeed === 'fast' ? 30 : 80;
      let currentProgress = 0;
      
      const interval = setInterval(() => {
        currentProgress += 5;
        setFlightProgress(currentProgress);

        // In step-by-step mode, we pause transit permanently at 50% if Eve is active
        if (currentProgress === 50 && eveEnabled) {
          clearInterval(interval);
          setIsEveIntercepting(true);
          sound.playMeasure(); // Spy alert sound
          setEveSnoopedState(
            lang === 'th'
              ? `อีฟหักหน้าต่างดักสเตต: บิต ${simulatedEveBit} ในเบส ${simulatedEveBasis}`
              : `Eve caught: Bit ${simulatedEveBit} in basis ${simulatedEveBasis}`
          );
          if (onTriggerActivity) {
            onTriggerActivity('detect_eve');
          }
        }

        if (currentProgress >= 100) {
          clearInterval(interval);
          setIsTransmitting(false);
          setIsEveReTransmitting(false);
          setShowBobArrival(true);
          setActiveWorkflowStep(4); // Move to Step 4: Bob Measures

          setTimeout(() => {
            setShowBobArrival(false);
          }, 1200);

          if (onTriggerActivity) {
            onTriggerActivity('send_photon_success');
          }
        }
      }, speedDelay);
    } 
    else if (activeWorkflowStep === 3) {
      // Step 3: Transmit (We only land here if we stopped at EVE and must perform re-transmission!)
      if (isEveIntercepting) {
        setIsEveIntercepting(false);
        setIsEveReTransmitting(true);

        const speedDelay = simSpeed === 'slow' ? 240 : simSpeed === 'fast' ? 30 : 80;
        let currentProgress = 50;

        const interval = setInterval(() => {
          currentProgress += 5;
          setFlightProgress(currentProgress);

          if (currentProgress >= 100) {
            clearInterval(interval);
            setIsTransmitting(false);
            setIsEveReTransmitting(false);
            setShowBobArrival(true);
            setActiveWorkflowStep(4); // Move to Step 4: Bob Measures

            setTimeout(() => {
              setShowBobArrival(false);
            }, 1200);

            if (onTriggerActivity) {
              onTriggerActivity('send_photon_success');
            }
          }
        }, speedDelay);
      }
    } 
    else if (activeWorkflowStep === 4) {
      // Step 4: Bob measurements. Perform active measurements computations!
      let resultingBobBit: Bit;

      if (eveEnabled && eveSiftBasis && eveSiftBit !== null) {
        if (bobBasis === eveSiftBasis) {
          resultingBobBit = eveSiftBit;
        } else {
          resultingBobBit = Math.random() > 0.5 ? 1 : 0;
        }
      } else {
        if (bobBasis === aliceBasis) {
          resultingBobBit = aliceBit;
        } else {
          resultingBobBit = Math.random() > 0.5 ? 1 : 0;
        }
      }

      setBobMeasuredBit(resultingBobBit);
      sound.playMeasure();
      setActiveWorkflowStep(5); // Move to Step 5: Sifting/Comparison
    } 
    else if (activeWorkflowStep === 5) {
      // Step 5: Bases comparison & outcome announcement
      if (bobBasis === aliceBasis) {
        setMeasurementResultText('match');
        if (onTriggerActivity) {
          onTriggerActivity('basis_match');
        }
      } else {
        setMeasurementResultText('mismatch');
      }
      setActiveWorkflowStep(6); // Move to Step 6: Secret Key Addition
    } 
    else if (activeWorkflowStep === 6) {
      // Step 6: Append correct outcome bit into final secret keys!
      handleSaveRound();
      setActiveWorkflowStep(1); // Cycle back to Step 1
    }
  };

  // Add the round result to sifting table history
  const handleSaveRound = () => {
    if (bobMeasuredBit === null) return;

    sound.playClick();
    const basisMatched = bobBasis === aliceBasis;
    const isKept = basisMatched ? 'pending' : 'discarded'; // Sift stage
    const finalStoredBit = basisMatched ? bobMeasuredBit : '-';

    const newRound: SiftingRound = {
      id: siftingHistory.length + 1,
      aliceBit: aliceBit,
      aliceBasis: aliceBasis,
      bobBasis: bobBasis,
      bobBit: bobMeasuredBit,
      matched: basisMatched,
      kept: basisMatched ? 'pending' : 'discarded',
      resultBit: finalStoredBit,
      isEveIntercepted: eveEnabled,
      eveBasis: eveEnabled ? (Math.random() > 0.5 ? '+' : 'x') : undefined,
      eveBit: eveEnabled ? (Math.random() > 0.5 ? 1 : 0) : undefined,
    };

    // Auto-resolve pending to kept to advance simulation smoothly
    if (newRound.kept === 'pending') {
      newRound.kept = 'kept';
      sound.playSuccess();
    } else {
      sound.playError();
    }

    const updatedHistory = [...siftingHistory, newRound];
    setSiftingHistory(updatedHistory);

    // Update quest stats and levels
    const updatedStats = {
      ...profile.stats,
      photonsSent: profile.stats.photonsSent, // already incremented on prepare/launch
      keysGenerated: basisMatched ? (profile.stats.keysGenerated || 0) + 1 : (profile.stats.keysGenerated || 0),
      eveDetected: eveEnabled ? true : (profile.stats.eveDetected || false),
    };

    let earnedCoins = basisMatched ? 15 : 5;
    let earnedDiamonds = (basisMatched && eveEnabled) ? 1 : 0;

    if (onTriggerActivity) {
      if (basisMatched) {
        onTriggerActivity('generate_secret_key');
      }
      if (eveEnabled) {
        onTriggerActivity('detect_eve');
      }
    }

    setProfile({
      ...profile,
      stats: updatedStats,
      coins: profile.coins + earnedCoins,
      diamonds: profile.diamonds + earnedDiamonds,
      missionProgress: Math.min(profile.missionProgress + 1, 10),
    });

    // Reset Bob outcomes for another iteration
    setBobMeasuredBit(null);
    setMeasurementResultText(null);
    setActiveWorkflowStep(5); // Sifting list updated
  };

  // Derive the secret shared key string
  const secretKeys = siftingHistory
    .filter((round) => round.kept === 'kept')
    .map((round) => round.bobBit)
    .filter((bit) => bit !== null) as Bit[];

  const secretKeyStr = secretKeys.join(' ');

  // Compute QBER (Quantum Bit Error Rate)
  // Percentage of sifted matches (where alice and bob used same bases) who have mismatched bit values due to Eve!
  const siftedRounds = siftingHistory.filter((round) => round.aliceBasis === round.bobBasis);
  const errors = siftedRounds.filter((round) => round.aliceBit !== round.bobBit).length;
  const qberPercentage = siftedRounds.length > 0 ? ((errors / siftedRounds.length) * 100).toFixed(2) : '0.00';

  const renderPhotonOscillation = (bit: Bit, basis: Basis) => {
    if (basis === '+') {
      if (bit === 0) {
        // Vertical Polarization - Animated vertical oscillation │ │ │ │ │ │ │ │
        return (
          <div className="absolute inset-0 flex flex-col justify-center items-center pointer-events-none select-none">
            <div className="flex gap-1 font-mono text-[11px] font-black text-cyan-400 drop-shadow-[0_0_6px_rgba(34,211,238,0.8)] h-6 items-center">
              {[...Array(6)].map((_, idx) => (
                <motion.span
                  key={idx}
                  animate={{ y: [idx % 2 === 0 ? -4 : 4, idx % 2 === 0 ? 4 : -4] }}
                  transition={{ repeat: Infinity, repeatType: "mirror", duration: 0.4, ease: "easeInOut" }}
                >
                  │
                </motion.span>
              ))}
            </div>
            <span className="text-[7px] text-cyan-500 font-mono tracking-widest leading-none mt-1 uppercase">
              VERT
            </span>
          </div>
        );
      } else {
        // Horizontal Polarization - Animated horizontal wave
        return (
          <div className="absolute inset-0 flex flex-col justify-center items-center pointer-events-none select-none">
            <svg className="w-16 h-8 text-[#FF00E5] drop-shadow-[0_0_8px_#FF00E5] opacity-90 overflow-visible" viewBox="0 0 64 32">
              <motion.path
                d="M 0 16 Q 8 6 16 16 T 32 16 T 48 16 T 64 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                animate={{ strokeDashoffset: [0, -32] }}
                strokeDasharray="8, 8"
                transition={{ repeat: Infinity, ease: "linear", duration: 0.6 }}
              />
            </svg>
            <span className="text-[7px] text-pink-500 font-mono tracking-widest leading-none mt-1 uppercase">
              HORIZ
            </span>
          </div>
        );
      }
    } else {
      if (bit === 0) {
        // 45° Polarization: ///////
        return (
          <div className="absolute inset-0 flex flex-col justify-center items-center pointer-events-none select-none">
            <div className="flex font-mono text-[11px] font-black text-amber-400 drop-shadow-[0_0_6px_rgba(251,191,36,0.8)]">
              <motion.div
                animate={{ x: [-8, 0] }}
                transition={{ repeat: Infinity, ease: "linear", duration: 0.4 }}
                className="flex gap-1 tracking-tighter"
              >
                <span>/</span><span>/</span><span>/</span><span>/</span><span>/</span><span>/</span><span>/</span>
              </motion.div>
            </div>
            <span className="text-[7px] text-amber-500 font-mono tracking-widest leading-none mt-1 uppercase">
              DIAG_45°
            </span>
          </div>
        );
      } else {
        // 135° Polarization: \\\\\\\\
        return (
          <div className="absolute inset-0 flex flex-col justify-center items-center pointer-events-none select-none">
            <div className="flex font-mono text-[11px] font-black text-fuchsia-500 drop-shadow-[0_0_6px_rgba(217,70,239,0.8)]">
              <motion.div
                animate={{ x: [0, -8] }}
                transition={{ repeat: Infinity, ease: "linear", duration: 0.4 }}
                className="flex gap-1 tracking-tighter"
              >
                <span>\</span><span>\</span><span>\</span><span>\</span><span>\</span><span>\</span><span>\</span>
              </motion.div>
            </div>
            <span className="text-[7px] text-fuchsia-500 font-mono tracking-widest leading-none mt-1 uppercase">
              DIAG_135°
            </span>
          </div>
        );
      }
    }
  };

  const getEducationalMessage = () => {
    const isThai = lang === 'th';
    const isBasisMatched = bobBasis === aliceBasis;
    const polarLabel = aliceBasis === '+'
      ? (aliceBit === 0 ? (isThai ? 'แนวตั้ง (Vertical)' : 'Vertical') : (isThai ? 'แนวนอน (Horizontal)' : 'Horizontal'))
      : (aliceBit === 0 ? (isThai ? 'แนวทแยง 45° (Diagonal 45°)' : 'Diagonal 45°') : (isThai ? 'แนวทแยง 135° (Diagonal 135°)' : 'Diagonal 135°'));

    if (isEveIntercepting) {
      return isThai
        ? `⚠️ ตรวจพบการแอบดักฟัง! อีฟกักโฟตอนเดี่ยวไว้เพื่อวัดระดับและวิจัยค่าสเตตรหัสดิจิทัล ส่งผลทำให้คลื่นข้อมูลล่มสลาย!`
        : `⚠️ Eavesdropping detected! Eve intercepted the single photon, collapsing its quantum state and checking its orientation!`;
    }

    if (isEveReTransmitting) {
      return isThai
        ? `⚡ อีฟจำลองสร้างและส่งโฟตอนสวมรอยใหม่ไปยังบ๊อบ (ความปั่นป่วนของสัญญาณที่เปลี่ยนทำให้ QBER เพิ่มขึ้นเฉลี่ย ~25%)`
        : `⚡ Eve re-transmits a decoy photon based on her measurement towards Bob. This disturbance increases the QBER to ~25%.`;
    }

    if (isTransmitting) {
      if (flightProgress < 40) {
        return isThai
          ? `อลิซเริ่มกระตุ้นเลเซอร์ยิงโฟตอนเดี่ยวที่ถูกเข้ารหัสด้วย บิต = ${aliceBit} บนเบส ${aliceBasis} เข้าสู่ท่อนำคลื่นควอนตัม!`
          : `Alice generates a single-photon packet encoded with Bit = ${aliceBit} using Basis ${aliceBasis} into the quantum waveguide!`;
      } else {
        return isThai
          ? `โฟตอนหมุนตัวประเกียบแสงโพลาไรเซชันแบบ ${polarLabel} บรรจุรหัสบิต ${aliceBit} อยู่ระหว่างการพิทักษ์ข้อมูลตามฟิสิกส์ควอนตัม`
          : `The continuous polarization wave in ${polarLabel} state encodes and shields Bit ${aliceBit} securely along the channel.`;
      }
    }

    if (bobMeasuredBit !== null) {
      if (isBasisMatched) {
        return isThai
          ? `✓ ตรวจวัดเสร็จสิ้น: เบสของบ๊อบตรงกับอลิซ (${bobBasis}) ส่งผลให้ฟิลเตอร์ตัวรับรับความสัมพันธ์ของสถานะบิตได้อย่างแม่นยำ!`
          : `✓ Measurement complete: Bob measured using a matching Basis (${bobBasis}). The wave collapses to output identical Bit ${bobMeasuredBit}!`;
      } else {
        return isThai
          ? `⚠️ วิเคราะห์ผิดฐาน: เบสบ๊อบ (${bobBasis}) ไม่สอดคล้องกับอลิซ (${aliceBasis}) คลื่นพลังงานสุ่มยุบสถานะ บิตบิดเบือนและถูกทำลายทิ้ง!`
          : `⚠️ Basis Mismatch! Bob used ${bobBasis} vs Alice's ${aliceBasis}. Quantum superposition randomized the collapse; bit must be discarded.`;
      }
    }

    // Idle
    return isThai
      ? "อลิซเตรียมตัวเสร็จสิ้น บิต = " + aliceBit + ", เบส = " + aliceBasis + " (" + polarLabel + ") กด 'สร้างและส่งโฟตอน' เพื่อยิงอนุภาค!"
      : `Alice is ready (Bit = ${aliceBit}, Basis = ${aliceBasis}: ${polarLabel}). Click 'Create and Send Photon' to emit the quantum wave!`;
  };

  return (
    <div className="bg-[#0A0B0E] min-h-[calc(100vh-61px)] text-[#E1E1E6] p-4 md:p-6 font-sans relative tech-grid-bg">
      {/* Background Cyber-quantum Grid Decor */}
      <div className="absolute inset-x-0 top-0 h-full bg-[linear-gradient(to_right,#2D3139_1px,transparent_1px),linear-gradient(to_bottom,#2D3139_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-10 pointer-events-none"></div>

      {/* Sidebar collapsible Quantum AI Guide overlay */}
      <GuideAI
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
        lang={lang}
        simulatorState={{
          aliceBit,
          aliceBasis,
          bobBasis,
          eveActive: eveEnabled,
          keyLength: secretKeys.length,
          qber: parseFloat(qberPercentage),
        }}
      />

      <div className="max-w-[1400px] mx-auto grid grid-cols-1 xl:grid-cols-4 gap-6 relative z-10">
        {/* LEFT SIMULATOR BLOCK: Alice & Configuration Controls */}
        <div className="xl:col-span-3 space-y-6">
          {/* Workflow progress line */}
          <div className="bg-[#14161A] border border-[#2D3139] rounded-none p-3.5 flex flex-wrap items-center justify-around gap-2 text-[10px] font-bold font-mono tracking-widest uppercase">
            {[
              { id: 1, name: lang === 'th' ? 'สร้าง' : 'GENERATE' },
              { id: 2, name: lang === 'th' ? 'เข้ารหัส' : 'ENCODE' },
              { id: 3, name: lang === 'th' ? 'ส่งโฟตอน' : 'TRANSMIT' },
              { id: 4, name: lang === 'th' ? 'วัดค่า' : 'MEASURE' },
              { id: 5, name: lang === 'th' ? 'คัดกรอง' : 'SIFT' },
              { id: 6, name: lang === 'th' ? 'กุญแจลับ' : 'SECRET KEY' },
            ].map((step) => (
              <div key={step.id} className="flex items-center gap-1.5">
                <div
                  className={`w-5 h-5 rounded-none flex items-center justify-center text-[9px] font-mono font-bold border transition-all ${
                    activeWorkflowStep >= step.id
                      ? 'bg-[#00F0FF] text-[#0A0B0E] border-transparent shadow-[0_0_8px_rgba(0,240,255,0.3)]'
                      : 'border-[#2D3139] text-[#8E9299]'
                  }`}
                >
                  0{step.id}
                </div>
                <span className={activeWorkflowStep === step.id ? 'text-[#00F0FF]' : 'text-[#8E9299]'}>
                  {step.name}
                </span>
                {step.id < 6 && <span className="text-[#2D3139] ml-1">►</span>}
              </div>
            ))}
          </div>

          {/* Interactive Panels grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* 🚪 Alice Panel */}
            <div className="bg-[#14161A] border border-[#2D3139] rounded-none p-5 relative flex flex-col justify-between shadow-lg">
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-[#2D3139]">
                  <h3 className="font-extrabold text-xs text-[#FF00E5] flex items-center gap-2 uppercase tracking-widest font-mono">
                    <span className="w-2 h-2 bg-[#FF00E5] animate-pulse"></span>
                    {t.aliceSender}
                  </h3>
                </div>

                {/* Choose Bit */}
                <div className="space-y-2">
                  <label className="text-[10px] font-mono text-[#8E9299] uppercase tracking-wider font-bold block">{t.chooseBit}</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => {
                        sound.playClick();
                        setAliceBit(0);
                        setActiveWorkflowStep(2);
                      }}
                      className={`py-2 rounded-none border font-mono font-extrabold text-sm transition-all cursor-pointer ${
                        aliceBit === 0
                          ? 'bg-[#0A0B0E] border-[#FF00E5] text-[#FF00E5] shadow-[rgba(255,0,229,0.15)_0_0_8px]'
                          : 'bg-[#0A0B0E] border-[#2D3139] text-[#8E9299] hover:border-[#8E9299]/50'
                      }`}
                    >
                      0
                    </button>
                    <button
                      onClick={() => {
                        sound.playClick();
                        setAliceBit(1);
                        setActiveWorkflowStep(2);
                      }}
                      className={`py-2 rounded-none border font-mono font-extrabold text-sm transition-all cursor-pointer ${
                        aliceBit === 1
                          ? 'bg-[#0A0B0E] border-[#FF00E5] text-[#FF00E5] shadow-[rgba(255,0,229,0.15)_0_0_8px]'
                          : 'bg-[#0A0B0E] border-[#2D3139] text-[#8E9299] hover:border-[#8E9299]/50'
                      }`}
                    >
                      1
                    </button>
                  </div>
                </div>

                {/* Choose Basis */}
                <div className="space-y-2">
                  <label className="text-[10px] font-mono text-[#8E9299] uppercase tracking-wider font-bold block">{t.chooseBasis}</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => {
                        sound.playClick();
                        setAliceBasis('+');
                        setActiveWorkflowStep(2);
                      }}
                      className={`py-2 rounded-none border font-mono font-extrabold text-xs transition-all cursor-pointer ${
                        aliceBasis === '+'
                          ? 'bg-[#0A0B0E] border-[#FF00E5] text-[#FF00E5] shadow-[rgba(255,0,229,0.15)_0_0_8px]'
                          : 'bg-[#0A0B0E] border-[#2D3139] text-[#8E9299] hover:border-[#8E9299]/50'
                      }`}
                    >
                      + (RECT)
                    </button>
                    <button
                      onClick={() => {
                        sound.playClick();
                        setAliceBasis('x');
                        setActiveWorkflowStep(2);
                      }}
                      className={`py-2 rounded-none border font-mono font-extrabold text-xs transition-all cursor-pointer ${
                        aliceBasis === 'x'
                          ? 'bg-[#0A0B0E] border-[#FF00E5] text-[#FF00E5] shadow-[rgba(255,0,229,0.15)_0_0_8px]'
                          : 'bg-[#0A0B0E] border-[#2D3139] text-[#8E9299] hover:border-[#8E9299]/50'
                      }`}
                    >
                      x (DIAG)
                    </button>
                  </div>
                </div>

                {/* Polarization Preview card */}
                <div className="bg-[#0A0B0E] border border-[#2D3139] rounded-none p-3.5 space-y-2">
                  <span className="text-[9px] font-mono font-bold text-[#8E9299] uppercase tracking-wider block">
                    {t.polarizationPreview}
                  </span>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-none bg-[#14161A] flex items-center justify-center font-bold text-xl text-[#00F0FF] border border-[#2D3139]">
                      {getPolarizationSymbol(aliceBit, aliceBasis)}
                    </div>
                    <div className="text-[11px] space-y-0.5 font-mono text-[#8E9299]">
                      <div>
                        {t.bitVal} <span className="text-white font-bold">{aliceBit}</span>
                      </div>
                      <div>
                        {t.basisVal} <span className="text-white font-bold">{aliceBasis}</span>
                      </div>
                      <div className="text-[10px]">
                        {t.polarName} <span className="text-[#FF00E5] font-semibold">{getPolarizationLabel(aliceBit, aliceBasis)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {isStepByStep ? (
                <div className="mt-5 p-3.5 border border-[#00F0FF]/30 bg-[#00F0FF]/10 text-center font-mono text-[10px] text-[#00F0FF] uppercase tracking-wider leading-relaxed">
                  ⏭ {lang === 'th' ? 'โหมดเรียนรู้ทีละขั้นตอนเปิดอยู่' : 'Step-by-Step Mode Active'}<br/>
                  <span className="text-white font-sans text-[9px] lowercase opacity-80">{lang === 'th' ? 'กรุณาใช้แผงควบคุมระบบทดลองด้านขวา' : 'please operate using the lab controller on the right'}</span>
                </div>
              ) : (
                <button
                  onClick={handleLaunchPhoton}
                  disabled={isTransmitting}
                  className="mt-5 w-full py-3.5 bg-[#FF00E5] hover:bg-[#E000CA] disabled:opacity-40 text-[#0A0B0E] font-mono text-xs uppercase tracking-widest font-black rounded-none transition-all shadow-md cursor-pointer"
                >
                  {t.btnCreatePhoton}
                </button>
              )}
            </div>

            {/* ⚡ Middle Quantum Channel */}
            <div className="bg-[#14161A] border border-[#2D3139] rounded-none p-5 relative flex flex-col justify-between items-center text-center shadow-lg lg:col-span-2">
              <div className="w-full flex justify-between items-center pb-2 border-b border-[#2D3139] mb-3">
                <h3 className="font-extrabold text-xs text-[#00F0FF] flex items-center gap-2 uppercase tracking-widest font-mono">
                  <Activity className="w-3.5 h-3.5 text-[#00F0FF] animate-pulse" />
                  {t.quantumChannel}
                </h3>
                {eveEnabled && (
                  <span className="px-2 py-0.5 bg-red-500/10 border border-red-500/30 rounded-none text-[9px] text-red-500 font-mono tracking-wider flex items-center gap-1 uppercase font-black animate-pulse">
                    ⚠️ {t.eveActiveStatus}
                  </span>
                )}
              </div>

              {/* EXPERIMENT CONTROL PANEL (Mode & Speed switcher) */}
              <div className="w-full bg-[#0A0B0E] border border-[#2D3139] p-4 mb-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left select-none shadow-md">
                {/* Mode Selector */}
                <div className="space-y-1.5 col-span-1">
                  <span className="text-[9px] font-mono font-bold text-[#8E9299] uppercase tracking-wider block">
                    {lang === 'th' ? 'โหมดจำลองระบบ' : 'SYSTEM SIMULATION MODE'}
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        sound.playClick();
                        setIsStepByStep(false);
                      }}
                      className={`py-2 text-[10px] font-mono font-black border transition-all uppercase tracking-widest flex items-center justify-center gap-1 cursor-pointer ${
                        !isStepByStep 
                          ? 'bg-[#FF00E5]/10 border-[#FF00E5] text-[#FF00E5] shadow-[0_0_8px_rgba(255,0,229,0.25)]'
                          : 'bg-[#14161A] border-[#2D3139] text-[#8E9299] hover:border-[#8E9299]/50'
                      }`}
                    >
                      ▶ {lang === 'th' ? 'อัตโนมัติ' : 'Auto'}
                    </button>
                    <button
                      onClick={() => {
                        sound.playClick();
                        setIsStepByStep(true);
                      }}
                      className={`py-2 text-[10px] font-mono font-black border transition-all uppercase tracking-widest flex items-center justify-center gap-1 cursor-pointer ${
                        isStepByStep 
                          ? 'bg-[#00F0FF]/15 border-[#00F0FF] text-[#00F0FF] shadow-[0_0_8px_rgba(0,240,255,0.25)]'
                          : 'bg-[#14161A] border-[#2D3139] text-[#8E9299] hover:border-[#8E9299]/50'
                      }`}
                    >
                      ⏭ {lang === 'th' ? 'ทีละขั้น' : 'Step-by-Step'}
                    </button>
                  </div>
                </div>

                {/* Speed Controls Selector */}
                <div className="space-y-1.5 col-span-1">
                  <span className="text-[9px] font-mono font-bold text-[#8E9299] uppercase tracking-wider block">
                    {lang === 'th' ? 'ความเร็วในการรับส่ง' : 'TRANSMISSION SPEED'}
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'slow', label: '🐢 Slow', labelTh: '🐢 ช้า' },
                      { id: 'normal', label: '⚡ Normal', labelTh: '⚡ ปกติ' },
                      { id: 'fast', label: '🚀 Fast', labelTh: '🚀 เร็ว' }
                    ].map((speed) => (
                      <button
                        key={speed.id}
                        onClick={() => {
                          sound.playClick();
                          setSimSpeed(speed.id as any);
                        }}
                        className={`py-2 text-[9px] font-mono font-black border transition-all uppercase tracking-tight flex items-center justify-center cursor-pointer ${
                          simSpeed === speed.id
                            ? 'bg-[#00F0FF]/10 border-[#00F0FF] text-[#00F0FF] shadow-[0_0_8px_rgba(0,240,255,0.15)]'
                            : 'bg-[#14161A] border-[#2D3139] text-[#8E9299] hover:border-[#2D3139]/50'
                        }`}
                      >
                        {lang === 'th' ? speed.labelTh : speed.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Interactive Action Command Block inside step switcher */}
                {isStepByStep && (
                  <div className="col-span-1 sm:col-span-2 pt-3 border-t border-[#2D3139]/40 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#14161A]/40 p-3">
                    <div className="space-y-1 text-left flex-1">
                      <span className="text-[8px] font-mono text-[#00F0FF] uppercase tracking-widest font-black block">
                        {lang === 'th' ? 'คำแนะนำขั้นตอนการเรียนรู้:' : 'LAB GUIDES & STEPS:'}
                      </span>
                      <p className="text-[10px] text-slate-300 font-sans leading-normal">
                        {activeWorkflowStep === 1 && (lang === 'th' ? "ขั้นตอนที่ 1 ของ 6: ตระเตรียมคิวบิต! กรุณาเลือก บิต และ เบส ของอลิซที่แผงควบคุมทางซ้าย" : "Step 1 of 6: Select Alice's Bit and Basis filter settings on the left panel to begin.")}
                        {activeWorkflowStep === 2 && (lang === 'th' ? "ขั้นตอนที่ 2 ของ 6: ทำการเข้ารหัสสเตตข้อมูลลงในโพลาไรซ์แสง คลิก 'ทำการส่งโฟตอน'" : "Step 2 of 6: Parameters are ready. Click 'Generate & Transmit' to fire the photon laser.")}
                        {activeWorkflowStep === 3 && isEveIntercepting && (lang === 'th' ? "ตรวจพบลอบสายไฟดักสเตต! อีฟหยุดพักสัญญาณไว้ คลิก 'สวมรอยส่งต่อบ๊อบ' ด้านล่าง" : "Security alert! Eve intercepted the photon mid-channel. Click 'Re-Transmit Decoy' to continue.")}
                        {activeWorkflowStep === 3 && !isEveIntercepting && (lang === 'th' ? "โฟตอนความเร็วสูงกำลังวิ่งผ่านท่อนำสัญญาณแก้วแสง อดใจรอสักครู่" : "Signal wave propagating. Wait for arrival at Bob's sensor.")}
                        {activeWorkflowStep === 4 && (lang === 'th' ? "ขั้นตอนที่ 4 ของ 6: แสงลอยถึงเครื่องรับของบ๊อบแล้ว! ปรับเบสของบ๊อบฝั่งขวา แล้วกด 'ตรวจวัดแสง'" : "Step 4 of 6: Photon arrived! Choose Bob's filter basis on the right, then click 'Measure State'.")}
                        {activeWorkflowStep === 5 && (lang === 'th' ? "ขั้นตอนที่ 5 ของ 6: สื่อกรองเบสด้วยวิทยุจำลอง เพื่อคัดทิ้งคีย์ที่เบสไม่ตรงกัน คลิก 'วิเคราะห์เบสวัด'" : "Step 5 of 6: Perform public channel comparison. Click 'Execute Basis Sifting' to see matched states.")}
                        {activeWorkflowStep === 6 && (lang === 'th' ? "ขั้นตอนที่ 6 ของ 6: ประกอบคีย์ลับร่วม! ความถูกต้องสเตตตรงกันจะกลายเป็นรหัสผ่าน คลิก 'บันทึกเข้าสู่รหัสคีย์ลับ'" : "Step 6 of 6: Construct Secret Key! Click 'Append to Secret Key' to save matched bits.")}
                      </p>
                    </div>
                    
                    <button
                      onClick={handleNextStep}
                      disabled={isTransmitting && activeWorkflowStep === 3 && !isEveIntercepting}
                      className="px-5 py-2.5 bg-[#00F0FF] hover:bg-[#00D7E6] disabled:opacity-40 text-[#0A0B0E] font-mono text-[10px] uppercase font-black tracking-widest shadow-md transition-all shrink-0 cursor-pointer"
                    >
                      {activeWorkflowStep === 1 && (lang === 'th' ? "1. เตรียมบิต ❯" : "1. Setup Bit ❯")}
                      {activeWorkflowStep === 2 && (lang === 'th' ? "2. ส่งโฟตอน ❯" : "2. Send Photon ❯")}
                      {activeWorkflowStep === 3 && isEveIntercepting && (lang === 'th' ? "💥 สวมรอยส่งต่อบ๊อบ ❯" : "⚡ Re-Transmit ❯")}
                      {activeWorkflowStep === 3 && !isEveIntercepting && (lang === 'th' ? "✈️ กำลังวิ่ง..." : "✈️ Flying...")}
                      {activeWorkflowStep === 4 && (lang === 'th' ? "4. ตรวจวัดแสง ❯" : "4. Measure State ❯")}
                      {activeWorkflowStep === 5 && (lang === 'th' ? "5. วิเคราะห์เบสวัด ❯" : "5. Sift Bases ❯")}
                      {activeWorkflowStep === 6 && (lang === 'th' ? "6. บันทึกเข้าคีย์ 🏁" : "6. Append Key 🏁")}
                    </button>
                  </div>
                )}
              </div>

              {/* REAL-TIME TRANSMISSION STATUS CARD */}
              <div className="w-full bg-[#0A0B0E]/80 border border-[#00F0FF]/30 p-3 rounded-none grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-3.5 text-left shadow-[0_0_15px_rgba(0,240,255,0.08)] select-none">
                <div className="border-r border-[#2D3139]/50 pr-1">
                  <span className="text-[8px] text-[#8E9299] block font-mono uppercase tracking-wider font-bold">Photon ID</span>
                  <span className="text-[12px] text-white font-mono font-black">#{siftingHistory.length + 1}</span>
                </div>
                <div className="border-r border-[#2D3139]/50 pr-1">
                  <span className="text-[8px] text-[#8E9299] block font-mono uppercase tracking-wider font-bold">Bit</span>
                  <span className="text-[12px] text-[#FF00E5] font-mono font-black">{aliceBit}</span>
                </div>
                <div className="border-r border-[#2D3139]/50 pr-1">
                  <span className="text-[8px] text-[#8E9299] block font-mono uppercase tracking-wider font-bold">Basis</span>
                  <span className="text-[12px] text-amber-400 font-mono font-black">"{aliceBasis}"</span>
                </div>
                <div className="border-r border-[#2D3139]/50 pr-1 col-span-2 sm:col-span-1">
                  <span className="text-[8px] text-[#8E9299] block font-mono uppercase tracking-wider font-bold">Polarization</span>
                  <span className="text-[10px] text-[#00F0FF] font-mono font-black truncate block" title={
                    aliceBasis === '+'
                      ? (aliceBit === 0 ? (lang === 'th' ? 'แนวตั้ง ↕' : 'Vertical ↕') : (lang === 'th' ? 'แนวนอน ↔' : 'Horizontal ↔'))
                      : (aliceBit === 0 ? (lang === 'th' ? 'ทแยง 45° ↗' : 'Diagonal 45° ↗') : (lang === 'th' ? 'ทแยง 135° ↘' : 'Diagonal 135° ↘'))
                  }>
                    {aliceBasis === '+'
                      ? (aliceBit === 0 ? (lang === 'th' ? 'แนวตั้ง ↕' : 'Vertical ↕') : (lang === 'th' ? 'แนวนอน ↔' : 'Horizontal ↔'))
                      : (aliceBit === 0 ? (lang === 'th' ? 'ทแยง 45° ↗' : 'Diagonal 45° ↗') : (lang === 'th' ? 'ทแยง 135° ↘' : 'Diagonal 135° ↘'))
                    }
                  </span>
                </div>
                <div className="border-r border-[#2D3139]/50 pr-1">
                  <span className="text-[8px] text-[#8E9299] block font-mono uppercase tracking-wider font-bold">Progress</span>
                  <span className="text-[12px] text-emerald-400 font-mono font-black">
                    {isTransmitting ? `${flightProgress}%` : bobMeasuredBit !== null ? '100%' : '0%'}
                  </span>
                </div>
                <div>
                  <span className="text-[8px] text-[#8E9299] block font-mono uppercase tracking-wider font-bold">Status</span>
                  <span className={`text-[10px] font-mono font-black block truncate uppercase ${isEveIntercepting ? 'text-red-500 animate-pulse' : isEveReTransmitting ? 'text-amber-500 animate-pulse' : isTransmitting ? 'text-[#00F0FF] animate-pulse' : bobMeasuredBit !== null ? 'text-emerald-400' : 'text-slate-500'}`}>
                    {isEveIntercepting
                      ? (lang === 'th' ? '⚠️ ตรวจพบแกะรอย' : '⚠️ Intercepted')
                      : isEveReTransmitting
                      ? (lang === 'th' ? '⚡ ปลอมสัญญาณ' : '⚡ Re-Transmitting')
                      : isTransmitting
                      ? (lang === 'th' ? '✈️ กำลังยิงส่ง' : '✈️ Transmitting')
                      : bobMeasuredBit !== null
                      ? (lang === 'th' ? '✓ ตรวจวัดแล้ว' : '✓ Arrived')
                      : (lang === 'th' ? 'รอคำสั่ง' : 'Standby')
                    }
                  </span>
                </div>
              </div>

              {/* ROUTING PATH OVERLAY */}
              <div className="w-full flex items-center justify-center gap-3 font-mono text-[9px] mb-3 tracking-widest text-slate-500 select-none">
                <span className={isTransmitting && flightProgress < 50 ? "text-[#FF00E5] font-black animate-pulse" : "text-slate-400"}>ALICE</span>
                <span className="text-slate-600">──⚡──&gt;</span>
                {eveEnabled && (
                  <>
                    <span className={isEveIntercepting ? "text-red-500 font-black animate-pulse" : isEveReTransmitting ? "text-amber-400" : "text-slate-400"}>EVE</span>
                    <span className="text-slate-600">──⚡──&gt;</span>
                  </>
                )}
                <span className={isTransmitting && flightProgress >= 85 ? "text-[#00F0FF] font-black animate-pulse" : "text-slate-400"}>BOB</span>
              </div>

              {/* Educational Commentary Board */}
              <div className="w-full bg-[#0A0B0E]/85 border border-[#2D3139] px-4 py-2.5 text-center text-xs text-slate-300 font-mono tracking-wide relative overflow-hidden shrink-0 mb-4 flex items-center justify-center min-h-[50px] select-none">
                <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00F0FF]"></div>
                <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#FF00E5]"></div>
                <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#FF00E5]"></div>
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#00F0FF]"></div>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  key={isTransmitting ? `tx-${flightProgress}-${isEveIntercepting}-${isEveReTransmitting}` : bobMeasuredBit ? `measured-${measurementResultText}` : 'idle'}
                  className="font-sans leading-normal text-[11px] text-slate-300"
                >
                  {getEducationalMessage()}
                </motion.p>
              </div>

              {/* Unique Interactive ALICE-BOB Waveguide Viewport */}
              <div className="relative w-full h-44 bg-[#0A0B0E] border-2 border-[#2D3139] mb-5 flex items-center justify-between px-6 overflow-hidden rounded-none shadow-[inset_0_0_20px_rgba(0,240,255,0.05)]">
                {/* Visual sci-fi blueprint backdrop grids */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#11141a_1px,transparent_1px),linear-gradient(to_bottom,#11141a_1px,transparent_1px)] bg-[size:0.85rem_0.85rem] opacity-30 pointer-events-none"></div>
                <div className="absolute inset-x-0 h-full bg-gradient-to-r from-transparent via-[#00F0FF]/5 to-transparent blur-[12px] pointer-events-none" />

                {/* Dynamic Quantum Waveguide (Wave effect + traveling pulses) */}
                <div className="absolute inset-x-16 top-1/2 -translate-y-1/2 h-10 pointer-events-none select-none z-10">
                  <svg className="w-full h-full overflow-visible" viewBox="0 0 100 24" preserveAspectRatio="none">
                    {/* Outer waveguide glowing shell */}
                    <line
                      x1="0"
                      y1="12"
                      x2="100"
                      y2="12"
                      stroke="url(#fiberGradient)"
                      strokeWidth="6"
                      strokeLinecap="round"
                      className="opacity-25 blur-[2.5px]"
                    />
                    {/* Primary waveguide conduit */}
                    <line
                      x1="0"
                      y1="12"
                      x2="100"
                      y2="12"
                      stroke="url(#fiberGradient)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />

                    {/* Continuous background energy wave pulse */}
                    <motion.line
                      x1="0"
                      y1="12"
                      x2="100"
                      y2="12"
                      stroke="#00F0FF"
                      strokeWidth="1.5"
                      strokeDasharray="4, 16"
                      animate={{ strokeDashoffset: [0, -40] }}
                      transition={{ repeat: Infinity, ease: "linear", duration: 1.5 }}
                      className="opacity-80"
                    />

                    {/* Hot propagation lasers flowing with progress when active */}
                    {isTransmitting && (
                      <motion.line
                        x1="0"
                        y1="12"
                        x2="100"
                        y2="12"
                        stroke="#FF00E5"
                        strokeWidth="2"
                        strokeDasharray="8, 12"
                        animate={{ strokeDashoffset: [0, -32] }}
                        transition={{ repeat: Infinity, ease: "linear", duration: 0.6 }}
                      />
                    )}

                    <defs>
                      <linearGradient id="fiberGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#FF00E5" />
                        <stop offset="25%" stopColor="#8A2BE2" />
                        <stop offset="50%" stopColor="#00F0FF" />
                        <stop offset="75%" stopColor="#8A2BE2" />
                        <stop offset="100%" stopColor="#FF00E5" />
                      </linearGradient>
                    </defs>
                  </svg>
                  
                  {/* Floating quantum particles */}
                  <div className="absolute inset-0 overflow-hidden">
                    {[...Array(6)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ left: `${Math.random() * 100}%`, top: `${30 + Math.random() * 40}%`, opacity: 0.1 }}
                        animate={{ 
                          left: ['0%', '100%'], 
                          opacity: [0, 0.45, 0],
                          y: [Math.sin(i) * 5, Math.cos(i) * 5] 
                        }}
                        transition={{ 
                          duration: 3 + i * 1.5, 
                          repeat: Infinity, 
                          ease: "linear",
                          delay: i * 0.4
                        }}
                        className={`absolute w-1.5 h-1.5 rounded-full filter blur-[0.2px] ${i % 2 === 0 ? 'bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]' : 'bg-[#FF00E5] shadow-[0_0_8px_#FF00E5]'}`}
                      />
                    ))}
                  </div>
                </div>

                {/* ALICE NODE / Sender Terminal (Left) */}
                <div className="flex flex-col items-center justify-center z-20 w-24 select-none shrink-0 relative">
                  {/* Pulse ring decoration behind Alice */}
                  <motion.div
                    animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="absolute -inset-1 border border-[#FF00E5]/35 rounded-none z-0 pointer-events-none"
                  />
                  <div className="relative w-16 h-16 bg-[#14161A] border-2 border-[#FF00E5] rounded-none flex flex-col items-center justify-center font-mono text-white shadow-[0_0_15px_rgba(255,0,229,0.35)] z-10">
                    <div className="absolute top-1 left-1.5 w-1.5 h-1.5 bg-[#FF00E5] rounded-full animate-ping" />
                    {/* Sender Icon */}
                    <svg className="w-5 h-5 text-[#FF00E5] mb-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-11.314l.707.707m11.314 11.314l.707-.707" />
                    </svg>
                    <span className="text-[8px] text-[#FF00E5] font-black tracking-widest leading-none">ALICE</span>
                    <span className="font-black text-[9px] leading-tight mt-0.5 uppercase text-slate-300">
                      {lang === 'th' ? 'ผู้ส่ง' : 'SND'}
                    </span>
                  </div>
                  <span className="text-[7px] font-mono text-slate-500 mt-1.5 uppercase tracking-widest font-black">NODE_TX</span>
                </div>

                {/* EVE INTERCEPT NODE (Spy visualization) */}
                {eveEnabled && (
                  <div className="absolute left-[50%] -translate-x-[50%] top-1/2 -translate-y-1/2 z-30 flex flex-col items-center select-none">
                    <motion.div 
                      animate={{ 
                        scale: isEveIntercepting ? [1, 1.15, 1] : [0.96, 1.04, 0.96],
                        borderColor: isEveIntercepting ? '#ef4444' : '#f59e0b',
                      }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                      className={`w-14 h-14 rounded-none bg-[#0a0b0e]/95 border flex flex-col items-center justify-center text-xs font-mono font-bold relative transition-all ${
                        isEveIntercepting
                          ? 'border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.6)] text-red-500'
                          : 'border-amber-500/60 shadow-[0_0_12px_rgba(245,158,11,0.25)] text-amber-500'
                      }`}
                    >
                      <div className={`absolute -top-3 text-[6px] tracking-widest px-1 leading-none font-black uppercase whitespace-nowrap ${
                        isEveIntercepting 
                          ? 'bg-red-500 text-black animate-pulse' 
                          : 'bg-amber-500/25 text-amber-400 border border-amber-500/30'
                      }`}>
                        {isEveIntercepting ? '⚠️ INTERCEPTING' : 'SPY_MONITOR'}
                      </div>
                      
                      {/* Spy Icon */}
                      <svg className={`w-4 h-4 mb-0.5 ${isEveIntercepting ? 'text-red-500 animate-spin' : 'text-amber-500'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7" />
                      </svg>
                      <span className="text-[8px] font-black tracking-wider leading-none">EVE</span>
                    </motion.div>

                    {/* Probe scanning laser visual */}
                    {isEveIntercepting && (
                      <motion.div
                        animate={{ y: [-14, 14, -14], opacity: [0.2, 0.8, 0.2] }}
                        transition={{ duration: 0.5, repeat: Infinity }}
                        className="absolute top-2 w-16 h-0.5 bg-red-500 shadow-[0_0_10px_#ef4444]"
                      />
                    )}
                  </div>
                )}

                {/* Continuous Laser Wave Polarization Trail */}
                {isTransmitting && (
                  <div 
                    className="absolute left-[15%] h-8 top-1/2 -translate-y-1/2 overflow-hidden pointer-events-none z-15 select-none"
                    style={{ 
                      width: `${flightProgress * 0.7}%`,
                      background: aliceBasis === '+' 
                        ? 'linear-gradient(90deg, rgba(236,72,153,0.06) 0%, rgba(0,240,255,0.18) 100%)' 
                        : 'linear-gradient(90deg, rgba(245,158,11,0.06) 0%, rgba(255,0,229,0.18) 100%)'
                    }}
                  >
                    {/* Continuous running polarization characters representing physical waves */}
                    <div className="w-[400%] h-full flex items-center justify-start gap-1 font-mono text-[9px] font-bold text-white/50 opacity-70">
                      {aliceBasis === '+' ? (
                        aliceBit === 0 ? (
                          // Vertical polarization │ │ │ │ │ │ │ │
                          <motion.div 
                            animate={{ x: [-80, 0] }}
                            transition={{ repeat: Infinity, duration: 1.3, ease: "linear" }}
                            className="flex gap-4 tracking-widest text-[#00F0FF] font-black"
                          >
                            {"│  │  │  │  │  │  │  │  │  │  │  │  │  │  │  │  │  │  │  │  │  │  │  │  │  │  │  │  │  │  │  │  │  │  │  │  │  │  │  │  │  │  │  │  │".split('  ').map((char, index) => (
                              <motion.span 
                                key={index} 
                                animate={{ y: [index % 2 === 0 ? -4 : 4, index % 2 === 0 ? 4 : -4] }}
                                transition={{ repeat: Infinity, duration: 0.45, ease: "easeInOut" }}
                              >
                                {char}
                              </motion.span>
                            ))}
                          </motion.div>
                        ) : (
                          // Horizontal polarization ── ── ──
                          <motion.div
                            animate={{ x: [-120, 0] }}
                            transition={{ repeat: Infinity, duration: 1.0, ease: "linear" }}
                            className="flex gap-3 tracking-widest text-pink-500 font-extrabold"
                          >
                            {Array(80).fill("──").map((dash, index) => (
                              <motion.span
                                key={index}
                                animate={{ scaleY: [1, 1.4, 1] }}
                                transition={{ repeat: Infinity, duration: 0.6, delay: index * 0.05 }}
                              >
                                {dash}
                              </motion.span>
                            ))}
                          </motion.div>
                        )
                      ) : (
                        aliceBit === 0 ? (
                          // Diagonal 45° ///////
                          <motion.div
                            animate={{ x: [-100, 0] }}
                            transition={{ repeat: Infinity, duration: 1.0, ease: "linear" }}
                            className="flex tracking-tight text-amber-400 font-extrabold text-[10px]"
                          >
                            {Array(150).fill("//").join(" ")}
                          </motion.div>
                        ) : (
                          // Diagonal 135° \\\\\\\\\
                          <motion.div
                            animate={{ x: [0, -100] }}
                            transition={{ repeat: Infinity, duration: 1.0, ease: "linear" }}
                            className="flex tracking-tight text-fuchsia-500 font-extrabold text-[10px]"
                          >
                            {Array(150).fill("\\\\").join(" ")}
                          </motion.div>
                        )
                      )}
                    </div>
                  </div>
                )}

                {/* PHOTON PROPAGATING FLIGHT container */}
                <AnimatePresence>
                  {isTransmitting && (
                    <motion.div
                      key="photon-con"
                      style={{ 
                        left: `${15 + (flightProgress * 0.7)}%`, // map 0-100% to 15%-85%
                        y: `calc(-50% + ${Math.sin(flightProgress / 8) * 8}px)` // visual sine oscillation pathing
                      }}
                      animate={{ 
                        scale: [0.95, 1.15, 0.95],
                      }}
                      transition={{ duration: 0.6, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute top-1/2 -translate-y-6 z-25 flex items-center justify-center w-16 h-16 pointer-events-none"
                    >
                      {/* Glow effect & Active Energy Halo (responsive pulse animation) */}
                      <motion.div 
                        animate={{ 
                          scale: [1, 1.5, 1],
                          opacity: [0.4, 0.85, 0.4]
                        }}
                        transition={{ duration: 0.6, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute w-16 h-16 rounded-full bg-[#67E8F9]/30 filter blur-md"
                      />
                      <div className="absolute w-12 h-12 rounded-full bg-gradient-to-r from-[#22D3EE]/30 to-[#6366F1]/20 filter blur-sm" />
                      <div className="absolute w-20 h-20 rounded-full bg-[rgba(34,211,238,0.06)] filter blur-xl animate-pulse" />

                      {/* Quantum energy ring (rotating continuously) with outer halo */}
                      <motion.div
                        animate={{ rotate: 360, scale: [0.95, 1.05, 0.95] }}
                        transition={{ 
                          rotate: { repeat: Infinity, ease: "linear", duration: 1.5 },
                          scale: { repeat: Infinity, ease: "easeInOut", duration: 1.2 }
                        }}
                        className="absolute w-14 h-14 rounded-full border border-[#22D3EE]/60 shadow-[0_0_12px_rgba(34,211,238,0.25)] flex items-center justify-center"
                      >
                        {/* Inner rotating dash ring */}
                        <div className="w-12 h-12 rounded-full border border-dashed border-[#67E8F9]/40" />
                      </motion.div>

                      {/* Moving Particle tail trails */}
                      <div className="absolute -left-6 flex gap-1.5 pointer-events-none">
                        <motion.span 
                          animate={{ scale: [1.2, 0], opacity: [1, 0], x: [-12, -32] }} 
                          transition={{ repeat: Infinity, duration: 0.45 }} 
                          className="w-2.5 h-2.5 bg-[#22D3EE] rounded-full filter blur-[0.5px] shadow-[0_0_6px_#67E8F9]" 
                        />
                        <motion.span 
                          animate={{ scale: [1, 0], opacity: [1, 0], x: [-6, -24] }} 
                          transition={{ repeat: Infinity, duration: 0.45, delay: 0.15 }} 
                          className="w-2 h-2 bg-[#6366F1] rounded-full filter blur-[0.5px] shadow-[0_0_4px_#6366F1]" 
                        />
                        <motion.span 
                          animate={{ scale: [0.8, 0], opacity: [1, 0], x: [-2, -18] }} 
                          transition={{ repeat: Infinity, duration: 0.45, delay: 0.25 }} 
                          className="w-1.5 h-1.5 bg-[#A855F7] rounded-full filter blur-[0.5px]" 
                        />
                      </div>

                      {/* Hot Laser laser spark beam */}
                      <span className="absolute right-4 w-12 h-[3.5px] bg-gradient-to-l from-transparent via-[#22D3EE] to-[#6366F1] blur-[0.2px] shadow-[0_0_8px_#22D3EE]"></span>
                      
                      {/* Interactive Wave Oscillation Overlay */}
                      {renderPhotonOscillation(aliceBit, aliceBasis)}

                      {/* Upgraded Photon Physical Core particle (Pulsating core) */}
                      <motion.div 
                        animate={{ scale: [1, 1.15, 1], boxShadow: ['0 0 15px rgba(34,211,238,0.4)', '0 0 25px rgba(103,232,249,0.7)', '0 0 15px rgba(34,211,238,0.4)'] }}
                        transition={{ duration: 0.4, repeat: Infinity, ease: "easeInOut" }}
                        className="relative w-9 h-9 rounded-full bg-[#111827] border-2 border-[#22D3EE] flex items-center justify-center text-xs text-[#22D3EE] font-mono font-black z-10"
                      >
                        <span className="animate-pulse">{flyingPhotonPolar}</span>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* PULSING ARRIVAL SHOCKWAVE / ARRIVAL Badging overlay */}
                <AnimatePresence>
                  {showBobArrival && (
                    <div className="absolute right-[12%] top-1/2 -translate-y-1/2 z-40 pointer-events-none flex flex-col items-center">
                      {/* Detection flash overlay */}
                      <motion.div
                        initial={{ scale: 0.1, opacity: 0 }}
                        animate={{ scale: [0.1, 2.2, 3], opacity: [1, 0.8, 0] }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="absolute w-24 h-24 rounded-full bg-white border-4 border-[#00F0FF] shadow-[0_0_50px_#fff,0_0_30px_#00F0FF] filter blur-[1px]"
                      />
                      {/* Energy bursts */}
                      <motion.div
                        initial={{ scale: 0.2, rotate: 0 }}
                        animate={{ scale: 1.8, rotate: 180, opacity: [1, 0] }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.6 }}
                        className="absolute w-20 h-20 border-2 border-dashed border-[#FF00E5] rounded-full"
                      />
                      {/* Received Badge */}
                      <motion.div
                        initial={{ scale: 0.5, y: 20, opacity: 0 }}
                        animate={{ scale: 1, y: -35, opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="bg-emerald-500 text-black px-2.5 py-1 font-mono font-black text-[9px] uppercase tracking-widest shadow-[0_0_15px_#10B981] whitespace-nowrap"
                      >
                        ✓ Photon Received
                      </motion.div>
                    </div>
                  )}
                </AnimatePresence>

                {/* BOB NODE / Receiver Terminal (Right) */}
                <div className="flex flex-col items-center justify-center z-20 w-24 select-none shrink-0 relative">
                  {/* Pulse ring decoration behind Bob */}
                  <motion.div
                    animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                    className={`absolute -inset-1 border rounded-none z-0 pointer-events-none ${
                      bobMeasuredBit !== null
                        ? (measurementResultText === 'match' ? 'border-emerald-400/40' : 'border-orange-500/40')
                        : 'border-[#00F0FF]/35'
                    }`}
                  />
                  <div className={`relative w-16 h-16 bg-[#14161A] border-2 rounded-none flex flex-col items-center justify-center font-mono text-white shadow-lg transition-all z-10 ${
                    bobMeasuredBit !== null
                      ? (measurementResultText === 'match' 
                          ? 'border-emerald-400 shadow-[0_0_18px_rgba(16,185,129,0.5)] bg-emerald-950/20' 
                          : 'border-orange-500 shadow-[0_0_18px_rgba(245,158,11,0.4)] bg-orange-950/10')
                      : 'border-[#00F0FF] shadow-[0_0_15px_rgba(0,240,255,0.35)]'
                  }`}>
                    {/* Receiver Sensor telescope icon */}
                    <svg className="w-5 h-5 mb-0.5 text-[#00F0FF]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    <span className={`text-[8px] font-black tracking-widest leading-none ${
                      bobMeasuredBit !== null
                        ? (measurementResultText === 'match' ? 'text-emerald-400' : 'text-orange-400')
                        : 'text-[#00F0FF]'
                    }`}>BOB</span>
                    <span className="font-black text-[9px] leading-tight mt-0.5 uppercase text-slate-300">
                      {lang === 'th' ? 'ผู้รับ' : 'REC'}
                    </span>
                  </div>
                  <span className="text-[7px] font-mono text-slate-500 mt-1.5 uppercase tracking-widest font-black">NODE_RX</span>
                </div>
              </div>

              {/* Complete Live Telemetry Diagnostic center */}
              <div className="w-full space-y-4">
                
                {/* Telemetry panel redesigned as four visual glass cards with glow effects */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 w-full select-none">
                  {/* CARD 1: BIT */}
                  <div className="bg-[#0A0B0E]/70 p-3 border border-[#FF00E5]/20 shadow-[0_0_12px_rgba(255,0,229,0.05)] rounded-none text-left relative overflow-hidden group hover:border-[#FF00E5]/40 transition-all">
                    <div className="absolute top-0 right-0 w-8 h-8 opacity-10 font-mono font-black text-2xl select-none pointer-events-none group-hover:scale-110 transition-transform">01</div>
                    <div className="text-slate-500 uppercase text-[8px] tracking-wider font-mono font-bold">Bit Value</div>
                    <div className="text-[20px] text-[#FF00E5] font-mono font-black mt-1 leading-none flex items-center gap-1 drop-shadow-[0_0_8px_rgba(255,0,229,0.35)]">
                      {aliceBit}
                      <span className="text-[8px] bg-[#FF00E5]/10 border border-[#FF00E5]/30 text-[#FF00E5] font-normal px-1 uppercase font-sans">VAL</span>
                    </div>
                  </div>

                  {/* CARD 2: BASIS */}
                  <div className="bg-[#0A0B0E]/70 p-3 border border-amber-500/20 shadow-[0_0_12px_rgba(245,158,11,0.05)] rounded-none text-left relative overflow-hidden group hover:border-amber-500/40 transition-all">
                    <div className="absolute top-0 right-0 w-8 h-8 opacity-10 font-mono font-black text-2xl select-none pointer-events-none group-hover:scale-110 transition-transform">+/x</div>
                    <div className="text-slate-500 uppercase text-[8px] tracking-wider font-mono font-bold">Basis</div>
                    <div className="text-[20px] text-amber-400 font-mono font-black mt-1 leading-none flex items-center gap-1 drop-shadow-[0_0_8px_rgba(245,158,11,0.35)]">
                      {aliceBasis}
                      <span className="text-[8px] bg-amber-500/10 border border-amber-500/30 text-amber-500 font-normal px-1 uppercase font-sans">
                        {aliceBasis === '+' ? 'RECT' : 'DIAG'}
                      </span>
                    </div>
                  </div>

                  {/* CARD 3: POLARIZATION */}
                  <div className="bg-[#0A0B0E]/70 p-3 border border-[#00F0FF]/25 shadow-[0_0_12px_rgba(0,240,255,0.05)] rounded-none text-left relative overflow-hidden group hover:border-[#00F0FF]/45 transition-all">
                    <div className="absolute top-0 right-0 w-8 h-8 opacity-10 font-mono font-black text-xl select-none pointer-events-none group-hover:scale-110 transition-transform">~</div>
                    <div className="text-slate-500 uppercase text-[8px] tracking-wider font-mono font-bold">Polarization</div>
                    <div className="text-[11px] text-[#00F0FF] font-mono font-black mt-2 leading-none truncate drop-shadow-[0_0_8px_rgba(0,240,255,0.3)] block" title={
                      aliceBasis === '+'
                        ? (aliceBit === 0 ? (lang === 'th' ? 'แนวตั้ง ↕' : 'Vertical ↕') : (lang === 'th' ? 'แนวนอน ↔' : 'Horizontal ↔'))
                        : (aliceBit === 0 ? (lang === 'th' ? 'ทแยง ↗ 45°' : 'Diag 45° ↗') : (lang === 'th' ? 'ทแยง ↘ 135°' : 'Diag 135° ↘'))
                    }>
                      {aliceBasis === '+'
                        ? (aliceBit === 0 ? (lang === 'th' ? 'แนวตั้ง ↕' : 'Vertical ↕') : (lang === 'th' ? 'แนวนอน ↔' : 'Horizontal ↔'))
                        : (aliceBit === 0 ? (lang === 'th' ? 'ทแยง 45° ↗' : 'Diag 45° ↗') : (lang === 'th' ? 'ทแยง 135° ↘' : 'Diag 135° ↘'))
                      }
                    </div>
                  </div>

                  {/* CARD 4: TRANSMISSION PROGRESS */}
                  <div className="bg-[#0A0B0E]/70 p-3 border border-emerald-500/20 shadow-[0_0_12px_rgba(16,185,129,0.05)] rounded-none text-left relative overflow-hidden group hover:border-emerald-500/40 transition-all">
                    <div className="absolute top-0 right-0 w-8 h-8 opacity-10 font-mono font-black text-xl select-none pointer-events-none group-hover:scale-110 transition-transform">%</div>
                    <div className="text-slate-500 uppercase text-[8px] tracking-wider font-mono font-bold">Progress</div>
                    <div className="text-[20px] text-emerald-400 font-mono font-black mt-1 leading-none flex items-center gap-1 drop-shadow-[0_0_8px_rgba(16,185,129,0.35)]">
                      {isTransmitting ? `${flightProgress}%` : bobMeasuredBit !== null ? '100%' : '0%'}
                      <span className="text-[8px] bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-normal px-1 uppercase font-sans">
                        {isTransmitting ? 'FLOW' : bobMeasuredBit !== null ? 'DONE' : 'IDLE'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* HIGH-IMPACT SIDE-BY-SIDE BASIS COMPARISON SIFTING CARD */}
                {bobMeasuredBit !== null && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    className="bg-[#0A0B0E] border border-[#2D3139] p-4.5 space-y-4 shadow-lg text-left select-none relative"
                  >
                    <div className="absolute top-0 right-0 py-0.5 px-2 bg-[#00F0FF]/10 border-l border-b border-[#2D3139]/50 text-[8px] text-[#00F0FF] font-mono tracking-widest font-black uppercase">
                      SIFTING_INQUEST_v2.0
                    </div>

                    <div className="text-[10px] font-mono font-bold text-[#8E9299] uppercase tracking-wider pb-1.5 border-b border-[#2D3139]/40 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-ping"></span>
                      <span>{lang === 'th' ? 'การเปรียบเทียบฟิลเตอร์เบสวัดสาธารณะ / Public Sifting Comparison' : 'Public Basis Comparison (Sifting)'}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      {/* Alice Sifting Card */}
                      <div className="bg-[#14161A] p-3.5 border border-[#FF00E5]/30 relative group">
                        <span className="text-[8px] text-pink-500 font-mono block font-bold uppercase tracking-wider">Alice Wave Basis</span>
                        <div className="text-3xl font-black text-pink-500 mt-2 font-mono text-center tracking-normal filter drop-shadow-[0_0_8px_rgba(255,0,229,0.3)]">
                          {aliceBasis}
                        </div>
                        <span className="text-[7.5px] font-mono text-slate-500 uppercase tracking-widest block text-center mt-1">
                          {aliceBasis === '+' ? 'RECTILINEAR (+)' : 'DIAGONAL (×)'}
                        </span>
                        <div className="mt-2 text-center text-[9px] font-mono text-slate-400">
                          {lang === 'th' ? 'บิตส่ง:' : 'Sent bit:'} <span className="font-bold text-white bg-slate-900 border border-[#2D3139] px-1.5 py-0.5">{aliceBit}</span>
                        </div>
                      </div>

                      {/* Bob Sifting Card */}
                      <div className="bg-[#14161A] p-3.5 border border-[#00F0FF]/35 relative group">
                        <span className="text-[8px] text-[#00F0FF] font-mono block font-bold uppercase tracking-wider">Bob Filter Basis</span>
                        <div className="text-3xl font-black text-[#00F0FF] mt-2 font-mono text-center tracking-normal filter drop-shadow-[0_0_8px_rgba(0,240,255,0.3)]">
                          {bobBasis}
                        </div>
                        <span className="text-[7.5px] font-mono text-slate-500 uppercase tracking-widest block text-center mt-1">
                          {bobBasis === '+' ? 'RECTILINEAR (+)' : 'DIAGONAL (×)'}
                        </span>
                        <div className="mt-2 text-center text-[9px] font-mono text-slate-400">
                          {lang === 'th' ? 'บิตวัดได้:' : 'Measured:'} <span className="font-bold text-white bg-slate-900 border border-[#2D3139] px-1.5 py-0.5">{bobMeasuredBit}</span>
                        </div>
                      </div>
                    </div>

                    {/* Sifting decision result banner */}
                    {measurementResultText !== null && (
                      <motion.div
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        className={`py-3.5 px-4 text-center border font-mono tracking-widest text-[11px] font-black uppercase shadow-inner ${
                          measurementResultText === 'match'
                            ? "bg-emerald-950/20 border-emerald-500/50 text-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.15)]"
                            : "bg-red-950/15 border-red-500/40 text-red-500 shadow-[0_0_12px_rgba(239,68,68,0.08)]"
                        }`}
                      >
                        {measurementResultText === 'match' ? (
                          <div className="space-y-1">
                            <div className="text-[12px] flex items-center justify-center gap-1.5 font-bold tracking-widest text-emerald-400">
                              <span>🟢 MATCH APPROVED</span>
                              <span className="text-[9px] font-normal font-sans border border-emerald-500/30 px-1 py-0.5 lowercase bg-emerald-950/20">retained key bit</span>
                            </div>
                            <p className="text-[9px] font-sans font-normal text-slate-400 lowercase tracking-wide">
                              {lang === 'th' ? '✓ แนวฟิลเตอร์วัดตรงกัน บิตข้อมูลถูกบันทึกเข้าสู่คีย์ลับอย่างปลอดภัย' : 'Filters aligned! The polarized state collapsed correctly into a matching key bit value.'}
                            </p>
                          </div>
                        ) : (
                          <div className="space-y-1">
                            <div className="text-[12px] flex items-center justify-center gap-1.5 font-bold tracking-widest text-red-500 anim-pulse">
                              <span>🔴 MISMATCH DISCARDED</span>
                              <span className="text-[9px] font-normal font-sans border border-red-500/30 px-1 py-0.5 lowercase bg-red-950/15">discarded</span>
                            </div>
                            <p className="text-[9px] font-sans font-normal text-slate-400 lowercase tracking-wide">
                              {lang === 'th' ? '✗ ฟิลเตอร์คลาดเคลื่อน บิตลอยตัวสะเปะสะปะ บิตข้อมูลลบความสัมพันธ์' : 'Uncorrelated measurement basis! State collapsed randomly; bit must be discarded.'}
                            </p>
                          </div>
                        )}
                      </motion.div>
                    )}
                  </motion.div>
                )}

                {/* System alert notice */}
                <div className="flex items-center gap-2 text-[9px] font-mono text-[#8E9299] bg-[#14161A] px-2 py-1.5 rounded-none border border-[#2D3139]/40">
                  <span className="text-[#00F0FF] font-bold">SYSTEM:</span>
                  <span className="font-sans leading-none text-slate-400">
                    {eveEnabled
                      ? (lang === 'th' ? '⚠️ ตรวจพบการแอบฟังสะกดรอย! รบกวนทำให้ค่าความคลาดเคลื่อน QBER คิวบิตพุ่งสูงขึ้น (~25%)' : '⚠️ Eavesdropping Detected! Secure optical channel disturbed; QBER increased to ~25%.')
                      : (lang === 'th' ? 'ช่องสัญญาณควอนตัมปลอดภัย ห้ามลอกเลียนสถานะโฟตอนที่อยู่ระหว่างการแลกเปลี่ยนคีย์สำเร็จ' : 'Quantum No-Cloning theorem active: secures standard fiber link from silent decoding.')
                    }
                  </span>
                </div>

              </div>
            </div>
          </div>

          {/* Bob Reception Panel */}
          <div className="bg-[#14161A] border border-[#2D3139] rounded-none p-5 shadow-lg space-y-6">
            <div className="flex justify-between items-center pb-2 border-b border-[#2D3139]">
              <h3 className="font-extrabold text-xs text-[#00F0FF] flex items-center gap-2 uppercase tracking-widest font-mono">
                <span className="w-2 h-2 bg-[#00F0FF] animate-pulse"></span>
                {t.bobReceiver}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              {/* Bob Basis selectors */}
              <div className="space-y-3">
                <label className="text-[10px] font-mono font-bold text-[#8E9299] uppercase tracking-wider block">{t.chooseBobBasis}</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => {
                      sound.playClick();
                      setBobBasis('+');
                    }}
                    className={`py-2 rounded-none border font-mono font-extrabold text-xs transition-all cursor-pointer ${
                      bobBasis === '+'
                        ? 'bg-[#0A0B0E] border-[#00F0FF] text-[#00F0FF] shadow-[rgba(0,240,255,0.15)_0_0_8px]'
                        : 'bg-[#0A0B0E] border-[#2D3139] text-[#8E9299] hover:border-[#8E9299]/50'
                    }`}
                  >
                    + (RECT)
                  </button>
                  <button
                    onClick={() => {
                      sound.playClick();
                      setBobBasis('x');
                    }}
                    className={`py-2 rounded-none border font-mono font-extrabold text-xs transition-all cursor-pointer ${
                      bobBasis === 'x'
                        ? 'bg-[#0A0B0E] border-[#00F0FF] text-[#00F0FF] shadow-[rgba(0,240,255,0.15)_0_0_8px]'
                        : 'bg-[#0A0B0E] border-[#2D3139] text-[#8E9299] hover:border-[#8E9299]/50'
                    }`}
                  >
                    x (DIAG)
                  </button>
                </div>
              </div>

              {/* Bob Outcome visualization */}
              <div className="bg-[#0A0B0E] rounded-none p-5 border border-[#2D3139] min-h-[120px] flex flex-col justify-center items-center text-center space-y-3 relative overflow-hidden">
                <span className="absolute top-2 left-3 text-[8px] font-mono font-bold text-[#8E9299] uppercase tracking-widest">
                  {t.measurementResult}
                </span>

                {bobMeasuredBit !== null ? (
                  <div className="space-y-2 pt-2">
                    <div className="flex items-center justify-center gap-2">
                      <span
                        className={`text-[9px] font-mono font-black px-2 py-0.5 rounded-none uppercase ${
                          measurementResultText === 'match'
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-[0_0_8px_rgba(16,185,129,0.15)]'
                            : 'bg-red-500/10 text-red-500 border border-red-500/20'
                        }`}
                      >
                        {measurementResultText === 'match' ? t.basisMatched : t.basisMismatched}
                      </span>
                    </div>

                    <div className="text-xs font-mono text-[#8E9299] uppercase">
                      {t.bitMeasure} <span className="text-[#00F0FF] font-black text-base">{bobMeasuredBit}</span>
                    </div>

                    <p className="text-[10px] text-slate-400 font-medium font-sans">
                      {measurementResultText === 'match' ? t.keepAction : t.discardAction}
                    </p>

                    <button
                      onClick={handleSaveRound}
                      className="mt-2 px-5 py-2 bg-[#00F0FF] text-[#0A0B0E] font-mono font-black rounded-none text-[10px] uppercase tracking-wider hover:bg-[#00D7E6] shadow-md transition-all cursor-pointer"
                    >
                      {t.btnSaveResult}
                    </button>
                  </div>
                ) : (
                  <div className="text-[10px] font-mono text-[#8E9299] uppercase tracking-wider py-4">
                    {lang === 'th'
                      ? 'รอผลการยิงโฟตอนของอลิซ...'
                      : 'Awaiting incoming photon...'}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT CONTROL SIDE PANEL: Eve Toggle, Current stats, Chat triggers */}
        <div className="space-y-6">
          {/* AI Guide toggle helper widget */}
          <div className="bg-[#14161A] border border-[#2D3139] rounded-none p-5 text-center space-y-3 relative overflow-hidden">
            <div className="absolute top-0 right-0 py-0.5 px-1.5 bg-[#00F0FF]/10 text-[#00F0FF] text-[8px] font-mono tracking-widest font-bold border-b border-l border-[#2D3139] uppercase">
              AI-ASSIST
            </div>
            <div className="flex justify-center pt-2">
              <span className="text-3xl animate-bounce">🤖</span>
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">{t.guideTitle}</h4>
              <p className="text-[10px] text-[#8E9299] mt-1 font-sans">{t.guideSubtitle}</p>
            </div>
            <button
              onClick={() => {
                sound.playClick();
                setIsGuideOpen(true);
              }}
              className="w-full py-2 bg-[#14161A] hover:bg-[#1C1E24] hover:text-[#00F0FF] border border-[#2D3139] hover:border-[#00F0FF] text-white text-xs font-mono font-bold rounded-none transition-all cursor-pointer"
            >
              🚀 {lang === 'th' ? 'ถามคำช่วยควันตัม' : 'Consult Quantum AI'}
            </button>
          </div>

          {/* 🛡️ Eve Attack Settings Panel */}
          <div className="bg-[#14161A] border border-[#2D3139] rounded-none p-5 shadow-lg space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-[#2D3139]">
              <h3 className="font-extrabold text-xs text-[#00F0FF] uppercase tracking-widest flex items-center gap-1.5 font-mono">
                <Shield className="w-3.5 h-3.5 text-[#00F0FF]" />
                {t.eveAttackTitle}
              </h3>
              {/* custom sleek toggle switch */}
              <button
                onClick={() => {
                  sound.playClick();
                  setEveEnabled(!eveEnabled);
                  setSiftingHistory([]); // Reset to clear bias calculations
                }}
                className={`w-9 h-5 flex items-center rounded-none p-0.5 cursor-pointer transition-all border ${
                  eveEnabled ? 'bg-red-950 border-red-500' : 'bg-[#0A0B0E] border-[#2D3139]'
                }`}
              >
                <div
                  className={`w-3.5 h-3.5 rounded-none shadow-md transform transition-all ${
                    eveEnabled ? 'translate-x-4 bg-red-500' : 'translate-x-0 bg-[#8E9299]'
                  }`}
                ></div>
              </button>
            </div>

            <p className="text-[10px] text-[#8E9299] leading-relaxed font-sans font-medium uppercase tracking-tight">
              {eveEnabled ? t.eveDescOn : t.eveDescOff}
            </p>

            <div className="flex justify-between items-center rounded-none bg-[#0A0B0E] border border-[#2D3139] p-3 text-center">
              <span className="text-[10px] font-mono text-[#8E9299] uppercase tracking-wider">{t.qberTitle}</span>
              <span
                className={`text-sm font-black font-mono ${
                  parseFloat(qberPercentage) > 11 ? 'text-red-500 animate-pulse' : 'text-[#00F0FF]'
                }`}
              >
                {qberPercentage}%
              </span>
            </div>

            <span className="text-[9px] font-mono block text-center text-[#8E9299] uppercase tracking-wide font-bold">
              {parseFloat(qberPercentage) > 11
                ? '* WARNING: QBER EXCEEDS 11%! DISTR COMD.'
                : '* TARGET ERROR TOLERANCE LIMIT IS <= 11%'}
            </span>
          </div>

          {/* 🎯 persistent Mission System Panel with ASCII & Neon progress details */}
          <div className="bg-[#14161A] border border-[#2D3139] rounded-none p-5 shadow-lg space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-[#2D3139]">
              <h3 className="font-extrabold text-xs text-[#FF00E5] uppercase tracking-widest font-mono flex items-center gap-1.5">
                🏆 {lang === 'th' ? 'ภารกิจความสำเร็จสะสม' : 'PERSISTENT MISSIONS SYSTEM'}
              </h3>
            </div>
            
            <p className="text-[10px] text-[#8E9299] leading-relaxed font-sans uppercase tracking-tight">
              {lang === 'th' ? 'พิชิตเป้าหมายการประมวลบิตเพื่อรับรางวัลตัวคูณและตราเกียรยศ' : 'COMPLETE QUANTUM TASKS FOR COMMENSURATE XP BOOSTS'}
            </p>

            <div className="space-y-3.5 max-h-[360px] overflow-y-auto pr-1">
              {MISSIONS.map((mission) => {
                // Compute dyn progress details
                let current = 0;
                let target = 1;
                let label = '';

                switch (mission.id) {
                  case 'm1':
                    current = Math.min(profile.stats.photonsSent || 0, 5);
                    target = 5;
                    label = lang === 'th' ? 'บิตโฟตอน' : 'Photons';
                    break;
                  case 'm2':
                    current = Math.min(profile.stats.keysGenerated || 0, 1);
                    target = 1;
                    label = lang === 'th' ? 'รหัสคีย์ลับ' : 'Key established';
                    break;
                  case 'm3':
                    current = profile.stats.eveDetected ? 1 : 0;
                    target = 1;
                    label = lang === 'th' ? 'ดักจับสำเร็จ' : 'Interceptions';
                    break;
                  case 'm4':
                    current = Math.min(profile.stats.quizzesCompleted || 0, 1);
                    target = 1;
                    label = lang === 'th' ? 'บทเรียนทดสอบ' : 'Quizzes';
                    break;
                  case 'm5':
                    current = Math.min(profile.level || 1, 10);
                    target = 10;
                    label = lang === 'th' ? 'ระดับเลเวล' : 'Level status';
                    break;
                  default:
                    break;
                }

                const isCompleted = profile.completedMissions?.includes(mission.id) || current >= target;
                
                // Get ASCII blocks
                const percentage = current / target;
                const filledCount = Math.round(percentage * 10);
                const emptyCount = 10 - filledCount;
                const blocks = '█'.repeat(filledCount) + '░'.repeat(emptyCount);

                return (
                  <div key={mission.id} className="bg-[#0A0B0E] p-3 border border-[#2D3139] space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <h4 className="text-[11px] font-bold text-white font-mono uppercase tracking-wide flex items-center gap-1">
                          <span className="text-[#00F0FF] font-bold">{mission.id.toUpperCase()}:</span>
                          <span>{lang === 'th' ? mission.name.th : mission.name.en}</span>
                        </h4>
                        <p className="text-[9px] text-[#8E9299] font-sans leading-tight mt-0.5">
                          {lang === 'th' ? mission.description.th : mission.description.en}
                        </p>
                      </div>
                      <span className={`text-[8px] font-bold font-mono whitespace-nowrap px-1 py-0.5 border ${
                        isCompleted 
                          ? 'text-emerald-400 bg-emerald-950/20 border-emerald-500/20' 
                          : 'text-[#FF00E5] bg-[#FF00E5]/5 border-[#FF00E5]/20'
                      }`}>
                        {isCompleted 
                          ? (lang === 'th' ? '✓ สำเร็จ' : '✓ DONE') 
                          : mission.rewardText
                        }
                      </span>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-[9px] font-mono text-[#8E9299]">
                        <span>{current} / {target} {label}</span>
                        <span className="tracking-widest text-[#00F0FF]">{blocks}</span>
                      </div>
                      <div className="w-full bg-[#14161A] h-1.5 rounded-none overflow-hidden border border-[#2D3139]">
                        <div
                          className={`h-full transition-all duration-500 ${isCompleted ? 'bg-emerald-500' : 'bg-[#FF00E5]'}`}
                          style={{ width: `${(current / target) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2 BOTTOM: Shared Keys & Interactive Sifting Table list */}
      <div className="max-w-[1400px] mx-auto mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10">
        {/* Sifting Table list */}
        <div className="bg-[#14161A] border border-[#2D3139] rounded-none p-5 shadow-lg lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-[#2D3139]">
            <h3 className="font-extrabold text-xs text-white tracking-widest flex items-center gap-2 uppercase font-mono">
              📊 {t.siftingTableTitle}
            </h3>
            <button
              onClick={() => {
                sound.playClick();
                setSiftingHistory([]);
              }}
              className="text-[10px] text-[#FF00E5] hover:text-[#FF33EB] font-mono uppercase tracking-widest transition-all bg-transparent border-none cursor-pointer"
            >
              [Clear Records]
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#2D3139] text-[#8E9299] font-mono text-[9px] uppercase tracking-wider">
                  <th className="py-2.5 px-2">{t.colNo}</th>
                  <th className="py-2.5 px-2 text-center">{t.colAliceBit}</th>
                  <th className="py-2.5 px-2 text-center">{t.colAliceBasis}</th>
                  <th className="py-2.5 px-2 text-center">{t.colBobBasis}</th>
                  <th className="py-2.5 px-2 text-center">{t.colResult}</th>
                  <th className="py-2.5 px-2 text-center">{t.colAction}</th>
                  <th className="py-2.5 px-2 text-right">{t.colBitObtained}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2D3139] font-mono">
                {siftingHistory.length > 0 ? (
                  siftingHistory.map((round) => (
                    <tr key={round.id} className="hover:bg-[#1C1E24] transition-colors text-[11px]">
                      <td className="py-2.5 px-2 text-slate-500">#{String(round.id).padStart(2, '0')}</td>
                      <td className="py-2.5 px-2 text-center font-bold text-white">{round.aliceBit}</td>
                      <td className="py-2.5 px-2 text-center text-[#FF00E5]">{round.aliceBasis}</td>
                      <td className="py-2.5 px-2 text-center text-[#00F0FF]">{round.bobBasis}</td>
                      <td className="py-2.5 px-2 text-center">
                        {round.matched ? (
                          <span className="text-emerald-400 font-bold">MATCH</span>
                        ) : (
                          <span className="text-red-500 font-semibold opacity-75">DIFF</span>
                        )}
                      </td>
                      <td className="py-2.5 px-2 text-center">
                        {round.kept === 'kept' ? (
                          <span className="px-1.5 py-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[8px] font-bold">
                            KEEP
                          </span>
                        ) : (
                          <span className="px-1.5 py-0.5 bg-red-500/10 border border-red-500/30 text-red-400 text-[8px]">
                            DISCARD
                          </span>
                        )}
                      </td>
                      <td className="py-2.5 px-2 text-right text-[#00F0FF] font-black">{round.resultBit}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-[#8E9299] text-[10px] font-mono uppercase tracking-wider">
                      {lang === 'th'
                        ? 'ไม่มีข้อมูลการจำลองในระบบ คัดลอกและยิงโฟตอนเพื่อประมวลผล'
                        : 'No simulation rounds recorded yet.'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Shared Keys displaying block */}
        <div className="bg-[#14161A] border border-[#2D3139] rounded-none p-5 shadow-lg flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <h3 className="font-extrabold text-xs text-white tracking-widest flex items-center gap-2 uppercase font-mono">
              🔑 {t.secretKeyTitle}
            </h3>

            {/* Glowing neon block representation */}
            <div className="min-h-[120px] bg-[#0A0B0E] border border-[#2D3139] rounded-none p-4 flex flex-wrap gap-1.5 items-center justify-center relative shadow-inner">
              {secretKeys.length > 0 ? (
                secretKeys.map((key, index) => (
                  <motion.div
                    key={index}
                    initial={{ scale: 0, rotate: -45, filter: "brightness(2)" }}
                    animate={{ scale: 1, rotate: 0, filter: "brightness(1)" }}
                    transition={{ type: "spring", damping: 11, stiffness: 100, delay: index * 0.04 }}
                    className="w-8 h-10 bg-[#14161A] border border-[#00F0FF] rounded-none flex items-center justify-center font-mono font-black text-lg text-[#00F0FF] shadow-[0_0_8px_rgba(0,240,255,0.35)] select-all relative overflow-hidden"
                  >
                    {/* Glowing highlight scanline */}
                    <motion.div 
                      animate={{ y: [-40, 40] }}
                      transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                      className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#00F0FF]/45 to-transparent pointer-events-none"
                    />
                    {key}
                  </motion.div>
                ))
              ) : (
                <div className="text-[10px] font-mono text-[#8E9299] uppercase tracking-wider text-center px-4">
                  {lang === 'th'
                    ? 'กุญแจลับยังว่างอยู่ รอเก็บบิตที่คัดกรองเบสตรงกันแล้ว'
                    : 'The shared secret key will populate here with sifting matches'}
                </div>
              )}
            </div>

            <div className="text-[10px] font-mono text-[#8E9299] flex items-center justify-between uppercase">
              <span>{t.keyLength}</span>
              <span className="text-white font-bold">{secretKeys.length} {t.bits}</span>
            </div>

            {/* REQUIREMENT 2: REAL-TIME KEY BUILDER HISTORY SEQUENCE */}
            {secretKeys.length > 0 && (
              <div className="mt-4 p-3 bg-gradient-to-r from-[#0E1116] to-[#121A1E] border border-[#00F0FF]/25 font-mono text-center">
                <div className="text-[9px] text-[#00F0FF] font-black uppercase tracking-widest mb-2 flex items-center justify-center gap-1.5">
                  <motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1.5 }} className="w-1.5 h-1.5 rounded-full bg-[#00F0FF]" />
                  <span>{lang === 'th' ? 'ลำดับสร้างกุญแจแบบเรียลไทม์' : 'REAL-TIME KEY DISTILLATION BUILDER'}</span>
                </div>
                
                <div className="space-y-1 bg-[#050608] p-2 max-h-[120px] overflow-y-auto text-left text-[10px] space-y-1 px-2.5">
                  {secretKeys.map((_, idx) => {
                    const step = secretKeys.slice(0, idx + 1);
                    return (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.25 }}
                        className="flex items-center gap-2 border-b border-white/5 pb-1 last:border-b-0 font-mono"
                      >
                        <span className="text-[8px] text-slate-500 uppercase font-black">ROUND {idx + 1}:</span>
                        <span className="text-white tracking-widest font-extrabold">
                          {step.map((bit, bIdx) => (
                            <span 
                              key={bIdx} 
                              className={bIdx === step.length - 1 ? 'text-[#FF00E5] underline animate-pulse font-black' : 'text-[#00F0FF]'}
                            >
                              {bit}
                            </span>
                          ))}
                        </span>
                        {idx === secretKeys.length - 1 && (
                          <span className="ml-auto text-[7.5px] px-1 py-0.1 bg-[#FF00E5]/10 text-[#FF00E5] font-black animate-pulse uppercase border border-[#FF00E5]/20">
                            {lang === 'th' ? 'บิตพัลส์ล่าสุุด!' : 'NEW BIT!'}
                          </span>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-3">
            <button
              onClick={() => {
                if (secretKeys.length === 0) return;
                sound.playClick();
                onSaveKey(secretKeys.join(''));
              }}
              disabled={secretKeys.length === 0}
              className="w-full py-3 bg-[#00F0FF] hover:bg-[#00D7E6] disabled:opacity-30 disabled:hover:bg-[#00F0FF] text-[#0A0B0E] text-xs font-mono font-black uppercase tracking-widest rounded-none transition-all cursor-pointer"
            >
              💾 {lang === 'th' ? 'นำคีย์ไปใช้งานตัวถอดรหัส' : 'Bind Key for Message Decoder'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
