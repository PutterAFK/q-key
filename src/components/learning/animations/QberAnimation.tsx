import React, { useState } from 'react';
import { EducationalAnimation } from '../EducationalAnimation';
import { Language } from '../../../context/LanguageContext';
import { ShieldAlert, CheckCircle2, AlertTriangle, Sliders, Hash, Lock } from 'lucide-react';

interface QberAnimationProps {
  language: Language;
}

export const QberAnimation: React.FC<QberAnimationProps> = ({ language }) => {
  const isTh = language === 'th';

  const [eveInterceptionPct, setEveInterceptionPct] = useState<number>(0); // 0 to 100%
  const [opticalNoisePct, setOpticalNoisePct] = useState<number>(1.5); // 0 to 5%

  // Theoretical QBER = Optical Noise + 0.25 * Eve Interception
  const theoreticalQber = opticalNoisePct + 0.25 * eveInterceptionPct;
  const isSecure = theoreticalQber < 11.0;

  // Sample 16-bit key comparison
  // Generate deterministically based on eveInterceptionPct
  const aliceBits = [1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 1];
  
  // Predict flipped positions
  const numErrors = Math.round((aliceBits.length * theoreticalQber) / 100);
  const bobBits = aliceBits.map((b, idx) => {
    // flip bits if index < numErrors
    return idx < numErrors ? (b === 0 ? 1 : 0) : b;
  });

  const handleReset = () => {
    setEveInterceptionPct(0);
    setOpticalNoisePct(1.5);
  };

  return (
    <EducationalAnimation
      language={language}
      title={isTh ? 'อัตราความผิดพลาดของบิตควอนตัมและเกณฑ์ความปลอดภัย (QBER & Security Bound)' : 'Quantum Bit Error Rate (QBER) & Security Thresholds'}
      subtitle={
        isTh
          ? 'ปรับระดับการแทรกแซงของ Eve สังเกตการเพิ่มขึ้นของ QBER และขีดจำกัดความปลอดภัย 11% ที่ใช้ตัดสินใจว่าจะสกัดกุญแจต่อหรือยกเลิก'
          : 'Adjust Eve’s interception rate, monitor QBER elevation, and inspect the 11% Shor-Preskill security bound for secret key generation.'
      }
      conceptTag={isTh ? 'ความปลอดภัยควอนตัม / QBER' : 'Quantum Security / QBER & Thresholds'}
      onReset={handleReset}
      showPlaybackControls={false}
      whatHappened={{
        summary: isTh
          ? `ขณะนี้อัตราการแทรกแซงของ Eve อยู่ที่ ${eveInterceptionPct}% รวมกับสัญญาณรบกวนแสงในระบบ ${opticalNoisePct}% ทำให้ได้ค่า QBER รวม = ${theoreticalQber.toFixed(
              1
            )}%. ${
              isSecure
                ? 'ค่า QBER อยู่ต่ำกว่าเกณฑ์ 11% (ปลอดภัย)! Alice และ Bob สามารถใช้กระบวนการ Error Correction (Cascade) และ Privacy Amplification เพื่อกำจัดข้อมูลรั่วไหลและสกัดกุญแจลับสมบูรณ์ได้'
                : 'ค่า QBER สูงเกินเกณฑ์ 11% (ไม่ปลอดภัย)! ทฤษฎีข้อมูลของชอร์-เพรสคิลล์พิสูจน์ว่า Eve อาจรู้ข้อมูลกุญแจมากเกินไป ระบบต้องยกเลิก (ABORT) และทิ้งกุญแจทันที'
            }`
          : `At ${eveInterceptionPct}% Eve interception and ${opticalNoisePct}% baseline detector noise, the channel exhibits QBER = ${theoreticalQber.toFixed(
              1
            )}%. ${
              isSecure
                ? 'QBER is strictly below 11% (Secure). Alice and Bob safely apply Cascade error correction and universal hash privacy amplification to distill an unconditionally secure key.'
                : 'QBER exceeds the 11% Shor-Preskill threshold (Insecure). Eve holds too much mutual information; the protocol unconditionally ABORTS and discards the key.'
            }`,
        formula: `\\text{QBER} = \\frac{N_{\\text{error}}}{N_{\\text{sample}}} = \\text{Noise}_{\\text{opt}} + 0.25 \\times \\text{Eve}_{\\text{rate}} = ${opticalNoisePct}\\% + (0.25 \\times ${eveInterceptionPct}\\%) = ${theoreticalQber.toFixed(1)}\\%`,
        points: [
          {
            title: isTh ? 'ทำไมขีดจำกัดความปลอดภัยจึงอยู่ที่ 11%?' : 'Why is the Threshold Exactly 11%?',
            detail: isTh
              ? 'ปี 2000 Shor และ Preskill พิสูจน์ว่าเมื่อ QBER ต่ำกว่า ~11% ข้อมูลร่วม (Mutual Information) ระหว่าง Alice และ Bob จะมากกว่าข้อมูลที่ Eve แอบรู้ ทำให้สามารถย่อกุญแจ (Privacy Amplification) จน Eve เหลือข้อมูลเป็นศูนย์ได้'
              : 'The Shor-Preskill security proof establishes that below 11% QBER, Alice and Bob’s mutual information strictly exceeds Eve’s information, enabling positive secret key rate distillation.',
          },
          {
            title: isTh ? 'Privacy Amplification (การบีบอัดกุญแจ)' : 'Privacy Amplification via Universal Hashing',
            detail: isTh
              ? 'หลังแก้บิตผิดพลาด ทั้งสองฝ่ายจะบีบอัดกุญแจดิบให้สั้นลงด้วย Universal Hash Function ข้อมูลที่ Eve แอบดักฟังไปได้จะถูกทำลายจนหมดสิ้น เหลือเพียงกุญแจลับบริสุทธิ์'
              : 'Post-error-correction hashing compresses the sifted key string, exponentially reducing Eve’s maximum partial knowledge to virtually zero.',
          },
        ],
      }}
    >
      <div className="space-y-6">
        {/* Sliders Deck */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-2 border-b border-slate-800">
          
          {/* Eve Interception Slider */}
          <div className="p-3.5 rounded-xl bg-[#0E1628] border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-rose-300 font-bold flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
                <span>{isTh ? 'อัตราการดักฟังของ Eve:' : 'Eve Interception Rate:'}</span>
              </span>
              <span className="text-white font-extrabold text-sm">{eveInterceptionPct}%</span>
            </div>

            <input
              type="range"
              min="0"
              max="100"
              step="5"
              value={eveInterceptionPct}
              onChange={(e) => setEveInterceptionPct(Number(e.target.value))}
              className="w-full accent-rose-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
            />

            <div className="flex justify-between text-[10px] font-mono text-slate-500">
              <span>0% (ไม่มี Eve)</span>
              <span>50% (ดักฟังครึ่งหนึ่ง)</span>
              <span>100% (ดักฟังทุกตัว)</span>
            </div>
          </div>

          {/* Optical Baseline Noise Slider */}
          <div className="p-3.5 rounded-xl bg-[#0E1628] border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-cyan-300 font-bold flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-cyan-400" />
                <span>{isTh ? 'สัญญาณรบกวนแสงพื้นฐาน (Dark Counts):' : 'Baseline Optical Noise:'}</span>
              </span>
              <span className="text-white font-extrabold text-sm">{opticalNoisePct}%</span>
            </div>

            <input
              type="range"
              min="0.5"
              max="5.0"
              step="0.5"
              value={opticalNoisePct}
              onChange={(e) => setOpticalNoisePct(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
            />

            <div className="flex justify-between text-[10px] font-mono text-slate-500">
              <span>0.5% (ฮาร์ดแวร์ชั้นเลิศ)</span>
              <span>2.5% (ใยแก้วทั่วไป)</span>
              <span>5.0% (สัญญาณรบกวนสูง)</span>
            </div>
          </div>

        </div>

        {/* QBER Gauge & Security Decision Bar */}
        <div className="p-4 rounded-xl bg-[#070D1B] border border-cyan-500/30 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono">
            <div>
              <span className="text-slate-400 uppercase">{isTh ? 'อัตราความผิดพลาดของบิตควอนตัม (QBER):' : 'Calculated QBER:'} </span>
              <span className={`text-xl font-extrabold ${isSecure ? 'text-cyan-300' : 'text-rose-400'}`}>
                {theoreticalQber.toFixed(2)}%
              </span>
            </div>

            <div className={`px-3 py-1 rounded-full border text-xs font-bold inline-flex items-center gap-1.5 ${
              isSecure
                ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-300'
                : 'bg-rose-950/80 border-rose-500/50 text-rose-300'
            }`}>
              {isSecure ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{isTh ? 'ช่องสัญญาณปลอดภัย (SECURE < 11%)' : 'SECURE (QBER < 11%)'}</span>
                </>
              ) : (
                <>
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>{isTh ? 'ตรวจพบผู้ดักฟัง! สั่งยกเลิก (ABORT ≥ 11%)' : 'COMPROMISED (ABORT ≥ 11%)'}</span>
                </>
              )}
            </div>
          </div>

          {/* Linear Threshold Gauge */}
          <div className="relative pt-3 pb-2">
            <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden relative">
              <div
                className={`h-full transition-all duration-200 ${
                  isSecure ? 'bg-gradient-to-r from-emerald-500 to-cyan-400' : 'bg-rose-500 shadow-[0_0_8px_#F43F5E]'
                }`}
                style={{ width: `${Math.min(100, (theoreticalQber / 30) * 100)}%` }}
              />
            </div>

            {/* 11% Shor-Preskill boundary line */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-amber-400 z-10"
              style={{ left: `${(11 / 30) * 100}%` }}
            >
              <span className="absolute -top-4 -left-7 text-[9px] font-mono text-amber-300 font-bold bg-slate-900 px-1 rounded border border-amber-500/40">
                11% Limit
              </span>
            </div>
          </div>

          <div className="flex justify-between text-[10px] font-mono text-slate-500">
            <span>0% (Ideal)</span>
            <span className="text-amber-400 font-bold">11.0% (Shor-Preskill Threshold)</span>
            <span>30% (Severe Interception)</span>
          </div>
        </div>

        {/* 16-Bit Sample Key Verification Comparison */}
        <div className="p-4 rounded-xl bg-[#091224] border border-slate-800 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-slate-300 font-bold flex items-center gap-1.5">
              <Hash className="w-3.5 h-3.5 text-cyan-400" />
              <span>{isTh ? 'การเปรียบเทียบบิตสุ่มตัวอย่าง (Sample 16 Bits):' : 'Sample Sifted Key Bit Comparison:'}</span>
            </span>
            <span className="text-slate-400 text-[11px]">
              {numErrors} {isTh ? 'บิตผิดพลาด' : 'bit errors'} ({((numErrors / aliceBits.length) * 100).toFixed(0)}%)
            </span>
          </div>

          {/* Alice Bits */}
          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="w-16 text-slate-400 shrink-0">Alice:</span>
            <div className="flex flex-wrap gap-1">
              {aliceBits.map((b, idx) => (
                <span
                  key={idx}
                  className="w-6 h-6 rounded flex items-center justify-center font-bold bg-[#111A2E] text-slate-200 border border-slate-700"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>

          {/* Bob Bits */}
          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="w-16 text-slate-400 shrink-0">Bob:</span>
            <div className="flex flex-wrap gap-1">
              {bobBits.map((b, idx) => {
                const isError = b !== aliceBits[idx];
                return (
                  <span
                    key={idx}
                    className={`w-6 h-6 rounded flex items-center justify-center font-bold border transition-colors ${
                      isError
                        ? 'bg-rose-950/80 border-rose-500 text-rose-300 shadow-[0_0_6px_rgba(244,63,94,0.4)]'
                        : 'bg-[#111A2E] border-slate-700 text-slate-200'
                    }`}
                  >
                    {b}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="text-[11px] text-slate-400 pt-1">
            {numErrors > 0 ? (
              <span className="text-rose-300">
                {isTh
                  ? `ตรวจพบข้อผิดพลาด ${numErrors} บิต (ช่องสีแดง) จากการดักฟังหรือสัญญาณรบกวน`
                  : `Detected ${numErrors} flipped bit(s) (highlighted in red) resulting from noise or interception.`}
              </span>
            ) : (
              <span className="text-emerald-300">
                {isTh ? 'กุญแจของทั้งสองฝ่ายตรงกัน 100% ไม่มีข้อผิดพลาด' : 'All sample bits match with 100% fidelity.'}
              </span>
            )}
          </div>
        </div>
      </div>
    </EducationalAnimation>
  );
};
