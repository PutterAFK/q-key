import React, { useState } from 'react';
import { EducationalAnimation } from '../EducationalAnimation';
import { Language } from '../../../context/LanguageContext';
import { Target, CheckCircle2, AlertTriangle, Play, RefreshCw, BarChart2 } from 'lucide-react';

interface QuantumBasisAnimationProps {
  language: Language;
}

export const QuantumBasisAnimation: React.FC<QuantumBasisAnimationProps> = ({ language }) => {
  const isTh = language === 'th';

  const [aliceBasis, setAliceBasis] = useState<'+' | '×'>('+');
  const [aliceBit, setAliceBit] = useState<0 | 1>(0);
  const [bobBasis, setBobBasis] = useState<'+' | '×'>('+');

  const [lastMeasurement, setLastMeasurement] = useState<{
    measuredBit: 0 | 1;
    matched: boolean;
    basesMatched: boolean;
    timestamp: number;
  } | null>(null);

  const [trialHistory, setTrialHistory] = useState<
    Array<{
      aliceBit: 0 | 1;
      aliceBasis: '+' | '×';
      bobBasis: '+' | '×';
      measuredBit: 0 | 1;
      basesMatched: boolean;
    }>
  >([]);

  // Determine state vector string
  const getStateVector = (basis: '+' | '×', bit: 0 | 1) => {
    if (basis === '+') {
      return bit === 0 ? '|0⟩ (0°)' : '|1⟩ (90°)';
    } else {
      return bit === 0 ? '|+⟩ (45°)' : '|-⟩ (135°)';
    }
  };

  const basesMatched = aliceBasis === bobBasis;

  const handleMeasure = () => {
    let measuredBit: 0 | 1;
    if (basesMatched) {
      measuredBit = aliceBit; // Deterministic projection
    } else {
      measuredBit = Math.random() < 0.5 ? 0 : 1; // 50/50 quantum collapse
    }

    const matched = measuredBit === aliceBit;
    const result = {
      aliceBit,
      aliceBasis,
      bobBasis,
      measuredBit,
      basesMatched,
    };

    setLastMeasurement({
      measuredBit,
      matched,
      basesMatched,
      timestamp: Date.now(),
    });

    setTrialHistory((prev) => [result, ...prev.slice(0, 19)]); // keep last 20 trials
  };

  const handleReset = () => {
    setAliceBasis('+');
    setAliceBit(0);
    setBobBasis('+');
    setLastMeasurement(null);
    setTrialHistory([]);
  };

  // Run 10 rapid measurements
  const handleRunBatch = () => {
    const newTrials: Array<{
      aliceBit: 0 | 1;
      aliceBasis: '+' | '×';
      bobBasis: '+' | '×';
      measuredBit: 0 | 1;
      basesMatched: boolean;
    }> = [];
    for (let i = 0; i < 10; i++) {
      const measuredBit: 0 | 1 = basesMatched ? aliceBit : Math.random() < 0.5 ? 0 : 1;
      newTrials.push({
        aliceBit,
        aliceBasis,
        bobBasis,
        measuredBit,
        basesMatched,
      });
    }
    setLastMeasurement({
      measuredBit: newTrials[0].measuredBit,
      matched: newTrials[0].measuredBit === aliceBit,
      basesMatched,
      timestamp: Date.now(),
    });
    setTrialHistory((prev) => [...newTrials, ...prev].slice(0, 20));
  };

  const totalTrials = trialHistory.length;
  const correctTrials = trialHistory.filter((t) => t.measuredBit === t.aliceBit).length;
  const empiricalAccuracy = totalTrials > 0 ? Math.round((correctTrials / totalTrials) * 100) : 0;

  return (
    <EducationalAnimation
      language={language}
      title={isTh ? 'ฐานการวัดควอนตัมและการยุบตัวของฟังก์ชันคลื่น' : 'Quantum Measurement Bases & Wavefunction Collapse'}
      subtitle={
        isTh
          ? 'เลือกฐานที่ Alice เตรียมและฐานที่ Bob ใช้ตรวจวัด สังเกตความแตกต่างระหว่างการวัดที่ฐานตรงกัน (แน่นอน 100%) กับฐานต่างกัน (สุ่ม 50/50)'
          : 'Choose Alice’s preparation basis and Bob’s measurement basis to observe deterministic projection vs 50/50 probabilistic collapse.'
      }
      conceptTag={isTh ? 'ฐานควอนตัม / กฎของบอร์น' : 'Quantum Bases / Born Rule'}
      onReset={handleReset}
      showPlaybackControls={false}
      whatHappened={{
        summary: isTh
          ? `Alice เตรียมสถานะ ${getStateVector(aliceBasis, aliceBit)} ในฐาน ${aliceBasis} และ Bob วัดด้วยฐาน ${bobBasis}. ${
              basesMatched
                ? 'ฐานตรงกันพอดี! เวกเตอร์สถานะตั้งฉากกับตัวตรวจวัด ทำให้ Bob ได้รับบิตตรงกับ Alice อย่างแน่นอน 100% (Deterministic)'
                : 'ฐานไม่ตรงกัน (มุมเอียง 45°)! สถานะควอนตัมตกอยู่ในซูเปอร์โพซิชันเทียบกับฐานใหม่ ทำให้เกิดการยุบตัวของฟังก์ชันคลื่นแบบสุ่ม 50/50 โดยไม่ขึ้นกับบิตเดิมของ Alice'
            }`
          : `Alice prepares state ${getStateVector(aliceBasis, aliceBit)} in basis '${aliceBasis}' and Bob measures using basis '${bobBasis}'. ${
              basesMatched
                ? 'Bases match! The projection is deterministic: Bob detects Alice’s bit with 100% probability and zero error.'
                : 'Bases are conjugate (45° offset)! The measurement projects into a superposition, causing irreversible 50/50 quantum collapse.'
            }`,
        formula: basesMatched
          ? `|\\langle \\psi_{\\text{Bob}} | \\psi_{\\text{Alice}} \\rangle|^2 = 1.00 \\quad (100\\% \\text{ ${isTh ? 'ตรงกันแน่นอน' : 'Deterministic'} })`
          : `|\\langle 0 | + \\rangle|^2 = |\\frac{1}{\\sqrt{2}}|^2 = 0.50 \\quad (50\\% / 50\\% \\text{ ${isTh ? 'สุ่มสมบูรณ์' : 'Random Collapse'} })`,
        points: [
          {
            title: isTh ? 'ความสัมพันธ์ของฐานคู่ควบ (Conjugate Bases)' : 'Conjugate Observable Incompatibility',
            detail: isTh
              ? 'ฐาน Rectilinear (+) และ Diagonal (×) เอียงทำมุมกัน 45° เมื่อวัดสถานะของฐานหนึ่งด้วยอีกฐานหนึ่ง ข้อมูลเดิมจะถูกลบล้างโดยสิ้นเชิงตามหลักความไม่แน่นอนของไฮเซนเบิร์ก'
              : 'Rectilinear (+) and Diagonal (×) bases are mutually unbiased bases (MUBs). Measuring an eigenstate of one basis in the other produces maximum entropy (50% uniform outcome).',
          },
          {
            title: isTh ? 'หัวใจความปลอดภัยของ BB84' : 'Core Security Mechanism of BB84',
            detail: isTh
              ? 'ผู้ดักฟัง (Eve) ไม่สามารถล่วงรู้ได้ล่วงหน้าว่า Alice ส่งด้วยฐานใด หาก Eve วัดด้วยฐานที่ผิด ฟังก์ชันคลื่นจะยุบตัวและสร้างข้อผิดพลาด (Error) ที่ Alice และ Bob ตรวจจับได้ทันที'
              : 'Eavesdroppers cannot anticipate the correct basis. Measuring in the wrong basis irreversibly disturbs the quantum state, creating detectable transmission errors (QBER).',
          },
        ],
      }}
    >
      <div className="space-y-6">
        {/* Alice and Bob Dual Stage Selectors */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Alice Preparation Box */}
          <div className="p-4 rounded-xl bg-[#0E1628] border border-blue-500/30 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono font-bold text-blue-300">
                {isTh ? 'ฝั่ง Alice: การเตรียมสถานะโฟตอน' : 'Alice: State Preparation'}
              </span>
              <span className="text-[11px] font-mono text-cyan-400">
                {getStateVector(aliceBasis, aliceBit)}
              </span>
            </div>

            {/* Basis Choice */}
            <div className="space-y-1">
              <label className="text-[11px] text-slate-400">{isTh ? 'เลือกฐาน (Basis):' : 'Select Basis:'}</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setAliceBasis('+')}
                  className={`py-2 rounded-lg font-mono text-xs font-semibold border transition-all ${
                    aliceBasis === '+'
                      ? 'bg-blue-950/70 border-blue-400 text-blue-200 shadow-[0_0_8px_rgba(59,130,246,0.25)]'
                      : 'bg-[#0B101E] border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  + Rectilinear (0° / 90°)
                </button>
                <button
                  onClick={() => setAliceBasis('×')}
                  className={`py-2 rounded-lg font-mono text-xs font-semibold border transition-all ${
                    aliceBasis === '×'
                      ? 'bg-purple-950/70 border-purple-400 text-purple-200 shadow-[0_0_8px_rgba(168,85,247,0.25)]'
                      : 'bg-[#0B101E] border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  × Diagonal (45° / 135°)
                </button>
              </div>
            </div>

            {/* Bit Choice */}
            <div className="space-y-1">
              <label className="text-[11px] text-slate-400">{isTh ? 'เลือกบิต (Bit):' : 'Select Bit Value:'}</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setAliceBit(0)}
                  className={`py-2 rounded-lg font-mono text-xs font-bold border transition-all ${
                    aliceBit === 0
                      ? 'bg-cyan-950/70 border-cyan-400 text-cyan-200'
                      : 'bg-[#0B101E] border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  Bit 0 ({aliceBasis === '+' ? '0° |H⟩' : '45° |+⟩'})
                </button>
                <button
                  onClick={() => setAliceBit(1)}
                  className={`py-2 rounded-lg font-mono text-xs font-bold border transition-all ${
                    aliceBit === 1
                      ? 'bg-cyan-950/70 border-cyan-400 text-cyan-200'
                      : 'bg-[#0B101E] border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  Bit 1 ({aliceBasis === '+' ? '90° |V⟩' : '135° |-⟩'})
                </button>
              </div>
            </div>
          </div>

          {/* Bob Measurement Box */}
          <div className="p-4 rounded-xl bg-[#0E1628] border border-cyan-500/30 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono font-bold text-cyan-300">
                {isTh ? 'ฝั่ง Bob: การตรวจวัดโฟตอน' : 'Bob: Measurement Station'}
              </span>
              <span className={`text-[11px] font-mono px-2 py-0.5 rounded ${
                basesMatched ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/40' : 'bg-amber-950/80 text-amber-300 border border-amber-500/40'
              }`}>
                {basesMatched
                  ? (isTh ? '✓ ฐานตรงกัน' : '✓ Bases Match')
                  : (isTh ? '⚠ ฐานไม่ตรงกัน' : '⚠ Bases Differ')}
              </span>
            </div>

            {/* Bob Basis Choice */}
            <div className="space-y-1">
              <label className="text-[11px] text-slate-400">{isTh ? 'เลือกฐานตรวจวัดของ Bob:' : 'Select Bob\'s Detector Basis:'}</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setBobBasis('+')}
                  className={`py-2 rounded-lg font-mono text-xs font-semibold border transition-all ${
                    bobBasis === '+'
                      ? 'bg-blue-950/70 border-blue-400 text-blue-200 shadow-[0_0_8px_rgba(59,130,246,0.25)]'
                      : 'bg-[#0B101E] border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  + Rectilinear
                </button>
                <button
                  onClick={() => setBobBasis('×')}
                  className={`py-2 rounded-lg font-mono text-xs font-semibold border transition-all ${
                    bobBasis === '×'
                      ? 'bg-purple-950/70 border-purple-400 text-purple-200 shadow-[0_0_8px_rgba(168,85,247,0.25)]'
                      : 'bg-[#0B101E] border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  × Diagonal
                </button>
              </div>
            </div>

            {/* Theoretical Outcome Callout */}
            <div className="p-2.5 rounded-lg bg-[#070D1B] border border-slate-800/80 text-[11px] space-y-1 font-mono">
              <div className="text-slate-400">{isTh ? 'ทฤษฎีความน่าจะเป็น (Born Rule):' : 'Theoretical Probability:'}</div>
              {basesMatched ? (
                <div className="text-emerald-400 font-semibold">
                  P(Bit {aliceBit}) = 100% | P(Bit {aliceBit === 0 ? 1 : 0}) = 0%
                </div>
              ) : (
                <div className="text-amber-400 font-semibold">
                  P(Bit 0) = 50% | P(Bit 1) = 50% (Quantum Superposition Collapse)
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Action Trigger Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-[#091224] border border-cyan-500/20">
          <div className="flex items-center gap-2">
            <button
              onClick={handleMeasure}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-slate-950 font-bold text-xs flex items-center gap-2 transition-all shadow-[0_0_12px_rgba(0,229,255,0.3)]"
            >
              <Target className="w-4 h-4" />
              <span>{isTh ? 'ยิงและวัดโฟตอน (Measure 1 Photon)' : 'Emit & Measure 1 Photon'}</span>
            </button>
            <button
              onClick={handleRunBatch}
              className="px-3.5 py-2 rounded-lg bg-[#111A2E] hover:bg-slate-800 text-cyan-300 border border-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <Play className="w-3.5 h-3.5 text-cyan-400" />
              <span>{isTh ? 'วัดต่อเนื่อง 10 ครั้ง' : 'Run 10 Trials'}</span>
            </button>
          </div>

          {lastMeasurement && (
            <div className="flex items-center gap-3 text-xs font-mono">
              <span className="text-slate-400">{isTh ? 'ผลวัดล่าสุด:' : 'Latest Result:'}</span>
              <span className="font-extrabold text-base text-white bg-slate-900 px-2.5 py-0.5 rounded border border-cyan-500/40">
                Bit {lastMeasurement.measuredBit}
              </span>
              <span className={lastMeasurement.matched ? 'text-emerald-400 font-semibold' : 'text-rose-400 font-semibold'}>
                {lastMeasurement.matched
                  ? (isTh ? '✓ บิตตรงกับ Alice' : '✓ Match with Alice')
                  : (isTh ? '✗ บิตสลับ (Error)' : '✗ Bit Error')}
              </span>
            </div>
          )}
        </div>

        {/* Trial Statistics & History */}
        {totalTrials > 0 && (
          <div className="p-4 rounded-xl bg-[#080E1E] border border-slate-800 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-slate-300 flex items-center gap-1.5 font-semibold">
                <BarChart2 className="w-3.5 h-3.5 text-cyan-400" />
                <span>{isTh ? 'สถิติการทดลองจริง (Empirical History - 20 ครั้งล่าสุด)' : 'Empirical Statistics (Last 20 Trials)'}</span>
              </span>
              <span className="text-cyan-300 font-bold">
                {correctTrials}/{totalTrials} {isTh ? 'ตรงกัน' : 'Matches'} ({empiricalAccuracy}%)
              </span>
            </div>

            {/* Visual bits strip */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {trialHistory.map((t, idx) => {
                const matched = t.measuredBit === t.aliceBit;
                return (
                  <div
                    key={idx}
                    className={`px-2 py-1 rounded text-[11px] font-mono border flex items-center gap-1 ${
                      matched
                        ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                        : 'bg-rose-950/60 border-rose-500/40 text-rose-300'
                    }`}
                    title={`Alice: ${t.aliceBit} (${t.aliceBasis}) → Bob: ${t.measuredBit} (${t.bobBasis})`}
                  >
                    <span>{t.measuredBit}</span>
                    <span className="text-[9px] text-slate-400">({t.bobBasis})</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </EducationalAnimation>
  );
};
