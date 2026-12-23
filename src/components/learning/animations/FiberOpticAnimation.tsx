import React, { useState } from 'react';
import { EducationalAnimation } from '../EducationalAnimation';
import { Language } from '../../../context/LanguageContext';
import { Radio, Sliders, CheckCircle2, AlertTriangle, Zap } from 'lucide-react';

interface FiberOpticAnimationProps {
  language: Language;
}

export const FiberOpticAnimation: React.FC<FiberOpticAnimationProps> = ({ language }) => {
  const isTh = language === 'th';

  const n1 = 1.48; // Core index
  const n2 = 1.45; // Cladding index
  const criticalAngleDeg = (Math.asin(n2 / n1) * 180) / Math.PI; // ~78.44 deg

  // Incident angle at the core-cladding interface
  const [incidentAngleDeg, setIncidentAngleDeg] = useState<number>(82);

  const isTir = incidentAngleDeg >= criticalAngleDeg;

  const handleReset = () => {
    setIncidentAngleDeg(82);
  };

  // Generate zigzag beam coordinates across fiber
  // Fiber width = 600, height = 160
  // Core: y = 45 to 115 (thickness 70)
  // Cladding: 0..45 and 115..160
  const coreTop = 45;
  const coreBottom = 115;
  const coreHeight = coreBottom - coreTop;

  // calculate horizontal step per bounce based on angle
  // angle with normal: tan(theta) = dx / dy
  const rad = (incidentAngleDeg * Math.PI) / 180;
  const dx = coreHeight * Math.tan(rad);

  const points: { x: number; y: number }[] = [{ x: 20, y: 80 }];
  let curX = 20;
  let curY = 80;
  let movingUp = true;

  // First hit to top wall
  curX += (dx / 2);
  curY = coreTop;
  points.push({ x: curX, y: curY });

  if (isTir) {
    // Zigzag continues through the fiber
    while (curX < 580) {
      curX += dx;
      curY = movingUp ? coreBottom : coreTop;
      movingUp = !movingUp;
      points.push({ x: Math.min(580, curX), y: curY });
    }
  } else {
    // Light refracts and leaks out of the core into cladding!
    points.push({ x: curX + 40, y: 10 }); // leaked into upper cladding
  }

  const rayPathD = points.reduce((acc, pt, i) => (i === 0 ? `M ${pt.x} ${pt.y}` : `${acc} L ${pt.x} ${pt.y}`), '');

  return (
    <EducationalAnimation
      language={language}
      title={isTh ? 'การสะท้อนกลับหมดในเส้นใยแก้วนำแสง (Total Internal Reflection in Optical Fiber)' : 'Total Internal Reflection (TIR) in Optical Fibers'}
      subtitle={
        isTh
          ? 'ปรับมุมตกกระทบของลำแสงที่รอยต่อแกนแก้ว (Core) กับเปลือกหุ้ม (Cladding) เพื่อสังเกตเงื่อนไขมุมวิกฤต (Critical Angle) ในการกักเก็บโฟตอน'
          : 'Vary the ray incident angle at the Core-Cladding interface to inspect the critical angle threshold for trapping quantum light.'
      }
      conceptTag={isTh ? 'ทัศนศาสตร์ / การสะท้อนกลับหมด' : 'Optics / Snell\'s Law & TIR'}
      onReset={handleReset}
      showPlaybackControls={false}
      whatHappened={{
        summary: isTh
          ? `ลำแสงเลเซอร์โฟตอนความยาวคลื่น 1550 nm เคลื่อนที่ในแกนแก้ว Core (n₁ = ${n1}) ชนผิวสัมผัส Cladding (n₂ = ${n2}) ที่มุมตกกระทบ θ = ${incidentAngleDeg}° เมื่อเทียบกับมุมวิกฤต θ_c = ${criticalAngleDeg.toFixed(1)}°: ${
              isTir
                ? 'มุมตกกระทบโตกว่ามุมวิกฤต (θ ≥ θ_c) เกิดการสะท้อนกลับหมด 100% ทำให้โฟตอนเดินทางไปตามเส้นใยแก้วได้ไกลหลายสิบกิโลเมตรโดยแทบไม่สูญเสียพลังงาน'
                : 'มุมตกกระทบน้อยกว่ามุมวิกฤต (θ < θ_c)! แสงหักเหทะลุออกไปยัง Cladding ทำให้สัญญาณสูญหาย (Packet Loss)'
            }`
          : `A 1550 nm single photon propagates inside the high-index Core (n₁ = ${n1}) striking the Cladding boundary (n₂ = ${n2}) at incident angle θ = ${incidentAngleDeg}°. Since θ_c = ${criticalAngleDeg.toFixed(1)}°: ${
              isTir
                ? 'θ ≥ θ_c: Total Internal Reflection traps 100% of optical energy within the core without radiative leakage.'
                : 'θ < θ_c: Light refracts out into the cladding, destroying the quantum signal.'
            }`,
        formula: `\\sin \\theta_c = \\frac{n_2}{n_1} = \\frac{${n2}}{${n1}} = ${(n2 / n1).toFixed(3)} \\implies \\theta_c = ${criticalAngleDeg.toFixed(2)}^\\circ`,
        points: [
          {
            title: isTh ? 'ความสำคัญต่อการส่งสัญญาณควอนตัม BB84' : 'Fiber Optics in Quantum Key Distribution',
            detail: isTh
              ? 'ระบบ BB84 ส่งโฟตอนเดี่ยวผ่านสาย Single-Mode Fiber (SMF-28) มาตรฐานที่มีการสูญเสียต่ำสุดเพียง ~0.2 dB/km ในย่าน 1550 nm ทำให้เชื่อมต่อ Alice และ Bob ได้ไกลกว่า 100 กิโลเมตร'
              : 'Commercial BB84 deployments route single photons via telecom SMF-28 optical fiber. The 1550 nm window minimizes Rayleigh scattering losses to ~0.2 dB/km.',
          },
          {
            title: isTh ? 'การรักษาโพลาไรเซชัน (Polarization Drift)' : 'Birefringence & Polarization Maintenance',
            detail: isTh
              ? 'การโค้งงอหรือความเค้นในสายใยแก้วนำแสงอาจทำให้ระนาบโพลาไรเซชันของโฟตอนบิดหมุนได้ ระบบ BB84 จริงจึงต้องมีวงจรปรับเทียบมุม (Active Polarization Controller) แบบเรียลไทม์'
              : 'Thermal stress and mechanical vibration induce fiber birefringence that rotates photon polarization. Real QKD stations deploy active feedback compensators to track polarization drift.',
          },
        ],
      }}
    >
      <div className="space-y-6">
        {/* Controls Bar */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center pb-2 border-b border-slate-800">
          <div className="md:col-span-8 space-y-1.5">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-slate-300 font-semibold flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-cyan-400" />
                <span>{isTh ? 'ปรับมุมตกกระทบ (Incident Angle θ):' : 'Adjust Incident Angle (θ):'}</span>
              </span>
              <span className="font-bold text-white text-sm">
                θ = {incidentAngleDeg}° {incidentAngleDeg >= criticalAngleDeg ? '(θ ≥ θ_c)' : '(θ < θ_c)'}
              </span>
            </div>

            <input
              type="range"
              min="60"
              max="88"
              step="1"
              value={incidentAngleDeg}
              onChange={(e) => setIncidentAngleDeg(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
            />

            <div className="flex justify-between text-[10px] font-mono text-slate-500">
              <span>60° (หักเหหลุดออก)</span>
              <span className="text-amber-400 font-bold">θ_c = {criticalAngleDeg.toFixed(1)}°</span>
              <span>88° (สะท้อนกลับหมด 100%)</span>
            </div>
          </div>

          <div className="md:col-span-4 flex items-center justify-end gap-2">
            <button
              onClick={() => setIncidentAngleDeg(82)}
              className="px-2.5 py-1 rounded bg-[#111A2E] text-slate-300 border border-slate-700 text-xs hover:text-white"
            >
              82° (TIR)
            </button>
            <button
              onClick={() => setIncidentAngleDeg(70)}
              className="px-2.5 py-1 rounded bg-[#111A2E] text-slate-300 border border-slate-700 text-xs hover:text-white"
            >
              70° (Leakage)
            </button>
          </div>
        </div>

        {/* Optical Fiber Cross-Section Diagram */}
        <div className="p-4 rounded-xl bg-[#050914] border border-cyan-500/20 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-slate-400">{isTh ? 'โครงสร้างหน้าตัดเส้นใยแก้วนำแสง (Core & Cladding):' : 'Fiber Waveguide Cross-Section:'}</span>
            <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${
              isTir ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40' : 'bg-rose-950 text-rose-300 border border-rose-500/40'
            }`}>
              {isTir
                ? (isTh ? '✓ สะท้อนกลับหมด 100% (TIR Confined)' : '✓ Total Internal Reflection Confined')
                : (isTh ? '✗ แสงรั่วไหลออกนอกแกน (Refraction Loss)' : '✗ Optical Leakage into Cladding')}
            </span>
          </div>

          <div className="w-full overflow-x-auto py-2">
            <svg viewBox="0 0 600 160" className="w-full h-auto min-w-[500px]">
              {/* Cladding Top */}
              <rect x="0" y="0" width="600" height="45" fill="#0A1428" />
              <text x="15" y="28" fill="#64748B" fontSize="11" fontFamily="monospace">
                CLADDING (n₂ = {n2})
              </text>

              {/* Core Middle */}
              <rect x="0" y="45" width="600" height="70" fill="#0F2242" stroke="#2563EB" strokeWidth="1" />
              <text x="15" y="85" fill="#38BDF8" fontSize="12" fontFamily="monospace" fontWeight="bold">
                CORE (n₁ = {n1}) · 9 µm Single-Mode
              </text>

              {/* Cladding Bottom */}
              <rect x="0" y="115" width="600" height="45" fill="#0A1428" />
              <text x="15" y="142" fill="#64748B" fontSize="11" fontFamily="monospace">
                CLADDING (n₂ = {n2})
              </text>

              {/* Boundary interface lines */}
              <line x1="0" y1="45" x2="600" y2="45" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="6 3" />
              <line x1="0" y1="115" x2="600" y2="115" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="6 3" />

              {/* Photon Laser Beam */}
              <path
                d={rayPathD}
                fill="none"
                stroke={isTir ? '#00E5FF' : '#F43F5E'}
                strokeWidth="3"
                strokeLinecap="round"
                className={isTir ? 'drop-shadow-[0_0_8px_#00E5FF]' : 'drop-shadow-[0_0_8px_#F43F5E]'}
              />

              {/* Direction Arrows */}
              {isTir && (
                <circle cx={points[1].x} cy={points[1].y} r="4" fill="#FFFFFF" />
              )}
            </svg>
          </div>
        </div>

        {/* Physical Parameter Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
          <div className="p-3 rounded-lg bg-[#0E1628] border border-slate-800 space-y-0.5">
            <span className="text-slate-400 text-[10px]">CORE INDEX (n₁)</span>
            <div className="text-sm font-bold text-cyan-300">1.480</div>
            <div className="text-[10px] text-slate-500">Silica glass (SiO₂)</div>
          </div>
          <div className="p-3 rounded-lg bg-[#0E1628] border border-slate-800 space-y-0.5">
            <span className="text-slate-400 text-[10px]">CLADDING INDEX (n₂)</span>
            <div className="text-sm font-bold text-white">1.450</div>
            <div className="text-[10px] text-slate-500">Doped Silica</div>
          </div>
          <div className="p-3 rounded-lg bg-[#0E1628] border border-slate-800 space-y-0.5">
            <span className="text-slate-400 text-[10px]">CRITICAL ANGLE (θ_c)</span>
            <div className="text-sm font-bold text-amber-300">{criticalAngleDeg.toFixed(2)}°</div>
            <div className="text-[10px] text-slate-500">arcsin(n₂ / n₁)</div>
          </div>
          <div className="p-3 rounded-lg bg-[#0E1628] border border-slate-800 space-y-0.5">
            <span className="text-slate-400 text-[10px]">ATTENUATION (1550nm)</span>
            <div className="text-sm font-bold text-emerald-400">~0.20 dB/km</div>
            <div className="text-[10px] text-slate-500">Telecom C-band limit</div>
          </div>
        </div>
      </div>
    </EducationalAnimation>
  );
};
