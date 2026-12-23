import React, { useState } from 'react';
import { EducationalAnimation } from '../EducationalAnimation';
import { Language } from '../../../context/LanguageContext';
import { Lock, Unlock, Key, Shuffle, ArrowDown, CheckCircle2 } from 'lucide-react';

interface OneTimePadAnimationProps {
  language: Language;
}

export const OneTimePadAnimation: React.FC<OneTimePadAnimationProps> = ({ language }) => {
  const isTh = language === 'th';

  // 8 bits: Plaintext M, Key K
  const [plaintext, setPlaintext] = useState<number[]>([0, 1, 0, 0, 1, 0, 1, 1]); // 'K'
  const [key, setKey] = useState<number[]>([1, 0, 1, 1, 0, 1, 0, 0]);

  // Ciphertext C = M XOR K
  const ciphertext = plaintext.map((m, i) => m ^ key[i]);

  // Decrypted M' = C XOR K
  const decrypted = ciphertext.map((c, i) => c ^ key[i]);

  const togglePlaintextBit = (idx: number) => {
    setPlaintext((prev) => {
      const copy = [...prev];
      copy[idx] = copy[idx] === 1 ? 0 : 1;
      return copy;
    });
  };

  const toggleKeyBit = (idx: number) => {
    setKey((prev) => {
      const copy = [...prev];
      copy[idx] = copy[idx] === 1 ? 0 : 1;
      return copy;
    });
  };

  const randomizeKey = () => {
    setKey(Array.from({ length: 8 }, () => (Math.random() > 0.5 ? 1 : 0)));
  };

  const resetAll = () => {
    setPlaintext([0, 1, 0, 0, 1, 0, 1, 1]);
    setKey([1, 0, 1, 1, 0, 1, 0, 0]);
  };

  // Convert binary to ASCII char if printable
  const toAscii = (bits: number[]) => {
    const val = bits.reduce((acc, b, i) => acc + b * Math.pow(2, 7 - i), 0);
    return val >= 32 && val <= 126 ? `'${String.fromCharCode(val)}'` : `(0x${val.toString(16).toUpperCase()})`;
  };

  return (
    <EducationalAnimation
      language={language}
      title={isTh ? 'การเข้ารหัส One-Time Pad ด้วยโอเปอเรชัน XOR' : 'One-Time Pad Encryption via Bitwise XOR'}
      subtitle={
        isTh
          ? 'ทดลองสลับบิตข้อความ (Plaintext) หรือกุญแจ (Key) สังเกตผลลัพธ์ Ciphertext และการถอดรหัสกลับคืนได้อย่างสมบูรณ์แบบ'
          : 'Toggle Plaintext or Key bits to observe live XOR encryption into Ciphertext and symmetric decryption back to the original message.'
      }
      conceptTag={isTh ? 'ความลับแบบสมบูรณ์ / XOR Logic' : 'Perfect Secrecy / XOR Logic'}
      onReset={resetAll}
      showPlaybackControls={false}
      whatHappened={{
        summary: isTh
          ? `เมื่อข้อความต้นฉบับ [${plaintext.join('')}] (${toAscii(plaintext)}) รวมกับกุญแจลับ [${key.join('')}] ด้วย XOR (⊕) จะได้รหัสลับ Ciphertext [${ciphertext.join('')}]. และเมื่อนำ Ciphertext มา XOR ด้วยกุญแจเดิมอีกครั้ง (C ⊕ K) จะได้ข้อความเดิม [${decrypted.join('')}] คืนมาเสมอ!`
          : `Combining Plaintext [${plaintext.join('')}] (${toAscii(plaintext)}) with Secret Key [${key.join('')}] via XOR (⊕) produces Ciphertext [${ciphertext.join('')}]. Re-applying the exact same key to the ciphertext (C ⊕ K) deterministically restores the original plaintext [${decrypted.join('')}].`,
        formula: 'C_i = M_i \\oplus K_i, \\quad M_i = C_i \\oplus K_i \\quad (K_i \\in \\{0, 1\\})',
        points: [
          {
            title: isTh ? 'เงื่อนไขความลับสมบูรณ์ของแชนนอน (Shannon Perfect Secrecy)' : "Shannon's Perfect Secrecy Theorem",
            detail: isTh
              ? 'หากกุญแจมีความยาวเท่ากับข้อความ สุ่มอย่างสมบูรณ์ และใช้เพียงครั้งเดียวแล้วทิ้ง (One-Time) ผู้ดักฟังจะไม่สามารถถอดรหัสได้เลยแม้จะมีคอมพิวเตอร์เร็วเพียงใด'
              : 'If the key is truly random, as long as the message, and never reused, the ciphertext yields zero statistical mutual information to an eavesdropper: P(M|C) = P(M).',
          },
          {
            title: isTh ? 'ความเชื่อมโยงกับ BB84 QKD' : 'Why QKD Solves the OTP Dilemma',
            detail: isTh
              ? 'One-Time Pad มีความปลอดภัยสูงสุดในทางคณิตศาสตร์ แต่มีปัญหาใหญ่คือ "จะส่งกุญแจสุ่มให้ผู้รับอย่างปลอดภัยได้อย่างไร?" ซึ่ง BB84 QKD คือเทคโนโลยีควอนตัมที่มาแก้ไขปัญหานี้โดยเฉพาะ'
              : 'OTP is theoretically unbreakable, but requires pre-sharing identical random keys. BB84 Quantum Key Distribution solves this exact key distribution bottleneck using the laws of quantum physics.',
          },
        ],
      }}
    >
      <div className="space-y-6">
        {/* Controls Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-slate-800">
          <div className="text-xs text-slate-400">
            {isTh ? 'คลิกที่บิตด้านล่างเพื่อเปลี่ยนค่า (0 ↔ 1)' : 'Click on any bit to toggle (0 ↔ 1):'}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={randomizeKey}
              className="px-3 py-1.5 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 border border-purple-500/30 text-xs font-medium flex items-center gap-1.5 transition-colors"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>{isTh ? 'สุ่มกุญแจลับใหม่' : 'Generate Random Key'}</span>
            </button>
          </div>
        </div>

        {/* Layer 1: Plaintext M */}
        <div className="p-4 rounded-xl bg-[#0E1628] border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 font-mono font-semibold text-slate-300">
              <Unlock className="w-3.5 h-3.5 text-slate-400" />
              <span>{isTh ? '1. ข้อความต้นฉบับ (Plaintext M)' : '1. Plaintext Message (M)'}</span>
            </div>
            <span className="font-mono text-cyan-400 font-bold">{toAscii(plaintext)}</span>
          </div>

          <div className="grid grid-cols-8 gap-2">
            {plaintext.map((bit, idx) => (
              <button
                key={idx}
                onClick={() => togglePlaintextBit(idx)}
                className={`py-2.5 rounded-lg font-mono font-bold text-base transition-all border ${
                  bit === 1
                    ? 'bg-blue-950/70 border-blue-500 text-blue-200 shadow-[0_0_8px_rgba(59,130,246,0.3)]'
                    : 'bg-[#0B101E] border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                {bit}
              </button>
            ))}
          </div>
        </div>

        {/* Operation Indicator: XOR Symbol */}
        <div className="flex items-center justify-center gap-3 text-xs font-mono text-cyan-400">
          <div className="h-px bg-slate-800 flex-1" />
          <div className="px-3 py-1 rounded-full bg-[#111A2E] border border-cyan-500/30 text-cyan-300 font-bold">
            ⊕ BITWISE XOR
          </div>
          <div className="h-px bg-slate-800 flex-1" />
        </div>

        {/* Layer 2: Secret Key K */}
        <div className="p-4 rounded-xl bg-[#0E1628] border border-purple-500/30 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 font-mono font-semibold text-purple-300">
              <Key className="w-3.5 h-3.5 text-purple-400" />
              <span>{isTh ? '2. กุญแจลับเฉพาะ (Secret Key K - One Time Only)' : '2. Secret Key (K - Used Once)'}</span>
            </div>
            <span className="font-mono text-purple-400 font-bold">{toAscii(key)}</span>
          </div>

          <div className="grid grid-cols-8 gap-2">
            {key.map((bit, idx) => (
              <button
                key={idx}
                onClick={() => toggleKeyBit(idx)}
                className={`py-2.5 rounded-lg font-mono font-bold text-base transition-all border ${
                  bit === 1
                    ? 'bg-purple-950/70 border-purple-500 text-purple-200 shadow-[0_0_8px_rgba(168,85,247,0.3)]'
                    : 'bg-[#0B101E] border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                {bit}
              </button>
            ))}
          </div>
        </div>

        {/* Equals Sign */}
        <div className="flex items-center justify-center">
          <ArrowDown className="w-5 h-5 text-slate-500" />
        </div>

        {/* Layer 3: Ciphertext C = M XOR K */}
        <div className="p-4 rounded-xl bg-[#091224] border border-cyan-500/40 space-y-2 shadow-[0_0_15px_rgba(0,229,255,0.1)]">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 font-mono font-semibold text-cyan-300">
              <Lock className="w-3.5 h-3.5 text-cyan-400" />
              <span>{isTh ? '3. ข้อความเข้ารหัสแล้ว (Ciphertext C = M ⊕ K)' : '3. Resulting Ciphertext (C = M ⊕ K)'}</span>
            </div>
            <span className="font-mono text-cyan-300 font-bold">{toAscii(ciphertext)}</span>
          </div>

          <div className="grid grid-cols-8 gap-2">
            {ciphertext.map((bit, idx) => (
              <div
                key={idx}
                className="py-2.5 rounded-lg font-mono font-extrabold text-base text-center bg-cyan-950/80 border border-cyan-400 text-cyan-200 shadow-[0_0_10px_rgba(0,229,255,0.25)]"
              >
                {bit}
              </div>
            ))}
          </div>
        </div>

        {/* Decryption Verification Box */}
        <div className="p-3.5 rounded-xl bg-[#0F172A] border border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-emerald-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              {isTh
                ? 'การถอดรหัสของ Bob: C ⊕ K ='
                : 'Bob Decryption: C ⊕ K ='}
            </span>
            <span className="font-mono font-bold text-white bg-slate-900 px-2 py-0.5 rounded border border-slate-700">
              [{decrypted.join('')}]
            </span>
            <span className="text-slate-400">({toAscii(decrypted)})</span>
          </div>

          <div className="text-[11px] font-mono text-emerald-400 font-semibold">
            {isTh ? '✓ ข้อความตรงกับต้นฉบับ 100%' : '✓ 100% Match with Original Plaintext'}
          </div>
        </div>
      </div>
    </EducationalAnimation>
  );
};
