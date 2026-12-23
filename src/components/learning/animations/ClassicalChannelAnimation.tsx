import React, { useState } from 'react';
import { EducationalAnimation } from '../EducationalAnimation';
import { Language } from '../../../context/LanguageContext';
import { Radio, ShieldAlert, Cpu, Sliders, CheckCircle2, AlertTriangle } from 'lucide-react';

interface ClassicalChannelAnimationProps {
  language: Language;
}

export const ClassicalChannelAnimation: React.FC<ClassicalChannelAnimationProps> = ({ language }) => {
  const isTh = language === 'th';

  const [snrLevel, setSnrLevel] = useState<number>(20); // dB: 5 to 30
  const [eavesdropperTapped, setEavesdropperTapped] = useState<boolean>(true);
  const [inputChar, setInputChar] = useState<string>('Q');

  const charCode = inputChar.charCodeAt(0) || 81;
  const bits = Array.from({ length: 8 }, (_, i) => ((charCode >> (7 - i)) & 1));

  // Shannon capacity estimation (assume bandwidth B = 10 MHz)
  // SNR linear = 10^(snrLevel / 10)
  const snrLinear = Math.pow(10, snrLevel / 10);
  const capacityMbps = (10 * Math.log2(1 + snrLinear)).toFixed(1);

  const handleReset = () => {
    setSnrLevel(20);
    setEavesdropperTapped(true);
    setInputChar('Q');
  };

  return (
    <EducationalAnimation
      language={language}
      title={isTh ? 'ช่องสัญญาณสื่อสารคลาสสิกและจุดอ่อนการดักฟัง (Classical Channel & Eavesdropping)' : 'Classical Communication Channel & Eavesdropping Vulnerability'}
      subtitle={
        isTh
          ? 'สำรวจการส่งสัญญาณดิจิทัลคลาสสิก ผลกระทบของสัญญาณรบกวน (Noise) และสาเหตุที่ผู้ดักฟังสามารถคัดลอกสัญญาณได้โดยไม่ถูกจับได้'
          : 'Inspect classical digital pulse transmission, Shannon-Hartley channel capacity, and the fundamental undetectable eavesdropping vulnerability.'
      }
      conceptTag={isTh ? 'ทฤษฎีสารสนเทศคลาสสิก / แชนนอน' : 'Classical Information Theory / Shannon'}
      onReset={handleReset}
      showPlaybackControls={false}
      whatHappened={{
        summary: isTh
          ? `สัญญาณดิจิทัลรหัสอักขระ '${inputChar}' (ไบนารี [${bits.join('')}]) เดินทางผ่านสายสัญญาณที่มีอัตราส่วนสัญญาณต่อสัญญาณรบกวน SNR = ${snrLevel} dB (ความจุช่องสัญญาณ ${capacityMbps} Mbps) ${
              eavesdropperTapped
                ? 'เมื่อผู้ดักฟัง (Eve) ติดตั้ง Optical Splitter ดึงสัญญาณออกไป 1% สัญญาณที่เหลือ 99% ยังคงแรงพอให้ Bob ถอดรหัสได้ปกติ ทั้งคู่จึงไม่มีทางรู้ตัวเลยว่าถูกแอบดักฟัง!'
                : 'เมื่อไม่มีการดักฟัง สัญญาณเดินทางถึงปลายทางสมบูรณ์'
            }`
          : `The digital pulse sequence for character '${inputChar}' (binary [${bits.join('')}]) traverses a transmission medium with SNR = ${snrLevel} dB (Capacity: ${capacityMbps} Mbps). ${
              eavesdropperTapped
                ? 'Because classical signals contain trillions of photons per bit, Eve siphons 1% of optical power. Bob still decodes cleanly, leaving Alice and Bob completely oblivious to the eavesdropper!'
                : 'Transmission proceeds without line interception.'
            }`,
        formula: `C = B \\log_2 (1 + \\text{SNR}) = 10 \\log_2 (1 + ${(snrLinear).toFixed(1)}) = ${capacityMbps} \\; \\text{Mbps}`,
        points: [
          {
            title: isTh ? 'จุดอ่อนร้ายแรงของการสื่อสารคลาสสิก' : 'The Classical Eavesdropping Flaw',
            detail: isTh
              ? 'สัญญาณคลาสสิกประกอบด้วยอนุภาคโฟตอนหรืออิเล็กตรอนหลายพันล้านตัวต่อ 1 บิต ผู้ดักฟังจึงสามารถแยกสัญญาณส่วนหนึ่งไปวัดค่าได้โดยไม่ทำลายสัญญาณหลัก และไม่มีกฎฟิสิกส์ใดตรวจจับได้'
              : 'Classical bit signals comprise macroscopic photon ensembles. An adversary can tap a fraction of the power without disturbing the remaining signal, providing zero physical intrusion detection.',
          },
          {
            title: isTh ? 'ทางออกด้วยกลศาสตร์ควอนตัม (BB84)' : 'Why Quantum Physics Changes the Game',
            detail: isTh
              ? 'BB84 ใช้ "โฟตอนเดี่ยวเพียง 1 อนุภาคต่อ 1 บิต" ตามทฤษฎี No-Cloning และการวัดทางควอนตัม ผู้ดักฟังไม่สามารถแอบแบ่งโฟตอนได้ และหากพยายามวัดจะเกิดการกวนสัญญาณที่ตรวจจับได้ 100%'
              : 'Quantum key distribution enforces single-photon pulses. A single photon cannot be split; any interception collapses the quantum state, alerting Alice and Bob via elevated error rates.',
          },
        ],
      }}
    >
      <div className="space-y-6">
        {/* Input & SNR Controls */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center pb-2 border-b border-slate-800">
          <div className="md:col-span-5 flex items-center gap-3">
            <span className="text-xs text-slate-400">{isTh ? 'ทดสอบอักขระ:' : 'Test Char:'}</span>
            {['Q', 'K', 'E', 'Y'].map((ch) => (
              <button
                key={ch}
                onClick={() => setInputChar(ch)}
                className={`w-8 h-8 rounded-lg font-mono font-bold text-xs border transition-colors ${
                  inputChar === ch
                    ? 'bg-cyan-950/80 border-cyan-400 text-cyan-200'
                    : 'bg-[#111A2E] border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {ch}
              </button>
            ))}
          </div>

          <div className="md:col-span-7 flex flex-wrap items-center justify-between gap-4">
            <div className="flex-1 min-w-[200px] space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-400">SNR: {snrLevel} dB</span>
                <span className="text-cyan-300 font-bold">{capacityMbps} Mbps</span>
              </div>
              <input
                type="range"
                min="5"
                max="30"
                step="1"
                value={snrLevel}
                onChange={(e) => setSnrLevel(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
            </div>

            <button
              onClick={() => setEavesdropperTapped((t) => !t)}
              className={`px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1.5 transition-colors ${
                eavesdropperTapped
                  ? 'bg-rose-950/60 border-rose-500/50 text-rose-300'
                  : 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>
                {eavesdropperTapped
                  ? (isTh ? 'ผู้ดักฟัง: ต่อสาย Tap (ดักฟังอยู่)' : 'Eve: Optical Tap Active')
                  : (isTh ? 'ไม่มีการดักฟัง' : 'No Tap')}
              </span>
            </button>
          </div>
        </div>

        {/* Digital Pulse & Physical Waveform Diagram */}
        <div className="p-4 rounded-xl bg-[#060B17] border border-cyan-500/20 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-slate-400">{isTh ? 'สัญญาณพัลส์แรงดันดิจิทัล (NRZ Voltage Waveform):' : 'NRZ Voltage Signal Trace:'}</span>
            <span className="text-cyan-400 font-bold">{inputChar} = [{bits.join(' ')}]</span>
          </div>

          <div className="w-full overflow-x-auto py-2">
            <svg viewBox="0 0 600 120" className="w-full h-auto min-w-[500px]">
              {/* Grid lines */}
              <line x1="0" y1="20" x2="600" y2="20" stroke="#1E293B" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="0" y1="90" x2="600" y2="90" stroke="#1E293B" strokeWidth="1" />
              <text x="5" y="16" fill="#64748B" fontSize="9" fontFamily="monospace">+5V (Bit 1)</text>
              <text x="5" y="86" fill="#64748B" fontSize="9" fontFamily="monospace">0V (Bit 0)</text>

              {/* Square wave pulses for bits */}
              {bits.map((bit, idx) => {
                const xStart = 40 + idx * 65;
                const xEnd = xStart + 65;
                const yVal = bit === 1 ? 25 : 85;
                const prevY = idx === 0 ? 85 : bits[idx - 1] === 1 ? 25 : 85;

                // Add simulated noise ripple based on SNR
                const noiseAmp = Math.max(1, 20 - snrLevel * 0.6);

                return (
                  <g key={idx}>
                    {/* Vertical transition */}
                    <line x1={xStart} y1={prevY} x2={xStart} y2={yVal} stroke="#00E5FF" strokeWidth="2.5" />
                    {/* Horizontal pulse */}
                    <line x1={xStart} y1={yVal} x2={xEnd} y2={yVal} stroke="#00E5FF" strokeWidth="2.5" />
                    {/* Bit label */}
                    <text x={xStart + 28} y="112" fill="#94A3B8" fontSize="12" fontFamily="monospace" fontWeight="bold">
                      {bit}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Eavesdropping Comparison Alert Box */}
        <div className={`p-4 rounded-xl border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs ${
          eavesdropperTapped
            ? 'bg-rose-950/30 border-rose-500/40 text-rose-200'
            : 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200'
        }`}>
          <div className="flex items-center gap-3">
            {eavesdropperTapped ? (
              <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            )}
            <div>
              <div className="font-bold">
                {eavesdropperTapped
                  ? (isTh ? 'การดักฟังคลาสสิกสำเร็จโดย Alice และ Bob ไม่รู้ตัว!' : 'Classical Eavesdropping Undetected!')
                  : (isTh ? 'ช่องสัญญาณปลอดภัยชั่วคราว' : 'Channel Clear')}
              </div>
              <div className="text-slate-400 text-[11px] mt-0.5">
                {eavesdropperTapped
                  ? (isTh
                      ? 'Eve ดักสำเนาบิตข้อมูลทั้งหมดไปได้ 100% โดยที่อัตราความผิดพลาดของ Bob ยังคงเป็น 0% (ไม่เกิดสัญญาณรบกวนที่ตรวจจับได้)'
                      : 'Eve receives 100% of copied bits without altering Bob’s bit error rate.')
                  : (isTh ? 'ไม่มีอุปกรณ์ดักฟังเกาะบนสายสัญญาณ' : 'No optical tap attached.')}
              </div>
            </div>
          </div>

          <div className="font-mono text-[11px] px-3 py-1 rounded-full bg-slate-900 border border-slate-700 shrink-0">
            {eavesdropperTapped ? 'Eve Leakage: 100% · QBER: 0%' : 'Leakage: 0%'}
          </div>
        </div>
      </div>
    </EducationalAnimation>
  );
};
