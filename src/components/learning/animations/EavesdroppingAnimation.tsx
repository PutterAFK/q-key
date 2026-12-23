import React, { useState } from 'react';
import { EducationalAnimation } from '../EducationalAnimation';
import { Language } from '../../../context/LanguageContext';
import { ShieldAlert, AlertTriangle, CheckCircle2, Shuffle, Play } from 'lucide-react';

interface EavesdroppingAnimationProps {
  language: Language;
}

export const EavesdroppingAnimation: React.FC<EavesdroppingAnimationProps> = ({ language }) => {
  const isTh = language === 'th';

  const [eveActive, setEveActive] = useState<boolean>(true);
  const [aliceBasis, setAliceBasis] = useState<'+' | '×'>('+');
  const [aliceBit, setAliceBit] = useState<0 | 1>(0);
  const [eveBasis, setEveBasis] = useState<'+' | '×'>('×'); // Eve guesses wrong basis by default
  const [bobBasis, setBobBasis] = useState<'+' | '×'>('+'); // Bob matches Alice

  const [testResult, setTestResult] = useState<{
    eveMeasured: 0 | 1;
    bobMeasured: 0 | 1;
    evePerturbed: boolean;
    errorDetected: boolean;
  } | null>(null);

  const handleTestTransmission = () => {
    let eveMeasured: 0 | 1;
    let transmittedToBobBasis: '+' | '×';
    let transmittedToBobBit: 0 | 1;
    let evePerturbed = false;

    if (eveActive) {
      // Eve intercepts and measures
      const eveBasisMatchesAlice = eveBasis === aliceBasis;
      if (eveBasisMatchesAlice) {
        eveMeasured = aliceBit;
      } else {
        eveMeasured = Math.random() < 0.5 ? 0 : 1; // Eve collapsed the state!
        evePerturbed = true;
      }

      // Eve prepares new photon in her measured state and resends to Bob
      transmittedToBobBasis = eveBasis;
      transmittedToBobBit = eveMeasured;
    } else {
      eveMeasured = aliceBit;
      transmittedToBobBasis = aliceBasis;
      transmittedToBobBit = aliceBit;
    }

    // Bob measures the photon that arrives
    let bobMeasured: 0 | 1;
    if (bobBasis === transmittedToBobBasis) {
      bobMeasured = transmittedToBobBit;
    } else {
      bobMeasured = Math.random() < 0.5 ? 0 : 1;
    }

    // Alice and Bob both used '+' basis, so if bobMeasured != aliceBit, Eve is caught!
    const errorDetected = aliceBasis === bobBasis && bobMeasured !== aliceBit;

    setTestResult({
      eveMeasured,
      bobMeasured,
      evePerturbed,
      errorDetected,
    });
  };

  const handleRandomize = () => {
    const aBit: 0 | 1 = Math.random() < 0.5 ? 0 : 1;
    const aBasis: '+' | '×' = Math.random() < 0.5 ? '+' : '×';
    const eBasis: '+' | '×' = Math.random() < 0.5 ? '+' : '×';
    const bBasis: '+' | '×' = aBasis; // Keep Bob matching Alice to illustrate error injection
    setAliceBit(aBit);
    setAliceBasis(aBasis);
    setEveBasis(eBasis);
    setBobBasis(bBasis);
    setTestResult(null);
  };

  const handleReset = () => {
    setEveActive(true);
    setAliceBasis('+');
    setAliceBit(0);
    setEveBasis('×');
    setBobBasis('+');
    setTestResult(null);
  };

  return (
    <EducationalAnimation
      language={language}
      title={isTh ? 'การดักฟังแบบดัก-ส่งใหม่และทฤษฎีห้ามทำซ้ำ (Intercept-Resend & No-Cloning)' : 'Intercept-Resend Attack & The No-Cloning Theorem'}
      subtitle={
        isTh
          ? 'สำรวจว่าทำไมผู้ดักฟัง (Eve) ไม่สามารถแอบคัดลอกสถานะควอนตัมได้ และการตรวจวัดของ Eve ทำให้เกิดการรบกวน (Perturbation) ที่ Bob ตรวจจับได้อย่างไร'
          : 'Discover why the No-Cloning theorem forbids quantum state copying, and how Eve’s intercept-resend attack injects detectable errors.'
      }
      conceptTag={isTh ? 'ความปลอดภัยควอนตัม / No-Cloning' : 'Quantum Security / No-Cloning Theorem'}
      onReset={handleReset}
      showPlaybackControls={false}
      whatHappened={{
        summary: isTh
          ? `Alice ส่งบิต ${aliceBit} ในฐาน ${aliceBasis} ไปยัง Bob ซึ่งตั้งฐาน ${bobBasis} ไว้ตรงกัน ${
              eveActive
                ? `Eve เข้าแทรกแซงและวัดด้วยฐาน ${eveBasis} ${
                    eveBasis !== aliceBasis
                      ? `(ฐานผิด!) ส่งผลให้ฟังก์ชันคลื่นยุบตัว และเมื่อ Eve ส่งโฟตอนใหม่ไปให้ Bob จะทำให้เกิดโอกาสผิดพลาดสูงถึง 25% ในกุญแจ Sifted Key!`
                      : 'แม้ครั้งนี้ Eve จะเดาฐานถูก แต่ในทางสถิติ Eve จะเดาผิดครึ่งหนึ่งเสมอ'
                  }`
                : 'ไม่มีการดักฟัง โฟตอนเดินทางถึง Bob โดยไม่ถูกรบกวน'
            }`
          : `Alice transmits bit ${aliceBit} in basis '${aliceBasis}' to Bob (basis '${bobBasis}'). ${
              eveActive
                ? `Eve intercepts using basis '${eveBasis}'. ${
                    eveBasis !== aliceBasis
                      ? 'Eve guessed the wrong basis! The measurement irreversibly altered the quantum state, inducing a 25% error rate on sifted bits that exposes her intrusion.'
                      : 'Eve guessed correctly on this single trial, but statistically misses 50% of trials.'
                  }`
                : 'Direct transmission without eavesdropper interference.'
            }`,
        formula: 'U|\\psi\\rangle|0\\rangle \\neq |\\psi\\rangle|\\psi\\rangle \\quad [\\text{No-Cloning Theorem}], \\quad P(\\text{Error} | \\text{Eve}) = 0.50 \\times 0.50 = 25\\%',
        points: [
          {
            title: isTh ? 'ทฤษฎีห้ามทำซ้ำสถานะควอนตัม (No-Cloning Theorem)' : 'The No-Cloning Theorem (1982)',
            detail: isTh
              ? 'กฎฟิสิกส์ควอนตัมพิสูจน์ว่าไม่มีโอเปอเรเตอร์ยูนิทารีใดสามารถทำสำเนาสถานะควอนตัมที่ไม่ทราบค่าล่วงหน้าได้ Eve จึงไม่สามารถ "คัดลอกโฟตอนเก็บไว้ แล้วส่งตัวจริงไปให้ Bob" ได้เลย'
              : 'Wootters and Zurek proved that linearity of quantum mechanics prohibits creating an identical copy of an unknown arbitrary quantum state: U|ψ⟩|0⟩ ≠ |ψ⟩|ψ⟩.',
          },
          {
            title: isTh ? 'รอยเท้าของ Eve: อัตราความผิดพลาด 25%' : 'Eve’s Unavoidable 25% Error Signature',
            detail: isTh
              ? 'เมื่อ Eve ดักฟังทุกโฟตอน (100% Intercept) อัตราความผิดพลาดของกุญแจ (QBER) จะพุ่งสูงขึ้นเป็น 25% ทันที ซึ่งเกินเกณฑ์ความปลอดภัย 11% ทำให้ระบบยกเลิกการสร้างกุญแจทันที'
              : 'Full intercept-resend eavesdropping injects an average 25% QBER into matching-basis bits, vastly exceeding the 11% security abort threshold.',
          },
        ],
      }}
    >
      <div className="space-y-6">
        {/* Eve Status Toggle & Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setEveActive((e) => !e)}
              className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                eveActive
                  ? 'bg-rose-950/70 border-rose-500 text-rose-200 shadow-[0_0_12px_rgba(244,63,94,0.3)]'
                  : 'bg-emerald-950/70 border-emerald-500 text-emerald-200'
              }`}
            >
              <ShieldAlert className="w-4 h-4" />
              <span>
                {eveActive
                  ? (isTh ? 'ผู้ดักฟัง (Eve): กำลังแทรกแซง' : 'Eve Interception: ACTIVE')
                  : (isTh ? 'ผู้ดักฟัง (Eve): ปิดการทำงาน' : 'Eve Interception: DISABLED')}
              </span>
            </button>

            <button
              onClick={handleRandomize}
              className="px-2.5 py-1.5 rounded-lg bg-[#111A2E] hover:bg-slate-800 text-slate-300 border border-slate-700 text-xs flex items-center gap-1.5 transition-colors"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>{isTh ? 'สุ่มฐานใหม่' : 'Randomize'}</span>
            </button>
          </div>

          <button
            onClick={handleTestTransmission}
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-400 hover:to-sky-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow-[0_0_12px_rgba(0,229,255,0.25)]"
          >
            <Play className="w-3.5 h-3.5" />
            <span>{isTh ? 'ทดลองส่งโฟตอน (Transmit Photon)' : 'Transmit Photon'}</span>
          </button>
        </div>

        {/* 3-Station Quantum Flow Layout: Alice -> Eve -> Bob */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          
          {/* Station 1: Alice */}
          <div className="p-4 rounded-xl bg-[#0E1628] border border-blue-500/40 space-y-2.5 text-xs">
            <div className="flex justify-between font-mono">
              <span className="font-bold text-blue-300">ALICE (Transmitter)</span>
              <span className="text-slate-400">Orig. State</span>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-400">{isTh ? 'บิตต้นทาง:' : 'Alice Bit:'}</span>
                <span className="font-mono font-bold text-white text-sm">{aliceBit}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">{isTh ? 'ฐานของ Alice:' : 'Alice Basis:'}</span>
                <span className="font-mono font-bold text-cyan-300">{aliceBasis}</span>
              </div>
            </div>

            <div className="pt-1 flex gap-1">
              <button
                onClick={() => setAliceBit((b) => (b === 0 ? 1 : 0))}
                className="flex-1 py-1 rounded bg-[#0A0F1E] border border-slate-700 text-[11px] text-slate-300 hover:text-white"
              >
                {isTh ? 'สลับบิต' : 'Toggle Bit'}
              </button>
              <button
                onClick={() => setAliceBasis((b) => (b === '+' ? '×' : '+'))}
                className="flex-1 py-1 rounded bg-[#0A0F1E] border border-slate-700 text-[11px] text-slate-300 hover:text-white"
              >
                {isTh ? 'สลับฐาน' : 'Toggle Basis'}
              </button>
            </div>
          </div>

          {/* Station 2: Eve (Middle Attacker) */}
          <div className={`p-4 rounded-xl border space-y-2.5 text-xs transition-all ${
            eveActive
              ? 'bg-[#180D1E] border-rose-500/50 text-slate-200 shadow-[0_0_15px_rgba(244,63,94,0.15)]'
              : 'bg-[#0A0F1E] border-slate-800 text-slate-500 opacity-60'
          }`}>
            <div className="flex justify-between font-mono">
              <span className="font-bold text-rose-400">EVE (Attacker)</span>
              <span className="text-[10px] text-rose-300">{eveActive ? 'Intercepting' : 'Bypassed'}</span>
            </div>

            {eveActive ? (
              <>
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span className="text-slate-400">{isTh ? 'ฐานที่ Eve เดา:' : 'Eve Basis:'}</span>
                    <span className="font-mono font-bold text-rose-300">{eveBasis}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">{isTh ? 'ความสอดคล้อง:' : 'Match:'}</span>
                    <span className={`text-[11px] font-mono px-1 rounded ${
                      eveBasis === aliceBasis ? 'bg-emerald-950 text-emerald-300' : 'bg-rose-950 text-rose-300'
                    }`}>
                      {eveBasis === aliceBasis ? '✓ เดาถูก' : '✗ เดาผิด (Perturbed!)'}
                    </span>
                  </div>
                </div>

                <div className="pt-1">
                  <button
                    onClick={() => setEveBasis((b) => (b === '+' ? '×' : '+'))}
                    className="w-full py-1 rounded bg-[#0A0F1E] border border-rose-500/30 text-[11px] text-rose-300 hover:text-white"
                  >
                    {isTh ? 'เปลี่ยนฐานของ Eve' : 'Toggle Eve Basis'}
                  </button>
                </div>
              </>
            ) : (
              <div className="py-4 text-center text-slate-500 italic text-[11px]">
                {isTh ? 'ไม่มีการดักฟัง โฟตอนผ่านไปตรงๆ' : 'Direct fiber channel (no eavesdropper)'}
              </div>
            )}
          </div>

          {/* Station 3: Bob */}
          <div className="p-4 rounded-xl bg-[#0E1628] border border-cyan-500/40 space-y-2.5 text-xs">
            <div className="flex justify-between font-mono">
              <span className="font-bold text-cyan-300">BOB (Receiver)</span>
              <span className="text-slate-400">Detector</span>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-400">{isTh ? 'ฐานของ Bob:' : 'Bob Basis:'}</span>
                <span className="font-mono font-bold text-cyan-300">{bobBasis}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">{isTh ? 'ผลตรวจวัด:' : 'Measured Bit:'}</span>
                <span className="font-mono font-bold text-white text-sm">
                  {testResult !== null ? testResult.bobMeasured : <span className="text-slate-600">Pending</span>}
                </span>
              </div>
            </div>

            <div className="pt-1">
              <button
                onClick={() => setBobBasis((b) => (b === '+' ? '×' : '+'))}
                className="w-full py-1 rounded bg-[#0A0F1E] border border-slate-700 text-[11px] text-slate-300 hover:text-white"
              >
                {isTh ? 'สลับฐาน Bob' : 'Toggle Bob Basis'}
              </button>
            </div>
          </div>

        </div>

        {/* Live Attack Outcome Callout */}
        {testResult && (
          <div className={`p-4 rounded-xl border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs ${
            testResult.errorDetected
              ? 'bg-rose-950/40 border-rose-500 text-rose-200'
              : 'bg-[#0E172B] border-slate-700 text-slate-300'
          }`}>
            <div className="flex items-center gap-3">
              {testResult.errorDetected ? (
                <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0" />
              ) : (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              )}
              <div>
                <div className="font-bold">
                  {testResult.errorDetected
                    ? (isTh ? 'ตรวจพบการดักฟัง! เกิดข้อผิดพลาดของบิต (Bit Error Detected!)' : 'Eavesdropper Caught! Bit Error Injected!')
                    : (isTh ? 'ผลการวัดรอบนี้ยังไม่พบข้อผิดพลาด' : 'No Error Detected on This Single Trial')}
                </div>
                <div className="text-slate-400 text-[11px] mt-0.5">
                  {testResult.errorDetected
                    ? (isTh
                        ? `Alice ส่งบิต ${aliceBit} แต่ Bob วัดได้บิต ${testResult.bobMeasured} ทั้งที่ใช้ฐาน '${aliceBasis}' ตรงกัน! นี่คือหลักฐานทางฟิสิกส์ว่ามีผู้ดักฟัง`
                        : `Alice sent bit ${aliceBit} but Bob measured ${testResult.bobMeasured} despite matching basis '${aliceBasis}'!`)
                    : (isTh
                        ? 'หากส่งโฟตอนต่อเนื่องหลายร้อยตัว การดักฟังของ Eve จะทำให้เกิด Error เฉลี่ย 25% อย่างแน่นอน'
                        : 'Over hundreds of photons, Eve’s 25% statistical error rate exposes her intrusion.')}
                </div>
              </div>
            </div>

            <div className="font-mono text-xs px-3 py-1 rounded-full bg-slate-900 border border-slate-700 shrink-0">
              {testResult.errorDetected ? 'QBER Spike: > 11% (ABORT)' : 'QBER: Within Noise Margin'}
            </div>
          </div>
        )}
      </div>
    </EducationalAnimation>
  );
};
