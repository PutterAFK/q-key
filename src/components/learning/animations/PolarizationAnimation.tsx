import React, { useState } from 'react';
import { EducationalAnimation } from '../EducationalAnimation';
import { Language } from '../../../context/LanguageContext';
import { Compass, RotateCw, Filter, Sparkles } from 'lucide-react';

interface PolarizationAnimationProps {
  language: Language;
}

type PolarizationStateKey = 'H' | 'V' | 'D' | 'A';

interface StateDef {
  key: PolarizationStateKey;
  angleDeg: number;
  label: string;
  basis: '+' | '×';
  bit: 0 | 1;
  ket: string;
}

const STATES: StateDef[] = [
  { key: 'H', angleDeg: 0, label: 'Horizontal (0°)', basis: '+', bit: 0, ket: '|H⟩ = |0⟩' },
  { key: 'V', angleDeg: 90, label: 'Vertical (90°)', basis: '+', bit: 1, ket: '|V⟩ = |1⟩' },
  { key: 'D', angleDeg: 45, label: 'Diagonal (+45°)', basis: '×', bit: 0, ket: '|D⟩ = |+⟩' },
  { key: 'A', angleDeg: 135, label: 'Anti-diagonal (135°)', basis: '×', bit: 1, ket: '|A⟩ = |-⟩' },
];

export const PolarizationAnimation: React.FC<PolarizationAnimationProps> = ({ language }) => {
  const isTh = language === 'th';

  const [selectedState, setSelectedState] = useState<StateDef>(STATES[0]);
  const [filterAngle, setFilterAngle] = useState<number>(0); // 0 to 180 degrees

  // Angle difference between photon polarization and polarizer filter
  const deltaDeg = Math.abs(selectedState.angleDeg - filterAngle);
  const deltaRad = (deltaDeg * Math.PI) / 180;
  // Malus's Law: Transmission intensity / probability = cos^2(delta)
  const transmissionProb = Math.cos(deltaRad) * Math.cos(deltaRad);
  const transmissionPct = Math.round(transmissionProb * 100);

  const handleReset = () => {
    setSelectedState(STATES[0]);
    setFilterAngle(0);
  };

  // Coordinates for the 2D SVG circle (center = 120, 120, radius = 80)
  const cx = 120;
  const cy = 120;
  const r = 80;

  // Photon vector
  const radPhoton = (selectedState.angleDeg * Math.PI) / 180;
  const px = cx + r * Math.cos(radPhoton);
  const py = cy - r * Math.sin(radPhoton);
  const pxOpp = cx - r * Math.cos(radPhoton);
  const pyOpp = cy + r * Math.sin(radPhoton);

  // Filter axis line
  const radFilter = (filterAngle * Math.PI) / 180;
  const fx1 = cx + (r + 15) * Math.cos(radFilter);
  const fy1 = cy - (r + 15) * Math.sin(radFilter);
  const fx2 = cx - (r + 15) * Math.cos(radFilter);
  const fy2 = cy + (r + 15) * Math.sin(radFilter);

  return (
    <EducationalAnimation
      language={language}
      title={isTh ? 'โพลาไรเซชันเชิงเส้นและกฎของมาลุส (Linear Polarization & Malus\'s Law)' : 'Linear Polarization & Malus\'s Law'}
      subtitle={
        isTh
          ? 'เลือกสถานะโพลาไรเซชันของโฟตอน ปรับหมุนแกนแผ่นกรองโพลาไรเซอร์ และสังเกตโอกาสที่โฟตอนจะทะลุผ่าน'
          : 'Select an input photon state, rotate the polarizer filter axis, and observe transmission probability under Malus’s Law.'
      }
      conceptTag={isTh ? 'ทัศนศาสตร์ควอนตัม / กฎของมาลุส' : 'Quantum Optics / Malus’s Law'}
      onReset={handleReset}
      showPlaybackControls={false}
      whatHappened={{
        summary: isTh
          ? `โฟตอนเตรียมตัวในสถานะ ${selectedState.label} (${selectedState.ket}) ผ่านแผ่นกรองโพลาไรเซอร์ที่ตั้งมุม ${filterAngle}° ผลต่างของมุมคือ Δθ = ${deltaDeg}° ทำให้ความน่าจะเป็นในการผ่านแผ่นกรองตามกฎของมาลุส P = cos²(Δθ) มีค่าเท่ากับ ${transmissionPct}%`
          : `Photon is prepared in state ${selectedState.label} (${selectedState.ket}) incident on a polarizer oriented at ${filterAngle}°. The angular mismatch Δθ = ${deltaDeg}° yields a transmission probability P = cos²(Δθ) = ${transmissionPct}%.`,
        formula: `P(\\text{Transmission}) = \\cos^2(\\theta_{\\text{filter}} - \\theta_{\\text{photon}}) = \\cos^2(${deltaDeg}^\\circ) = ${(transmissionProb).toFixed(3)} \\; (${transmissionPct}\\%)`,
        points: [
          {
            title: isTh ? 'มุมตรงกันพอดี (0°): แน่นอน 100%' : 'Exact Match (Δθ = 0°): 100%',
            detail: isTh
              ? 'เมื่อมุมของแผ่นกรองตรงกับระนาบของโฟตอน โฟตอนจะผ่านได้อย่างแน่นอน 100% โดยไม่สูญเสียพลังงาน'
              : 'When the measurement axis aligns with the photon vector, the photon transmits with probability 1.0 (deterministic outcome).',
          },
          {
            title: isTh ? 'มุม 45°: สุ่มควอนตัม 50/50' : 'Orthogonal / 45° Shift: 50% Randomness',
            detail: isTh
              ? 'หากมุมเอียง 45° โอกาสผ่านจะเป็น cos²(45°) = (1/√2)² = 50% ซึ่งเป็นรากฐานของการวัดฐานไม่ตรงกันใน BB84'
              : 'At a 45° offset, cos²(45°) = 0.5 (50%), yielding true quantum randomness when bases are mismatched.',
          },
        ],
      }}
    >
      <div className="space-y-6">
        {/* State Selection Buttons */}
        <div className="space-y-2">
          <div className="text-xs text-slate-400 font-mono">
            {isTh ? '1. เลือกสถานะโฟตอนที่ Alice ส่ง:' : '1. Select Alice\'s Prepared Photon State:'}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {STATES.map((st) => {
              const isSelected = selectedState.key === st.key;
              return (
                <button
                  key={st.key}
                  onClick={() => setSelectedState(st)}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    isSelected
                      ? 'bg-gradient-to-b from-cyan-950/70 to-blue-950/70 border-cyan-400 shadow-[0_0_12px_rgba(0,229,255,0.2)]'
                      : 'bg-[#0E1628] border-slate-800 hover:border-slate-700 text-slate-400'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono mb-1">
                    <span className="text-slate-400">{st.basis === '+' ? 'ฐาน Rectilinear (+)' : 'ฐาน Diagonal (×)'}</span>
                    <span className="font-bold text-cyan-300">บิต {st.bit}</span>
                  </div>
                  <div className="text-sm font-bold font-mono text-white">{st.ket}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{st.angleDeg}°</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Zone Visualization Stage: Left Vector Diagram, Right Sliders & Probability Meter */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center p-4 rounded-xl bg-[#070D1B] border border-slate-800">
          
          {/* Vector Polar Plot (5 cols) */}
          <div className="md:col-span-5 flex flex-col items-center justify-center">
            <svg
              viewBox="0 0 240 240"
              className="w-56 h-56 select-none drop-shadow-md"
            >
              {/* Polar Grid circles */}
              <circle cx={cx} cy={cy} r={r} fill="#091224" stroke="#1E293B" strokeWidth="1.5" />
              <circle cx={cx} cy={cy} r={r * 0.5} fill="none" stroke="#1E293B" strokeWidth="1" strokeDasharray="3 3" />

              {/* Axes */}
              <line x1="20" y1={cy} x2="220" y2={cy} stroke="#334155" strokeWidth="1" />
              <line x1={cx} y1="20" x2={cx} y2="220" stroke="#334155" strokeWidth="1" />

              {/* Axis Degree Labels */}
              <text x="225" y={cy + 4} fill="#64748B" fontSize="10" fontFamily="monospace">0°</text>
              <text x={cx - 8} y="15" fill="#64748B" fontSize="10" fontFamily="monospace">90°</text>
              <text x="5" y={cy + 4} fill="#64748B" fontSize="10" fontFamily="monospace">180°</text>
              <text x={cx - 10} y="235" fill="#64748B" fontSize="10" fontFamily="monospace">270°</text>

              {/* Polarizer Filter Axis Line (Purple) */}
              <line
                x1={fx1}
                y1={fy1}
                x2={fx2}
                y2={fy2}
                stroke="#A855F7"
                strokeWidth="3.5"
                strokeLinecap="round"
                className="drop-shadow-[0_0_6px_#A855F7]"
              />

              {/* Photon Polarization Vector (Cyan) */}
              <line
                x1={pxOpp}
                y1={pyOpp}
                x2={px}
                y2={py}
                stroke="#00E5FF"
                strokeWidth="3"
                strokeLinecap="round"
                className="drop-shadow-[0_0_8px_#00E5FF]"
              />

              {/* Center point */}
              <circle cx={cx} cy={cy} r="4" fill="#FFFFFF" />
            </svg>

            {/* Legend */}
            <div className="flex items-center gap-4 text-[11px] font-mono mt-2">
              <span className="flex items-center gap-1.5 text-cyan-300">
                <span className="w-2.5 h-1 bg-cyan-400 rounded-full" />
                <span>Photon: {selectedState.angleDeg}°</span>
              </span>
              <span className="flex items-center gap-1.5 text-purple-300">
                <span className="w-2.5 h-1 bg-purple-400 rounded-full" />
                <span>Filter: {filterAngle}°</span>
              </span>
            </div>
          </div>

          {/* Controls & Metrics (7 cols) */}
          <div className="md:col-span-7 space-y-4">
            
            {/* Filter Angle Slider */}
            <div className="space-y-2 p-3.5 rounded-lg bg-[#0E1628] border border-slate-800">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-purple-300 flex items-center gap-1.5 font-semibold">
                  <Filter className="w-3.5 h-3.5 text-purple-400" />
                  <span>{isTh ? '2. ปรับมุมแผ่นกรองโพลาไรเซอร์ (Filter Axis)' : '2. Rotate Polarizer Filter Axis'}</span>
                </span>
                <span className="font-mono text-white font-bold text-sm">{filterAngle}°</span>
              </div>

              <input
                type="range"
                min="0"
                max="180"
                step="5"
                value={filterAngle}
                onChange={(e) => setFilterAngle(Number(e.target.value))}
                className="w-full accent-purple-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
              />

              <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                <span>0° (H)</span>
                <span>45° (D)</span>
                <span>90° (V)</span>
                <span>135° (A)</span>
                <span>180° (H)</span>
              </div>
            </div>

            {/* Quick Angle Presets */}
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-400 text-[11px]">{isTh ? 'มุมเร็ว:' : 'Quick angles:'}</span>
              {[0, 45, 90, 135].map((deg) => (
                <button
                  key={deg}
                  onClick={() => setFilterAngle(deg)}
                  className={`px-2 py-0.5 rounded text-xs font-mono border transition-colors ${
                    filterAngle === deg
                      ? 'bg-purple-900/60 border-purple-400 text-purple-200'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {deg}°
                </button>
              ))}
            </div>

            {/* Malus Transmission Gauge */}
            <div className="p-4 rounded-xl bg-[#091224] border border-cyan-500/30 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-slate-300 font-semibold">
                  {isTh ? 'โอกาสทะลุผ่าน (Transmission Probability)' : 'Transmission Probability (Malus\'s Law)'}
                </span>
                <span className="font-mono text-xl font-extrabold text-cyan-300 tabular-nums">
                  {transmissionPct}%
                </span>
              </div>

              {/* Progress meter bar */}
              <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden relative">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400 transition-all duration-150"
                  style={{ width: `${transmissionPct}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>Δθ = |{selectedState.angleDeg}° - {filterAngle}°| = {deltaDeg}°</span>
                <span className={transmissionPct > 50 ? 'text-emerald-400' : transmissionPct === 0 ? 'text-rose-400' : 'text-amber-400'}>
                  {transmissionPct === 100
                    ? (isTh ? 'ทะลุผ่านแน่นอน (Deterministic)' : 'Deterministic Pass')
                    : transmissionPct === 0
                    ? (isTh ? 'ถูกดูดกลืน 100% (Absorbed)' : 'Fully Absorbed')
                    : (isTh ? 'ผลลัพธ์สุ่มความน่าจะเป็น' : 'Probabilistic Collapse')}
                </span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </EducationalAnimation>
  );
};
