import React, { useState } from 'react';
import { EducationalAnimation } from '../EducationalAnimation';
import { Language } from '../../../context/LanguageContext';
import { 
  ArrowRight, 
  RotateCcw, 
  Shuffle, 
  CheckCircle2, 
  XCircle, 
  Radio, 
  Lock, 
  Cpu, 
  Send 
} from 'lucide-react';

interface BB84ProtocolAnimationProps {
  language: Language;
}

interface PhotonRound {
  id: number;
  aliceBit: 0 | 1;
  aliceBasis: '+' | '×';
  bobBasis: '+' | '×';
  bobMeasuredBit: 0 | 1;
  basesMatch: boolean;
  sifted: boolean;
}

export const BB84ProtocolAnimation: React.FC<BB84ProtocolAnimationProps> = ({ language }) => {
  const isTh = language === 'th';

  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);
  const [aliceBit, setAliceBit] = useState<0 | 1>(1);
  const [aliceBasis, setAliceBasis] = useState<'+' | '×'>('+');
  const [bobBasis, setBobBasis] = useState<'+' | '×'>('+');
  const [bobMeasuredBit, setBobMeasuredBit] = useState<0 | 1 | null>(null);
  const [siftedKeys, setSiftedKeys] = useState<PhotonRound[]>([]);

  // Derived photon polarization state
  const getPolarizationAngle = (basis: '+' | '×', bit: 0 | 1) => {
    if (basis === '+') return bit === 0 ? '0° (Horizontal |H⟩)' : '90° (Vertical |V⟩)';
    return bit === 0 ? '45° (Diagonal |+⟩)' : '135° (Anti-diagonal |-⟩)';
  };

  const handleNextStep = () => {
    if (currentStep === 1) {
      setCurrentStep(2);
    } else if (currentStep === 2) {
      // Bob measures photon
      const matches = aliceBasis === bobBasis;
      const measured = matches ? aliceBit : Math.random() < 0.5 ? 0 : 1;
      setBobMeasuredBit(measured);
      setCurrentStep(3);
    } else if (currentStep === 3) {
      // Sifting stage
      const matches = aliceBasis === bobBasis;
      const measured = bobMeasuredBit !== null ? bobMeasuredBit : aliceBit;
      const round: PhotonRound = {
        id: siftedKeys.length + 1,
        aliceBit,
        aliceBasis,
        bobBasis,
        bobMeasuredBit: measured,
        basesMatch: matches,
        sifted: matches,
      };
      setSiftedKeys((prev) => [...prev, round]);
      setCurrentStep(4);
    } else {
      // Reset to step 1 with random inputs
      handleRandomize();
    }
  };

  const handleRandomize = () => {
    const newAliceBit: 0 | 1 = Math.random() < 0.5 ? 0 : 1;
    const newAliceBasis: '+' | '×' = Math.random() < 0.5 ? '+' : '×';
    const newBobBasis: '+' | '×' = Math.random() < 0.5 ? '+' : '×';
    setAliceBit(newAliceBit);
    setAliceBasis(newAliceBasis);
    setBobBasis(newBobBasis);
    setBobMeasuredBit(null);
    setCurrentStep(1);
  };

  const handleResetAll = () => {
    setAliceBit(1);
    setAliceBasis('+');
    setBobBasis('+');
    setBobMeasuredBit(null);
    setCurrentStep(1);
    setSiftedKeys([]);
  };

  const basesMatch = aliceBasis === bobBasis;

  const stepExplanations = {
    1: {
      title: isTh ? 'ขั้นตอนที่ 1: Alice เตรียมสถานะควอนตัม' : 'Stage 1: Alice Quantum State Preparation',
      desc: isTh
        ? `Alice สุ่มบิตข้อมูล (${aliceBit}) และสุ่มเลือกฐาน (${aliceBasis}) ส่งผลให้เกิดโฟตอนโพลาไรซ์ที่มุม ${getPolarizationAngle(aliceBasis, aliceBit)}`
        : `Alice chooses a random classical bit (${aliceBit}) and a random basis (${aliceBasis}), producing a polarized single photon at ${getPolarizationAngle(aliceBasis, aliceBit)}.`,
    },
    2: {
      title: isTh ? 'ขั้นตอนที่ 2: การส่งผ่านช่องสัญญาณควอนตัม' : 'Stage 2: Quantum Channel Transmission',
      desc: isTh
        ? 'โฟตอนเดี่ยวเดินทางผ่านเส้นใยแก้วนำแสง (Quantum Channel) โดยไม่มีผู้ใดดักฟัง สถานะควอนตัมยังคงความบริสุทธิ์สมบูรณ์'
        : 'The single photon traverses the fiber optic quantum channel intact, carrying quantum phase and polarization information.',
    },
    3: {
      title: isTh ? 'ขั้นตอนที่ 3: Bob ตรวจวัดด้วยฐานที่ตนเองสุ่ม' : 'Stage 3: Bob Independent Measurement',
      desc: isTh
        ? `Bob สุ่มเลือกฐานตรวจวัด (${bobBasis}) โดยไม่รู้ว่า Alice ใช้ฐานใด เมื่อวัดโฟตอนแล้ว ได้ผลลัพธ์เป็นบิต ${bobMeasuredBit} (${
            basesMatch ? 'ฐานตรงกัน -> บิตตรงแน่นอน 100%' : 'ฐานต่างกัน -> ยุบตัวสุ่ม 50/50'
          })`
        : `Bob selects an independent basis (${bobBasis}) and measures the photon, detecting bit ${bobMeasuredBit} (${
            basesMatch ? 'Matched bases -> Deterministic pass' : 'Mismatched bases -> 50% random collapse'
          }).`,
    },
    4: {
      title: isTh ? 'ขั้นตอนที่ 4: การเปรียบเทียบฐานผ่านช่องทางสาธารณะ (Sifting)' : 'Stage 4: Public Basis Sifting',
      desc: isTh
        ? `Alice และ Bob ประกาศเฉพาะ "ฐาน" (+ หรือ ×) ทางช่องสัญญาณคลาสสิก ${
            basesMatch
              ? 'ฐานตรงกัน! ทั้งคู่เก็บรักษาบิตนี้ไว้ใน Sifted Key ร่วมกัน'
              : 'ฐานไม่ตรงกัน! ทั้งคู่โยนบิตนี้ทิ้ง เพื่อป้องกันข้อมูลผิดพลาด'
          }`
        : `Alice and Bob compare bases publicly: ${
            basesMatch ? 'Bases match! Retained in shared Sifted Key.' : 'Bases differ! Discarded immediately.'
          }`,
    },
  };

  return (
    <EducationalAnimation
      language={language}
      title={isTh ? 'กระบวนการส่งกุญแจรหัสลับ BB84 ทีละขั้นตอน (BB84 Step-by-Step)' : 'BB84 Protocol 4-Stage Interactive Walkthrough'}
      subtitle={
        isTh
          ? 'สำรวจลำดับ 4 ขั้นตอนหลักของโพรโทคอล BB84: การเตรียมสถานะ, การส่งผ่านช่องทางควอนตัม, การวัดของ Bob และการคัดกรองฐาน (Sifting)'
          : 'Interactive exploration of the four core BB84 stages: State preparation, optical transmission, measurement, and public basis sifting.'
      }
      conceptTag={isTh ? 'โพรโทคอล BB84 / Sifting' : 'BB84 Protocol / Sifting'}
      onReset={handleResetAll}
      showPlaybackControls={false}
      whatHappened={{
        summary: stepExplanations[currentStep].desc,
        formula: basesMatch
          ? '\\text{Basis}(\\text{Alice}) = \\text{Basis}(\\text{Bob}) \\implies \\text{Keep Bit} \\; (b_{\\text{Bob}} = b_{\\text{Alice}})'
          : '\\text{Basis}(\\text{Alice}) \\neq \\text{Basis}(\\text{Bob}) \\implies \\text{Discard Bit} \\; (P = 0.50)',
        points: [
          {
            title: isTh ? 'ทำไมการประกาศฐานทางสาธารณะจึงปลอดภัย?' : 'Why Public Basis Announcement is Secure',
            detail: isTh
              ? 'Alice และ Bob แลกเปลี่ยนเฉพาะชื่อฐาน (+ หรือ ×) ไม่เคยประกาศค่าบิต (0 หรือ 1) เลย ผู้ดักฟังจึงไม่สามารถรู้ค่าบิตได้แม้จะดักฟังช่องทางสาธารณะทั้งหมด'
              : 'Only basis choices (+ or ×) are broadcast publicly—never raw bit values (0 or 1). An eavesdropper monitoring classical discussion learns zero key bits.',
          },
          {
            title: isTh ? 'ประสิทธิภาพการสกัดกุญแจ (50% Sifting Rate)' : 'Theoretical 50% Sifting Yield',
            detail: isTh
              ? 'เนื่องจากทั้งสองฝ่ายสุ่มเลือกฐานอิสระจาก 2 ชนิด โอกาสที่ฐานจะตรงกันทางสถิติจึงอยู่ที่ 50% ทำให้ครึ่งหนึ่งของโฟตอนกลายเป็นกุญแจรหัสลับดิบ'
              : 'Because Alice and Bob pick bases independently at random with P=0.5, exactly 50% of exchanged photons yield matching bases for the raw sifted key.',
          },
        ],
      }}
    >
      <div className="space-y-6">
        {/* Step Progress Stepper Bar */}
        <div className="grid grid-cols-4 gap-2">
          {[1, 2, 3, 4].map((step) => {
            const isActive = currentStep === step;
            const isDone = currentStep > step;
            return (
              <button
                key={step}
                onClick={() => setCurrentStep(step as 1 | 2 | 3 | 4)}
                className={`p-2.5 rounded-lg border text-left transition-all ${
                  isActive
                    ? 'bg-cyan-950/70 border-cyan-400 text-cyan-200 shadow-[0_0_10px_rgba(0,229,255,0.2)]'
                    : isDone
                    ? 'bg-[#0E1628] border-slate-700 text-slate-300'
                    : 'bg-[#0A0F1E] border-slate-800/80 text-slate-500'
                }`}
              >
                <div className="text-[10px] font-mono flex items-center justify-between">
                  <span>{isTh ? `ขั้นตอน ${step}` : `Step ${step}`}</span>
                  {isDone && <CheckCircle2 className="w-3 h-3 text-emerald-400" />}
                </div>
                <div className="text-xs font-bold truncate mt-0.5">
                  {step === 1 && (isTh ? '1. เตรียมสถานะ' : '1. State Prep')}
                  {step === 2 && (isTh ? '2. ส่งโฟตอน' : '2. Quantum Fiber')}
                  {step === 3 && (isTh ? '3. Bob วัดค่า' : '3. Measurement')}
                  {step === 4 && (isTh ? '4. Sifting ฐาน' : '4. Public Sifting')}
                </div>
              </button>
            );
          })}
        </div>

        {/* Central Stage Visualization Area */}
        <div className="p-5 rounded-xl bg-[#070D1B] border border-cyan-500/20 space-y-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono text-cyan-400 font-semibold uppercase">
              {stepExplanations[currentStep].title}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={handleRandomize}
                className="px-2.5 py-1 rounded bg-[#111A2E] hover:bg-slate-800 text-slate-300 border border-slate-700 text-xs flex items-center gap-1.5 transition-colors"
              >
                <Shuffle className="w-3 h-3" />
                <span>{isTh ? 'สุ่มโฟตอนใหม่' : 'New Random Photon'}</span>
              </button>
            </div>
          </div>

          {/* Interactive Flow Visual Diagram */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            
            {/* Alice Terminal */}
            <div className={`p-4 rounded-xl border space-y-2 transition-all ${
              currentStep >= 1 ? 'bg-[#0E172B] border-blue-500/40 text-slate-200' : 'bg-[#0A0F1E] border-slate-800 text-slate-500'
            }`}>
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="font-bold text-blue-300">ALICE (Sender)</span>
                <span className="text-[10px] text-slate-400">Step 1</span>
              </div>
              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">{isTh ? 'บิตสุ่ม:' : 'Bit:'}</span>
                  <span className="font-mono font-bold text-white text-sm">{aliceBit}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">{isTh ? 'ฐานสุ่ม:' : 'Basis:'}</span>
                  <span className="font-mono font-bold text-cyan-300">{aliceBasis}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">{isTh ? 'โพลาไรเซชัน:' : 'State:'}</span>
                  <span className="font-mono text-[11px] text-purple-300">{getPolarizationAngle(aliceBasis, aliceBit)}</span>
                </div>
              </div>
            </div>

            {/* Quantum Channel Middle */}
            <div className={`p-4 rounded-xl border text-center space-y-2 transition-all ${
              currentStep === 2 ? 'bg-cyan-950/60 border-cyan-400 text-cyan-200 shadow-[0_0_15px_rgba(0,229,255,0.25)]' : 'bg-[#0A0F1E] border-slate-800 text-slate-500'
            }`}>
              <div className="text-[11px] font-mono text-slate-400 uppercase">
                {isTh ? 'เส้นใยแก้วนำแสง (Quantum Channel)' : 'Optical Fiber Channel'}
              </div>
              <div className="py-2 flex items-center justify-center gap-2">
                <span className="w-3 h-0.5 bg-slate-700" />
                <span className={`w-3.5 h-3.5 rounded-full transition-all ${
                  currentStep === 2 ? 'bg-cyan-400 animate-ping' : 'bg-cyan-500/40'
                }`} />
                <span className="w-3 h-0.5 bg-slate-700" />
              </div>
              <div className="text-[11px] font-mono text-slate-400">
                λ = 1550 nm Single Photon
              </div>
            </div>

            {/* Bob Terminal */}
            <div className={`p-4 rounded-xl border space-y-2 transition-all ${
              currentStep >= 3 ? 'bg-[#0E172B] border-cyan-500/40 text-slate-200' : 'bg-[#0A0F1E] border-slate-800 text-slate-500'
            }`}>
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="font-bold text-cyan-300">BOB (Receiver)</span>
                <span className="text-[10px] text-slate-400">Step 3</span>
              </div>
              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">{isTh ? 'ฐานตรวจวัด:' : 'Basis:'}</span>
                  <span className="font-mono font-bold text-cyan-300">{bobBasis}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">{isTh ? 'ผลตรวจวัด:' : 'Measured:'}</span>
                  <span className="font-mono font-bold text-white text-sm">
                    {bobMeasuredBit !== null ? bobMeasuredBit : <span className="text-slate-600">Pending</span>}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">{isTh ? 'สถานะฐาน:' : 'Bases:'}</span>
                  <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                    basesMatch ? 'bg-emerald-950 text-emerald-300' : 'bg-amber-950 text-amber-300'
                  }`}>
                    {basesMatch ? (isTh ? 'ตรงกัน' : 'Match') : (isTh ? 'ต่างกัน' : 'Diff')}
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Stepper Navigation Buttons */}
          <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
            <button
              onClick={() => setCurrentStep((prev) => (Math.max(1, prev - 1) as 1 | 2 | 3 | 4))}
              disabled={currentStep === 1}
              className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs text-slate-300 transition-colors"
            >
              {isTh ? 'ย้อนกลับ' : 'Back'}
            </button>

            <button
              onClick={handleNextStep}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-400 hover:to-sky-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow-[0_0_12px_rgba(0,229,255,0.25)]"
            >
              <span>
                {currentStep === 4
                  ? (isTh ? 'สุ่มโฟตอนถัดไป (Next Photon)' : 'Next Random Photon')
                  : (isTh ? 'ดำเนินการขั้นถัดไป' : 'Proceed to Next Stage')}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Live Accumulating Sifted Key Table */}
        {siftedKeys.length > 0 && (
          <div className="p-4 rounded-xl bg-[#080E1E] border border-slate-800 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-slate-300 font-bold flex items-center gap-2">
                <Lock className="w-3.5 h-3.5 text-cyan-400" />
                <span>{isTh ? 'ตารางสรุปผลการแลกเปลี่ยนกุญแจ (Sifted Key Table)' : 'Sifted Key Generation Ledger'}</span>
              </span>
              <span className="text-cyan-300">
                {isTh ? 'กุญแจที่ใช้ได้:' : 'Retained Key Bits:'}{' '}
                <span className="font-extrabold text-emerald-400">
                  {siftedKeys.filter((s) => s.sifted).length}
                </span>{' '}
                / {siftedKeys.length} ({Math.round((siftedKeys.filter((s) => s.sifted).length / siftedKeys.length) * 100)}%)
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 text-[11px]">
                    <th className="py-1.5 px-2">#</th>
                    <th className="py-1.5 px-2">Alice Bit</th>
                    <th className="py-1.5 px-2">Alice Basis</th>
                    <th className="py-1.5 px-2">Bob Basis</th>
                    <th className="py-1.5 px-2">Bob Measured</th>
                    <th className="py-1.5 px-2">{isTh ? 'ผล Sifting' : 'Sifting Status'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {siftedKeys.slice(-8).map((rnd) => (
                    <tr key={rnd.id} className={rnd.sifted ? 'bg-cyan-950/20' : 'bg-transparent text-slate-500'}>
                      <td className="py-1.5 px-2 text-slate-400">{rnd.id}</td>
                      <td className="py-1.5 px-2 font-bold text-white">{rnd.aliceBit}</td>
                      <td className="py-1.5 px-2 text-cyan-300">{rnd.aliceBasis}</td>
                      <td className="py-1.5 px-2 text-purple-300">{rnd.bobBasis}</td>
                      <td className="py-1.5 px-2 font-bold text-white">{rnd.bobMeasuredBit}</td>
                      <td className="py-1.5 px-2">
                        {rnd.sifted ? (
                          <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold text-[11px]">
                            <CheckCircle2 className="w-3 h-3" /> {isTh ? 'เก็บเป็นกุญแจ' : 'Keep as Key'}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-slate-500 text-[11px]">
                            <XCircle className="w-3 h-3" /> {isTh ? 'คัดทิ้ง' : 'Discard'}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </EducationalAnimation>
  );
};
