import React, { useState } from 'react';
import { EducationalAnimation } from '../EducationalAnimation';
import { Language } from '../../../context/LanguageContext';
import { Sliders, Target, CheckCircle2, RefreshCw } from 'lucide-react';

interface QubitSuperpositionAnimationProps {
  language: Language;
}

export const QubitSuperpositionAnimation: React.FC<QubitSuperpositionAnimationProps> = ({ language }) => {
  const isTh = language === 'th';

  const [thetaDeg, setThetaDeg] = useState<number>(90); // 90 deg = equal superposition |+>
  const [collapsedState, setCollapsedState] = useState<0 | 1 | null>(null);

  const thetaRad = (thetaDeg * Math.PI) / 180;
  const alpha = Math.cos(thetaRad / 2);
  const beta = Math.sin(thetaRad / 2);

  const prob0 = alpha * alpha;
  const prob1 = beta * beta;

  const handleMeasure = () => {
    const outcome = Math.random() < prob0 ? 0 : 1;
    setCollapsedState(outcome);
  };

  const handleReset = () => {
    setThetaDeg(90);
    setCollapsedState(null);
  };

  // Coordinates on 2D state circle (cx=120, cy=120, r=80)
  const cx = 120;
  const cy = 120;
  const r = 80;

  // In standard representation, vector angle from vertical:
  // |0> is at top (0 deg), |1> is at bottom or right
  // We place |0> at top (0 deg), |1> at right (90 deg in 2D quadrant)
  const vecX = cx + r * beta;
  const vecY = cy - r * alpha;

  return (
    <EducationalAnimation
      language={language}
      title={isTh ? 'คิวบิตและสถานะซูเปอร์โพซิชัน (Qubit State & Superposition)' : 'Qubit Superposition & Quantum Measurement (Born Rule)'}
      subtitle={
        isTh
          ? 'ปรับมุมเวกเตอร์สถานะในฮิลเบิร์ตสเปซ สังเกตแอมพลิจูดความน่าจะเป็น α และ β และทดลองวัดการยุบตัวของคิวบิต'
          : 'Tune the state vector angle θ in Hilbert space, observe probability amplitudes α and β, and trigger quantum measurement collapse.'
      }
      conceptTag={isTh ? 'กลศาสตร์ควอนตัม / กฎของบอร์น' : 'Quantum Mechanics / Born Rule'}
      onReset={handleReset}
      showPlaybackControls={false}
      whatHappened={{
        summary: isTh
          ? `คิวบิตอยู่ในสถานะ |ψ⟩ = ${(alpha).toFixed(3)}|0⟩ + ${(beta).toFixed(3)}|1⟩ โดยมีโอกาสตรวจพบสถานะ |0⟩ เท่ากับ ${(prob0 * 100).toFixed(1)}% และสถานะ |1⟩ เท่ากับ ${(prob1 * 100).toFixed(1)}% ${
              collapsedState !== null
                ? `เมื่อทำการวัด ฟังก์ชันคลื่นได้ยุบตัวลงสู่สถานะ |${collapsedState}⟩ อย่างถาวร!`
                : 'ก่อนการวัด คิวบิตมีสถานะทั้งสองพร้อมกันตามหลักกลศาสตร์ควอนตัม'
            }`
          : `Qubit state vector evaluates to |ψ⟩ = ${(alpha).toFixed(3)}|0⟩ + ${(beta).toFixed(3)}|1⟩, corresponding to Born probabilities P(0) = ${(prob0 * 100).toFixed(1)}% and P(1) = ${(prob1 * 100).toFixed(1)}%. ${
              collapsedState !== null
                ? `Upon measurement, the state irreversibly collapsed into |${collapsedState}⟩!`
                : 'Prior to measurement, the qubit exists in a genuine coherent linear superposition.'
            }`,
        formula: `|\\psi\\rangle = \\cos(\\theta/2)|0\\rangle + \\sin(\\theta/2)|1\\rangle, \\quad P(0) = |\\alpha|^2 = ${(prob0).toFixed(2)}, \\; P(1) = |\\beta|^2 = ${(prob1).toFixed(2)}`,
        points: [
          {
            title: isTh ? 'ความแตกต่างจากความน่าจะเป็นคลาสสิก' : 'Superposition vs Classical Coin Flip',
            detail: isTh
              ? 'เหรียญคลาสสิกที่หมุนอยู่บนโต๊ะมีสถานะหัวหรือก้อยที่แท้จริงอยู่แล้วแต่เรายังไม่รู้ แต่คิวบิตไม่ได้เลือกสถานะใดสถานะหนึ่งล่วงหน้า มันดำรงอยู่ทั้งสองสถานะอย่างแท้จริงจนกระทั่งถูกวัด'
              : 'A flipped classical coin already has a definite face that is simply unknown. A qubit in superposition genuinely possesses no definite outcome until projective measurement forces collapse.',
          },
          {
            title: isTh ? 'ความสำคัญต่อ BB84' : 'Direct Link to BB84 States',
            detail: isTh
              ? 'สถานะ |+⟩ (θ = 90°) คือซูเปอร์โพซิชันที่แอมพลิจูดเท่ากันของ |0⟩ และ |1⟩ เมื่อ Bob วัดสถานะนี้ด้วยฐาน Rectilinear (+) จะได้ผลลัพธ์เป็น 0 หรือ 1 อย่างละ 50% เสมอ'
              : 'State |+⟩ (θ = 90°) is an equal-weight superposition. Measuring |+⟩ in the rectilinear basis yields pure 50/50 indeterminism.',
          },
        ],
      }}
    >
      <div className="space-y-6">
        {/* Presets Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-slate-800">
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-slate-400 mr-1">{isTh ? 'สถานะควอนตัมสำคัญ:' : 'Standard States:'}</span>
            <button
              onClick={() => { setThetaDeg(0); setCollapsedState(null); }}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-medium border transition-colors ${
                thetaDeg === 0 ? 'bg-cyan-950/70 border-cyan-400 text-cyan-200' : 'bg-[#111A2E] border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              |0⟩ Pure (θ = 0°)
            </button>
            <button
              onClick={() => { setThetaDeg(90); setCollapsedState(null); }}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-medium border transition-colors ${
                thetaDeg === 90 ? 'bg-purple-950/70 border-purple-400 text-purple-200' : 'bg-[#111A2E] border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              |+⟩ Equal (θ = 90°)
            </button>
            <button
              onClick={() => { setThetaDeg(180); setCollapsedState(null); }}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-medium border transition-colors ${
                thetaDeg === 180 ? 'bg-cyan-950/70 border-cyan-400 text-cyan-200' : 'bg-[#111A2E] border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              |1⟩ Pure (θ = 180°)
            </button>
          </div>

          <button
            onClick={handleMeasure}
            className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-400 hover:to-sky-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow-[0_0_10px_rgba(0,229,255,0.25)]"
          >
            <Target className="w-3.5 h-3.5" />
            <span>{isTh ? 'วัดการยุบตัว (Measure Qubit)' : 'Measure Qubit'}</span>
          </button>
        </div>

        {/* 2-Zone Visualization Split */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center p-4 rounded-xl bg-[#070D1B] border border-slate-800">
          
          {/* Hilbert Space Vector Dial (5 cols) */}
          <div className="md:col-span-5 flex flex-col items-center justify-center">
            <svg viewBox="0 0 240 240" className="w-56 h-56 select-none">
              {/* Unit circle quadrant in Hilbert space */}
              <circle cx={cx} cy={cy} r={r} fill="#091224" stroke="#1E293B" strokeWidth="1.5" />
              <line x1={cx} y1="20" x2={cx} y2="220" stroke="#334155" strokeWidth="1" />
              <line x1="20" y1={cy} x2="220" y2={cy} stroke="#334155" strokeWidth="1" />

              {/* State labels on axes */}
              <text x={cx - 10} y="32" fill="#38BDF8" fontSize="12" fontFamily="monospace" fontWeight="bold">|0⟩</text>
              <text x="210" y={cy + 4} fill="#A855F7" fontSize="12" fontFamily="monospace" fontWeight="bold">|1⟩</text>

              {/* State Vector Line */}
              <line
                x1={cx}
                y1={cy}
                x2={vecX}
                y2={vecY}
                stroke="#00E5FF"
                strokeWidth="3.5"
                strokeLinecap="round"
                className="drop-shadow-[0_0_8px_#00E5FF]"
              />

              {/* Center point */}
              <circle cx={cx} cy={cy} r="4" fill="#FFFFFF" />

              {/* Vector tip */}
              <circle cx={vecX} cy={vecY} r="5" fill="#00E5FF" />
            </svg>

            <div className="text-[11px] font-mono text-cyan-300 mt-2">
              |ψ⟩ = {(alpha).toFixed(2)}|0⟩ + {(beta).toFixed(2)}|1⟩
            </div>
          </div>

          {/* Controls & Born Rule Probabilities (7 cols) */}
          <div className="md:col-span-7 space-y-4">
            
            {/* Angle Slider */}
            <div className="space-y-2 p-3.5 rounded-lg bg-[#0E1628] border border-slate-800">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-slate-300 font-semibold">
                  {isTh ? 'ปรับมุมเวกเตอร์ (Superposition Angle θ):' : 'Angle Parameter (θ):'}
                </span>
                <span className="font-mono text-white font-bold text-sm">θ = {thetaDeg}°</span>
              </div>

              <input
                type="range"
                min="0"
                max="180"
                step="2"
                value={thetaDeg}
                onChange={(e) => {
                  setThetaDeg(Number(e.target.value));
                  setCollapsedState(null);
                }}
                className="w-full accent-cyan-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
              />

              <div className="flex justify-between text-[10px] font-mono text-slate-500">
                <span>0° (|0⟩)</span>
                <span>90° (|+⟩ Superposition)</span>
                <span>180° (|1⟩)</span>
              </div>
            </div>

            {/* Born Rule Probability Meters */}
            <div className="space-y-2 p-4 rounded-xl bg-[#091224] border border-cyan-500/20">
              <div className="text-xs font-mono font-semibold text-slate-300 mb-2">
                {isTh ? 'ความน่าจะเป็นตามกฎของบอร์น (Born Probabilities):' : 'Born Rule Measurement Probabilities:'}
              </div>

              {/* P(0) */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-cyan-300 font-bold">P(|0⟩) = |α|² = cos²(θ/2)</span>
                  <span className="text-white font-extrabold">{Math.round(prob0 * 100)}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-cyan-400 transition-all duration-150"
                    style={{ width: `${prob0 * 100}%` }}
                  />
                </div>
              </div>

              {/* P(1) */}
              <div className="space-y-1 pt-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-purple-300 font-bold">P(|1⟩) = |β|² = sin²(θ/2)</span>
                  <span className="text-white font-extrabold">{Math.round(prob1 * 100)}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-purple-400 transition-all duration-150"
                    style={{ width: `${prob1 * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Measurement Collapse Callout */}
            {collapsedState !== null && (
              <div className="p-3 rounded-lg bg-emerald-950/60 border border-emerald-500/40 text-xs text-emerald-200 flex items-center justify-between font-mono">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>
                    {isTh ? `การวัดเสร็จสิ้น: ยุบตัวลงสู่ |${collapsedState}⟩` : `Measurement Collapse: |${collapsedState}⟩`}
                  </span>
                </span>
                <span className="text-[11px] text-emerald-300 font-bold">
                  Bit {collapsedState}
                </span>
              </div>
            )}

          </div>

        </div>
      </div>
    </EducationalAnimation>
  );
};
