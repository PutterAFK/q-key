import React from 'react';
import { GitCompareArrows } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const ProtocolComparisonCard: React.FC = () => {
  const { language } = useLanguage();
  const isTh = language === 'th';

  const rows = [
    {
      label: isTh ? 'หลักการทางควอนตัม' : 'Quantum Principle',
      bb84: isTh ? 'โพลาไรเซชันของโฟตอนเดี่ยว (Prepare-and-Measure)' : 'Single-photon polarization (Prepare-and-Measure)',
      e91: isTh ? 'ความพัวพันทางควอนตัม (Entanglement) + ทฤษฎีบท Bell' : 'Quantum entanglement + Bell inequality (CHSH)',
    },
    {
      label: isTh ? 'แหล่งกำเนิดโฟตอน' : 'Photon Source',
      bb84: isTh ? 'Alice ส่งโฟตอนสุ่มฐาน (+ / ×)' : 'Alice sends single photons in random bases (+ / ×)',
      e91: isTh ? 'แหล่งคู่โฟตอนพัวพัน (EPR pair)' : 'Entangled photon-pair source (EPR pair)',
    },
    {
      label: isTh ? 'การตรวจจับการดักฟัง' : 'Eavesdropper Detection',
      bb84: isTh ? 'ตรวจค่า QBER (เกณฑ์ Shor–Preskill < 11%)' : 'QBER check (Shor–Preskill bound < 11%)',
      e91: isTh ? 'ทดสอบการละเมิด Bell Inequality (S ≤ 2√2)' : 'Bell inequality violation test (S ≤ 2√2)',
    },
    {
      label: isTh ? 'ความซับซ้อนของอุปกรณ์' : 'Hardware Complexity',
      bb84: isTh ? 'ปานกลาง — นิยมใช้จริงมากที่สุด' : 'Moderate — most widely deployed in practice',
      e91: isTh ? 'สูงกว่า — ต้องรักษาสภาพ Entanglement' : 'Higher — requires preserving entanglement',
    },
    {
      label: isTh ? 'ตัวอย่างการใช้งาน' : 'Real-World Use',
      bb84: isTh ? 'เครือข่ายไฟเบอร์ในเมือง (เช่น Tokyo QKD)' : 'Metropolitan fiber networks (e.g., Tokyo QKD)',
      e91: isTh ? 'งานวิจัย Quantum Repeater / ดาวเทียม' : 'Quantum repeaters & satellite experiments',
    },
  ];

  return (
    <section className="rounded-2xl bg-[#12141a] border border-white/[0.08] p-5 sm:p-6 space-y-4">
      <div className="flex items-center gap-2 border-b border-white/[0.08] pb-4">
        <GitCompareArrows className="w-4 h-4 text-sky-400" />
        <h3 className="text-sm font-semibold text-zinc-100">
          {isTh ? 'เปรียบเทียบโปรโตคอล BB84 และ E91' : 'Protocol Comparison: BB84 vs E91'}
        </h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-white/[0.08] text-zinc-400 font-mono">
              <th className="py-2.5 pr-4 font-medium">{isTh ? 'หัวข้อ' : 'Feature'}</th>
              <th className="py-2.5 px-4 font-semibold text-zinc-100">BB84 (1984)</th>
              <th className="py-2.5 pl-4 font-semibold text-sky-400">E91 (1991)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.06]">
            {rows.map((row) => (
              <tr key={row.label} className="hover:bg-white/[0.02] transition-colors">
                <td className="py-3 pr-4 text-zinc-400 font-medium whitespace-nowrap">{row.label}</td>
                <td className="py-3 px-4 text-zinc-200">{row.bb84}</td>
                <td className="py-3 pl-4 text-zinc-200">{row.e91}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};
