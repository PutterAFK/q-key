import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX, Globe, Award, Sparkles, Flame, Trophy, Cpu } from 'lucide-react';
import { Language, UserProfile, translations, getLevelDetails } from '../types';
import { sound } from './SoundManager';
import { motion, AnimatePresence } from 'motion/react';
import QKeyLogo from './QKeyLogo';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  lang: Language;
  setLang: (lang: Language) => void;
  soundEnabled: boolean;
  setSoundEnabled: (val: boolean) => void;
  profile: UserProfile;
}

export default function Header({
  activeTab,
  setActiveTab,
  lang,
  setLang,
  soundEnabled,
  setSoundEnabled,
  profile,
}: HeaderProps) {
  const t = translations[lang];

  const [prevXp, setPrevXp] = useState(profile.xp);
  const [xpGainedGlow, setXpGainedGlow] = useState(false);

  // Monitor XP changes to play micro-glow effects for positive feedback
  useEffect(() => {
    if (profile.xp > prevXp) {
      setXpGainedGlow(true);
      const timer = setTimeout(() => setXpGainedGlow(false), 1500);
      setPrevXp(profile.xp);
      return () => clearTimeout(timer);
    }
    setPrevXp(profile.xp);
  }, [profile.xp]);

  const toggleSound = () => {
    const nextVal = !soundEnabled;
    setSoundEnabled(nextVal);
    sound.setEnabled(nextVal);
    sound.playClick();
  };

  const menuItems = [
    { id: 'home', label: t.navHome, icon: '🏠' },
    { id: 'decoder', label: t.navDecoder, icon: '🔤' },
    { id: 'simulator', label: t.navSim, icon: '⚛️' },
    { id: 'quiz', label: t.navQuiz, icon: '🧠' },
    { id: 'achievements', label: t.navAchievements, icon: '🏆' },
  ];

  // Fetch XP Level details
  const levelDetails = getLevelDetails(profile.xp);
  const levelRankEn = levelDetails.levelName.en;
  const levelRankTh = levelDetails.levelName.th;
  const levelRank = lang === 'th' ? levelRankTh : levelRankEn;

  // Build Retro Ascii Block Progress Bar (e.g. █████████░)
  const totalBlocks = 10;
  const filledBlocks = Math.round((levelDetails.percentage / 100) * totalBlocks);
  const asciiBar = '█'.repeat(filledBlocks) + '░'.repeat(totalBlocks - filledBlocks);

  return (
    <header className="border-b border-[#2D3139] bg-[#0A0B0E]/90 backdrop-blur-md px-4 py-3 md:px-6 relative z-50">
      
      {/* Decorative neon ambient top line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#00F0FF] via-[#FF00E5] to-[#00F0FF] opacity-80" />

      <div className="max-w-[1400px] mx-auto flex flex-col xl:flex-row items-center justify-between gap-4">
        
        {/* Brand Logo Info */}
        <div className="flex items-center gap-3 self-start xl:self-auto select-none">
          <QKeyLogo size={44} />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-black text-white tracking-widest font-mono uppercase drop-shadow-[0_0_8px_rgba(0,229,255,0.3)]">
                Q-KEY
              </h1>
              <span className="animate-pulse bg-[#A855F7]/15 text-[#A855F7] border border-[#A855F7]/30 text-[7px] px-1.5 py-0.5 font-mono font-black uppercase tracking-widest rounded-none">
                BB84
              </span>
            </div>
            <p className="text-[9px] text-[#00E5FF] font-mono tracking-widest uppercase font-extrabold">
              {lang === 'th' ? 'แพลตฟอร์มเรียนรู้การแจกจ่ายคีย์ควอนตัม' : 'Quantum Key Distribution Learning Platform'}
            </p>
          </div>
        </div>

        {/* Navigation Tabs with clean futuristic style */}
        <nav className="flex flex-wrap items-center justify-center p-1 bg-[#14161A] border border-[#2D3139] rounded-none gap-1">
          {menuItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => {
                  sound.playClick();
                  setActiveTab(item.id);
                }}
                className={`relative flex items-center gap-2 px-3 py-2 rounded-none transition-all duration-300 font-mono text-xs uppercase tracking-wider font-extrabold ${
                  isActive
                    ? 'text-[#00F0FF] bg-[#0A0B0E] border border-[#00F0FF]/40 shadow-[0_0_10px_rgba(0,243,255,0.15)] scale-[1.03]'
                    : 'text-slate-400 hover:text-white hover:bg-[#0A0B0E]/60 border border-transparent'
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeTabUnderline"
                    className="absolute bottom-[-5px] left-2 right-2 h-[2px] bg-[#00F0FF]"
                    transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right HUD Console - Highly Engaging Gamification Panel */}
        <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto justify-end">
          
          {/* Daily Streak Trigger */}
          <div className="bg-[#14161A] border border-orange-500/30 px-3 py-1.5 flex items-center gap-2 shadow-[0_0_12px_rgba(249,115,22,0.05)] hover:border-orange-500/60 transition-colors">
            <Flame className="w-4 h-4 text-orange-500 animate-bounce" />
            <div className="text-left">
              <div className="text-[8px] text-[#8E9299] font-mono uppercase tracking-wider font-bold">
                {lang === 'th' ? 'สตรีครายวัน' : 'DAILY STREAK'}
              </div>
              <div className="text-xs font-mono font-black text-orange-400">
                {profile.dailyStreak || 5} {lang === 'th' ? 'วัน' : 'Days'}
              </div>
            </div>
          </div>

          {/* Achievements Completion Tracker */}
          <div className="bg-[#14161A] border border-yellow-500/30 px-3 py-1.5 flex items-center gap-2 hover:border-yellow-500/60 transition-colors">
            <Trophy className="w-4 h-4 text-yellow-400" />
            <div className="text-left">
              <div className="text-[8px] text-[#8E9299] font-mono uppercase tracking-wider font-bold">
                {lang === 'th' ? 'ความสำเร็จ' : 'ACHIEVEMENTS'}
              </div>
              <div className="text-xs font-mono font-black text-yellow-400">
                {profile.badges ? profile.badges.length : 3}/6
              </div>
            </div>
          </div>

          {/* User Rank Display & XP HUD */}
          <div 
            className={`transition-all duration-500 bg-[#14161A] border p-2 flex items-center gap-3 ${
              xpGainedGlow 
                ? 'border-[#00F0FF] bg-[#00F0FF]/10 shadow-[0_0_20px_rgba(0,240,255,0.4)] scale-[1.04]' 
                : 'border-[#2D3139]'
            }`}
          >
            {/* XP Gained indicator overlay */}
            <AnimatePresence>
              {xpGainedGlow && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.5, y: -10 }}
                  animate={{ opacity: 1, scale: 1, y: -25 }}
                  exit={{ opacity: 0 }}
                  className="absolute bg-[#00F0FF] text-[#0A0B0E] font-mono font-black text-[9px] px-1.5 py-0.5 rounded-sm shadow-[0_0_10px_#00F0FF]"
                >
                  XP UP!
                </motion.div>
              )}
            </AnimatePresence>

            {/* Profile Level Circle Badge */}
            <div className="w-9 h-9 rounded-none bg-[#0a0b0e] border border-[#2D3139] flex flex-col items-center justify-center group relative cursor-pointer">
              <span className="text-[8px] text-[#8E9299] font-mono uppercase font-semibold">LVL</span>
              <span className="text-sm font-black font-mono text-white leading-tight">
                {levelDetails.level}
              </span>
            </div>

            {/* Rank details and custom ASCII Progress layout */}
            <div className="text-left min-w-[130px]">
              <div className="text-[9px] text-[#FF00E5] font-mono font-black uppercase tracking-wider leading-none">
                ⚡ {levelRank}
              </div>
              <div className="text-[10px] text-white font-mono font-semibold mt-0.5 flex justify-between">
                <span>XP {levelDetails.xpInLevel} / {levelDetails.xpNeededForNext}</span>
              </div>
              
              {/* ASCII Progress Bar Block */}
              <div className="font-mono text-[9px] text-[#00F0FF] leading-none select-none tracking-tight mt-0.5 font-bold">
                {asciiBar}
              </div>
            </div>
          </div>

          {/* Sound Controls & Globals */}
          <div className="flex items-center gap-1.5 pl-1.5 border-l border-[#2D3139]">
            {/* Language Globe Toggle */}
            <button
              onClick={() => {
                setLang(lang === 'th' ? 'en' : 'th');
                sound.playClick();
              }}
              className="h-9 px-2 text-slate-400 hover:text-white border border-[#2D3139] bg-[#14161A] text-xs font-mono flex items-center justify-center gap-1"
              title="Toggle Language"
            >
              <Globe className="w-3.5 h-3.5 text-[#00F0FF]" />
              <span className="uppercase">{lang}</span>
            </button>

            {/* Sound Mute/Unmute */}
            <button
              onClick={toggleSound}
              className="h-9 w-9 flex items-center justify-center border border-[#2D3139] bg-[#14161A] hover:bg-[#1C1F26] text-slate-300 transition-all cursor-pointer"
              title={soundEnabled ? t.soundOff : t.soundOn}
            >
              {soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5 text-[#FF00E5] animate-pulse" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-slate-500" />
              )}
            </button>
          </div>

        </div>

      </div>
    </header>
  );
}
