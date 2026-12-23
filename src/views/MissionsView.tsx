import React, { useState } from 'react';
import { 
  SlidersHorizontal, 
  Lock, 
  CheckCircle2, 
  Award, 
  ArrowRight, 
  Sparkles, 
  ShieldAlert, 
  Zap,
  Target
} from 'lucide-react';
import { MISSIONS } from '../data/missionsData';
import { getLocalizedMission } from '../data/localizedData';
import { Mission, NavigationPage } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { markMissionCompleted, markUltimateChallengePassed } from '../services/assessmentStore';

interface MissionsViewProps {
  onOpenAi: () => void;
  onNavigate: (page: NavigationPage) => void;
}

export const MissionsView: React.FC<MissionsViewProps> = ({ onOpenAi, onNavigate }) => {
  const { t, language } = useLanguage();
  const [missionList, setMissionList] = useState<Mission[]>(MISSIONS);
  const [activeMissionId, setActiveMissionId] = useState<string>(MISSIONS[0].id);
  const [validationInput, setValidationInput] = useState<string>('');
  const [validationResult, setValidationResult] = useState<{ success: boolean; msg: string } | null>(null);

  const rawActiveMission = missionList.find((m) => m.id === activeMissionId) || missionList[0];
  const activeMission = getLocalizedMission(rawActiveMission, language);

  const handleValidateMission = () => {
    let success = false;
    let msg = '';

    if (activeMission.id === 'm1-binary-explorer') {
      if (validationInput.trim() === '00101010' || validationInput.trim() === '101010') {
        success = true;
        msg = language === 'th'
          ? 'ถูกต้อง! 42 ในเลขฐานสอง 8 บิตคือ 00101010 (32 + 8 + 2) บรรลุวัตถุประสงค์แล้ว'
          : 'Verified! 42 in 8-bit binary is 00101010 (32 + 8 + 2). Objective achieved.';
      } else {
        msg = language === 'th'
          ? 'ยังไม่ถูกต้อง แปลงเลขฐานสิบ 42 ให้เป็นเลขฐานสอง 8 บิต'
          : 'Incorrect. Convert decimal 42 into 8-bit binary.';
      }
    } else if (activeMission.id === 'm1-secret-message') {
      if (validationInput.trim() === '0') {
        success = true;
        msg = language === 'th'
          ? 'ถูกต้อง! 1 ⊕ 1 = 0 คุณสมบัติการหักล้างของ One-Time Pad ได้รับการยืนยันแล้ว'
          : 'Correct! 1 ⊕ 1 = 0. One-Time Pad cancellation verified.';
      } else {
        msg = language === 'th'
          ? 'ยังไม่ถูกต้อง ค่าของ 1 ⊕ 1 (1 XOR 1) คือเท่าใด?'
          : 'Incorrect. What is 1 ⊕ 1 (1 XOR 1)?';
      }
    } else if (activeMission.id === 'm2-photon-polarization') {
      if (validationInput.trim() === '90' || validationInput.trim().toLowerCase() === '90°' || validationInput.trim().toLowerCase() === 'vertical') {
        success = true;
        msg = language === 'th'
          ? 'ถูกต้อง! โพลาไรเซชันแนวตั้ง (90°) แทนบิต 1 ในฐานแนวตั้งฉาก (+)'
          : 'Correct! Vertical polarization (90°) represents bit 1 in the rectilinear basis.';
      } else {
        msg = language === 'th'
          ? 'ยังไม่ถูกต้อง ในฐานแนวตั้งฉาก (+) มุมกี่องศาแทนบิต 1?'
          : 'Incorrect. In rectilinear (+), which angle (in degrees) represents bit 1?';
      }
    } else if (activeMission.id === 'm3-find-eve') {
      if (validationInput.trim().includes('11') || validationInput.trim().includes('11.0')) {
        success = true;
        msg = language === 'th'
          ? 'ถูกต้อง! 11% คือเกณฑ์ความปลอดภัย Shor-Preskill สำหรับ BB84'
          : 'Verified! 11% is the theoretical Shor-Preskill bound for unconditional BB84 security.';
      } else {
        msg = language === 'th'
          ? 'ยังไม่ถูกต้อง ค่าเกณฑ์เปอร์เซ็นต์ QBER สูงสุดที่ยอมรับได้ใน BB84 คือเท่าใด (เช่น 11%)?'
          : 'Incorrect. What is the critical BB84 QBER percentage threshold (e.g. 11%)?';
      }
    } else {
      if (validationInput.trim().length >= 4) {
        success = true;
        msg = language === 'th'
          ? 'พารามิเตอร์วัตถุประสงค์ของภารกิจได้รับการยืนยันแล้ว'
          : 'Mission objective parameters confirmed by local verifier.';
      } else {
        msg = language === 'th'
          ? 'กรุณากรอกคำตอบเพื่อตรวจสอบวัตถุประสงค์ของภารกิจ'
          : 'Provide an answer to validate your mission objective.';
      }
    }

    setValidationResult({ success, msg });

    if (success) {
      markMissionCompleted(activeMission.id);
      if (activeMission.tier === 4 || activeMission.id.includes('challenge')) {
        markUltimateChallengePassed();
      }
      setMissionList((prev) =>
        prev.map((m) => {
          if (m.id === activeMission.id) {
            return { ...m, isCompleted: true };
          }
          if (m.requiredMissionId === activeMission.id) {
            return { ...m, isUnlocked: true };
          }
          return m;
        })
      );
    }
  };

  const completedCount = missionList.filter((m) => m.isCompleted).length;
  const totalXp = missionList.filter((m) => m.isCompleted).reduce((acc, m) => acc + m.xpReward, 0);

  return (
    <div className="space-y-8 py-4">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="text-xs font-mono text-cyan-400 mb-1">
            {t('mis.kicker')}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            {t('mis.title')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
            {t('mis.desc')}
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="p-2.5 rounded-lg bg-[#111A2E] border border-slate-800 text-right">
            <div className="text-slate-400 text-[10px]">{t('mis.missions_completed')}</div>
            <div className="text-sm font-bold text-cyan-300">
              {completedCount} {t('mis.of')} {missionList.length}
            </div>
          </div>
          <div className="p-2.5 rounded-lg bg-[#111A2E] border border-slate-800 text-right">
            <div className="text-slate-400 text-[10px]">{t('mis.total_xp')}</div>
            <div className="text-sm font-bold text-purple-300">{totalXp} XP</div>
          </div>
        </div>
      </div>

      {/* Main Grid: Mission Selector (Left) & Mission Inspector (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Mission Catalog by Tier (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {[1, 2, 3, 4].map((tierNum) => {
            const tierMissions = missionList.filter((m) => m.tier === tierNum);
            const tierTitle =
              tierNum === 1
                ? language === 'th' ? 'ระดับที่ 1: ผู้เริ่มต้นควอนตัม' : 'Level 1: Quantum Beginner'
                : tierNum === 2
                ? language === 'th' ? 'ระดับที่ 2: นักสำรวจควอนตัม' : 'Level 2: Quantum Explorer'
                : tierNum === 3
                ? language === 'th' ? 'ระดับที่ 3: ผู้เชี่ยวชาญ BB84' : 'Level 3: BB84 Master'
                : language === 'th' ? 'ภารกิจสุดท้าย' : 'Final Mission';

            return (
              <div key={tierNum} className="space-y-2.5">
                <div className="text-xs font-mono text-slate-400 uppercase tracking-wider flex items-center justify-between px-1">
                  <span>{tierTitle}</span>
                  <span>
                    {tierMissions.filter((m) => m.isCompleted).length}/{tierMissions.length}
                  </span>
                </div>

                <div className="space-y-1.5">
                  {tierMissions.map((rawM) => {
                    const mission = getLocalizedMission(rawM, language);
                    const isSelected = mission.id === activeMission.id;
                    return (
                      <button
                        key={mission.id}
                        onClick={() => {
                          setActiveMissionId(mission.id);
                          setValidationResult(null);
                          setValidationInput('');
                        }}
                        className={`w-full p-3.5 rounded-xl text-left transition-all border flex items-center justify-between gap-3 text-xs ${
                          isSelected
                            ? 'bg-[#152238] border-cyan-400 text-white shadow-[0_0_12px_rgba(0,229,255,0.1)]'
                            : mission.isUnlocked
                            ? 'bg-[#111A2E] border-slate-800 hover:border-slate-700 text-slate-300'
                            : 'bg-[#0A0F1F] border-slate-900 text-slate-600 opacity-60'
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-white">
                              {mission.title}
                            </span>
                            <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-[#0A0F1F] border border-slate-800 text-slate-400">
                              {mission.difficulty}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-400 line-clamp-1">
                            {mission.description}
                          </div>
                        </div>

                        <div className="shrink-0 flex items-center gap-2">
                          <span className="text-[10px] font-mono text-purple-300">
                            +{mission.xpReward} XP
                          </span>
                          {mission.isCompleted ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          ) : mission.isUnlocked ? (
                            <Target className="w-4 h-4 text-cyan-400" />
                          ) : (
                            <Lock className="w-4 h-4 text-slate-600" />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Mission Inspector & Interactive Validation Console (7 cols) */}
        <div className="lg:col-span-7 bg-[#111A2E] border border-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
          
          {/* Mission Header */}
          <div className="border-b border-slate-800 pb-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-cyan-400">
                {activeMission.tierName} · {activeMission.difficulty}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-purple-300 font-bold">
                  +{activeMission.xpReward} XP
                </span>
                {activeMission.isCompleted && (
                  <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> {t('mis.completed_status')}
                  </span>
                )}
              </div>
            </div>

            <h2 className="text-2xl font-extrabold text-white leading-snug">
              {activeMission.title}
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {activeMission.description}
            </p>
          </div>

          {/* Objectives Checklist */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono uppercase text-slate-400 tracking-wider">
              {t('mis.objectives_title')}
            </h3>
            <div className="space-y-2">
              {activeMission.objectives.map((obj, i) => (
                <div
                  key={i}
                  className="p-3 rounded-lg bg-[#0A0F1F] border border-slate-800 text-xs text-slate-300 flex items-start gap-2.5"
                >
                  <div className="w-4 h-4 rounded-full border border-slate-700 flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-mono text-cyan-400">
                    {i + 1}
                  </div>
                  <span>{obj}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Validation Console */}
          {activeMission.isUnlocked ? (
            <div className="p-5 rounded-xl bg-[#0D1528] border border-cyan-500/30 space-y-4">
              <div className="flex items-center justify-between text-xs font-mono text-cyan-300">
                <span className="flex items-center gap-1.5 font-bold">
                  <Zap className="w-4 h-4 text-cyan-400" />
                  {t('mis.val_console_title')}
                </span>
                <span>{t('mis.self_val_rule')}</span>
              </div>

              {activeMission.id === 'm1-binary-explorer' && (
                <div className="text-xs text-slate-300 space-y-2">
                  <p>
                    {language === 'th' ? 'แปลงเลขฐานสิบ' : 'Convert decimal integer'}{' '}
                    <span className="font-bold text-white">42</span>{' '}
                    {language === 'th' ? 'ให้เป็นเลขฐานสอง 8 บิต:' : 'into 8-bit binary string:'}
                  </p>
                  <input
                    type="text"
                    value={validationInput}
                    onChange={(e) => setValidationInput(e.target.value)}
                    placeholder="e.g. 00101010"
                    className="w-full bg-[#0A0F1F] border border-slate-700 rounded-md p-2.5 text-xs text-white font-mono focus:outline-none focus:border-cyan-400"
                  />
                </div>
              )}

              {activeMission.id === 'm1-secret-message' && (
                <div className="text-xs text-slate-300 space-y-2">
                  <p>
                    {language === 'th' ? 'ผลลัพธ์ของ' : 'What is the bitwise XOR output of'}{' '}
                    <span className="font-mono text-cyan-300">1 ⊕ 1</span>{' '}
                    {language === 'th' ? 'มีค่าเท่าใด?' : '?'}
                  </p>
                  <input
                    type="text"
                    value={validationInput}
                    onChange={(e) => setValidationInput(e.target.value)}
                    placeholder={language === 'th' ? 'ใส่ค่าบิต (0 หรือ 1)' : 'Enter single bit (0 or 1)'}
                    className="w-full bg-[#0A0F1F] border border-slate-700 rounded-md p-2.5 text-xs text-white font-mono focus:outline-none focus:border-cyan-400"
                  />
                </div>
              )}

              {activeMission.id === 'm2-photon-polarization' && (
                <div className="text-xs text-slate-300 space-y-2">
                  <p>
                    {language === 'th'
                      ? 'ในฐานแนวตั้งฉาก (+) มุมกี่องศาแทนค่าบิต 1 (โพลาไรเซชันแนวตั้ง)?'
                      : 'In Rectilinear basis (+), which angle in degrees represents bit 1 (vertical polarization)?'}
                  </p>
                  <input
                    type="text"
                    value={validationInput}
                    onChange={(e) => setValidationInput(e.target.value)}
                    placeholder={language === 'th' ? 'ใส่องศา (เช่น 90)' : 'Enter angle in degrees (e.g. 90)'}
                    className="w-full bg-[#0A0F1F] border border-slate-700 rounded-md p-2.5 text-xs text-white font-mono focus:outline-none focus:border-cyan-400"
                  />
                </div>
              )}

              {activeMission.id === 'm3-find-eve' && (
                <div className="text-xs text-slate-300 space-y-2">
                  <p>
                    {language === 'th'
                      ? 'ค่าเกณฑ์ความปลอดภัย Shor-Preskill QBER สูงสุดของ BB84 คือกี่เปอร์เซ็นต์?'
                      : 'What is the critical Shor-Preskill QBER threshold percentage for standard BB84?'}
                  </p>
                  <input
                    type="text"
                    value={validationInput}
                    onChange={(e) => setValidationInput(e.target.value)}
                    placeholder="e.g. 11%"
                    className="w-full bg-[#0A0F1F] border border-slate-700 rounded-md p-2.5 text-xs text-white font-mono focus:outline-none focus:border-cyan-400"
                  />
                </div>
              )}

              {!['m1-binary-explorer', 'm1-secret-message', 'm2-photon-polarization', 'm3-find-eve'].includes(activeMission.id) && (
                <div className="text-xs text-slate-300 space-y-2">
                  <p>
                    {language === 'th'
                      ? 'กรอกข้อสังเกตหรือข้อสรุปการทดลองสำหรับภารกิจนี้:'
                      : 'Enter the laboratory observation or experimental conclusion for this mission:'}
                  </p>
                  <input
                    type="text"
                    value={validationInput}
                    onChange={(e) => setValidationInput(e.target.value)}
                    placeholder={language === 'th' ? 'กรอกผลการสังเกต...' : 'Enter observation findings...'}
                    className="w-full bg-[#0A0F1F] border border-slate-700 rounded-md p-2.5 text-xs text-white font-mono focus:outline-none focus:border-cyan-400"
                  />
                </div>
              )}

              <div className="flex items-center gap-3">
                <button
                  onClick={handleValidateMission}
                  className="px-4 py-2 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs transition-colors"
                >
                  {t('mis.verify_btn')}
                </button>
                <button
                  onClick={() => onNavigate('simulation')}
                  className="px-3 py-2 rounded-lg bg-[#152238] hover:bg-slate-800 text-slate-300 text-xs border border-slate-700 transition-colors"
                >
                  {t('mis.open_lab_btn')}
                </button>
              </div>

              {validationResult && (
                <div className={`p-3 rounded-lg text-xs leading-relaxed border ${
                  validationResult.success
                    ? 'bg-emerald-950/60 border-emerald-500 text-emerald-200'
                    : 'bg-rose-950/60 border-rose-500 text-rose-200'
                }`}>
                  {validationResult.msg}
                </div>
              )}
            </div>
          ) : (
            <div className="p-6 rounded-xl bg-[#0A0F1F] border border-slate-800 text-center space-y-2">
              <Lock className="w-6 h-6 text-slate-600 mx-auto" />
              <div className="text-xs font-semibold text-slate-300">{t('mis.mission_locked')}</div>
              <p className="text-[11px] text-slate-500">
                {t('mis.prereq_desc')}
              </p>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
