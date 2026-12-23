import React, { useState } from 'react';
import { EducationalAnimation } from '../EducationalAnimation';
import { Language } from '../../../context/LanguageContext';
import { Binary, Dna, Shuffle, RefreshCw } from 'lucide-react';

interface BinaryAnimationProps {
  language: Language;
}

const BIT_WEIGHTS = [128, 64, 32, 16, 8, 4, 2, 1];
const POWERS = [7, 6, 5, 4, 3, 2, 1, 0];

export const BinaryAnimation: React.FC<BinaryAnimationProps> = ({ language }) => {
  const isTh = language === 'th';
  const [bits, setBits] = useState<number[]>([0, 1, 0, 1, 0, 0, 0, 1]); // 81 = 'Q'

  const decimalValue = bits.reduce((acc, bit, idx) => acc + bit * BIT_WEIGHTS[idx], 0);
  const hexValue = decimalValue.toString(16).toUpperCase().padStart(2, '0');
  const asciiChar = decimalValue >= 32 && decimalValue <= 126 ? String.fromCharCode(decimalValue) : null;

  const toggleBit = (index: number) => {
    setBits((prev) => {
      const copy = [...prev];
      copy[index] = copy[index] === 1 ? 0 : 1;
      return copy;
    });
  };

  const setPreset = (val: number) => {
    const clamped = Math.max(0, Math.min(255, val));
    const newBits = BIT_WEIGHTS.map((weight) => ((clamped & weight) ? 1 : 0));
    setBits(newBits);
  };

  const handleRandomize = () => {
    setBits(Array.from({ length: 8 }, () => (Math.random() > 0.5 ? 1 : 0)));
  };

  const handleReset = () => {
    setBits([0, 0, 0, 0, 0, 0, 0, 0]);
  };

  const activeWeights = bits
    .map((bit, idx) => (bit === 1 ? `${BIT_WEIGHTS[idx]}` : null))
    .filter(Boolean);

  const expansionFormula =
    activeWeights.length > 0 ? activeWeights.join(' + ') + ` = ${decimalValue}` : '0 = 0';

  return (
    <EducationalAnimation
      language={language}
      title={isTh ? 'ระบบเลขฐานสองและค่าประจำหลัก (8-Bit Register)' : 'Binary Number System & Positional Weights (8-Bit Register)'}
      subtitle={
        isTh
          ? 'คลิกเพื่อสลับบิต 0 หรือ 1 สังเกตการคูณค่าประจำหลัก 2ⁿ และการแปลงเป็นรหัส ASCII'
          : 'Toggle individual bits (0 or 1) to inspect positional powers of 2 (2ⁿ) and ASCII character mapping.'
      }
      conceptTag={isTh ? 'เลขฐานสอง / รหัสข้อมูล' : 'Binary Arithmetic / Data Representation'}
      onReset={handleReset}
      showPlaybackControls={false}
      whatHappened={{
        summary: isTh
          ? `ขณะนี้รีจิสเตอร์เก็บรหัสบิต [${bits.join(' ')}] ซึ่งมีค่าเท่ากับ ${decimalValue} ในฐานสิบ (0x${hexValue} ในฐานสิบหก) ${
              asciiChar ? `ตรงกับอักขระ ASCII "${asciiChar}"` : '(อยู่นอกช่วงอักขระที่พิมพ์ได้)'
            } การคำนวณเกิดจากผลรวมของบิตที่มีสถานะ 1 คูณกับค่าประจำหลัก 2ⁿ`
          : `The register currently holds bit sequence [${bits.join(' ')}], evaluating to decimal ${decimalValue} (0x${hexValue} in hexadecimal)${
              asciiChar ? ` corresponding to ASCII character '${asciiChar}'` : ''
            }. Every active bit (1) contributes its positional weight (2ⁿ) to the grand total.`,
        formula: `\\text{Decimal} = \\sum_{i=0}^{7} b_i \\cdot 2^i = ${expansionFormula}`,
        points: [
          {
            title: isTh ? 'หลักการค่าประจำหลัก (Positional Weight)' : 'Positional Weighting',
            detail: isTh
              ? 'แต่ละตำแหน่งจากขวาไปซ้ายมีน้ำหนักเพิ่มขึ้น 2 เท่าเสมอ (1, 2, 4, 8, 16, 32, 64, 128) ทำให้บิตเพียง 8 ตัวสามารถแทนค่าจำนวนเต็มได้ 256 สถานะ (0 ถึง 255)'
              : 'Each bit position from right to left doubles in value (1, 2, 4, 8, 16, 32, 64, 128). An 8-bit byte represents 2⁸ = 256 distinct numeric states (0 to 255).',
          },
          {
            title: isTh ? 'ความสำคัญต่อการเข้ารหัสลับควอนตัม (BB84)' : 'Relevance to BB84 Quantum Keys',
            detail: isTh
              ? 'กุญแจเข้ารหัสลับควอนตัม (Quantum Secret Key) เป็นลำดับของบิต 0 และ 1 ที่สุ่มอย่างแท้จริง ซึ่ง Alice และ Bob สกัดได้จากการวัดโพลาไรเซชันของโฟตอน'
              : 'Quantum cryptographic keys are purely random binary strings. Alice and Bob extract these shared raw bits by preparing and measuring single-photon polarization states.',
          },
        ],
      }}
    >
      <div className="space-y-6">
        {/* Presets and Actions Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-slate-800">
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-slate-400 mr-1">{isTh ? 'ค่าสำเร็จรูป:' : 'Presets:'}</span>
            <button
              onClick={() => setPreset(0)}
              className="px-2.5 py-1 rounded bg-[#111A2E] hover:bg-slate-800 text-slate-300 font-mono text-xs border border-slate-700/80 transition-colors"
            >
              0
            </button>
            <button
              onClick={() => setPreset(65)}
              className="px-2.5 py-1 rounded bg-[#111A2E] hover:bg-slate-800 text-slate-300 font-mono text-xs border border-slate-700/80 transition-colors"
            >
              65 ('A')
            </button>
            <button
              onClick={() => setPreset(81)}
              className="px-2.5 py-1 rounded bg-cyan-950/60 hover:bg-cyan-900/60 text-cyan-300 font-mono text-xs border border-cyan-500/40 transition-colors"
            >
              81 ('Q')
            </button>
            <button
              onClick={() => setPreset(170)}
              className="px-2.5 py-1 rounded bg-[#111A2E] hover:bg-slate-800 text-slate-300 font-mono text-xs border border-slate-700/80 transition-colors"
            >
              170 (10101010)
            </button>
            <button
              onClick={() => setPreset(255)}
              className="px-2.5 py-1 rounded bg-[#111A2E] hover:bg-slate-800 text-slate-300 font-mono text-xs border border-slate-700/80 transition-colors"
            >
              255 (11111111)
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleRandomize}
              className="px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-medium flex items-center gap-1.5 transition-colors"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>{isTh ? 'สุ่มบิตใหม่' : 'Randomize'}</span>
            </button>
            <button
              onClick={handleReset}
              className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
              title={isTh ? 'ล้างเป็น 0 ทั้งหมด' : 'Clear all'}
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 8-Bit Interactive Register Grid */}
        <div className="space-y-2">
          <div className="text-xs font-mono text-slate-400 flex items-center justify-between px-1">
            <span>MSB (Most Significant Bit)</span>
            <span>LSB (Least Significant Bit)</span>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5">
            {bits.map((bit, idx) => {
              const weight = BIT_WEIGHTS[idx];
              const power = POWERS[idx];
              const isActive = bit === 1;

              return (
                <button
                  key={idx}
                  onClick={() => toggleBit(idx)}
                  className={`relative p-3 rounded-xl border flex flex-col items-center justify-between gap-2 transition-all cursor-pointer group ${
                    isActive
                      ? 'bg-gradient-to-b from-cyan-950/70 to-blue-950/70 border-cyan-400 shadow-[0_0_15px_rgba(0,229,255,0.25)]'
                      : 'bg-[#0E1628] border-slate-800 hover:border-slate-700 text-slate-500'
                  }`}
                >
                  {/* Bit Index / Power */}
                  <div className="text-[10px] font-mono text-slate-400">
                    2<sup>{power}</sup>
                  </div>

                  {/* Primary Bit Value */}
                  <div
                    className={`text-2xl sm:text-3xl font-extrabold font-mono transition-transform group-hover:scale-105 ${
                      isActive ? 'text-cyan-300' : 'text-slate-500'
                    }`}
                  >
                    {bit}
                  </div>

                  {/* Positional Weight */}
                  <div
                    className={`text-[11px] font-mono font-medium ${
                      isActive ? 'text-cyan-200' : 'text-slate-500'
                    }`}
                  >
                    +{weight}
                  </div>

                  {/* Toggle Indicator */}
                  <div
                    className={`w-full h-1 rounded-full ${
                      isActive ? 'bg-cyan-400 shadow-[0_0_6px_#00E5FF]' : 'bg-slate-800'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Real-Time Conversion Display Deck */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Decimal */}
          <div className="p-4 rounded-xl bg-[#0F172A] border border-slate-800 space-y-1">
            <div className="text-[11px] font-mono text-slate-400 uppercase">
              {isTh ? 'ค่าฐานสิบ (Decimal)' : 'Decimal Value'}
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold font-mono text-white tabular-nums">
              {decimalValue}
            </div>
            <div className="text-[11px] text-slate-500 font-mono">
              Base 10: [0 - 255]
            </div>
          </div>

          {/* Hexadecimal */}
          <div className="p-4 rounded-xl bg-[#0F172A] border border-slate-800 space-y-1">
            <div className="text-[11px] font-mono text-slate-400 uppercase">
              {isTh ? 'ค่าฐานสิบหก (Hexadecimal)' : 'Hexadecimal'}
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold font-mono text-cyan-300 tabular-nums">
              0x{hexValue}
            </div>
            <div className="text-[11px] text-slate-500 font-mono">
              Byte size: 8 bits (1 Byte)
            </div>
          </div>

          {/* ASCII Mapping */}
          <div className="p-4 rounded-xl bg-[#0F172A] border border-slate-800 space-y-1">
            <div className="text-[11px] font-mono text-slate-400 uppercase">
              {isTh ? 'อักขระ ASCII (ASCII Char)' : 'ASCII Character'}
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold font-mono text-purple-300">
              {asciiChar ? `'${asciiChar}'` : <span className="text-slate-600 text-lg">N/A</span>}
            </div>
            <div className="text-[11px] text-slate-500">
              {asciiChar
                ? (isTh ? 'อักขระมาตรฐาน 7-bit/8-bit' : 'Standard printable glyph')
                : (isTh ? 'รหัสควบคุม / นอกช่วงพิมพ์' : 'Control / non-printable code')}
            </div>
          </div>
        </div>
      </div>
    </EducationalAnimation>
  );
};
