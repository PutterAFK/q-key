import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Language, SiftingRound, UserProfile, getLevelDetails, badgePresets, MISSIONS, GlobalStats, AssessmentData } from './types';
import Header from './components/Header';
import HomeTab from './components/HomeTab';
import SimulatorTab from './components/SimulatorTab';
import DecoderTab from './components/DecoderTab';
import QuizTab from './components/QuizTab';
import AchievementTab from './components/AchievementTab';
import { sound } from './components/SoundManager';
import QuantumBackground from './components/QuantumBackground';
import QKeyLogo from './components/QKeyLogo';

// Preset mock rounds to match the screenshot Sifting Table on load
const prePopulatedRounds: SiftingRound[] = [
  {
    id: 1,
    aliceBit: 0,
    aliceBasis: '+',
    bobBasis: '+',
    bobBit: 0,
    matched: true,
    kept: 'kept',
    resultBit: 0,
    isEveIntercepted: false,
  },
  {
    id: 2,
    aliceBit: 1,
    aliceBasis: 'x',
    bobBasis: '+',
    bobBit: 0, // random measure
    matched: false,
    kept: 'discarded',
    resultBit: '-',
    isEveIntercepted: false,
  },
  {
    id: 3,
    aliceBit: 1,
    aliceBasis: '+',
    bobBasis: '+',
    bobBit: 1,
    matched: true,
    kept: 'kept',
    resultBit: 1,
    isEveIntercepted: false,
  },
  {
    id: 4,
    aliceBit: 0,
    aliceBasis: 'x',
    bobBasis: 'x',
    bobBit: 0,
    matched: true,
    kept: 'kept',
    resultBit: 0,
    isEveIntercepted: false,
  },
  {
    id: 5,
    aliceBit: 1,
    aliceBasis: '+',
    bobBasis: '+',
    bobBit: 1,
    matched: true,
    kept: 'kept',
    resultBit: 1,
    isEveIntercepted: false,
  },
];

export default function App() {
  const [initialLoading, setInitialLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<string>('home');
  const [lang, setLang] = useState<Language>('th');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  // Auto dismiss initial loading screen after 1.8s
  useEffect(() => {
    const timer = setTimeout(() => {
      setInitialLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  // Exchanged secret keys binding string
  const [savedKey, setSavedKey] = useState<string>('11010');

  // Floating notifications state
  const [floatingXps, setFloatingXps] = useState<{ id: string; amount: number; reason: string }[]>([]);
  // Badge unlock popup state
  const [unlockedBadge, setUnlockedBadge] = useState<any | null>(null);

  // Sifting rounds history state
  const [siftingHistory, setSiftingHistory] = useState<SiftingRound[]>(() => {
    try {
      const stored = localStorage.getItem('qq_sifting_history');
      return stored ? JSON.parse(stored) : prePopulatedRounds;
    } catch {
      return prePopulatedRounds;
    }
  });

  // Global stats state
  const [globalStats, setGlobalStats] = useState<GlobalStats>({
    totalVisitors: 0,
    totalPhotons: 0,
    totalKeys: 0,
    totalQuizzes: 0,
    totalMissions: 0,
  });

  // Fetch global stats & increment visitor count on mount
  useEffect(() => {
    // Record visit and fetch updated counts
    fetch('/api/stats/visit', { method: 'POST' })
      .then((res) => {
        if (!res.ok) throw new Error('API failed');
        return res.json();
      })
      .then((data) => {
        setGlobalStats(data);
      })
      .catch((err) => {
        console.error('Failed to register visit:', err);
        // Fallback fetch in case visit endpoint failed
        fetch('/api/stats')
          .then((res) => res.json())
          .then((data) => setGlobalStats(data))
          .catch((e) => {
            // Local fallback values if API is completely unavailable
            setGlobalStats({
              totalVisitors: 1249,
              totalPhotons: 42805,
              totalKeys: 8241,
              totalQuizzes: 1451,
              totalMissions: 1120,
            });
          });
      });
  }, []);

  // Pre-Test / Post-Test Assessment State
  const [assessment, setAssessment] = useState<AssessmentData>({
    preTestScore: null,
    postTestScore: null,
  });

  // Fetch assessment results on mount
  useEffect(() => {
    fetch('/api/assessment')
      .then((res) => {
        if (!res.ok) throw new Error('API failed');
        return res.json();
      })
      .then((data) => {
        setAssessment(data);
      })
      .catch((err) => {
        console.error('Failed to fetch assessment:', err);
        // Fallback local storage
        try {
          const stored = localStorage.getItem('qq_assessment');
          if (stored) {
            setAssessment(JSON.parse(stored));
          }
        } catch (e) {
          console.warn('LocalStorage load error:', e);
        }
      });
  }, []);

  const updateAssessment = (data: Partial<AssessmentData>) => {
    const updated = { ...assessment, ...data };
    setAssessment(updated);

    // Persist to server API
    fetch('/api/assessment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
      .then((srvData) => {
        setAssessment(srvData);
      })
      .catch((err) => {
        console.error('Failed to sync assessment to server:', err);
        // Fallback local storage
        try {
          localStorage.setItem('qq_assessment', JSON.stringify(updated));
        } catch (e) {
          console.warn('LocalStorage save error:', e);
        }
      });
  };

  // Profile progress state
  const [profile, setProfile] = useState<UserProfile>(() => {
    const defaultProfile: UserProfile = {
      xp: 620, // matching top right XP in screenshot: Level 4, XP 620/900
      level: 4,
      badges: ['first_photon', 'quantum_explorer', 'qkd_specialist'], // started with pre-existing badges matched from screen
      coins: 120,
      diamonds: 3,
      stats: {
        photonsSent: 6, // matching 6/10 progress in screenshot
        keysGenerated: 5,
        quizAccuracy: 85,
        missionsCompleted: 2,
        quizzesCompleted: 0,
        eveDetected: false,
      },
      missionProgress: 6, // 6/10 progress
      completedMissions: [],
      dailyStreak: 5,
    };

    try {
      const stored = localStorage.getItem('qq_user_profile');
      if (stored) {
        const parsed = JSON.parse(stored);
        return {
          ...defaultProfile,
          ...parsed,
          stats: {
            ...defaultProfile.stats,
            ...(parsed.stats || {}),
          },
          completedMissions: parsed.completedMissions || [],
        };
      }
      return defaultProfile;
    } catch {
      return defaultProfile;
    }
  });

  // Base activity register function
  const triggerActivity = (activityType: string, options?: any) => {
    let amount = 0;
    let labelTh = '';
    let labelEn = '';

    switch (activityType) {
      case 'create_photon':
        amount = 5;
        labelTh = 'สร้างโฟตอน';
        labelEn = 'Create Photon';
        break;
      case 'send_photon_success':
        amount = 10;
        labelTh = 'ส่งโฟตอนสำเร็จ';
        labelEn = 'Send Photon Successfully';
        break;
      case 'basis_match':
        amount = 15;
        labelTh = 'เบสวัดตรงกัน!';
        labelEn = 'Basis Match!';
        break;
      case 'generate_secret_key':
        amount = 50;
        labelTh = 'สร้างบิตปุ่มลับร่วม';
        labelEn = 'Generate Secret Key';
        break;
      case 'detect_eve':
        amount = 75;
        labelTh = 'ตรวจดักจับอีฟ!';
        labelEn = 'Detect Eve';
        break;
      case 'correct_quiz_answer':
        amount = 10;
        labelTh = 'ตอบแบบทดสอบถูกต้อง';
        labelEn = 'Correct Quiz Answer';
        break;
      case 'perfect_quiz_score':
        amount = 50;
        labelTh = 'เต็มร้อยแบบทดสอบ!';
        labelEn = 'Perfect Quiz Score';
        break;
      case 'complete_mission':
        amount = 100;
        labelTh = 'ภารกิจสมบูรณ์!';
        labelEn = 'Complete Mission';
        break;
      case 'daily_login':
        amount = 25;
        labelTh = 'เข้าใช้งานระบบรายวัน';
        labelEn = 'Daily Login';
        break;
      default:
        break;
    }

    if (options?.amount !== undefined) amount = options.amount;
    if (options?.labelEn) labelEn = options.labelEn;
    if (options?.labelTh) labelTh = options.labelTh;

    if (amount <= 0) return;

    setProfile((prev) => {
      const newXp = prev.xp + amount;
      const oldDetails = getLevelDetails(prev.xp);
      const newDetails = getLevelDetails(newXp);

      if (newDetails.level > oldDetails.level) {
        sound.playLevelUp();
      } else {
        sound.playSuccess();
      }

      // Add floating XP notification
      const randomId = Math.random().toString(36).substr(2, 9);
      setFloatingXps((old) => [
        ...old,
        { id: randomId, amount, reason: lang === 'th' ? labelTh : labelEn },
      ]);
      setTimeout(() => {
        setFloatingXps((old) => old.filter((f) => f.id !== randomId));
      }, 2500);

      // Track statistics and triggers
      const updatedStats = { ...prev.stats };
      if (activityType === 'create_photon') {
        updatedStats.photonsSent = (updatedStats.photonsSent || 0) + 1;
      }
      if (activityType === 'generate_secret_key') {
        updatedStats.keysGenerated = (updatedStats.keysGenerated || 0) + 1;
      }
      if (activityType === 'detect_eve') {
        updatedStats.eveDetected = true;
      }
      if (activityType === 'quizzes_completed') {
        updatedStats.quizzesCompleted = (updatedStats.quizzesCompleted || 0) + 1;
      }

      // Check missions completion
      const completed = prev.completedMissions ? [...prev.completedMissions] : [];

      if (!completed.includes('m1') && updatedStats.photonsSent >= 5) {
        completed.push('m1');
        setTimeout(() => {
          triggerActivity('complete_mission', { amount: 100, labelEn: 'Mission 1: Send 5 Photons', labelTh: 'ภารกิจ 1: ส่งสำเร็จครบ 5 โฟตอน' });
        }, 1200);
      }
      if (!completed.includes('m2') && updatedStats.keysGenerated >= 1) {
        completed.push('m2');
        setTimeout(() => {
          triggerActivity('complete_mission', { amount: 150, labelEn: 'Mission 2: Generate a Secret Key', labelTh: 'ภารกิจ 2: สร้างปุ่มกุญแจลับสำเร็จสำเร็จ' });
        }, 1200);
      }
      if (!completed.includes('m3') && updatedStats.eveDetected) {
        completed.push('m3');
        setTimeout(() => {
          triggerActivity('complete_mission', { amount: 250, labelEn: 'Mission 3: Detect Eve Using QBER', labelTh: 'ภารกิจ 3: ตรวจสกัดจับอีดสลับสำเร็จ' });
        }, 1200);
      }
      if (!completed.includes('m4') && updatedStats.quizzesCompleted && updatedStats.quizzesCompleted >= 1) {
        completed.push('m4');
        setTimeout(() => {
          triggerActivity('complete_mission', { amount: 100, labelEn: 'Mission 4: Complete a Quiz', labelTh: 'ภารกิจ 4: ทำแบบทดสอบความเข้าใจสำเร็จ' });
        }, 1200);
      }
      if (!completed.includes('m5') && newDetails.level >= 10) {
        completed.push('m5');
        // Earn Badge
        setTimeout(() => {
          const badgeObj = badgePresets.find((b) => b.id === 'bb84_expert');
          if (badgeObj) {
            setUnlockedBadge(badgeObj);
          }
        }, 1200);
      }

      // Check badge milestones
      const badges = [...prev.badges];
      if (!badges.includes('first_photon') && updatedStats.photonsSent >= 1) {
        badges.push('first_photon');
        setTimeout(() => {
          const b = badgePresets.find((x) => x.id === 'first_photon');
          if (b) {
            setUnlockedBadge(b);
            triggerActivity('complete_badge', { amount: 50, labelEn: '🏅 First Photon', labelTh: '🏅 โฟตอนแรกเริ่ม' });
          }
        }, 800);
      }
      if (!badges.includes('secret_key_creator') && updatedStats.keysGenerated >= 1) {
        badges.push('secret_key_creator');
        setTimeout(() => {
          const b = badgePresets.find((x) => x.id === 'secret_key_creator');
          if (b) {
            setUnlockedBadge(b);
            triggerActivity('complete_badge', { amount: 100, labelEn: '🔑 Secret Key Creator', labelTh: '🔒 ผู้สร้างรหัสกุญแจลับ' });
          }
        }, 800);
      }
      if (!badges.includes('quantum_explorer') && updatedStats.photonsSent >= 50) {
        badges.push('quantum_explorer');
        setTimeout(() => {
          const b = badgePresets.find((x) => x.id === 'quantum_explorer');
          if (b) {
            setUnlockedBadge(b);
            triggerActivity('complete_badge', { amount: 150, labelEn: '🚀 Quantum Explorer', labelTh: '🚀 นักสำรวจสภาวะควอนตัม' });
          }
        }, 800);
      }
      if (!badges.includes('eve_detector') && updatedStats.eveDetected) {
        badges.push('eve_detector');
        setTimeout(() => {
          const b = badgePresets.find((x) => x.id === 'eve_detector');
          if (b) {
            setUnlockedBadge(b);
            triggerActivity('complete_badge', { amount: 150, labelEn: '🛡️ Eve Detector', labelTh: '🛡️ ผู้ตรวจจับอีฟสำเร็จ' });
          }
        }, 800);
      }
      if (!badges.includes('qkd_specialist') && updatedStats.keysGenerated >= 3) {
        badges.push('qkd_specialist');
        setTimeout(() => {
          const b = badgePresets.find((x) => x.id === 'qkd_specialist');
          if (b) {
            setUnlockedBadge(b);
            triggerActivity('complete_badge', { amount: 150, labelEn: '📡 QKD Specialist', labelTh: '📡 ผู้เชี่ยวชาญ QKD' });
          }
        }, 800);
      }
      if (!badges.includes('bb84_master') && newDetails.level >= 6) {
        badges.push('bb84_master');
        setTimeout(() => {
          const b = badgePresets.find((x) => x.id === 'bb84_master');
          if (b) {
            setUnlockedBadge(b);
            triggerActivity('complete_badge', { amount: 200, labelEn: '👑 BB84 Master', labelTh: '👑 ปรมาจารย์ระบบ BB84' });
          }
        }, 800);
      }

      return {
        ...prev,
        xp: newXp,
        level: newDetails.level,
        stats: updatedStats,
        completedMissions: completed,
        badges,
      };
    });

    // Sync to global stats server-side
    let updateType: 'photons' | 'keys' | 'quizzes' | 'missions' | null = null;
    if (activityType === 'create_photon') {
      updateType = 'photons';
    } else if (activityType === 'generate_secret_key') {
      updateType = 'keys';
    } else if (activityType === 'quizzes_completed') {
      updateType = 'quizzes';
    } else if (activityType === 'complete_mission') {
      updateType = 'missions';
    }

    if (updateType) {
      fetch('/api/stats/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: updateType, amount: 1 }),
      })
        .then((res) => res.json())
        .then((data) => {
          setGlobalStats(data);
        })
        .catch((err) => {
          console.error('Error updating global stats:', err);
          // Fallback increment local state
          setGlobalStats((prev) => {
            const key = updateType === 'photons' ? 'totalPhotons' : 
                        updateType === 'keys' ? 'totalKeys' : 
                        updateType === 'quizzes' ? 'totalQuizzes' : 'totalMissions';
            return {
              ...prev,
              [key]: (prev[key] || 0) + 1
            };
          });
        });
    }
  };

  // Check Daily Login on Load
  useEffect(() => {
    const today = new Date().toDateString();
    const lastClaim = localStorage.getItem('qq_last_login_claim');
    if (lastClaim !== today) {
      localStorage.setItem('qq_last_login_claim', today);
      setTimeout(() => {
        triggerActivity('daily_login');
      }, 1500);
    }
  }, []);

  // Fetch updated derived keys when sifting history list modifies
  useEffect(() => {
    const keyParts = siftingHistory
      .filter((round) => round.kept === 'kept')
      .map((round) => round.bobBit)
      .filter((bit) => bit !== null);
    
    if (keyParts.length > 0) {
      setSavedKey(keyParts.join(''));
    } else {
      setSavedKey('11010'); // Fallback template key
    }

    try {
      localStorage.setItem('qq_sifting_history', JSON.stringify(siftingHistory));
    } catch (e) {
      console.warn('Storage saving error: ', e);
    }
  }, [siftingHistory]);

  // Sync profile details to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('qq_user_profile', JSON.stringify(profile));
    } catch (e) {
      console.warn('Storage saving error: ', e);
    }
  }, [profile]);

  // Sync sound manager enabled parameter on initial mount
  useEffect(() => {
    sound.setEnabled(soundEnabled);
  }, []);

  return (
    <div className="bg-[#070a13] text-slate-100 min-h-screen flex flex-col font-sans select-none relative overflow-x-hidden">
      {/* Dynamic Animated Quantum Background */}
      <QuantumBackground />

      {/* Platform Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        lang={lang}
        setLang={setLang}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
        profile={profile}
      />

      {/* Main active workspaces layout */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <HomeTab
            lang={lang}
            onStartMission={() => setActiveTab('decoder')}
            setActiveTab={setActiveTab}
            profile={profile}
            setProfile={setProfile}
            globalStats={globalStats}
            assessment={assessment}
            onUpdateAssessment={updateAssessment}
          />
        )}
        {activeTab === 'decoder' && (
          <DecoderTab
            lang={lang}
            simulatorKey={savedKey}
          />
        )}
        {activeTab === 'simulator' && (
          <SimulatorTab
            lang={lang}
            siftingHistory={siftingHistory}
            setSiftingHistory={setSiftingHistory}
            profile={profile}
            setProfile={setProfile}
            onSaveKey={(key) => setSavedKey(key)}
            onTriggerActivity={triggerActivity}
          />
        )}
        {activeTab === 'quiz' && (
          <QuizTab
            lang={lang}
            profile={profile}
            setProfile={setProfile}
            onTriggerActivity={triggerActivity}
          />
        )}
        {activeTab === 'achievements' && (
          <AchievementTab
            lang={lang}
            profile={profile}
          />
        )}
      </main>

      {/* FLOATING ANIMATED XP NOTIFICATIONS */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 pointer-events-none max-w-xs">
        <AnimatePresence>
          {floatingXps.map((fxp) => (
            <motion.div
              key={fxp.id}
              initial={{ opacity: 0, y: 30, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="bg-[#14161A]/95 backdrop-blur-md border border-[#2D3139] border-l-4 border-l-[#00F0FF] p-3 shadow-[0_4px_20px_rgba(0,0,0,0.5)] flex items-center gap-3"
            >
              <div className="text-xl shrink-0">✨</div>
              <div className="font-mono text-left">
                <div className="text-xs font-black text-[#00F0FF] tracking-wide">
                  +{fxp.amount} XP
                </div>
                <div className="text-[10px] text-slate-300 uppercase tracking-widest font-extrabold leading-tight">
                  {fxp.reason}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* BADGE ACCREDITATION MODEL OVERLAY */}
      <AnimatePresence>
        {unlockedBadge && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#14161A] border-2 border-[#FF00E5] shadow-[0_0_30px_rgba(255,0,229,0.3)] p-6 max-w-sm w-full text-center relative font-mono text-[#E1E1E6]"
            >
              <div className="absolute top-0 right-0 py-0.5 px-2 bg-[#FF00E5] text-black text-[9px] font-black uppercase tracking-widest">
                SYSTEM_ALERT
              </div>
              
              <div className="text-5xl my-4 animate-bounce shrink-0 drop-shadow-[0_0_15px_rgba(255,0,229,0.6)] text-center flex justify-center">
                {unlockedBadge.icon}
              </div>
              
              <h4 className="text-base font-black text-white uppercase tracking-wider mb-1 text-center font-mono">
                {lang === 'th' ? unlockedBadge.name.th : unlockedBadge.name.en}
              </h4>
              
              <p className="text-[10px] text-[#8E9299] uppercase tracking-widest mb-4 font-mono">
                {lang === 'th' ? 'ปลดล็อคความสำเร็จใหม่แล้ว!' : 'NEW ACHIEVEMENT ACCREDITED!'}
              </p>

              <div className="bg-[#0A0B0E] p-3 border border-[#2D3139] mb-4 text-left">
                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  {lang === 'th' ? unlockedBadge.description.th : unlockedBadge.description.en}
                </p>
              </div>

              <button
                onClick={() => {
                  sound.playClick();
                  setUnlockedBadge(null);
                }}
                className="w-full py-2.5 bg-[#FF00E5] hover:bg-[#D600BE] text-white text-xs font-black uppercase tracking-widest shadow-[0_0_10px_rgba(255,0,229,0.4)] transition-all cursor-pointer"
              >
                {lang === 'th' ? 'น้อมรับรางวัลและดำเนินการต่อ' : 'CLAIM REWARD & SECURE'}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* INITIAL HIGH-TECH Q-KEY BRANDED LOADING SCREEN */}
      <AnimatePresence>
        {initialLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
            className="fixed inset-0 z-[100] bg-[#0A0F1F] flex flex-col items-center justify-center p-6 select-none"
          >
            {/* Dark background overlay */}
            <div className="absolute inset-0 bg-[#0A0F1F] opacity-95" />
            
            {/* Tech grid patterns and subtle laser scans */}
            <div className="absolute inset-0 opacity-15 bg-[linear-gradient(rgba(18,16,16,0)_50%,_rgba(0,0,0,0.25)_50%),_linear-gradient(90deg,_rgba(56,189,248,0.06),_rgba(168,85,247,0.02),_rgba(56,189,248,0.06))] bg-[size:100%_4px,_3px_100%] pointer-events-none animate-pulse" />

            <div className="relative z-10 flex flex-col items-center max-w-sm w-full text-center">
              {/* Dynamic Q-KEY Animated Logo with neon filters */}
              <QKeyLogo size={115} glowEffect={true} />

              {/* Glowing title logo text */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="mt-6 space-y-1.5"
              >
                <h1 className="text-3xl font-black tracking-[0.25em] font-mono text-white uppercase drop-shadow-[0_0_15px_rgba(0,229,255,0.4)]">
                  Q-KEY
                </h1>
                <div className="h-[1.5px] w-24 bg-gradient-to-r from-transparent via-[#00E5FF] to-transparent mx-auto" />
              </motion.div>

              {/* Status information and bilingual loading state */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mt-6 space-y-4"
              >
                <div className="flex items-center justify-center gap-2.5">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00E5FF] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00E5FF]"></span>
                  </span>
                  <span className="font-mono text-xs font-bold tracking-widest text-[#00E5FF] uppercase">
                    {lang === 'th' ? 'กำลังเริ่มการเชื่อมต่อช่องสัญญาณควอนตัม...' : 'Initializing Quantum Channel...'}
                  </span>
                </div>

                <p className="font-mono text-[9px] text-slate-500 tracking-widest uppercase font-bold">
                  Q-KEY BB84 SIMULATION PLATFORM v1.4.0
                </p>
              </motion.div>

              {/* Interactive micro progress bar bar */}
              <div className="w-48 h-1 bg-slate-950 border border-slate-800/80 mt-8 relative overflow-hidden">
                <motion.div
                  initial={{ left: '-100%' }}
                  animate={{ left: '100%' }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
                  className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-[#00E5FF] to-transparent"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
