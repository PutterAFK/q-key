import React, { useState, useEffect, useRef } from 'react';
import { EducationalAnimation } from '../EducationalAnimation';
import { Language } from '../../../context/LanguageContext';
import { Radio, Zap, Sliders, Eye } from 'lucide-react';

interface PhotonWavePacketAnimationProps {
  language: Language;
}

export const PhotonWavePacketAnimation: React.FC<PhotonWavePacketAnimationProps> = ({ language }) => {
  const isTh = language === 'th';

  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [polarization, setPolarization] = useState<'H' | 'V' | 'D'>('V'); // H=Horizontal, V=Vertical, D=Diagonal
  const [phase, setPhase] = useState<number>(0);
  const [showMagneticField, setShowMagneticField] = useState<boolean>(true);
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isPlaying) return;

    let lastTime = performance.now();
    const loop = (time: number) => {
      const dt = (time - lastTime) / 1000;
      lastTime = time;
      setPhase((prev) => (prev + dt * 4) % (Math.PI * 8));
      animRef.current = requestAnimationFrame(loop);
    };

    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isPlaying]);

  const handleTogglePlay = () => setIsPlaying((p) => !p);
  const handleReset = () => setPhase(0);
  const handleStep = () => setPhase((p) => (p + 0.4) % (Math.PI * 8));

  // Compute points along the wave packet
  // Wave packet centered around x=200..400
  const width = 600;
  const height = 180;
  const centerY = height / 2;
  const numPoints = 120;
  const packetCenter = 300;
  const sigma = 80; // envelope width

  // Generate electric field points
  const eFieldPoints: { x: number; y: number; bx: number; by: number }[] = [];
  for (let i = 0; i < numPoints; i++) {
    const x = (i / (numPoints - 1)) * width;
    const dist = x - packetCenter;
    const envelope = Math.exp(-(dist * dist) / (2 * sigma * sigma));
    const k = 0.08; // spatial frequency
    const wave = Math.sin(k * x - phase);

    let ey = 0;
    let bOffset = 0;

    if (polarization === 'V') {
      // Vertical oscillation along Y
      ey = envelope * wave * 55;
      bOffset = envelope * wave * 30; // B field orthogonal
    } else if (polarization === 'H') {
      // Horizontal (projected perspective)
      ey = envelope * wave * 25;
      bOffset = envelope * wave * 45;
    } else {
      // Diagonal 45 deg
      ey = envelope * wave * 42;
      bOffset = envelope * wave * 42;
    }

    eFieldPoints.push({
      x,
      y: centerY - ey,
      bx: x,
      by: centerY - bOffset * 0.4,
    });
  }

  // Construct SVG path for Electric Field
  const ePathD = eFieldPoints.reduce((acc, pt, i) => {
    return i === 0 ? `M ${pt.x} ${pt.y}` : `${acc} L ${pt.x} ${pt.y}`;
  }, '');

  // Construct Gaussian envelope upper & lower
  const envelopeUpper = [];
  const envelopeLower = [];
  for (let i = 0; i < numPoints; i++) {
    const x = (i / (numPoints - 1)) * width;
    const dist = x - packetCenter;
    const env = Math.exp(-(dist * dist) / (2 * sigma * sigma)) * 58;
    envelopeUpper.push(`${i === 0 ? 'M' : 'L'} ${x} ${centerY - env}`);
    envelopeLower.push(`${i === 0 ? 'M' : 'L'} ${x} ${centerY + env}`);
  }

  return (
    <EducationalAnimation
      language={language}
      title={isTh ? 'กลุ่มคลื่นโฟตอนเดี่ยว (Single-Photon Electromagnetic Wave Packet)' : 'Single-Photon Wave Packet & Field Oscillations'}
      subtitle={
        isTh
          ? 'โฟตอนในระบบควอนตัมไม่ใช่ลูกแก้วหมุน แต่เป็นกลุ่มคลื่นแม่เหล็กไฟฟ้า (Wave Packet) ที่มีซองเกาส์เซียนและความถี่คมชัด'
          : 'In quantum electrodynamics, a photon is an indivisible excitation packet of the electromagnetic field—not a classical spinning sphere.'
      }
      conceptTag={isTh ? 'กลศาสตร์ควอนตัม / ทวิภาวะคลื่น-อนุภาค' : 'Quantum Mechanics / Wave-Particle Duality'}
      isPlaying={isPlaying}
      onTogglePlay={handleTogglePlay}
      onReset={handleReset}
      onStep={handleStep}
      canStep={true}
      showPlaybackControls={true}
      whatHappened={{
        summary: isTh
          ? `แอนิเมชันแสดงกลุ่มคลื่น (Wave Packet) ของโฟตอนเดี่ยวที่มีพลังงาน E = hf กำลังเคลื่อนที่ในอวกาศ สนามไฟฟ้า E⃗ (เส้นสีฟ้า Cyan) สั่นตั้งฉากกับทิศทางการแผ่คลื่นตามระนาบโพลาไรเซชัน (${
              polarization === 'V' ? 'แนวตั้ง 90° |V⟩' : polarization === 'H' ? 'แนวนอน 0° |H⟩' : 'ทะแยง 45° |D⟩'
            }) ภายในซองสัญญาณ (Gaussian Envelope) ที่กำหนดความน่าจะเป็นในการตรวจพบโฟตอน`
          : `The animation displays a localized single-photon wave packet propagating at speed c. The electric field vector E⃗ (cyan) oscillates transversely according to the selected polarization state (${
              polarization === 'V' ? 'Vertical 90° |V⟩' : polarization === 'H' ? 'Horizontal 0° |H⟩' : 'Diagonal 45° |D⟩'
            }) modulated by a Gaussian probability envelope.`,
        formula: 'E(x, t) = \\hat{\\varepsilon} \\, E_0 \\, e^{-\\frac{(x - ct)^2}{2\\sigma^2}} \\sin(kx - \\omega t), \\quad \\mathcal{E} = \\hbar \\omega = hf',
        points: [
          {
            title: isTh ? 'ทำไมไม่ใช่ลูกแก้วหมุน (Classical Ball)?' : 'Why Not a Classical Billiard Ball?',
            detail: isTh
              ? 'ทฤษฎีควอนตัมแสดงว่าโฟตอนไม่มีมวลนิ่งและไม่มีพิกัดตำแหน่งแน่นอนจนกว่าจะตรวจวัด การแสดงเป็นกลุ่มคลื่นสนามแม่เหล็กไฟฟ้าช่วยอธิบายได้ถูกต้องว่าทำไมโฟตอนจึงแทรกสอดได้และมีโพลาไรเซชัน'
              : 'Photons possess zero rest mass and exhibit spatial wave interference. Visualizing them as oscillating wave packets correctly demonstrates polarization, interference, and localized energy quanta.',
          },
          {
            title: isTh ? 'ความยาวคลื่นมาตรฐานโทรคมนาคม (1550 nm)' : 'Telecom Wavelength Standards',
            detail: isTh
              ? 'ในระบบ BB84 นิยมใช้โฟตอนที่ความยาวคลื่น 1550 nm (ย่านอินฟราเรดใกล้) เพราะมีการสูญเสียในเส้นใยแก้วนำแสงต่ำที่สุดเพียง ~0.2 dB ต่อกิโลเมตร'
              : 'BB84 optical links typically deploy 1550 nm near-infrared photons to exploit silica fiber attenuation minimums (~0.2 dB/km) over long quantum channels.',
          },
        ],
      }}
    >
      <div className="space-y-5">
        {/* State Selection Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-slate-800">
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-slate-400 mr-1">{isTh ? 'สถานะโพลาไรเซชัน:' : 'Polarization:'}</span>
            <button
              onClick={() => setPolarization('H')}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-medium transition-colors border ${
                polarization === 'H'
                  ? 'bg-cyan-950/70 border-cyan-400 text-cyan-200 shadow-[0_0_10px_rgba(0,229,255,0.2)]'
                  : 'bg-[#111A2E] border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              |H⟩ Horizontal (0°)
            </button>
            <button
              onClick={() => setPolarization('V')}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-medium transition-colors border ${
                polarization === 'V'
                  ? 'bg-cyan-950/70 border-cyan-400 text-cyan-200 shadow-[0_0_10px_rgba(0,229,255,0.2)]'
                  : 'bg-[#111A2E] border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              |V⟩ Vertical (90°)
            </button>
            <button
              onClick={() => setPolarization('D')}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-medium transition-colors border ${
                polarization === 'D'
                  ? 'bg-purple-950/70 border-purple-400 text-purple-200 shadow-[0_0_10px_rgba(168,85,247,0.2)]'
                  : 'bg-[#111A2E] border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              |D⟩ Diagonal (45°)
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowMagneticField((s) => !s)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium border flex items-center gap-1.5 transition-colors ${
                showMagneticField
                  ? 'bg-purple-950/60 border-purple-500/40 text-purple-300'
                  : 'bg-[#111A2E] border-slate-800 text-slate-400 hover:text-slate-300'
              }`}
            >
              <Eye className="w-3 h-3" />
              <span>{isTh ? 'แสดงสนามแม่เหล็ก B⃗' : 'Show B-Field'}</span>
            </button>
          </div>
        </div>

        {/* 2D / 3D Wave Packet Canvas Viewport */}
        <div className="relative rounded-xl bg-[#050914] border border-cyan-500/20 p-3 overflow-hidden">
          {/* Axis labels */}
          <div className="absolute top-2 left-3 text-[10px] font-mono text-slate-400 flex items-center gap-3">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <span>E⃗ (Electric Field)</span>
            </span>
            {showMagneticField && (
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-purple-400" />
                <span>B⃗ (Magnetic Field)</span>
              </span>
            )}
            <span className="text-slate-500">Propagation Direction ➔ +x</span>
          </div>

          <div className="w-full overflow-x-auto py-2">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="w-full h-auto min-w-[500px] select-none"
            >
              <defs>
                <linearGradient id="eGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.2" />
                  <stop offset="50%" stopColor="#00E5FF" stopOpacity="1" />
                  <stop offset="100%" stopColor="#00E5FF" stopOpacity="0.2" />
                </linearGradient>
                <linearGradient id="bGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#A855F7" stopOpacity="0.1" />
                  <stop offset="50%" stopColor="#A855F7" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#A855F7" stopOpacity="0.1" />
                </linearGradient>
              </defs>

              {/* Propagation Axis (x-axis) */}
              <line
                x1="0"
                y1={centerY}
                x2={width}
                y2={centerY}
                stroke="#1E293B"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />

              {/* Gaussian Envelope dashed lines */}
              <path
                d={envelopeUpper.join(' ')}
                fill="none"
                stroke="#334155"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
              <path
                d={envelopeLower.join(' ')}
                fill="none"
                stroke="#334155"
                strokeWidth="1"
                strokeDasharray="2 2"
              />

              {/* Optional Magnetic Field (B-Field) */}
              {showMagneticField && (
                <path
                  d={eFieldPoints.reduce((acc, pt, i) => {
                    return i === 0 ? `M ${pt.bx} ${pt.by}` : `${acc} L ${pt.bx} ${pt.by}`;
                  }, '')}
                  fill="none"
                  stroke="url(#bGrad)"
                  strokeWidth="1.8"
                />
              )}

              {/* Field vectors stems */}
              {eFieldPoints
                .filter((_, idx) => idx % 4 === 0)
                .map((pt, idx) => (
                  <line
                    key={idx}
                    x1={pt.x}
                    y1={centerY}
                    x2={pt.x}
                    y2={pt.y}
                    stroke="#00E5FF"
                    strokeWidth="1"
                    strokeOpacity="0.4"
                  />
                ))}

              {/* Primary Electric Field (E-Field) Sine Wave */}
              <path
                d={ePathD}
                fill="none"
                stroke="url(#eGrad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="drop-shadow-[0_0_8px_#00E5FF]"
              />

              {/* Central photon peak marker */}
              <circle
                cx={packetCenter}
                cy={centerY}
                r="3"
                fill="#FFFFFF"
                className="animate-pulse"
              />
            </svg>
          </div>
        </div>

        {/* Physical Parameter Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3 rounded-lg bg-[#0E1628] border border-slate-800 space-y-0.5">
            <span className="text-slate-400 font-mono text-[10px]">WAVELENGTH (λ)</span>
            <div className="text-sm font-bold font-mono text-cyan-300">1550 nm</div>
            <div className="text-[10px] text-slate-500">Near-Infrared (C-Band)</div>
          </div>
          <div className="p-3 rounded-lg bg-[#0E1628] border border-slate-800 space-y-0.5">
            <span className="text-slate-400 font-mono text-[10px]">FREQUENCY (f)</span>
            <div className="text-sm font-bold font-mono text-white">193.4 THz</div>
            <div className="text-[10px] text-slate-500">c / λ</div>
          </div>
          <div className="p-3 rounded-lg bg-[#0E1628] border border-slate-800 space-y-0.5">
            <span className="text-slate-400 font-mono text-[10px]">ENERGY (E = hf)</span>
            <div className="text-sm font-bold font-mono text-purple-300">0.80 eV</div>
            <div className="text-[10px] text-slate-500">1.28 × 10⁻¹⁹ Joules</div>
          </div>
          <div className="p-3 rounded-lg bg-[#0E1628] border border-slate-800 space-y-0.5">
            <span className="text-slate-400 font-mono text-[10px]">REST MASS (m₀)</span>
            <div className="text-sm font-bold font-mono text-emerald-400">0 kg</div>
            <div className="text-[10px] text-slate-500">Moves strictly at c</div>
          </div>
        </div>
      </div>
    </EducationalAnimation>
  );
};
