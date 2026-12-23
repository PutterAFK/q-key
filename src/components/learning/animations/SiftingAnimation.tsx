import React, { useState } from 'react';
import { EducationalAnimation } from '../EducationalAnimation';
import { Language } from '../../../context/LanguageContext';
import { CheckCircle2, XCircle, Shuffle, Eye, Key, RotateCcw } from 'lucide-react';

interface SiftingAnimationProps {
  language: Language;
}

interface SiftingRow {
  index: number;
  aliceBit: 0 | 1;
  aliceBasis: '+' | '×';
  bobBasis: '+' | '×';
  bobBit: 0 | 1;
}

export const SiftingAnimation: React.FC<SiftingAnimationProps> = ({ language }) => {
  const isTh = language === 'th';

  const generateRows = (): SiftingRow[] => {
    return Array.from({ length: 8 }, (_, i) => {
      const aBit: 0 | 1 = Math.random() < 0.5 ? 0 : 1;
      const aBasis: '+' | '×' = Math.random() < 0.5 ? '+' : '×';
      const bBasis: '+' | '×' = Math.random() < 0.5 ? '+' : '×';
      // If bases match, bobBit = aBit, else 50/50
      const bBit: 0 | 1 = aBasis === bBasis ? aBit : Math.random() < 0.5 ? 0 : 1;
      return { index: i + 1, aliceBit: aBit, aliceBasis: aBasis, bobBasis: bBasis, bobBit: bBit };
    });
  };

  const [rows, setRows] = useState<SiftingRow[]>(() => generateRows());
  const [revealedSifting, setRevealedSifting] = useState<boolean>(true);

  const matchedRows = rows.filter((r) => r.aliceBasis === r.bobBasis);
  const siftedKeyAlice = matchedRows.map((r) => r.aliceBit).join('');
  const siftedKeyBob = matchedRows.map((r) => r.bobBit).join('');

  const handleRandomize = () => {
    setRows(generateRows());
  };

  const handleReset = () => {
    setRows(generateRows());
    setRevealedSifting(true);
  };

  return (
    <EducationalAnimation
      language={language}
      title={isTh ? 'กระบวนการคัดกรองฐานสาธารณะ (Public Basis Sifting Process)' : 'Public Basis Sifting & Raw Key Extraction'}
      subtitle={
        isTh
          ? 'สังเกตการเปรียบเทียบฐานระหว่าง Alice และ Bob ผ่านช่องทางสาธารณะ: เก็บเฉพาะบิตที่ใช้ฐานตรงกัน และคัดทิ้งบิตที่ฐานต่างกัน'
          : 'Witness Alice and Bob compare measurement bases over an authenticated classical channel to extract their shared sifted key.'
      }
      conceptTag={isTh ? 'โพรโทคอล BB84 / Sifting' : 'BB84 Sifting / Key Extraction'}
      onReset={handleReset}
      showPlaybackControls={false}
      whatHappened={{
        summary: isTh
          ? `จากการส่งโฟตอนทั้งหมด ${rows.length} บิต มีฐานตรงกัน ${matchedRows.length} บิต (${Math.round(
              (matchedRows.length / rows.length) * 100
            )}%) บิตเหล่านี้ถูกเก็บไว้เป็น "กุญแจดิบที่ผ่านการคัดกรอง (Sifted Key: [${siftedKeyAlice}])" ส่วนบิตที่ฐานไม่ตรงกันถูกคัดทิ้งทั้งหมด`
          : `Out of ${rows.length} transmitted photons, ${matchedRows.length} bases matched (${Math.round(
              (matchedRows.length / rows.length) * 100
            )}%). Alice and Bob retain these matching bits as their Raw Sifted Key [${siftedKeyAlice}] while discarding all mismatches.`,
        formula: '\\text{Sifted Key Yield} = \\frac{N_{\\text{matched}}}{N_{\\text{total}}} \\approx 50\\% \\quad (\\text{Basis Collision Probability} = 0.50)',
        points: [
          {
            title: isTh ? 'ความลับของบิตยังคงปลอดภัย 100%' : 'Absolute Secrecy of Key Bits',
            detail: isTh
              ? 'ในการคัดกรองฐาน ทั้งสองฝ่ายประกาศเฉพาะชื่อฐาน เช่น "+" หรือ "×" เท่านั้น ไม่เคยเปิดเผยค่า 0 หรือ 1 เลย ผู้ดักฟังจึงไม่ได้เบาะแสใดๆ ของตัวกุญแจ'
              : 'Alice and Bob broadcast only the basis symbols (+, ×) over the classical channel. Zero bit values (0, 1) are ever disclosed, maintaining complete confidentiality.',
          },
          {
            title: isTh ? 'การตรวจสอบความสอดคล้อง (Key Agreement)' : 'Perfect Key Agreement',
            detail: isTh
              ? 'ตราบใดที่ไม่มีการดักฟัง กุญแจของ Alice และ Bob ในตำแหน่งที่ฐานตรงกันจะตรงกัน 100% เสมอ (Error rate = 0%)'
              : 'In a noiseless channel with no eavesdropping, the sifted bits for Alice and Bob are mathematically identical.',
          },
        ],
      }}
    >
      <div className="space-y-6">
        {/* Actions Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setRevealedSifting((s) => !s)}
              className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                revealedSifting
                  ? 'bg-cyan-950/70 border-cyan-400 text-cyan-200'
                  : 'bg-[#111A2E] border-slate-700 text-slate-300'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>
                {revealedSifting
                  ? (isTh ? 'ซ่อนผลการเปรียบเทียบฐาน' : 'Hide Sifting')
                  : (isTh ? 'เปรียบเทียบฐานสาธารณะ (Sift Bases)' : 'Publicly Sift Bases')}
              </span>
            </button>

            <button
              onClick={handleRandomize}
              className="px-2.5 py-1.5 rounded-lg bg-[#111A2E] hover:bg-slate-800 text-slate-300 border border-slate-700 text-xs flex items-center gap-1.5 transition-colors"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>{isTh ? 'สุ่มชุดข้อมูลใหม่' : 'Generate New 8 Bits'}</span>
            </button>
          </div>

          <div className="text-xs font-mono text-cyan-300">
            {isTh ? 'อัตราคัดกรองได้:' : 'Yield:'}{' '}
            <span className="font-bold text-white">
              {matchedRows.length} / {rows.length} ({Math.round((matchedRows.length / rows.length) * 100)}%)
            </span>
          </div>
        </div>

        {/* Multi-Photon Comparison Matrix */}
        <div className="overflow-x-auto rounded-xl border border-slate-800 bg-[#070D1B]">
          <table className="w-full text-left text-xs font-mono border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-[#0C1428] text-slate-400 text-[11px]">
                <th className="py-2.5 px-3">Photon #</th>
                <th className="py-2.5 px-3">Alice Bit</th>
                <th className="py-2.5 px-3">Alice Basis</th>
                <th className="py-2.5 px-3">Bob Basis</th>
                <th className="py-2.5 px-3">Bob Measured</th>
                <th className="py-2.5 px-3">{isTh ? 'การเปรียบเทียบฐาน' : 'Basis Match'}</th>
                <th className="py-2.5 px-3">{isTh ? 'ผลลัพธ์ Sifted Key' : 'Sifted Key Action'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {rows.map((r) => {
                const matches = r.aliceBasis === r.bobBasis;
                return (
                  <tr
                    key={r.index}
                    className={`transition-colors ${
                      revealedSifting && matches
                        ? 'bg-emerald-950/20'
                        : revealedSifting && !matches
                        ? 'bg-rose-950/10 opacity-60'
                        : 'bg-transparent'
                    }`}
                  >
                    <td className="py-2 px-3 text-slate-400 font-bold">#{r.index}</td>
                    <td className="py-2 px-3 font-extrabold text-white">{r.aliceBit}</td>
                    <td className="py-2 px-3 text-cyan-300 font-bold">{r.aliceBasis}</td>
                    <td className="py-2 px-3 text-purple-300 font-bold">{r.bobBasis}</td>
                    <td className="py-2 px-3 font-extrabold text-white">{r.bobBit}</td>
                    <td className="py-2 px-3">
                      {revealedSifting ? (
                        matches ? (
                          <span className="inline-flex items-center gap-1 text-emerald-400 text-[11px] font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>{isTh ? 'ฐานตรงกัน (+ / +)' : 'Match'}</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-rose-400 text-[11px]">
                            <XCircle className="w-3.5 h-3.5" />
                            <span>{isTh ? 'ฐานต่างกัน' : 'Mismatch'}</span>
                          </span>
                        )
                      ) : (
                        <span className="text-slate-500 font-mono text-[11px]">[Hidden]</span>
                      )}
                    </td>
                    <td className="py-2 px-3">
                      {revealedSifting ? (
                        matches ? (
                          <span className="px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 font-bold text-[11px]">
                            {isTh ? `เก็บ [${r.aliceBit}]` : `Retain [${r.aliceBit}]`}
                          </span>
                        ) : (
                          <span className="text-slate-500 line-through text-[11px]">
                            {isTh ? 'คัดทิ้ง (Discard)' : 'Discarded'}
                          </span>
                        )
                      ) : (
                        <span className="text-slate-500">-</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Final Sifted Shared Key Box */}
        {revealedSifting && (
          <div className="p-4 rounded-xl bg-[#091224] border border-cyan-500/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-cyan-300 font-bold">
                <Key className="w-4 h-4 text-cyan-400" />
                <span>{isTh ? 'กุญแจร่วมที่สกัดได้สำเร็จ (Shared Sifted Key):' : 'Shared Sifted Secret Key:'}</span>
              </div>
              <div className="text-slate-400 text-[11px]">
                Alice: [{siftedKeyAlice}] · Bob: [{siftedKeyBob}]
              </div>
            </div>

            <div className="text-lg font-extrabold text-cyan-300 tracking-widest bg-slate-900 px-4 py-1.5 rounded-lg border border-cyan-500/40 shadow-[0_0_10px_rgba(0,229,255,0.2)]">
              {siftedKeyAlice || <span className="text-slate-600 text-xs">No matching bits</span>}
            </div>
          </div>
        )}
      </div>
    </EducationalAnimation>
  );
};
