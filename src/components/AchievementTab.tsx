import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { translations, Language, UserProfile, badgePresets } from '../types';
import { sound } from './SoundManager';
import { Award, Zap, Key, Percent, CheckCircle, Lock, Trophy, Eye, Check, X, Printer } from 'lucide-react';

interface AchievementTabProps {
  lang: Language;
  profile: UserProfile;
}

const badgeTiers: Record<string, { tier: 'gold' | 'silver' | 'bronze'; color: string; bgGlow: string }> = {
  first_photon: { tier: 'bronze', color: '#D97706', bgGlow: 'rgba(217, 119, 6, 0.2)' },
  secret_key_creator: { tier: 'bronze', color: '#D97706', bgGlow: 'rgba(217, 119, 6, 0.2)' },
  quantum_explorer: { tier: 'silver', color: '#E5E7EB', bgGlow: 'rgba(229, 231, 235, 0.2)' },
  qkd_specialist: { tier: 'silver', color: '#E5E7EB', bgGlow: 'rgba(229, 231, 235, 0.2)' },
  eve_detector: { tier: 'gold', color: '#FBBF24', bgGlow: 'rgba(251, 191, 36, 0.25)' },
  bb84_master: { tier: 'gold', color: '#FBBF24', bgGlow: 'rgba(251, 191, 36, 0.3)' },
};

export default function AchievementTab({ lang, profile }: AchievementTabProps) {
  const t = translations[lang];

  const [isCertModalOpen, setIsCertModalOpen] = useState(false);

  // Conditions to unlock standard Certificate: must have level >= 4 and all 5 badges!
  const hasUnlockedAllBadges = badgePresets.every((b) => profile.badges.includes(b.id));
  const isCertUnlocked = profile.level >= 4 && hasUnlockedAllBadges;

  // Handler to toggle showing Cert
  const handleOpenCert = () => {
    if (!isCertUnlocked) return;
    sound.playSuccess();
    setIsCertModalOpen(true);
  };

  const handlePrint = () => {
    sound.playClick();
    window.print();
  };

  return (
    <div className="bg-[#0A0B0E] min-h-[calc(100vh-61px)] text-[#E1E1E6] p-4 md:p-6 font-sans relative tech-grid-bg">
      {/* Background Cyber-quantum Grid Decor */}
      <div className="absolute inset-x-0 top-0 h-full bg-[linear-gradient(to_right,#2D3139_1px,transparent_1px),linear-gradient(to_bottom,#2D3139_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-10 pointer-events-none"></div>

      <div className="max-w-[1200px] mx-auto space-y-6 relative z-10">
        
        {/* Intros Header */}
        <div className="bg-[#14161A] border border-[#2D3139] rounded-none p-5 shadow-md text-center space-y-2">
          <h2 className="text-lg md:text-xl font-extrabold text-white uppercase tracking-widest font-mono">
            🏆 {t.achieveTitle}
          </h2>
          <p className="text-[11px] text-[#8E9299] max-w-xl mx-auto leading-relaxed font-sans">
            {lang === 'th' 
              ? 'สรุปผลสำเร็จในการเรียนรู้และสถิติคลิกการจำลองระบบเข้ารหัสของควันตัม BB84'
              : 'Summarize your total progression stats, unlocked badges, and QKD security qualification certs.'}
          </p>
        </div>

        {/* Level Stats Bar & Achievements Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Stat 1: Photons cumulative */}
          <div className="bg-[#14161A] border border-[#2D3139] rounded-none p-4 hover:border-[#FF00E5]/45 transition-colors flex items-center gap-4 shadow shadow-inner">
            <div className="w-10 h-10 rounded-none bg-[#0A0B0E] flex items-center justify-center text-[#FF00E5] border border-[#2D3139] font-mono text-xl shrink-0 font-bold">
              λ
            </div>
            <div className="space-y-0.5 font-mono">
              <span className="text-[9px] text-[#8E9299] uppercase tracking-widest block font-extrabold">
                {t.statPhotons}
              </span>
              <span className="text-xl font-black text-white block">
                {profile.stats.photonsSent}
              </span>
              <span className="text-[9px] text-slate-500 uppercase font-bold">PHOTONS FIRED</span>
            </div>
          </div>

          {/* Stat 2: Secret Keys cumulative */}
          <div className="bg-[#14161A] border border-[#2D3139] rounded-none p-4 hover:border-[#FF00E5]/45 transition-colors flex items-center gap-4 shadow shadow-inner">
            <div className="w-10 h-10 rounded-none bg-[#0A0B0E] flex items-center justify-center text-purple-400 border border-[#2D3139] font-mono text-xl shrink-0 font-bold">
              🔑
            </div>
            <div className="space-y-0.5 font-mono">
              <span className="text-[9px] text-[#8E9299] uppercase tracking-widest block font-extrabold">
                {t.statKeys}
              </span>
              <span className="text-xl font-black text-white block">
                {profile.stats.keysGenerated || Math.floor(profile.stats.photonsSent / 3.2)}
              </span>
              <span className="text-[9px] text-slate-500 uppercase font-bold">SIFTED BITS</span>
            </div>
          </div>

          {/* Stat 3: Quiz accuracy */}
          <div className="bg-[#14161A] border border-[#2D3139] rounded-none p-4 hover:border-[#00F0FF]/45 transition-colors flex items-center gap-4 shadow shadow-inner">
            <div className="w-10 h-10 rounded-none bg-[#0A0B0E] flex items-center justify-center text-[#00F0FF] border border-[#2D3139] font-mono text-xl shrink-0 font-bold">
              🎯
            </div>
            <div className="space-y-0.5 font-mono">
              <span className="text-[9px] text-[#8E9299] uppercase tracking-widest block font-extrabold">
                {t.statQuiz}
              </span>
              <span className="text-xl font-black text-white block">
                {profile.stats.quizAccuracy || 0}%
              </span>
              <span className="text-[9px] text-slate-500 uppercase font-bold">QUIZ ACCURACY</span>
            </div>
          </div>

          {/* Stat 4: Missions completed */}
          <div className="bg-[#14161A] border border-[#2D3139] rounded-none p-4 hover:border-emerald-500/40 transition-colors flex items-center gap-4 shadow shadow-inner">
            <div className="w-10 h-10 rounded-none bg-[#0A0B0E] flex items-center justify-center text-emerald-400 border border-[#2D3139] font-mono text-xl shrink-0 font-bold">
              ✓
            </div>
            <div className="space-y-0.5 font-mono">
              <span className="text-[9px] text-[#8E9299] uppercase tracking-widest block font-extrabold">
                {t.statMissions}
              </span>
              <span className="text-xl font-black text-white block">
                {profile.stats.missionsCompleted}
              </span>
              <span className="text-[9px] text-slate-500 uppercase font-bold">QUESTS COMPLETED</span>
            </div>
          </div>
        </div>

        {/* Unlocked Badges Grid List */}
        <div className="bg-[#1E293B] border border-white/8 rounded-lg p-6 shadow-xl space-y-6">
          <h3 className="font-extrabold text-sm text-slate-100 tracking-widest flex items-center gap-2 uppercase font-mono">
            <Trophy className="w-4 h-4 text-amber-400" /> {t.unlockedBadges}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
            {badgePresets.map((badge, index) => {
              const isUnlocked = profile.badges.includes(badge.id);
              const tierInfo = badgeTiers[badge.id] || { tier: 'bronze', color: '#D97706', bgGlow: 'rgba(217, 119, 6, 0.15)' };
              
              return (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  key={badge.id}
                  className={`border rounded-xl p-5 text-center flex flex-col justify-between items-center space-y-4 transition-all relative overflow-hidden ${
                    isUnlocked
                      ? 'bg-slate-900/90 filter saturate-100 scale-100 hover:scale-105'
                      : 'bg-slate-950/40 border-white/5 opacity-50 filter saturate-50'
                  }`}
                  style={{
                    borderColor: isUnlocked ? tierInfo.color : 'rgba(255, 255, 255, 0.05)',
                    boxShadow: isUnlocked ? `0 0 15px ${tierInfo.bgGlow}, inset 0 0 10px ${tierInfo.bgGlow}` : 'none'
                  }}
                >
                  {/* Lock / Tier Indicator */}
                  {!isUnlocked ? (
                    <span className="absolute top-2.5 right-2.5 text-[8px] font-mono text-slate-500 uppercase flex items-center gap-1 font-bold">
                      <Lock className="w-2.5 h-2.5" /> SECURE
                    </span>
                  ) : (
                    <span 
                      className="absolute top-2.5 right-2.5 text-[8px] font-mono uppercase flex items-center gap-1 font-black tracking-wider"
                      style={{ color: tierInfo.color }}
                    >
                      ★ {tierInfo.tier}
                    </span>
                  )}

                  {/* Icon Area with Glowing Orbit Rings */}
                  <div className="relative my-3 flex items-center justify-center">
                    {/* Pulsing ring for unlocked gold/silver badges */}
                    {isUnlocked && (
                      <motion.div
                        animate={{ scale: [0.9, 1.15, 0.9], rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                        className="absolute w-16 h-16 rounded-full border border-dashed opacity-30"
                        style={{ borderColor: tierInfo.color }}
                      />
                    )}
                    <div 
                      className="w-14 h-14 rounded-full bg-slate-950 flex items-center justify-center text-3xl shadow-inner z-10 border transition-transform duration-300 hover:scale-110"
                      style={{ borderColor: isUnlocked ? tierInfo.color : 'rgba(255, 255, 255, 0.08)' }}
                    >
                      {badge.icon}
                    </div>
                  </div>

                  <div className="space-y-1.5 w-full">
                    <h4 className="text-xs font-black text-slate-100 uppercase tracking-wider font-mono">
                      {badge.name[lang]}
                    </h4>
                    <p className="text-[10px] text-slate-300 min-h-[44px] leading-relaxed font-sans">
                      {badge.description[lang]}
                    </p>
                  </div>

                  {/* Shiny overlay ribbon for medals */}
                  {isUnlocked && (
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-1000 ease-out" />
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Certificate Plaque Claim Section */}
        <div className="bg-[#14161A] border border-[#2D3139] rounded-none p-5 shadow-lg">
          <div className="flex flex-col md:flex-row items-center gap-6 justify-between">
            <div className="flex items-center gap-5 text-left">
              <div className="w-14 h-14 rounded-none bg-[#0A0B0E] border border-[#2D3139] flex items-center justify-center text-2xl shrink-0">
                🥇
              </div>
              <div className="space-y-0.5">
                <h3 className="font-extrabold text-sm text-white uppercase tracking-wider font-mono">{t.certTitle}</h3>
                <p className="text-[11px] text-[#8E9299] leading-relaxed max-w-xl font-sans">
                  {t.certDesc}
                </p>
              </div>
            </div>

            <div className="w-full md:w-auto shrink-0">
              {isCertUnlocked ? (
                <button
                  onClick={handleOpenCert}
                  className="w-full md:w-auto px-6 py-3 bg-[#00F0FF] hover:bg-[#00D7E6] text-[#0A0B0E] font-black rounded-none text-xs uppercase font-mono tracking-widest shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{t.btnDownloadCert}</span>
                </button>
              ) : (
                <div className="bg-[#0A0B0E] border border-[#2D3139] rounded-none p-3 text-[9px] text-[#8E9299] font-mono flex items-center gap-2 max-w-sm uppercase tracking-wide">
                  <span>🔒</span>
                  <span>{t.certStatusLocked}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* --- FLOATING MODAL OVERLAY: Certificate Plaque Viewer --- */}
      <AnimatePresence>
        {isCertModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              className="bg-[#0A0B0E] text-[#E1E1E6] rounded-none p-6 sm:p-10 w-full max-w-[800px] border-4 border-[#00F0FF] relative shadow-2xl"
            >
              <button
                onClick={() => setIsCertModalOpen(false)}
                className="absolute top-4 right-4 p-2 bg-[#14161A] hover:bg-[#2D3139] text-[#00F0FF] hover:text-white rounded-none font-mono border border-[#2D3139] w-8 h-8 flex items-center justify-center text-xs font-bold cursor-pointer no-print"
              >
                X
              </button>

              {/* Certificate Inner Plaque Grid layout */}
              <div className="border-2 border-[#2D3139] p-6 sm:p-10 rounded-none flex flex-col justify-between items-center text-center space-y-8 relative overflow-hidden bg-[#14161A] tech-grid-bg">
                
                {/* Background watermark badge */}
                <span className="absolute text-[240px] opacity-[0.02] select-none pointer-events-none -top-1/6 text-[#00F0FF]">
                  ⚛️
                </span>

                {/* Plaque Heading */}
                <div className="space-y-2 relative z-10 w-full flex flex-col items-center">
                  <div className="flex justify-center mb-2">
                    <Trophy className="w-10 h-10 text-[#00F0FF] drop-shadow-[0_0_10px_rgba(0,240,255,0.4)]" />
                  </div>
                  <h1 className="text-xl sm:text-2xl font-mono font-black tracking-widest text-[#00F0FF] uppercase text-center">
                    {lang === 'th' ? 'ใบรับรองความเชี่ยวชาญระบบควอนตัม' : 'CERTIFICATE OF DECRYPTION'}
                  </h1>
                  <h4 className="text-[10px] font-mono font-bold text-[#8E9299] uppercase tracking-widest text-center">
                    {lang === 'th' ? 'มาตรฐานความปลอดภัยกุญแจควอนตัม BB84' : 'BB84 QUANTUM KEY DISTRIBUTION STANDARDS'}
                  </h4>
                  <div className="w-1/3 h-[1px] bg-[#FF00E5] my-4"></div>

                  {/* Q-KEY LOGO & ISSUER SECTION */}
                  <div className="flex flex-col items-center space-y-2 py-1">
                    {/* Q-KEY Logo */}
                    <div className="flex items-center gap-2 bg-[#0A0B0E]/80 px-4 py-1.5 border border-[#2D3139] shadow-[inset_0_0_8px_rgba(0,240,255,0.1)]">
                      <div className="relative w-7 h-7 rounded-none border border-[#00F0FF] bg-[#0A0B0E] flex items-center justify-center font-mono font-black text-xs text-[#00F0FF] shadow-[0_0_8px_rgba(0,240,255,0.3)]">
                        Q
                        <Key className="w-3 h-3 text-[#FF00E5] absolute -bottom-1 -right-1 bg-[#0A0B0E] border border-[#2D3139] p-0.5" />
                      </div>
                      <span className="font-mono text-xs font-black tracking-widest text-white">Q-KEY</span>
                    </div>
                    {/* Issuer Text */}
                    <div className="text-center space-y-0.5">
                      <span className="text-[10px] font-mono font-black text-[#00F0FF] uppercase tracking-widest block">
                        {lang === 'th' ? 'ออกให้โดยแพลตฟอร์ม Q-KEY' : 'Issued by Q-KEY'}
                      </span>
                      <span className="text-[8.5px] font-mono text-[#8E9299] uppercase tracking-wider block font-bold">
                        {lang === 'th' ? 'แพลตฟอร์มการเรียนรู้และระบบจำลองการแจกจ่ายคีย์ควอนตัม' : 'Quantum Key Distribution Learning Platform'}
                      </span>
                    </div>
                  </div>

                  <div className="w-1/12 h-[1px] bg-[#2D3139] mt-3"></div>
                </div>

                {/* Presenting body terms */}
                <div className="space-y-3 relative z-10 w-full text-center">
                  <p className="text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-[#8E9299]">
                    {lang === 'th' 
                      ? 'ประกาศนียบัตรเกียรติยศความเชี่ยวชาญควอนตัมระดับ 4 นี้ขอมอบให้แก่:' 
                      : 'THIS SECURE LEVEL-4 QUANTUM CREDENTIAL PLURALITY IS HONORABLY AWARDED TO:'}
                  </p>
                  <h2 className="text-lg sm:text-2xl font-mono font-black tracking-widest text-[#FF00E5] uppercase decoration-[#00F0FF] underline decoration-dashed decoration-1 underline-offset-8">
                    {lang === 'th' ? 'ผู้ปฏิบัติการควอนตัม' : 'Quantum Cadet'} #{1000 + profile.stats.photonsSent}
                  </h2>
                </div>

                {/* Subtext description details terms */}
                <p className="text-[11px] leading-relaxed max-w-lg text-[#8E9299] font-sans relative z-10 uppercase tracking-tight text-center">
                  {lang === 'th'
                    ? 'ในฐานะผู้มีความเป็นเลิศและผ่านเกณฑ์การเรียนรู้เชิงทฤษฎีควอนตัมฟิสิกส์: ประสบความสำเร็จในการเข้ารหัสและส่งโฟตอนเดี่ยวผ่านเส้นใยแก้วนำแสงนำสัญญาณที่มีสัญญาณรบกวน ควบคุมจัดการคำนวณและวิเคราะห์ค่าความผิดพลาดคีย์ควอนตัม (QBER) ในสภาวะถูกดักฟังโดยตัวแทนที่มองไม่เห็น ยืนยันคีย์ลับร่วม และผ่านการเรียนรู้ทั้งสามบทเรียนของแพลตฟอร์มการเรียนรู้ BB84 ได้อย่างสมบูรณ์'
                    : 'For having outstandingly exhibited quantum mechanical literacy: successfully encoded and transmitted single photons over noisy fibers, managed error evaluations (QBER) during active eavesdropper interceptions, verified shared secrets, and cleared all three proficiency lessons of the BB84 platform exercises.'}
                </p>

                {/* Signatures & Seal */}
                <div className="grid grid-cols-2 gap-4 sm:gap-10 w-full pt-6 border-t border-[#2D3139] relative z-10 font-mono text-[9px] sm:text-[10px] text-center">
                  <div className="flex flex-col items-center">
                    <span className="text-white font-extrabold uppercase tracking-wider">{lang === 'th' ? 'แพลตฟอร์ม Q-KEY' : 'Q-KEY PLATFORM'}</span>
                    <span className="text-[8px] sm:text-[9px] text-[#8E9299] border-t border-[#2D3139] w-full max-w-[220px] pt-1.5 uppercase tracking-wider leading-relaxed">
                      {lang === 'th' ? 'ระบบเรียนรู้ควอนตัม BB84' : 'BB84 Quantum Learning System'}<br />
                      {lang === 'th' ? 'หน่วยงานอนุมัติใบรับรอง' : 'Certificate Authority'}
                    </span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-white font-extrabold uppercase tracking-wider">{lang === 'th' ? 'ทีมพัฒนา Q-KEY' : 'Q-KEY DEVELOPMENT TEAM'}</span>
                    <span className="text-[8px] sm:text-[9px] text-[#8E9299] border-t border-[#2D3139] w-full max-w-[220px] pt-1.5 uppercase tracking-wider leading-relaxed">
                      {lang === 'th' ? 'ฝ่ายเทคโนโลยีการศึกษา' : 'Educational Technology Division'}
                    </span>
                  </div>
                </div>

                {/* Certificate numerical ID serial for authentication */}
                <div className="w-full flex justify-between text-[8px] font-mono text-[#8E9299] pt-4 tracking-wider uppercase">
                  <span>VERIFICATION ID: QQ-BB84-{900+profile.stats.photonsSent}</span>
                  <span>DATE COMPLETED: {new Date().toLocaleDateString()}</span>
                </div>
              </div>

              {/* print button for physical display plaques */}
              <div className="mt-6 flex justify-end gap-3 no-print">
                <button
                  onClick={handlePrint}
                  className="px-5 py-2.5 bg-[#00F0FF] text-[#0A0B0E] rounded-none text-xs font-mono font-black uppercase tracking-widest hover:bg-[#00D7E6] flex items-center gap-1.5 cursor-pointer shadow-md"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Cert</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
