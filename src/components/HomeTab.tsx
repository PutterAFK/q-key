import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { translations, Language, UserProfile, badgePresets, GlobalStats, AssessmentData } from '../types';
import { sound } from './SoundManager';
import { 
  ShieldCheck, 
  Cpu, 
  ChevronRight, 
  Play, 
  Zap, 
  Flame, 
  Trophy, 
  Activity, 
  BookOpen, 
  Award, 
  HelpCircle, 
  Clock, 
  ShieldAlert, 
  CheckCircle, 
  X, 
  ArrowLeft, 
  ArrowRight, 
  Compass, 
  Sparkles, 
  Shield, 
  Coins,
  Network,
  Radio,
  Server,
  Download,
  Scale,
  Globe,
  Lock,
  GraduationCap,
  FileText
} from 'lucide-react';

const assessmentQuestions = [
  {
    id: 1,
    question: {
      th: 'ข้อใดคือคู่เบสคอนจูเกต (Conjugate Bases) ที่ใช้ในโปรโตคอล BB84?',
      en: 'Which of the following is a pair of conjugate bases used in the BB84 protocol?'
    },
    choices: {
      th: [
        'แนวตั้ง/แนวนอน (+) และ แนวทแยง 45°/135° (x)',
        'โพลาไรเซชันแบบวงกลม และแบบวงรี',
        'การผสมสัญญาณแอมพลิจูด และการผสมสัญญาณเฟส',
        'สถานะพื้น และสถานะกระตุ้น'
      ],
      en: [
        'Horizontal/Vertical (+) and Diagonal 45°/135° (x)',
        'Circular Polarized and Elliptical Polarized',
        'Amplitude Modulation and Phase Modulation',
        'Ground state and Excited state'
      ]
    },
    correctAnswer: 0
  },
  {
    id: 2,
    question: {
      th: 'หากมีผู้ดักฟัง (Eve) ดักจับและวัดค่าโฟตอนใน BB84 กฎฟิสิกส์ข้อใดป้องกันไม่ให้เธอแอบวัดได้โดยไม่ทิ้งร่องรอย?',
      en: 'If an eavesdropper (Eve) intercepts and measures a photon in BB84, what physical law prevents her from doing so undetected?'
    },
    choices: {
      th: [
        'กฎข้อที่สามของนิวตัน',
        'หลักความไม่แน่นอนของไฮเซนเบิร์ก และทฤษฎีการห้ามโคลนสถานะควอนตัม',
        'กฎคูลอมบ์ของไฟฟ้าสถิต',
        'ปริศนาแมวของชโรดิงเจอร์'
      ],
      en: [
        'Newton\'s Third Law',
        'Heisenberg\'s Uncertainty Principle & No-Cloning Theorem',
        'Coulomb\'s Law of Electrostatics',
        'Schrödinger\'s Cat Paradox'
      ]
    },
    correctAnswer: 1
  },
  {
    id: 3,
    question: {
      th: 'อัตราความผิดพลาดของบิตควอนตัม (QBER) ที่คาดหวังคือเท่าใด หากอีฟดักฟังและส่งโฟตอนใหม่ทุกดวง?',
      en: 'What is the expected Quantum Bit Error Rate (QBER) if Eve intercepts and resends every single photon?'
    },
    choices: {
      th: [
        '0%',
        '11%',
        '25%',
        '50%'
      ],
      en: [
        '0%',
        '11%',
        '25%',
        '50%'
      ]
    },
    correctAnswer: 2
  },
  {
    id: 4,
    question: {
      th: 'ในขั้นตอนการคัดกรองเบส (Sifting phase) อลิซและบ๊อบแลกเปลี่ยนข้อมูลประเภทใดผ่านช่องทางสาธารณะ?',
      en: 'During the "Sifting" phase, what information do Alice and Bob share publicly?'
    },
    choices: {
      th: [
        'ข้อมูลบิตดิบที่สุ่มได้จริง',
        'เบสของการโพลาไรเซชัน (+ หรือ x) ที่ใช้ในการเข้ารหัสและวัดค่า',
        'กุญแจลับที่ใช้ถอดรหัสแล้ว',
        'มุมทิศทางเฉพาะของตัวกรองเลเซอร์'
      ],
      en: [
        'The actual raw bits they used',
        'The polarization measurement bases (+ or x) they used',
        'The secret cryptographic key',
        'The orientation angle of their laser filters'
      ]
    },
    correctAnswer: 1
  },
  {
    id: 5,
    question: {
      th: 'หากค่า QBER สูงเกินเกณฑ์ร้อยละเท่าใด อลิซและบ๊อบมักจะยกเลิกการสร้างกุญแจลับเพราะสงสัยว่ามีผู้ดักฟัง?',
      en: 'Above what QBER threshold do Alice and Bob usually abort key generation, knowing Eve is likely present?'
    },
    choices: {
      th: [
        '0%',
        '11%',
        '25%',
        '50%'
      ],
      en: [
        '0%',
        '11%',
        '25%',
        '50%'
      ]
    },
    correctAnswer: 1
  }
];

const allReferences = [
  {
    id: 1,
    type: 'paper',
    text: {
      en: 'Bennett, C. H., & Brassard, G. (1984). Quantum Cryptography: Public Key Distribution and Coin Tossing. Proceedings of IEEE International Conference on Computers, Systems and Signal Processing, 175-179.',
      th: 'Bennett, C. H., & Brassard, G. (1984). Quantum Cryptography: Public Key Distribution and Coin Tossing. Proceedings of IEEE International Conference on Computers, Systems and Signal Processing, 175-179. (โปรโตคอลการแจกจ่ายกุญแจรหัสลับควอนตัมแรกของโลก)'
    }
  },
  {
    id: 2,
    type: 'paper',
    text: {
      en: 'Shor, P. W., & Preskill, J. (2000). Simple Proof of Security of the BB84 Quantum Key Distribution Protocol. Physical Review Letters, 85(2), 441.',
      th: 'Shor, P. W., & Preskill, J. (2000). Simple Proof of Security of the BB84 Quantum Key Distribution Protocol. Physical Review Letters, 85(2), 441. (บทพิสูจน์ความปลอดภัยอย่างเป็นระบบของ BB84)'
    }
  },
  {
    id: 3,
    type: 'portal',
    text: {
      en: 'IBM Quantum Learning – Quantum Key Distribution (QKD) Protocols & Applications.',
      th: 'IBM Quantum Learning – Quantum Key Distribution (QKD) Protocols & Applications. (แหล่งเรียนรู้หลักสูตรควอนตัมจาก IBM)'
    }
  },
  {
    id: 4,
    type: 'portal',
    text: {
      en: 'Qiskit Educational Resources – Quantum Cryptography and Physics Foundations.',
      th: 'Qiskit Educational Resources – Quantum Cryptography and Physics Foundations. (สื่อการเรียนรู้ฟิสิกส์ควอนตัมและการเขียนโปรแกรมโดย Qiskit)'
    }
  },
  {
    id: 5,
    type: 'book',
    text: {
      en: 'Nielsen, M. A., & Chuang, I. L. (2010). Quantum Computation and Quantum Information. Cambridge University Press.',
      th: 'Nielsen, M. A., & Chuang, I. L. (2010). Quantum Computation and Quantum Information. Cambridge University Press. (ตำราอ้างอิงหลักด้านข้อมูลควอนตัมและการประมวลผลควอนตัม)'
    }
  },
  {
    id: 6,
    type: 'paper',
    text: {
      en: 'Kohnle, A., Baily, C., Campbell, A., Korolkova, N., & Paetkau, M. (2015). Enhancing Student Learning of Two-Level Quantum Systems with Interactive Simulations. European Journal of Physics, 36(5).',
      th: 'Kohnle, A., Baily, C., Campbell, A., Korolkova, N., & Paetkau, M. (2015). Enhancing Student Learning of Two-Level Quantum Systems with Interactive Simulations. European Journal of Physics, 36(5). (การใช้เครื่องมือจำลองเชิงโต้ตอบเพื่อส่งเสริมการเรียนรู้ระบบควอนตัมสองระดับ)'
    }
  },
  {
    id: 7,
    type: 'paper',
    text: {
      en: 'Podolefsky, N. S., Moore, E. B., & Perkins, K. K. (2013). Implicit Scaffolding in Interactive Simulations: Design Strategies to Support Multiple Educational Goals. Physical Review Special Topics – Physics Education Research, 9(2).',
      th: 'Podolefsky, N. S., Moore, E. B., & Perkins, K. K. (2013). Implicit Scaffolding in Interactive Simulations: Design Strategies to Support Multiple Educational Goals. Physical Review Special Topics – Physics Education Research, 9(2). (การออกแบบการสนับสนุนการเรียนรู้แบบแฝงในโปรแกรมจำลองเชิงปฏิบัติการ)'
    }
  },
  {
    id: 8,
    type: 'paper',
    text: {
      en: 'Vogel, J. J., Vogel, D. S., Cannon-Bowers, J., Bowers, C. A., Muse, K., & Wright, M. (2006). Computer Gaming and Interactive Simulations for Learning: A Meta-Analysis. Journal of Educational Computing Research, 34(3), 229–243.',
      th: 'Vogel, J. J., Vogel, D. S., Cannon-Bowers, J., Bowers, C. A., Muse, K., & Wright, M. (2006). Computer Gaming and Interactive Simulations for Learning: A Meta-Analysis. Journal of Educational Computing Research, 34(3), 229–243. (การวิเคราะห์อภิมานผลสัมฤทธิ์ของเกมคอมพิวเตอร์และสื่อจำลองเชิงโต้ตอบ)'
    }
  },
  {
    id: 9,
    type: 'portal',
    text: {
      en: 'National Institute of Standards and Technology (NIST). Post-Quantum Cryptography Project and Future Cryptographic Security Standards.',
      th: 'National Institute of Standards and Technology (NIST). Post-Quantum Cryptography Project and Future Cryptographic Security Standards. (มาตรฐานความปลอดภัยทางวิทยาการรหัสลับหลังควอนตัมโดย NIST)'
    }
  },
  {
    id: 10,
    type: 'portal',
    text: {
      en: 'Quantum Internet Alliance. Research and Development for the Future Quantum Internet.',
      th: 'Quantum Internet Alliance. Research and Development for the Future Quantum Internet. (พันธมิตรอินเทอร์เน็ตควอนตัมเพื่อการวิจัยและพัฒนาเครือข่ายควอนตัมแห่งอนาคต)'
    }
  }
];

function CountUp({ value }: { value: number }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!value) return;
    let start = 0;
    const duration = 1200; // ms
    const startTime = performance.now();

    const update = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out quad
      const ease = progress * (2 - progress);
      const current = Math.floor(ease * value);
      setDisplayValue(current);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        setDisplayValue(value);
      }
    };

    requestAnimationFrame(update);
  }, [value]);

  return <span>{displayValue.toLocaleString()}</span>;
}

interface HomeTabProps {
  lang: Language;
  onStartMission: () => void;
  setActiveTab: (tab: string) => void;
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  globalStats?: GlobalStats;
  assessment?: AssessmentData;
  onUpdateAssessment?: (data: Partial<AssessmentData>) => void;
}

type SubTabType = 'museum_hub' | 'challenge_zone' | 'spec_app' | 'assessment';

export default function HomeTab({ 
  lang, 
  onStartMission, 
  setActiveTab, 
  profile, 
  setProfile,
  globalStats,
  assessment = { preTestScore: null, postTestScore: null },
  onUpdateAssessment
}: HomeTabProps) {
  const t = translations[lang];

  // 1. Navigation state for Inner Museum Subtabs
  const [activeSubTab, setActiveSubTab] = useState<SubTabType>('museum_hub');
  const [hudMode, setHudMode] = useState<'personal' | 'global'>('global');

  // 2. State for 6-step Manual BB84 Learning Mode
  const [bb84SlideIndex, setBb84SlideIndex] = useState(0);
  const [showAllReferences, setShowAllReferences] = useState(false);

  // 3. State for Eve Challenge Mini-Game
  const [activeScenarioIdx, setActiveScenarioIdx] = useState(0);
  const [selectedScenarioChoice, setSelectedScenarioChoice] = useState<boolean | null>(null);
  const [scenarioResolutionText, setScenarioResolutionText] = useState<string | null>(null);
  const [isScenarioCorrect, setIsScenarioCorrect] = useState<boolean | null>(null);
  const [eveScore, setEveScore] = useState(3); // default baseline completed 

  // 4. Trace Quantum Signal state (Requirement 10)
  const [isTracingSignal, setIsTracingSignal] = useState(false);
  const [activeNetworkNode, setActiveNetworkNode] = useState<'none' | 'alice' | 'nodeA' | 'nodeB' | 'bob'>('none');

  // 5. General telemetry floating overlay
  const [isTutorialOpen, setIsTutorialOpen] = useState(false);
  const [tutorialSlide, setTutorialSlide] = useState(0);
  const [showXPSparkle, setShowXPSparkle] = useState(false);
  const [sparkleAmount, setSparkleAmount] = useState(100);

  // 6. Interactive assistant questions state
  const [isAssistantOpen, setIsAssistantOpen] = useState(true);
  const [assistantReply, setAssistantReply] = useState<string | null>(null);

  // 7. Track Simulated Learning Time
  const [sessionStartTime] = useState(() => Date.now());
  const [currentMinsTracked, setCurrentMinsTracked] = useState(14); // starts at a beautiful museum standard baseline

  // 8. Interactive certificate and real-world banking demo states
  const [certName, setCertName] = useState('Quantum Explorer');
  const [realWorldStep, setRealWorldStep] = useState(0);
  const [isDemoTransferring, setIsDemoTransferring] = useState(false);

  // 9. Pre-Test / Post-Test Assessment States
  const [assessmentTestMode, setAssessmentTestMode] = useState<'pre' | 'post' | null>(null);
  const [assessmentQuestionIdx, setAssessmentQuestionIdx] = useState(0);
  const [assessmentSelectedChoice, setAssessmentSelectedChoice] = useState<number | null>(null);
  const [assessmentAnswers, setAssessmentAnswers] = useState<number[]>([]);

  useEffect(() => {
    const timer = setInterval(() => {
      const elapsedMins = Math.floor((Date.now() - sessionStartTime) / 60000);
      setCurrentMinsTracked(14 + elapsedMins);
    }, 15000); // update every 15s
    return () => clearInterval(timer);
  }, [sessionStartTime]);

  // Daily goals target (Baseline)
  const sendPhotonsTarget = 5;
  const generateKeysTarget = 1;
  const completeQuizTarget = 1;

  const currentPhotons = profile.stats.photonsSent;
  const currentKeys = profile.stats.keysGenerated;
  const currentQuizzes = profile.stats.quizzesCompleted || 0;

  const m1Done = currentPhotons >= sendPhotonsTarget;
  const m2Done = currentKeys >= generateKeysTarget;
  const m3Done = currentQuizzes >= completeQuizTarget;
  const canClaimDaily = m1Done && m2Done && m3Done;

  const [isDailyClaimed, setIsDailyClaimed] = useState(() => {
    try {
      return localStorage.getItem('qq_daily_claimed') === 'true';
    } catch {
      return false;
    }
  });

  // Calculate learning progress percentages (Requirement 9)
  const calcLearningProgress = () => {
    let score = 0;
    if (profile.stats.photonsSent > 0) score += 20;
    if (profile.stats.photonsSent >= 20) score += 10;
    if (profile.stats.keysGenerated > 0) score += 20;
    if (profile.stats.keysGenerated >= 5) score += 10;
    if (profile.stats.quizAccuracy > 0) score += 20;
    if (profile.badges.length > 2) score += 20;
    return Math.min(score, 100);
  };
  const percentageCompleted = calcLearningProgress();

  // Handle claiming XP award
  const handleClaimDailyReward = () => {
    if (!canClaimDaily || isDailyClaimed) return;
    sound.playSuccess();
    
    setProfile((prev) => ({
      ...prev,
      xp: prev.xp + 100,
      level: Math.floor((prev.xp + 100) / 150) + 1,
    }));

    setIsDailyClaimed(true);
    setSparkleAmount(100);
    setShowXPSparkle(true);
    try {
      localStorage.setItem('qq_daily_claimed', 'true');
    } catch (e) {
      console.warn(e);
    }

    setTimeout(() => {
      setShowXPSparkle(false);
    }, 2500);
  };

  // Claim Mission XP (Requirement 1)
  const handleClaimMissionReward = (missionId: string, rewardXP: number) => {
    if (profile.completedMissions?.includes(missionId)) return;
    sound.playSuccess();

    setProfile((prev) => {
      const alreadyCompleted = prev.completedMissions || [];
      const updatedMissions = [...alreadyCompleted, missionId];
      const nextXP = prev.xp + rewardXP;
      const nextLevel = Math.floor(nextXP / 150) + 1;
      
      // Automatically check new badge awards 
      const badges = [...prev.badges];
      if (!badges.includes('bb84_master') && nextLevel >= 6) {
        badges.push('bb84_master');
      }

      return {
        ...prev,
        xp: nextXP,
        level: nextLevel,
        completedMissions: updatedMissions,
        badges
      };
    });

    setSparkleAmount(rewardXP);
    setShowXPSparkle(true);
    setTimeout(() => {
      setShowXPSparkle(false);
    }, 2500);
  };

  // Interactive Assistant QA (Requirement 11)
  const assistantQA = [
    {
      q: { th: 'BB84 คืออะไร?', en: 'What is BB84?' },
      a: {
        th: 'BB84 คือโปรโตคอลกระจายคีย์รหัสความลับเชิงควอนตัม (QKD) ชิ้นแรกของโลก คิดค้นปี 1984! โดยอาศัยการยิงโฟตอนสถานะสุ่มระหว่างคนส่ง (Alice) และตรวจวัดโดยคนรับ (Bob) เพื่อกรองเป็นกุญแจรหัสสมมาตรที่ไม่สามารถถูกดักก็อปปี้หรือแฮกได้จากการันตีกฎฟิสิกส์',
        en: 'BB84 is the world\'s first Quantum Key Distribution (QKD) protocol, created in 1984! It secure-shares a symmetric One-Time Pad encryption key by transmitting single light photons. If any spy attempts to measure them, quantum state disruption instantly reveals their presence.'
      }
    },
    {
      q: { th: 'โฟตอน (Photon) คืออะไร?', en: 'What is a Photon?' },
      a: {
        th: 'โฟตอนคืออนุภาคพื้นฐานหรือ "สถานะที่แบ่งแยกไม่ได้อีกแล้ว" ของแสงสว่าง! ในระบบสื่อสารควอนตัม เราส่งอนุภาคแสงเดี่ยวทีละ 1 ดวงเท่านั้น เพื่อป้องกันไม่ให้แฮกเกอร์แบ่งครึ่งสัญญาณพาสเวิร์ดไปส่องกลางทางได้',
        en: 'A photon is the elementary quantum packet of light. In quantum fibers, we transmit precisely one photon at a time. This guarantees that eavesdroppers cannot split or siphon off half the signal to crack passwords over private cables.'
      }
    },
    {
      q: { th: 'โพลาไรเซชันคืออะไร?', en: 'What is Polarization?' },
      a: {
        th: 'โพลาไรเซชันคือแนวระนาบการสั่นสะเทือนของลื่นแสง! เช่น แสงสั่นในแนวตั้ง (↑) แนวนอน (→) หรือแนวเฉียงทแยง (↗, ↖). ในรหัสลับเราผูกแต่ละทิศทางเอียงเข้ากับรหัสบิต 0 และ 1 สำหรับใช้เป็นชุดรหัส',
        en: 'Polarization refers to the physical vibration angle of light waves. In BB84, we map specific angular movements (Horizontal, Vertical, +45° Diagonal, -45° Diagonal) to represent secure digital binary values (0 and 1).'
      }
    },
    {
      q: { th: 'QBER หมายความว่าอย่างไร?', en: 'What is QBER?' },
      a: {
        th: 'QBER ย่อมาจาก Quantum Bit Error Rate หรือ อัตราความคลาดเคลื่อนทางควอนตัมบิต! ปกติสายไฟเบอร์ใยแก้วจะมีนอยส์ธรรมชาติแค่ 1-5% เท่านั้น แต่หากอีฟ (Eve) เข้าทำการดักวัด สภาพควอนตัมจะเพี้ยนทำให้อัตราความคลาดเคลื่อน QBER สปีกพุ่งสูงถึง 25% ทันที!',
        en: 'QBER stands for Quantum Bit Error Rate. It represents the percentage of altered or scrambled bits Bob receives. While raw fiber optics suffer minor natural noise (<5%), a physical eavesdropper (Eve) forces QBER to spike up to 25%, giving her away.'
      }
    },
    {
      q: { th: 'ตัวละคร "อีฟ" (Eve) คือใคร?', en: 'What is Eve?' },
      a: {
        th: 'อีฟ คิอตัวแทนชื่อสมมติแทนสายลับดักฟัง (Eavesdropper) พยายามลอบแอบสังเกตรหัสลำแสง แต่ภายใต้ฟิสิกส์ควอนตัม (No-Cloning Theorem) เธอไม่สามารถก๊อปปี้โฟตอนได้โดยไม่ปล่อยร่องรอยให้ถูกตรวจจับได้',
        en: 'Eve represents the classic active eavesdropper/hacker. Due to the fundamental No-Cloning Theorem, she cannot duplicate or intercept single quantum photons without physically disturbing their states and generating alerts.'
      }
    },
    {
      q: { th: 'ระบบแลกเปลี่ยนคีย์ควอนตัมทำงา่นยังไง?', en: 'How does QKD work?' },
      a: {
        th: 'ทำงานโดยใช้วิธี: Alice ยิงบิตผสมเบสสุ่มเดี่ยว ➔ Bob สุ่มกล้องวัด ➔ ทั้งคู่แชร์เฉพาะรายชื่อเบสวัดทางโทรศัพท์และกรองบิตที่แว่นซ้ำตรงกันเก็บไว้ ➔ ตรวจหา QBER สลัดสปายดักฟัง ➔ นำข้อมูลดิสทิลสะอาดไปขอยืดเป็นคีย์ One-Time Pad แสนแกร่ง!',
        en: 'In Quantum Key Distribution, Alice transmits single photons under random bases. Bob measures them randomly. They publicly compare lists of bases, sift out matches, evaluate QBER for hacker intrusion, and secure an unbreakable symmetric key.'
      }
    }
  ];

  // BB84 Step-by-Step Educational Deck (Requirement 3)
  const bb84Slides = [
    {
      id: 1,
      nameTH: '1. บิตข้อมูล (Binary Bits)',
      nameEN: '1. Binary Bits',
      descTH: 'ระบบดิจิทัลทั่วโลกพึ่งเทคโนโลยีบิตฐานสอง (Binary Bit) ซึ่งมีเพียงสองสถานะ คือ 0 หรือ 1 ในโปรโตคอลอลิซส่งข้อมูลบิตสุ่มเพื่อริเริ่มรหัสแลกเปลี่ยน',
      descEN: 'Modern software is founded on simple true or false states: binary 0 and 1. Alice selects a stream of randomized digital bits to initialize safe, shared passwords.',
      glyph: '🔟',
      canvas: (
        <div className="flex gap-4 justify-center py-5 font-mono">
          <div className="p-3 bg-cyan-950/40 border-2 border-cyan-500 flex flex-col items-center justify-center w-16 h-16">
            <span className="text-xl font-black text-cyan-400">0</span>
            <span className="text-[7px] text-slate-400 uppercase">OFF / LO</span>
          </div>
          <div className="p-3 bg-pink-950/40 border-2 border-pink-500 flex flex-col items-center justify-center w-16 h-16">
            <span className="text-xl font-black text-pink-400">1</span>
            <span className="text-[7px] text-slate-400 uppercase">ON / HI</span>
          </div>
        </div>
      )
    },
    {
      id: 2,
      nameTH: '2. เบสวัดสัญญาณ (The Bases)',
      nameEN: '2. The Bases',
      descTH: 'เบสคือกรอบอ้างอิงฟิลเตอร์แบ่งเป็นสองกลุ่ม: บวก รีย์ติลิเนียร์ (+) (0°, 90°) และ ทแยงเฉียง ไดแอกอนัล (x) (45°, 135°) การเลือกเบสทำหน้าที่เป็นด่านหน้าเปลี่ยนทิศทางคลื่น',
      descEN: 'A basis is the filter coordinate frame chosen. BB84 uses Rectilinear (+) and Diagonal (x). Choosing matching filters is essential to prevent photon polarization collapse.',
      glyph: '📏',
      canvas: (
        <div className="grid grid-cols-2 gap-3 py-4 text-center font-mono text-[9px]">
          <div className="p-2 border border-dashed border-cyan-400/40">
            <div className="text-cyan-400 font-extrabold text-xs">RECTILINEAR (+)</div>
            <div className="text-slate-300 mt-1">↑ (0) &amp; → (1)</div>
          </div>
          <div className="p-2 border border-dashed border-pink-400/40">
            <div className="text-pink-400 font-extrabold text-xs">DIAGONAL (x)</div>
            <div className="text-slate-300 mt-1">↖ (0) &amp; ↗ (1)</div>
          </div>
        </div>
      )
    },
    {
      id: 3,
      nameTH: '3. โพลาไรเซชันของแสง (Polarization)',
      nameEN: '3. Polarization',
      descTH: 'โพลาไรเซชันบ่งบอกทิศทางสนามแม่เหล็กของลำแสง แอนิเมชันโพลาไรซ์แต่ละดวงทำให้เราถอดระบุรหัสบิตและจัดกรอบคีย์ลับเชิงควอนตัมได้',
      descEN: 'Polarization specifies the vibration plane of a light wave. In our quantum systems, specific degrees (90° vertical vs 0° horizontal) are used as safe envelopes for our data bits.',
      glyph: '⚛️',
      canvas: (
        <div className="flex justify-around items-center py-4 text-center font-mono text-[9px] text-[#00F0FF] gap-2">
          <div className="p-2 bg-[#0A0B0E] border border-slate-800 w-16">
            <span className="text-lg block">↑</span>
            <span className="text-slate-400">Vertical</span>
            <span className="text-slate-500 font-bold block">0 in (+)</span>
          </div>
          <div className="p-2 bg-[#0A0B0E] border border-slate-800 w-16">
            <span className="text-lg block">→</span>
            <span className="text-slate-400">Horiz</span>
            <span className="text-slate-500 font-bold block">1 in (+)</span>
          </div>
          <div className="p-2 bg-[#0A0B0E] border border-slate-800 w-16">
            <span className="text-lg block">↗</span>
            <span className="text-slate-400">Diag 45°</span>
            <span className="text-slate-500 font-bold block">1 in (x)</span>
          </div>
          <div className="p-2 bg-[#0A0B0E] border border-slate-800 w-16">
            <span className="text-lg block">↖</span>
            <span className="text-slate-400">Diag 135°</span>
            <span className="text-slate-500 font-bold block">0 in (x)</span>
          </div>
        </div>
      )
    },
    {
      id: 4,
      nameTH: '4. โพตอนแสงเดี่ยว (Single Photon)',
      nameEN: '4. Single Photon',
      descTH: 'ความเชี่ยวชาญด้านควอนตัมอาศัยอนุภาคเดี่ยวที่สุด ท่อใยแก้วจะกีดกันคลื่นแสงหลักทำให้ยากต่อการโคลนนิ่ง แฮกเกอร์ไม่เวิร์กหากปราศจากการสะกิดเตือนเพี้ยน!',
      descEN: 'Single-photon light sources provide unbeatable physical security. If Eve intercepts or attempts to splice physical packets, the photon state instantly collapses, and we detect her!',
      glyph: '💡',
      canvas: (
        <div className="relative py-6 flex items-center justify-center">
          <div className="absolute w-36 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-pulse" />
          <div className="w-8 h-8 rounded-full bg-cyan-400 relative flex items-center justify-center animate-bounce z-10 shadow-[0_0_15px_#00F0FF]">
            <span className="text-xs text-black font-mono">⚛️</span>
          </div>
        </div>
      )
    },
    {
      id: 5,
      nameTH: '5. ขั้นตอน BB84 (How BB84 Works)',
      nameEN: '5. How BB84 Works',
      descTH: 'อลิซยิงอนุภาคสุ่มเบส ➔ บ๊อบตรวจสุ่มวัดคืน ➔ ทั้งสองฝ่ายเทียบรายชื่อเบสวัดทางช่องเปิด และกรองทิ้งเมื่อคู่เบสไม่สัมพันธ์ ทิ้งบิตตรงกันเป็นรหัสลับ',
      descEN: 'Alice fires ➔ Bob measures ➔ They publicly match bases list, then discard mismatched measurements. What remains is a pure synchronized symmetric private cipher key.',
      glyph: '📡',
      canvas: (
        <div className="p-2 bg-[#0A0B0E]/80 border border-slate-800 space-y-1 font-mono text-[8px] text-left">
          <div className="flex justify-between border-b border-slate-900 pb-1 text-slate-400">
            <span>ALICE BASIS: [ + ] [ x ] [ + ] [ + ]</span>
            <span className="text-cyan-400">SEND</span>
          </div>
          <div className="flex justify-between border-b border-slate-900 pb-1 text-slate-400">
            <span>BOB BASIS:   [ + ] [ + ] [ x ] [ + ]</span>
            <span className="text-pink-400">RECV</span>
          </div>
          <div className="flex justify-between text-emerald-400 font-bold pt-1">
            <span>MATCHING:   [ YES ] [ NO ] [ NO ] [ YES ]</span>
            <span>SIFT</span>
          </div>
        </div>
      )
    },
    {
      id: 6,
      nameTH: '6. ทำไมถึงหักล้างแฮกเกอร์ได้สมบูรณ์?',
      nameEN: '6. Why Eavesdroppers Fail',
      descTH: 'เนื่องด้วยกฎ No-Cloning Theorem คลื่นแสงควอนตัมไม่สามารถก็อปปี้หรือสแกนซ้ำโดยสายลับ การวัดสัญญาณของสายลับกลายเป็นการเพี้ยนดัชนีแสง ทำให้เกิด QBER สูงถึง 25%',
      descEN: 'By the physical No-Cloning theorem, scanning single-photon keys is mathematically impossible. Spies force a state change, and Bob flags error indicators immediately!',
      glyph: '🔒',
      canvas: (
        <div className="p-3 bg-rose-950/20 border border-rose-500/30 text-center text-rose-400 font-mono text-[9px]">
          ⚠️ SECURITY WARNING: INTERFACE MODIFIED BY EVE SPIES!<br/>
          <span className="text-white font-sans text-[8px]">Hacker noise detected (QBER 25%+). Channel compromised!</span>
        </div>
      )
    }
  ];

  // Scenarios for Eve Analysis Challenge Mode (Requirement 4)
  const eveScenarios = [
    {
      id: 1,
      titleTH: 'สถานการณ์ดาวเทียมมิติที่ 1 (Satellite Link A)',
      titleEN: 'Quantum Satellite Scenario Alpha',
      photons: 10,
      mismatches: 5,
      qber: '28.4%',
      statusTH: 'มีการแปรปรวนของแสงโพลาไรเซชันผิดปกติเกินจุดรับสัญญาณ 11%',
      statusEN: 'Severe polarization state scrambling detected along optic path.',
      clueTH: 'คำใบ้: ค่าความคลาดเคลื่อนบิตคีย์ (QBER) สูงถึง 28% สะท้อนสถานะป่วนจากการแอบแฮกสายของสปายอย่างอลิซบ๊อบ!',
      clueEN: 'HINT: Error rates exceeding the 11% threshold (approaching 25%) are physically signature of active eavesdropper intrusion.',
      isEvePresent: true
    },
    {
      id: 2,
      titleTH: 'สถานการณ์เครือข่ายธนาคารสงบ (Secure Banking Node)',
      titleEN: 'Financial Secure Node Beta',
      photons: 15,
      mismatches: 7,
      qber: '1.2%',
      statusTH: 'ช่องสัญญาณเสถียรมาก ไร้สัญญาณพาดผ่านผิดปกติ มีเพียงสัญญาณเพี้ยนธรรมชาติขนาดจิ๋ว',
      statusEN: 'Ultra-clear fiber channels. Normal negligible ambient laser dust disturbance.',
      clueTH: 'คำใบ้: ระดับ QBER แสนต่ำชี้ว่ามีเพียงคลื่นเพี้ยนธรรมชาติ ไม่มีสายตาคนนอกทำการรังวัดแอบส่อง!',
      clueEN: 'HINT: QBER of ~1% suggests clean quantum propagation with only trivial environment noise. Safe to bind key.',
      isEvePresent: false
    },
    {
      id: 3,
      titleTH: 'สถานการณ์เครือข่ายรัฐกลาโหม (Military Command Core)',
      titleEN: 'National Security Mesh Gamma',
      photons: 8,
      mismatches: 4,
      qber: '24.1%',
      statusTH: 'สถานะแสงสุ่มต้านความปลอดภัยสั่นไหวอย่างมีจุดน่าฟ้อง อีฟดักฟังระดับบิตเต็มพิกัด',
      statusEN: 'Significant base correlation discrepancies and persistent bit flips.',
      clueTH: 'คำใบ้: ระดับบิตที่คลาดเคลื่อนล้อข้อสันนิษฐาน 25% มักหมายถึงสายส่งถูกสายลับเข้ามาร่วมตรวจวัดแสกนสถานะ',
      clueEN: 'HINT: Active intrusion shifts unmatching parameters close to 25%. Secure key is compromised!',
      isEvePresent: true
    },
    {
      id: 4,
      titleTH: 'สถานการณ์ระบบคลาวด์วิจัย (Cloud Cluster Silt)',
      titleEN: 'Research Datacenter Mesh Delta',
      photons: 20,
      mismatches: 10,
      qber: '2.5%',
      statusTH: 'ความเคลาดเคลื่อนบิตกุญแจลดหลั่นในระดับปลอดภัย มั่นคงแบบช่องสัญญาณกระจกกรอง',
      statusEN: 'Stable key matching, minimal quantum state degradation recorded.',
      clueTH: 'คำใบ้: ค่า QBER ไม่เกิน 5% ปลอดภัยสำหรับใช้ในการสื่อสารข้อมูลอักษรสารลับ',
      clueEN: 'HINT: Error stays well below security tolerance thresholds. Communication is secure.',
      isEvePresent: false
    },
    {
      id: 5,
      titleTH: 'สถานการณ์การแอบแตะสายสัญญาณ (Physical Tap Alert)',
      titleEN: 'Submarine Cable Tap Scenario',
      photons: 12,
      mismatches: 6,
      qber: '33.1%',
      statusTH: 'เกิดความเพี้ยนเฟสลำแสงแบบกะทันหัน ออพติคัลไฟเบอร์สะท้อนเกิดนอยส์สะคมเกลื่อน',
      statusEN: 'Massive phase shifts and intense optical decay along transatlantic fiber.',
      clueTH: 'คำใบ้: ค่าความเพี้ยนพุ่งทะลุอัตราขีดจำกัดปลอดภัย บ่งชี้เจตนาดักเจาะและบันทึกข้อมูลทางปะการัง',
      clueEN: 'HINT: Extreme noise spikes clearly point to physical cable tapping or mirror-cloner intrusions.',
      isEvePresent: true
    }
  ];

  const currentScenario = eveScenarios[activeScenarioIdx];

  // Submit Eve quiz mini-game choice
  const handleEveScenarioGuess = (guess: boolean) => {
    if (selectedScenarioChoice !== null) return;
    setSelectedScenarioChoice(guess);
    
    const correct = guess === currentScenario.isEvePresent;
    setIsScenarioCorrect(correct);

    if (correct) {
      sound.playSuccess();
      setEveScore(prev => prev + 1);
      setScenarioResolutionText(lang === 'th' ? '✓ ถูกต้องกิตติคุณ! วิเคราะห์พารามิเตอร์ได้อย่างยอดเยี่ยม รับ XP +100 แต้ม' : '✓ CORRECT ANALYSIS! Highly precise secure metrics evaluation. +100 XP Rewarded!');
      
      // Update XP & level
      setProfile(prev => {
        const nextXP = prev.xp + 100;
        const nextLevel = Math.floor(nextXP / 150) + 1;
        const updatedStats = { ...prev.stats, eveDetected: true };
        return {
          ...prev,
          xp: nextXP,
          level: nextLevel,
          stats: updatedStats
        };
      });

      // Sparks
      setSparkleAmount(100);
      setShowXPSparkle(true);
      setTimeout(() => setShowXPSparkle(false), 2500);
    } else {
      sound.playError();
      setScenarioResolutionText(lang === 'th' ? '❌ ยังไม่ถูกต้องนับว่าผิดเป้าหมาย! ลองอ่านค่าความแปรปรวน QBER ในช่องสถานภาพอีกครั้ง' : '❌ INCORRECT DIAGNOSIS! Please re-verify the QBER statistics or review quantum clues.');
    }
  };

  // Next Eve analyzer puzzle
  const handleNextEveScenario = () => {
    sound.playClick();
    setSelectedScenarioChoice(null);
    setIsScenarioCorrect(null);
    setScenarioResolutionText(null);
    setActiveScenarioIdx((prev) => (prev + 1) % eveScenarios.length);
  };

  // Node trace animation handler
  const handleTraceSignal = () => {
    if (isTracingSignal) return;
    setIsTracingSignal(true);
    sound.playPhoton();

    // Chronological relay animation
    const nodes: Array<'none' | 'alice' | 'nodeA' | 'nodeB' | 'bob'> = ['alice', 'nodeA', 'nodeB', 'bob'];
    nodes.forEach((node, idx) => {
      setTimeout(() => {
        setActiveNetworkNode(node);
        sound.playMeasure();
      }, idx * 1000);
    });

    setTimeout(() => {
      setIsTracingSignal(false);
      setActiveNetworkNode('none');
    }, 4500);
  };

  // Learning map items highlight helper (Requirement 9)
  const syllabusItems = [
    { name: lang === 'th' ? 'จำลองส่งลำแสงเดี่ยว' : 'BB84 Simulation', done: profile.stats.photonsSent >= 5 },
    { name: lang === 'th' ? 'คัดกรองคู่เบสสร้างคีย์สำเร็จ' : 'Secret Key Generation', done: profile.stats.keysGenerated >= 1 },
    { name: lang === 'th' ? 'ป้อนรหัสสารลับ XOR' : 'Message Encryption', done: profile.stats.keysGenerated >= 1 },
    { name: lang === 'th' ? 'ถอดคำเพื่อรับข้อความ' : 'Message Decoding', done: profile.stats.keysGenerated >= 1 },
    { name: lang === 'th' ? 'เคลียร์ข้อสอบวัดสมอง' : 'Quiz Challenge', done: profile.stats.quizzesCompleted > 0 || profile.stats.quizAccuracy > 0 },
    { name: lang === 'th' ? 'ปรมาจารย์ควอนตัมเกียรตินิยม' : 'Quantum Master Status', done: profile.level >= 5 }
  ];

  return (
    <div className="bg-[#0A0B0E] min-h-[calc(100vh-61px)] text-[#E1E1E6] flex flex-col font-sans relative overflow-hidden pb-12">
      
      {/* Background Neon Grid system */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1b2030_1px,transparent_1px),linear-gradient(to_bottom,#1b2030_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20 pointer-events-none z-0"></div>

      {/* Decorative ambient gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#00F0FF]/5 rounded-full filter blur-[120px] pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#FF00E5]/5 rounded-full filter blur-[120px] pointer-events-none animate-pulse"></div>

      {/* Sparks Overlay */}
      <AnimatePresence>
        {showXPSparkle && (
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 15 }}
            exit={{ opacity: 0, y: -40 }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-[#00F0FF] text-[#0A0B0E] font-mono font-black text-xs px-6 py-3 rounded-none shadow-[0_0_20px_#00F0FF] uppercase tracking-widest flex items-center gap-2"
          >
            <Sparkles className="w-5 h-5 text-yellow-950 animate-bounce" />
            <span>CLAIM EXTRA AWARD! +{sparkleAmount} XP EARNED!</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ============================================================================== */}
      {/* HERO HERO TITLE */}
      {/* ============================================================================== */}
      <section className="relative max-w-7xl mx-auto w-full px-4 md:px-6 py-10 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10">
        
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#14161A] border border-[#2D3139] rounded-none text-[10px] text-[#00F0FF] font-mono tracking-widest uppercase">
            <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-ping"></span>
            <span>{lang === 'th' ? 'ศูนย์วิจัยสื่อสารรหัสควอนตัมประเทศไทย' : 'QUANTUM KEY CRYPTOGRAPHY ACADEMY'}</span>
          </div>

          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-none font-sans uppercase">
            {lang === 'th' ? (
              <>
                เรียนรู้ช่องสาร <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] via-purple-400 to-[#FF00E5] drop-shadow-[0_0_20px_rgba(0,240,255,0.25)] font-black">
                  ควอนตัม BB84
                </span>
              </>
            ) : (
              <>
                Interactive <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] via-purple-400 to-[#FF00E5] drop-shadow-[0_0_20px_rgba(0,240,255,0.25)] font-black">
                  Quantum Game
                </span>
              </>
            )}
          </h1>

          <p className="text-slate-300 text-xs md:text-sm leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
            {lang === 'th' 
              ? 'ยินดีต้อนรับสู่สถานีศึกษาฟิสิกส์ควอนตัมเสมือนจริง ร่วมทดลองสร้างพัลส์แสงอนุภาค คัดแยกกุญแจลับ ไต่ตารางเป้าหมายแล็บความสำเร็จระดับชาติ และลบเลือนโอกาสถอดรหัสของแฮกเกอร์สายลับแบบเรียลไทม์!'
              : 'Study core physical quantum cryptography mechanics step-by-step. Discover security by firing single optical photons, sifting passwords, detecting passive tapping compromises, and mastering science challenges.'}
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <button
              onClick={() => {
                sound.playClick();
                setTutorialSlide(0);
                setIsTutorialOpen(true);
              }}
              className="px-5 py-3 bg-gradient-to-r from-[#00F0FF] to-[#00bdae] text-[#0A0B0E] font-mono text-xs uppercase tracking-wider font-extrabold rounded-none cursor-pointer hover:brightness-110 flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(0,240,255,0.2)]"
            >
              <Zap className="w-4 h-4 text-[#0A0B0E]" />
              <span>{lang === 'th' ? 'สรุปเนื้อหาโปรโตคอลใน 5 นาที' : 'Study Protocol Overview'}</span>
            </button>

            <button
              onClick={() => {
                sound.playClick();
                setActiveTab('simulator');
              }}
              className="px-5 py-3 bg-[#14161A] hover:bg-[#1C1E24] text-white font-mono text-xs uppercase tracking-wider font-extrabold rounded-none border border-[#2D3139] hover:border-[#00F0FF] transition-all flex items-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4 text-[#FF00E5]" />
              <span>{lang === 'th' ? 'เข้าสู่แล็บยิงแสงจำลอง BB84' : 'Launch Simulation Room'}</span>
            </button>
          </div>
        </div>

        {/* ============================================================================== */}
        {/* REQUIREMENT 7: ADVANCED BENTO USER STATISTICS HUD */}
        {/* ============================================================================== */}
        <div className="lg:col-span-5 bg-[#14161A] border border-[#2D3139] p-5 rounded-none shadow-2xl relative select-none">
          <div className="absolute top-2 right-3 font-mono text-[8px] text-slate-500 uppercase tracking-widest font-black">
            LAB_TELEMETRY_DASHBOARD_v4
          </div>

          <h3 className="font-extrabold text-xs text-white tracking-widest uppercase font-mono mb-3 flex items-center gap-2">
            <Activity className="w-3.5 h-3.5 text-[#00F0FF]" />
            <span>📊 {lang === 'th' ? 'แผงบันทึกผลสัมฤทธิ์ผู้เรียน' : 'LEARNING PERFORMANCE HUD'}</span>
          </h3>

          {/* HUD Mode Switcher */}
          <div className="flex bg-[#0A0B0E] border border-[#2D3139] p-0.5 mb-4 text-[9px] font-mono">
            <button
              onClick={() => { sound.playClick(); setHudMode('personal'); }}
              className={`flex-1 py-1.5 uppercase tracking-widest font-black transition-all cursor-pointer text-center ${
                hudMode === 'personal'
                  ? 'bg-[#FF00E5]/15 text-[#FF00E5] border border-[#FF00E5]/30'
                  : 'text-slate-500 hover:text-slate-300 border border-transparent'
              }`}
            >
              👤 {lang === 'th' ? 'สถิติส่วนตัว' : 'MY HUD'}
            </button>
            <button
              onClick={() => { sound.playClick(); setHudMode('global'); }}
              className={`flex-1 py-1.5 uppercase tracking-widest font-black transition-all cursor-pointer text-center ${
                hudMode === 'global'
                  ? 'bg-[#00F0FF]/15 text-[#00F0FF] border border-[#00F0FF]/30'
                  : 'text-slate-500 hover:text-slate-300 border border-transparent'
              }`}
            >
              🌐 {lang === 'th' ? 'สถิติทั่วโลก' : 'GLOBAL STATS'}
            </button>
          </div>

          {hudMode === 'global' ? (
            <div className="grid grid-cols-2 gap-3">
              {/* Total Visitors - Master Card (col-span-2) */}
              <div className="col-span-2 bg-[#0A0B0E]/80 backdrop-blur-md p-4 border border-[#00F0FF]/25 hover:border-[#00F0FF]/60 transition-all duration-300 flex flex-col justify-between relative group cursor-help">
                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block bg-[#0A0B0E] border border-[#2D3139] text-[10px] font-mono text-cyan-400 py-1.5 px-3 rounded-none shadow-2xl whitespace-nowrap z-50">
                  {lang === 'th' ? 'จำนวนผู้เข้าชมเว็บไซต์ทั้งหมด' : 'Total website visitors'}
                </div>

                <div className="flex justify-between items-start">
                  <span className="text-[9px] font-mono text-cyan-400 uppercase tracking-widest font-black flex items-center gap-1.5">
                    👥 {lang === 'th' ? 'ผู้เข้าชมเว็บไซต์ทั้งหมด' : 'TOTAL WEBSITE VISITORS'}
                  </span>
                  <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest font-bold">LIVE SYNC</span>
                </div>
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-3xl font-extrabold font-mono text-white tracking-tight">
                    <CountUp value={globalStats?.totalVisitors || 1248} />
                  </span>
                  <span className="text-[10px] text-cyan-400 font-mono font-bold uppercase">{lang === 'th' ? 'คน' : 'visitors'}</span>
                </div>
                <div className="text-[8.5px] font-mono text-slate-400 mt-2 border-t border-[#2D3139]/40 pt-1.5 flex items-center justify-between">
                  <span>{lang === 'th' ? 'กระดานข้อมูลสดศูนย์เรียนรู้' : 'ACADEMY NETWORK CENTRAL NODE'}</span>
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                </div>
              </div>

              {/* Stat 2: Photons Simulated */}
              <div className="bg-[#0A0B0E]/80 backdrop-blur-md p-3 border border-[#2D3139]/50 hover:border-[#FF00E5]/30 transition-all duration-300 flex flex-col justify-between">
                <span className="text-[8px] font-mono text-slate-400 uppercase tracking-widest font-bold">
                  📡 {lang === 'th' ? 'โฟตอนรวมที่จำลอง' : 'PHOTONS SIMULATED'}
                </span>
                <div className="flex items-baseline gap-1.5 mt-2">
                  <span className="text-xl font-bold font-mono text-[#00F0FF]">
                    <CountUp value={globalStats?.totalPhotons || 42800} />
                  </span>
                  <span className="text-[9px] text-[#FF00E5] font-mono">photons</span>
                </div>
              </div>

              {/* Stat 3: Secret Keys Generated */}
              <div className="bg-[#0A0B0E]/80 backdrop-blur-md p-3 border border-[#2D3139]/50 hover:border-emerald-500/30 transition-all duration-300 flex flex-col justify-between">
                <span className="text-[8px] font-mono text-slate-400 uppercase tracking-widest font-bold">
                  🔑 {lang === 'th' ? 'รหัสลับรวมที่สร้าง' : 'SECRET KEYS'}
                </span>
                <div className="flex items-baseline gap-1.5 mt-2">
                  <span className="text-xl font-bold font-mono text-emerald-400">
                    <CountUp value={globalStats?.totalKeys || 8240} />
                  </span>
                  <span className="text-[9px] text-slate-500 font-mono">keys</span>
                </div>
              </div>

              {/* Stat 4: Quiz Completions */}
              <div className="bg-[#0A0B0E]/80 backdrop-blur-md p-3 border border-[#2D3139]/50 hover:border-cyan-500/30 transition-all duration-300 flex flex-col justify-between">
                <span className="text-[8px] font-mono text-slate-400 uppercase tracking-widest font-bold">
                  🧠 {lang === 'th' ? 'การสอบเสร็จสมบูรณ์' : 'QUIZ COMPLETIONS'}
                </span>
                <div className="flex items-baseline gap-1.5 mt-2">
                  <span className="text-xl font-bold font-mono text-cyan-400">
                    <CountUp value={globalStats?.totalQuizzes || 1450} />
                  </span>
                  <span className="text-[9px] text-[#00F0FF] font-mono">quizzes</span>
                </div>
              </div>

              {/* Stat 5: Missions Completed */}
              <div className="bg-[#0A0B0E]/80 backdrop-blur-md p-3 border border-[#2D3139]/50 hover:border-yellow-500/30 transition-all duration-300 flex flex-col justify-between">
                <span className="text-[8px] font-mono text-slate-400 uppercase tracking-widest font-bold">
                  🏆 {lang === 'th' ? 'ภารกิจรวมเสร็จสิ้น' : 'MISSIONS COMPLETED'}
                </span>
                <div className="flex items-baseline gap-1.5 mt-2">
                  <span className="text-xl font-bold font-mono text-yellow-500">
                    <CountUp value={globalStats?.totalMissions || 1120} />
                  </span>
                  <span className="text-[9px] text-slate-500 font-mono">missions</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {/* Stat 1 */}
              <div className="bg-[#0A0B0E] p-3 border border-[#2D3139]/50 flex flex-col justify-between">
                <span className="text-[8px] font-mono text-slate-400 uppercase tracking-widest font-bold">
                  📡 {lang === 'th' ? 'โฟตอนที่ปล่อยออก' : 'PHOTONS SENT'}
                </span>
                <div className="flex items-baseline gap-1.5 mt-2">
                  <span className="text-xl font-bold font-mono text-[#00F0FF]">{currentPhotons}</span>
                  <span className="text-[9px] text-[#FF00E5] font-mono">bits</span>
                </div>
              </div>

              {/* Stat 2 */}
              <div className="bg-[#0A0B0E] p-3 border border-[#2D3139]/50 flex flex-col justify-between">
                <span className="text-[8px] font-mono text-slate-400 uppercase tracking-widest font-bold">
                  🔑 {lang === 'th' ? 'กุญแจลับที่เก็บกรอง' : 'KEYS SIFTED'}
                </span>
                <div className="flex items-baseline gap-1.5 mt-2">
                  <span className="text-xl font-bold font-mono text-emerald-400">{currentKeys}</span>
                  <span className="text-[9px] text-slate-500 font-mono">keys</span>
                </div>
              </div>

              {/* Stat 3 */}
              <div className="bg-[#0A0B0E] p-3 border border-[#2D3139]/50 flex flex-col justify-between">
                <span className="text-[8px] font-mono text-slate-400 uppercase tracking-widest font-bold">
                  🧠 {lang === 'th' ? 'ความแม่นยำชุดสอบ' : 'QUIZ ACCURACY'}
                </span>
                <div className="flex items-baseline gap-1.5 mt-2">
                  <span className="text-xl font-bold font-mono text-cyan-400">{profile.stats.quizAccuracy}%</span>
                  <span className="text-[9px] text-[#00F0FF] font-mono">correct</span>
                </div>
              </div>

              {/* Stat 4 */}
              <div className="bg-[#0A0B0E] p-3 border border-[#2D3139]/50 flex flex-col justify-between">
                <span className="text-[8px] font-mono text-slate-400 uppercase tracking-widest font-bold">
                  🏆 {lang === 'th' ? 'เหรียญตราที่ปลดล็อก' : 'ACHIEVEMENTS'}
                </span>
                <div className="flex items-baseline gap-1.5 mt-2">
                  <span className="text-xl font-bold font-mono text-yellow-500">{profile.badges.length}/6</span>
                  <span className="text-[9px] text-slate-500 font-mono">unlocked</span>
                </div>
              </div>

              {/* Stat 5 */}
              <div className="bg-[#0A0B0E] p-3 border border-[#2D3139]/50 flex flex-col justify-between">
                <span className="text-[8px] font-mono text-slate-400 uppercase tracking-widest font-bold">
                  ⚡ {lang === 'th' ? 'แต้มประสบการณ์รวม' : 'TOTAL EXPERIENCE'}
                </span>
                <div className="flex items-baseline gap-1.5 mt-2">
                  <span className="text-xl font-bold font-mono text-[#FF00E5]">{profile.xp}</span>
                  <span className="text-[9px] text-[#FF00E5] font-mono">XP</span>
                </div>
              </div>

              {/* Stat 6: Simulated Learning Time Tracker */}
              <div className="bg-[#0A0B0E] p-3 border border-[#2D3139]/50 flex flex-col justify-between">
                <span className="text-[8px] font-mono text-[#00F0FF] uppercase tracking-widest font-extrabold flex items-center gap-1">
                  <Clock className="w-2.5 h-2.5 text-[#00F0FF]" />
                  <span>⏱ {lang === 'th' ? 'เวลาการเรียนรู้สะสม' : 'LEARNING TIME'}</span>
                </span>
                <div className="flex items-baseline gap-1.5 mt-2">
                  <span className="text-xl font-bold font-mono text-white animate-pulse">{currentMinsTracked}</span>
                  <span className="text-[9px] text-slate-400 font-mono">{lang === 'th' ? 'นาที' : 'minutes'}</span>
                </div>
              </div>
            </div>
          )}

          <div className="mt-3.5 bg-[#0A0B0E] p-2.5 border border-[#2D3139] flex items-center justify-between text-[10px] font-mono">
            <span className="text-slate-400 uppercase">{lang === 'th' ? 'ระดับเลเวลผู้ใช้' : 'CURRENT STATUS RANK'}:</span>
            <span className="px-2 py-0.5 bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 uppercase font-black tracking-wider">
              {lang === 'th' ? `ขั้น ${profile.level}` : `LVL ${profile.level}`} - {profile.level >= 5 ? 'Senior Officer' : 'Cadet'}
            </span>
          </div>
        </div>
      </section>

      {/* ============================================================================== */}
      {/* EXQUISITE TAB SELECTION SYSTEM UNDER THE HERO STATS */}
      {/* ============================================================================== */}
      <section className="relative max-w-7xl mx-auto w-full px-4 md:px-6 pb-6 z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 bg-[#14161A] border border-[#2D3139] p-1 gap-1">
          <button
            onClick={() => { sound.playClick(); setActiveSubTab('museum_hub'); }}
            className={`py-3 text-center font-mono text-[10.5px] font-black uppercase tracking-widest transition-all cursor-pointer rounded-none border ${
              activeSubTab === 'museum_hub' 
                ? 'bg-[#00F0FF] text-[#0A0B0E] border-[#00F0FF] shadow-[0_0_15px_rgba(0,240,255,0.15)]' 
                : 'bg-transparent text-slate-400 hover:text-white border-transparent hover:border-slate-800'
            }`}
          >
            🧭 {lang === 'th' ? 'คลังอักษรศึกษา BB84' : 'INTERACTIVE ACADEMY'}
          </button>

          <button
            onClick={() => { sound.playClick(); setActiveSubTab('challenge_zone'); }}
            className={`py-3 text-center font-mono text-[10.5px] font-black uppercase tracking-widest transition-all cursor-pointer rounded-none border ${
              activeSubTab === 'challenge_zone' 
                ? 'bg-[#FF00E5] text-[#0A0B0E] border-[#FF00E5] shadow-[0_0_15px_rgba(255,0,229,0.15)]' 
                : 'bg-transparent text-slate-400 hover:text-white border-transparent hover:border-slate-800'
            }`}
          >
            🎮 {lang === 'th' ? 'ภารกิจท้าทาย & ควิส' : 'MISSIONS & MINI-GAMES'}
          </button>

          <button
            onClick={() => { sound.playClick(); setActiveSubTab('spec_app'); }}
            className={`py-3 text-center font-mono text-[10.5px] font-black uppercase tracking-widest transition-all cursor-pointer rounded-none border ${
              activeSubTab === 'spec_app' 
                ? 'bg-yellow-500 text-[#0A0B0E] border-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.15)]' 
                : 'bg-transparent text-slate-400 hover:text-white border-transparent hover:border-slate-800'
            }`}
          >
            🔬 {lang === 'th' ? 'แกลเลอรีและการประยุกต์' : 'SPECS & PRACTICAL USAGES'}
          </button>

          <button
            onClick={() => { sound.playClick(); setActiveSubTab('assessment'); }}
            className={`py-3 text-center font-mono text-[10.5px] font-black uppercase tracking-widest transition-all cursor-pointer rounded-none border ${
              activeSubTab === 'assessment' 
                ? 'bg-emerald-500 text-[#0A0B0E] border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.15)]' 
                : 'bg-transparent text-slate-400 hover:text-white border-transparent hover:border-slate-800'
            }`}
          >
            📊 {lang === 'th' ? 'การประเมินความรู้' : 'LEARNING ASSESSMENT'}
          </button>
        </div>
      </section>

      {/* ============================================================================== */}
      {/* DETAILED ACTIVE SUB-ROOM RENDERINGS */}
      {/* ============================================================================== */}
      <div className="relative max-w-7xl mx-auto w-full px-4 md:px-6 z-10 flex-1">
        
        {/* ROOM 1: INDIVIDUALS TUTORIAL AND MAP TRACKER */}
        {activeSubTab === 'museum_hub' && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* GRID LAYOUT: ROADMAP CHECKER & MANUAL BB84 COMPASS SLIDES */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* REQUIREMENT 9: LEARNING PROGRESS TRACKER PANEL */}
              <div className="lg:col-span-5 bg-[#14161A] border border-[#2D3139] p-5 space-y-4">
                <div>
                  <span className="text-[8px] font-mono text-[#00F0FF] uppercase tracking-widest font-black">CURRICULUM FLOW JOURNEY</span>
                  <h3 className="font-extrabold text-xs text-white uppercase tracking-wider font-sans mt-0.5">
                    🗺️ {lang === 'th' ? 'แทร็กจำลองแผนการเรียนรู้' : 'JOURNEY TRACKING CHECKLIST'}
                  </h3>
                  <p className="text-[10px] text-slate-400 leading-relaxed mt-1">
                    {lang === 'th' ? 'แทร็กแสดงความสำคัญสะสม ยิ่งเคลียร์ภารกิจยิ่งสว่างเรืองแสงครบแผนการ!' : 'Your live progression towards security mastery. Completed sections glow neon.'}
                  </p>
                </div>

                <div className="space-y-2 font-mono text-[11px]">
                  {syllabusItems.map((item, idx) => (
                    <div 
                      key={idx} 
                      className={`p-2.5 border flex items-center justify-between transition-all ${
                        item.done 
                          ? 'bg-emerald-950/10 border-emerald-500/30 text-emerald-300' 
                          : 'bg-[#0A0B0E]/60 border-[#2D3139]/75 text-slate-500'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className={`w-4 h-4 rounded-none border flex items-center justify-center text-[10px] font-extrabold ${
                          item.done ? 'bg-emerald-500 text-black border-emerald-500' : 'bg-[#0A0B0E] border-[#2D3139]'
                        }`}>
                          {item.done ? '✓' : '🔒'}
                        </span>
                        <span className={item.done ? 'font-bold' : ''}>
                          {idx + 1}. {item.name}
                        </span>
                      </div>
                      <span className="text-[9px] uppercase font-black tracking-widest">
                        {item.done ? 'COMPLETED' : 'LOCKED'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* REQUIREMENT 3: BB84 BEGINNER SLIDES LEARNING MODE */}
              <div className="lg:col-span-7 bg-[#14161A] border border-[#2D3139] p-5 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex justify-between items-center">
                    <span className="text-[8px] font-mono text-purple-400 uppercase tracking-widest font-black">BEGINNER TUTORIAL HANDS-ON</span>
                    <span className="px-1.5 py-0.2 bg-purple-500/10 text-purple-400 font-mono text-[8px] uppercase tracking-wider">SLIDE {bb84SlideIndex+1}/6</span>
                  </div>
                  <h3 className="font-extrabold text-xs text-white uppercase tracking-wider font-sans mt-0.5">
                    📖 {lang === 'th' ? 'โหมดเรียนรู้สัจศาสตร์ BB84' : 'BB84 MANUAL LEARNING DECK'}
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-1">
                    {lang === 'th' ? 'ทบทวนสัจธรรมแนวคิดดื้อระนาบแสง ตลอดจนฟิสิกส์คัดรหัสลับอย่างหมดจด' : 'Interactive deck covering bits, bases, polarization states, and sifting algorithms.'}
                  </p>
                </div>

                {/* Simulated Graphical Node display */}
                <div className="bg-[#0A0B0E] border border-[#2D3139] p-4 rounded-none relative">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-7 h-7 rounded-sm bg-[#14161A] border border-[#00F0FF]/30 flex items-center justify-center font-mono text-md">
                      {bb84Slides[bb84SlideIndex].glyph}
                    </span>
                    <h4 className="font-bold font-mono text-xs text-[#00F0FF] uppercase tracking-wider">
                      {lang === 'th' ? bb84Slides[bb84SlideIndex].nameTH : bb84Slides[bb84SlideIndex].nameEN}
                    </h4>
                  </div>

                  <p className="text-slate-300 text-[11px] leading-relaxed mb-4">
                    {lang === 'th' ? bb84Slides[bb84SlideIndex].descTH : bb84Slides[bb84SlideIndex].descEN}
                  </p>

                  <div className="bg-[#14161A]/40 p-2 border border-[#2D3139]/40">
                    {bb84Slides[bb84SlideIndex].canvas}
                  </div>
                </div>

                {/* Navigation triggers */}
                <div className="flex justify-between items-center border-t border-[#2D3139]/40 pt-3">
                  <button
                    disabled={bb84SlideIndex === 0}
                    onClick={() => { sound.playClick(); setBb84SlideIndex(prev => prev - 1); }}
                    className="px-3 py-1.5 bg-[#0b0c10] disabled:opacity-30 disabled:hover:bg-[#0b0c10] hover:bg-[#1C1F26] text-white border border-[#2D3139] text-[9.5px] font-mono uppercase tracking-widest font-black cursor-pointer"
                  >
                    ◀ {lang === 'th' ? 'ก่อนหน้า' : 'BACK'}
                  </button>

                  <div className="flex gap-1">
                    {bb84Slides.map((_, i) => (
                      <span 
                        key={i} 
                        onClick={() => { sound.playClick(); setBb84SlideIndex(i); }}
                        className={`w-2 h-2 rounded-none cursor-pointer transition-colors ${
                          i === bb84SlideIndex ? 'bg-[#00F0FF]' : 'bg-[#2D3139]'
                        }`} 
                      />
                    ))}
                  </div>

                  <button
                    disabled={bb84SlideIndex === bb84Slides.length - 1}
                    onClick={() => { sound.playClick(); setBb84SlideIndex(prev => prev + 1); }}
                    className="px-3 py-1.5 bg-[#00F0FF] hover:bg-[#00D7E6] text-black border border-[#00F0FF] text-[9.5px] font-mono uppercase tracking-widest font-black cursor-not-allowed disabled:opacity-30 disabled:bg-slate-900 dsabled:text-slate-600 disabled:border-transparent rounded-none flex items-center gap-1 cursor-pointer"
                  >
                    <span>{lang === 'th' ? 'ถัดไป' : 'NEXT'}</span>
                    <span>▶</span>
                  </button>
                </div>
              </div>
            </div>

            {/* REQUIREMENT 10: ADVANCED QUANTUM NETWORK ROUTING VISUALIZATION */}
            <div className="bg-[#14161A] border border-[#2D3139] p-5 relative">
              <div className="absolute top-2 right-3 font-mono text-[8px] text-slate-500 uppercase tracking-widest font-black">
                MESH_ROUTING_PROTOTYPE_v14
              </div>

              <div>
                <span className="p-1 px-2 text-[9px] font-mono tracking-widest bg-[#00F0FF]/15 text-[#00F0FF] border border-[#00F0FF]/20 font-black">
                  QUANTUM NETWORK PROPAGATOR
                </span>
                <h3 className="font-extrabold text-xs text-white uppercase tracking-wider font-sans mt-2">
                  📡 {lang === 'th' ? 'โครงข่ายการส่งผ่านสัญญาณควอนตัมแห่งอนาคต' : 'INTERACTIVE QUANTUM NETWORK INTEGRITY'}
                </h3>
                <p className="text-[11px] text-slate-400 max-w-2xl mt-1">
                  {lang === 'th' 
                    ? 'โครงสร้างการแชร์คีย์รักษาความปลอดภัยผ่านรีเลย์โหนดวิศวกรรม คลิกเพื่อจำลองยิง "Trace Quantum Signal" และศึกษาหลักการทำงานของเครื่องทบทวนสถานะรังสีควอนตัม' 
                    : 'Analyze how polarized keys route through fiber repeaters. Press "Trace Quantum Signal" to watch pulse trajectories.'}
                </p>
              </div>

              {/* Animated Interactive Diagram */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 py-8 items-center text-center relative max-w-4xl mx-auto">
                
                {/* Connector absolute tracers */}
                <div className="absolute top-[40%] left-[12%] right-[12%] h-[2px] bg-slate-800 -translate-y-1/2 hidden md:block z-0" />
                
                {isTracingSignal && (
                  <div className="absolute top-[40%] left-[12%] right-[12%] h-[2px] bg-[#00F0FF] -translate-y-1/2 hidden md:block z-0 shadow-[0_0_10px_#00F0FF]">
                    <div className="h-2 w-2 rounded-full bg-white absolute animate-[ping_1.5s_infinite]" style={{ left: '0%' }} />
                  </div>
                )}

                {/* Node Alice */}
                <div className={`p-4 border z-10 transition-all ${
                  activeNetworkNode === 'alice' ? 'bg-cyan-950/20 border-[#00F0FF] scale-105' : 'bg-[#0A0B0E] border-[#2D3139]'
                }`}>
                  <span className="text-2xl block mb-1">👩‍💻</span>
                  <div className="text-[10px] font-mono font-black text-slate-300 uppercase">ALICE NODE</div>
                  <div className="text-[8px] text-slate-500 font-mono">Transmitter Station</div>
                </div>

                {/* Node Router A */}
                <div className={`p-4 border z-10 transition-all ${
                  activeNetworkNode === 'nodeA' ? 'bg-purple-950/20 border-[#FF00E5] scale-105' : 'bg-[#0A0B0E] border-[#2D3139]'
                }`}>
                  <div className="w-7 h-7 rounded-full bg-slate-900 border border-[#2D3139]/80 mx-auto flex items-center justify-center mb-1 text-[11px] font-mono text-cyan-400">
                    <Server className="w-4 h-4" />
                  </div>
                  <div className="text-[10px] font-mono font-black text-slate-300 uppercase">REPEATER NODE A</div>
                  <div className="text-[8px] text-slate-500 font-mono">QKD Sift Core</div>
                </div>

                {/* Node Router B */}
                <div className={`p-4 border z-10 transition-all ${
                  activeNetworkNode === 'nodeB' ? 'bg-purple-950/20 border-[#FF00E5] scale-105' : 'bg-[#0A0B0E] border-[#2D3139]'
                }`}>
                  <div className="w-7 h-7 rounded-full bg-slate-900 border border-[#2D3139]/80 mx-auto flex items-center justify-center mb-1 text-[11px] font-mono text-cyan-400">
                    <Radio className="w-4 h-4 animate-pulse" />
                  </div>
                  <div className="text-[10px] font-mono font-black text-slate-300 uppercase">REPEATER NODE B</div>
                  <div className="text-[8px] text-slate-500 font-mono">Optic Phase Align</div>
                </div>

                {/* Node Bob */}
                <div className={`p-4 border z-10 transition-all ${
                  activeNetworkNode === 'bob' ? 'bg-emerald-950/20 border-emerald-500 scale-105' : 'bg-[#0A0B0E] border-[#2D3139]'
                }`}>
                  <span className="text-2xl block mb-1">👨‍💻</span>
                  <div className="text-[10px] font-mono font-black text-slate-300 uppercase">BOB NODE</div>
                  <div className="text-[8px] text-slate-500 font-mono">Symmetric Key Distill</div>
                </div>

              </div>

              {/* Explanatory cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-[#2D3139]/40 pt-4 text-xs font-sans leading-relaxed text-slate-300">
                <div className="p-3 bg-[#0A0B0E] rounded-none border border-[#2D3139]/50">
                  <span className="font-mono text-[9px] text-[#00F0FF] uppercase block font-black mb-1">01. Quantum Repeaters</span>
                  {lang === 'th' 
                    ? 'สัญญานแสงไฟเบอร์ต้านระยะทางไม่ได้เกิน 100 กม. ดังนั้น เราจึงติดตั้งสถานีทบทวนสัญญาณ (Repeters) คอยแลกคีย์ย่อยเพื่อสับเปลี่ยนเข้ารหัสเป็นช่วงอย่างมั่นคง!' 
                    : 'Physical photon signals decay over long fibers (>100km). Quantum Node Routers act as safe keys exchange stations, chaining secure key slices to safely bridge continents.'}
                </div>
                <div className="p-3 bg-[#0A0B0E] rounded-none border border-[#2D3139]/50">
                  <span className="font-mono text-[9px] text-[#FF00E5] uppercase block font-black mb-1">02. Unclonable Packets</span>
                  {lang === 'th' 
                    ? 'โครงสร้างสัญญาณควอนตัมรับประกันบิสสัทธภาพ แฮกเกอร์ไม่เวิร์กหากเข้ามาดักจับจุดใดจุดหนึ่ง พลังงานคีย์สะสาลสารจะพังลงและฟ้องความล้มเหลวให้ฝ่ายส่งจับสายลับทันที' 
                    : 'Unlike electrical internet routes where nodes can copy raw text data streams, quantum node transitions instantly flag eavesdropping if any physical line is tapped.'}
                </div>
                <div className="p-3 bg-[#0A0B0E] rounded-none border border-[#2D3139]/50 flex flex-col justify-between items-center text-center">
                  <div className="space-y-1">
                    <span className="font-mono text-[9px] text-yellow-500 uppercase block font-black">03. Trace Control Panel</span>
                    <span className="text-[10px] text-slate-400">{lang === 'th' ? 'ยิงแสงเลเซอร์จำลองสัญญาณวิ่งข้ามประเทศ' : 'Launch tracer simulation zipping through repeaters'}</span>
                  </div>
                  <button
                    disabled={isTracingSignal}
                    onClick={handleTraceSignal}
                    className="w-full mt-2 py-1.5 bg-[#00F0FF] hover:bg-[#00D7E6] disabled:opacity-40 text-black font-mono text-[9px] uppercase tracking-wider font-extrabold rounded-none cursor-pointer"
                  >
                    🚀 {isTracingSignal ? (lang === 'th' ? 'กำลังยิงบิต...' : 'TRANSMITTING...') : (lang === 'th' ? 'จำลองปล่อยแสงสัญญาณ' : 'TRACE QUANTUM SIGNAL')}
                  </button>
                </div>
              </div>

            </div>

            {/* EDUCATIONAL IMPACT: WHAT WILL YOU LEARN? */}
            <div className="bg-[#14161A] border border-[#2D3139] p-6 relative">
              <div className="absolute top-2 right-3 font-mono text-[8px] text-slate-500 uppercase tracking-widest font-black">
                JUDGES_CURRICULUM_IMPACT_v4
              </div>

              <div className="mb-6">
                <span className="p-1 px-2 text-[9px] font-mono tracking-widest bg-purple-500/10 text-purple-400 border border-purple-500/20 font-black">
                  PEDAGOGICAL VALUES & LEARNING OUTCOMES
                </span>
                <h3 className="font-extrabold text-xl text-white uppercase tracking-wider font-sans mt-2 flex items-center gap-2">
                  <span className="text-purple-400">🎓</span>
                  <span>{lang === 'th' ? 'คุณจะได้เรียนรู้อะไรจากแพลตฟอร์มนี้?' : 'What Will You Learn?'}</span>
                </h3>
                <p className="text-[11.5px] text-slate-400 max-w-2xl mt-1 text-left select-text">
                  {lang === 'th' 
                    ? 'สรุปทักษะความรู้สำคัญที่นักเรียนจะได้รับ ซึ่งครอบคลุมหลักสูตรฟิสิกส์เชิงคำนวณและวิทยาการเข้ารหัสลับสากล' 
                    : 'A concise checklist designed for teachers, academic advisors, and science fair judges to evaluate the instructional value of this lab.'}
                </p>
              </div>

              {/* Grid representation of learning outcomes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
                {[
                  {
                    title: lang === 'th' ? '✓ บิตข้อมูลและเบสกรองระนาบ' : 'Understanding Bits and Bases',
                    desc: lang === 'th' 
                      ? 'เรียนรู้วิธีการทำแผนที่บิตดิจิทัลมาตรฐาน (0 และ 1) ผูกเข้ากับแกนอ้างอิงของโฟตอนเลเซอร์เชิงควอนตัม ทั้งแกนบวก (+) และแกนคูณ (x)' 
                      : 'Discover how raw binary data integers (0 and 1) map onto geometric filter coordinates within standard Rectilinear (+) and Diagonal (x) frames.'
                  },
                  {
                    title: lang === 'th' ? '✓ โพลาไรเซชันของโฟตอนแสงเดี่ยว' : 'Understanding Photon Polarization',
                    desc: lang === 'th' 
                      ? 'เข้าใจธรรมชาติการแกว่งระนาบของคลื่นแสงเชิงกายภาพ (แนวตั้ง แนวนอน แนวเฉียง 45 และ 135 องศา) ที่เป็นสารบรรจุรหัสความลับ' 
                      : 'Master the physical properties of single-light photon wave oscillation angles (Vertical, Horizontal, and Diagonal coordinates).'
                  },
                  {
                    title: lang === 'th' ? '✓ ลำดับโปรโตคอลระบบการสื่อสาร BB84' : 'Understanding BB84 Protocol',
                    desc: lang === 'th' 
                      ? 'เข้าใจกระบวนการทำงานด้านวิทยาการสื่อสารควอนตัมอย่างง่าย: การยิงคีย์ -> การรังวัด -> การกรองเบสเทียบ -> และสกัดกุญแจเดี่ยวแสนตรง' 
                      : 'Chronologically map out the core steps of raw key exchange: transmission, measurement, public bases comparison, and sifting.'
                  },
                  {
                    title: lang === 'th' ? '✓ การผูกรหัส One-Time Pad XOR' : 'Understanding Secret Key Generation',
                    desc: lang === 'th' 
                      ? 'เรียนรู้กระบวนการสกัดส่วนยืดสลับคู่ของเบสอ้างอิงที่ตรงกันเพื่อไปเป็นกุญแจลับความยาวเท่าที่จะใช้เข้ารหัสหน้าฉากได้ปลอดภัยไร้ขีดจำกัด' 
                      : 'Learn how extracting matching bases produces identical symmetric cryptographic keys that fuel mathematical One-Time Pad ciphers.'
                  },
                  {
                    title: lang === 'th' ? '✓ ตรวจอัตราบิตคลาดคลื่นหักล้างแฮกเกอร์' : 'Understanding Eavesdropping Detection',
                    desc: lang === 'th' 
                      ? 'เข้าใจอัตรา QBER และขีดข้อผิดพลาด (11%) ที่สะท้อนว่ามีสายลับแทรกเข้ามากลางทาง เป็นการท้านำกลไกการป่วนของคลื่นมาจับแฮกเกอร์' 
                      : 'Unlock how monitoring physical disturbances (QBER indicator spiking toward 25%) empowers Bob & Alice to detect wiretapping instantly.'
                  },
                  {
                    title: lang === 'th' ? '✓ ทิวทัศน์โลกเครือข่ายสื่อสารควอนตัมจริง' : 'Understanding Quantum Communication',
                    desc: lang === 'th' 
                      ? 'เรียนรู้สถาปัตยกรรมทางเทคนิคของโหนดดาวเทียมอวกาศ ไฟเบอร์ และการกระจายความปลอดภัยในระดับประเทศเพื่อต้านทานสงครามไซเบอร์ควอนตัม' 
                      : 'Contextualize how real quantum fiber networks, space-based satellite repeaters, and multi-node hubs defend global critical infrastructure.'
                  }
                ].map((outcome, idx) => (
                  <div key={idx} className="p-4 bg-[#0A0B0E] border border-slate-800 space-y-2">
                    <h4 className="text-xs font-extrabold text-[#00F0FF] uppercase tracking-wider font-mono flex items-center gap-1.5">
                      <span className="text-emerald-400">✓</span> {outcome.title}
                    </h4>
                    <p className="text-[10.5px] text-slate-400 leading-relaxed font-sans font-normal">
                      {outcome.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* EDUCATIONAL UNIT: WHY BB84 IS SECURE */}
            <div className="bg-[#14161A] border border-[#2D3139] p-6 relative">
              <div className="absolute top-2 right-3 font-mono text-[8px] text-slate-500 uppercase tracking-widest font-black">
                PHYSICAL_SECURITY_PRINCIPLES_SHIELD
              </div>

              <div className="mb-6">
                <span className="p-1 px-2 text-[9px] font-mono tracking-widest bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-black">
                  QUANTUM SAFEGUARD METRICS
                </span>
                <h3 className="font-extrabold text-xl text-white uppercase tracking-wider font-sans mt-2 flex items-center gap-2">
                  <span className="text-emerald-400">🔒</span>
                  <span>{lang === 'th' ? 'ทำไม BB84 ถึงปลอดภัยอย่างแท้จริง?' : 'Why is BB84 Secure?'}</span>
                </h3>
                <p className="text-[11.5px] text-slate-400 max-w-3xl mt-1 text-left">
                  {lang === 'th' 
                    ? 'ระบบความปลอดภัยของ BB84 ไม่ได้พึ่งพาขีดจำกัดความเร็วของคอมพิวเตอร์ แต่เป็นหลักการและคุณสมบัติทางฟิสิกส์ควอนตัมที่ไม่มีสปายใดฝืนธรรมชาติได้' 
                    : "Unlike traditional keys that depend on math algorithms, BB84's integrity is strictly reinforced by immutable laws of quantum particle physics."}
                </p>
              </div>

              {/* Bento Grid layout of 4 hover cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
                {[
                  {
                    titleTH: '✓ ตรวจจับสายลับได้ทันที',
                    titleEN: '✓ Eavesdropping Can Be Detected',
                    descTH: 'เมื่อคุณดักฟังสัญญาณดวงแสง (Photon) อนูระนาบแปรเปลี่ยนเป็นความเพี้ยน (QBER ≥ 25%) อลิซและบ๊อบจะรู้เบาะแสขโมยทันทีและทำลายคีย์ชิ้นนั้นทิ้ง!',
                    descEN: 'If Eve intercepts any single-photon packet, she collapses its state. This inevitably increases the error rate (QBER tool tips), instantly flagging her presence.',
                    emoji: '📡',
                    color: 'from-cyan-500/20 to-transparent border-cyan-500/30 text-cyan-400 hover:border-cyan-404'
                  },
                  {
                    titleTH: '✓ ห้ามโคลนสถานะควอนตัม',
                    titleEN: '✓ Quantum States Cannot Be Copied',
                    descTH: 'ภายใต้กฎไร้การสำเนา (No-Cloning Theorem) ไม่มีทางเลยที่แท่นพิมพ์สแกนจะดักคัดลอกบิตแสงควอนตัมได้โดยไม่ทำลายข้อมูลเดิม',
                    descEN: 'According to the Quantum No-Cloning Theorem, copying an unknown quantum state perfectly without measuring (and thus disturbing) it is physically impossible.',
                    emoji: '🧬',
                    color: 'from-purple-500/20 to-transparent border-purple-500/30 text-purple-400 hover:border-purple-404'
                  },
                  {
                    titleTH: '✓ ค้ำชูด้วยฟิสิกส์ธรรมชาติ',
                    titleEN: '✓ Security Based on Physics',
                    descTH: 'รหัสทั่วไปล็อคด้วยสูตรคณิตศาสตร์แสนยาก แต่ BB84 ซับซ้อนด้วยกฎของธรรมชาติ (Heisenberg Principle) ซึ่งเปลี่ยนผ่านแล้วไม่สามารถย้อนกลับไปอ่านได้ซ้ำ',
                    descEN: 'Traditional encryption assumes bad actors lack computing power to solve formulas. BB84 is certified secure by the absolute, fundamental limits of physical matter.',
                    emoji: '🌌',
                    color: 'from-pink-500/20 to-transparent border-pink-500/30 text-pink-400 hover:border-pink-404'
                  },
                  {
                    titleTH: '✓ ป้องกันซูเปอร์คอมพิวเตอร์',
                    titleEN: '✓ Resistant to Quantum Computers',
                    descTH: 'แม้คอมพิวเตอร์ควอนตัมในอนาคตจะแกะคีย์ RSA ได้ในเสี้ยววินาที แต่ไม่สามารถทะลวง BB84 เพราะเป็นทางกายภาพฟิสิกส์ที่ Brute-Force ไม่ได้!',
                    descEN: 'Powerful quantum supercomputers can decrypt math-based RSA keys in seconds, but are powerless against BB84 because physical quantum collapse cannot be bruteforced.',
                    emoji: '🛡️',
                    color: 'from-amber-500/20 to-transparent border-amber-500/30 text-amber-500 hover:border-amber-404'
                  }
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ y: -6, scale: 1.02 }}
                    className={`p-4 bg-gradient-to-b ${item.color} border bg-[#0A0B0E]/85 rounded-none flex flex-col justify-between space-y-3 shadow-md`}
                  >
                    <div className="flex justify-between items-start">
                      <span className="text-2xl">{item.emoji}</span>
                      <span className="text-[10px] font-mono text-slate-500 font-bold">SEC_0{idx+1}</span>
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-xs font-black text-slate-100 uppercase tracking-wider font-mono text-left">
                        {lang === 'th' ? item.titleTH : item.titleEN}
                      </h4>
                      <p className="text-[10.5px] text-slate-400 leading-relaxed font-sans text-left">
                        {lang === 'th' ? item.descTH : item.descEN}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* COMPARISON UNIT: CLASSICAL VS QUANTUM KEY DISTRIBUTION */}
            <div className="bg-[#14161A] border border-[#2D3139] p-6 relative">
              <div className="absolute top-2 right-3 font-mono text-[8px] text-slate-500 uppercase tracking-widest font-black">
                COMPARE_SYSTEM_MATRIX_v3
              </div>

              <div className="mb-6">
                <span className="p-1 px-2 text-[9px] font-mono tracking-widest bg-pink-500/10 text-pink-400 border border-pink-500/20 font-black">
                  TECHNOLOGY SHIFT GRID
                </span>
                <h3 className="font-extrabold text-xl text-white uppercase tracking-wider font-sans mt-2 flex items-center gap-2">
                  <span className="text-pink-400">⚖️</span>
                  <span>{lang === 'th' ? 'เปรียบเทียบ: การเข้ารหัสแบบดั้งเดิม vs คีย์ควอนตัม' : 'Classical Encryption vs Quantum Key Distribution'}</span>
                </h3>
                <p className="text-[11.5px] text-slate-400 max-w-2xl mt-1 text-left">
                  {lang === 'th' 
                    ? 'เปรียบเทียบความแตกต่างด้านกลไกความปลอดภัย เพื่อช่วยให้นักเรียนและครูเล็งเห็นปณิธานปฏิวัติของระบบรหัสความลับเชิงฟิสิกส์' 
                    : 'A perfect interactive reference guide designed for high school students to digest how quantum communication scales security.'}
                </p>
              </div>

              {/* Comparative side-by-side split table style */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#0A0B0E] p-4 border border-slate-800 text-left">
                {/* Classical Grid */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 border-b border-rose-500/30 pb-3">
                    <div className="w-8 h-8 bg-rose-950/40 rounded-none border border-rose-500/40 flex items-center justify-center text-rose-400 font-bold shrink-0">
                      <Cpu className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-rose-400 uppercase tracking-widest font-mono">
                        {lang === 'th' ? 'ระบบรหัสด้านคณิตศาสตร์ (Classical)' : 'Classical Encryption'}
                      </h4>
                      <p className="text-[9px] text-slate-500 font-mono uppercase">Standard mathematical hardness</p>
                    </div>
                  </div>

                  <div className="space-y-3 font-sans text-xs">
                    <div className="p-3 bg-red-950/10 border border-slate-800 flex gap-2.5">
                      <span className="text-rose-400 font-mono shrink-0">◨</span>
                      <div>
                        <strong className="text-slate-200 block text-[11px] uppercase tracking-wide font-bold">
                          {lang === 'th' ? 'พึ่งพาคำนวณที่แสนซับซ้อน' : 'Based on Mathematical Hardness'}
                        </strong>
                        <span className="text-[10.5px] text-slate-400">
                          {lang === 'th' 
                            ? 'ความปลอดภัยของคีย์พึ่งพาความยากของสูตร เช่น การแยกตัวประกอบจำนวนเฉพาะมหาศาล (RSA) ซึ่งท้าทายเครื่องคอมฯ แบบเก่าเท่านั้น' 
                            : 'Security relies on the assumption that certain mathematical problems (e.g., prime factorization) are too hard to solve quickly.'}
                        </span>
                      </div>
                    </div>

                    <div className="p-3 bg-red-950/10 border border-slate-800 flex gap-2.5">
                      <span className="text-rose-400 font-mono shrink-0">◨</span>
                      <div>
                        <strong className="text-slate-200 block text-[11px] uppercase tracking-wide font-bold">
                          {lang === 'th' ? 'เสี่ยงโดนแกะเกงในอนาคตใกล้' : 'Vulnerable to Future Threats'}
                        </strong>
                        <span className="text-[10.5px] text-slate-400">
                          {lang === 'th' 
                            ? 'ในวันข้างหน้า อัลกอริทึมชอร์บนคอมพิวเตอร์ควอนตัมจะถอดคีย์รหัสแบบเก่าได้ภายในไม่กี่วินาที' 
                            : 'If supercomputers discover faster math shortcuts or use Shor\'s algorithm, historical encrypted archives can be broken instantly.'}
                        </span>
                      </div>
                    </div>

                    <div className="p-3 bg-red-950/10 border border-[#2D3139]/30 flex gap-2.5">
                      <span className="text-rose-400 font-mono shrink-0">◨</span>
                      <div>
                        <strong className="text-slate-200 block text-[11px] uppercase tracking-wide font-bold">
                          {lang === 'th' ? 'การแอบลอกจับแบนไม่ทิ้งรอย' : 'Undetectable Fiber Siphoning'}
                        </strong>
                        <span className="text-[10.5px] text-slate-400">
                          {lang === 'th' 
                            ? 'แฮกเกอร์สามารถก็อปปี้หรือบันทึกข้อมูลวิ่งในเส้นไฟเบอร์เพื่อนำไปแกะรหัสในภายหลังได้โดยที่ต้นทางปลายทางไม่รู้ตัว' 
                            : 'Hackers can clone, record, and split off laser data streams in secret, then perform mathematical decryption offline years later.'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quantum Grid */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 border-b border-[#00F0FF]/30 pb-3">
                    <div className="w-8 h-8 bg-cyan-950/40 rounded-none border border-cyan-500/40 flex items-center justify-center text-cyan-400 font-bold shrink-0">
                      <Sparkles className="w-4 h-4 animate-pulse" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-[#00F0FF] uppercase tracking-widest font-mono">
                        {lang === 'th' ? 'การรหัสลับควอนตัม (QKD / BB84)' : 'Quantum Key Distribution (BB84)'}
                      </h4>
                      <p className="text-[9px] text-slate-500 font-mono uppercase">Laws of Quantum Physics & Nature</p>
                    </div>
                  </div>

                  <div className="space-y-3 font-sans text-xs">
                    <div className="p-3 bg-cyan-950/10 border border-[#00F0FF]/15 flex gap-2.5">
                      <span className="text-cyan-400 font-mono shrink-0">❖</span>
                      <div>
                        <strong className="text-slate-200 block text-[11px] uppercase tracking-wide font-bold">
                          {lang === 'th' ? 'อ้างอิงกฎธรรมชาติที่ไม่แปรผัน' : 'Based on Quantum Physics'}
                        </strong>
                        <span className="text-[10.5px] text-slate-400">
                          {lang === 'th' 
                            ? 'ความปลอดภัยรับประกันโดยหลักการวัดและสภาพที่เปลี่ยนแปรทางฟิสิกส์ ที่ไม่มีสปายใดฝืนกลไกธรรมชาติจำกัดได้' 
                            : 'Security is guaranteed by the physical laws of nature (such as the Heisenberg Uncertainty Principle and No-Cloning Theorem).'}
                        </span>
                      </div>
                    </div>

                    <div className="p-3 bg-cyan-950/10 border border-[#00F0FF]/15 flex gap-2.5">
                      <span className="text-cyan-400 font-mono shrink-0">❖</span>
                      <div>
                        <strong className="text-slate-200 block text-[11px] uppercase tracking-wide font-bold">
                          {lang === 'th' ? 'มั่นคงถาวร ป้องกันทุกเครื่องคิด' : 'Mathematically Future-Proof'}
                        </strong>
                        <span className="text-[10.5px] text-slate-400">
                          {lang === 'th' 
                            ? 'ปลอดภัยตลอดอายุการใช้งาน ตราบใดที่สปายดักจับสัญญาณ แรมนดอมเลเชอร์ควอนตัมบิตพังลงทันที ป้องกันแฮกเกอร์ชอร์ถาวร' 
                            : 'No mathematical progress or raw compute capability will ever decrypt sifted photons. It is immune to Shor\'s algorithm and beyond.'}
                        </span>
                      </div>
                    </div>

                    <div className="p-3 bg-cyan-950/10 border border-[#00F0FF]/15 flex gap-2.5">
                      <span className="text-cyan-400 font-mono shrink-0">❖</span>
                      <div>
                        <strong className="text-slate-200 block text-[11px] uppercase tracking-wide font-bold">
                          {lang === 'th' ? 'จับกุมสปายแอบดักได้ทันควัน' : 'Immediate Attack Discovery'}
                        </strong>
                        <span className="text-[10.5px] text-slate-400">
                          {lang === 'th' 
                            ? 'สปายแอบดักเมื่อใด สถานะควอนตัมแสงเดี่ยวล้มพัง อัตราผิดพลาดรหัส (QBER) เด้งพุ่งล้นทันที คีย์ลับจึงจำกัดเผาทิ้งทันใด' 
                            : 'If anyone taps the fiber, quantum collapse generates alerts by altering the raw bits. Intruders are caught on-the-spot and keys are shredded.'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* INTERACTIVE DEMONSTRATION: REAL WORLD BANKING APPLICATION */}
            <div className="bg-[#14161A] border border-[#2D3139] p-6 relative">
              <div className="absolute top-2 right-3 font-mono text-[8px] text-slate-500 uppercase tracking-widest font-black">
                REAL_WORLD_DEMO_SANDBOX_v2
              </div>

              <div className="mb-6">
                <span className="p-1 px-2 text-[9px] font-mono tracking-widest bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 font-black">
                  LIVE SCENARIO SIMULATION
                </span>
                <h3 className="font-extrabold text-xl text-white uppercase tracking-wider font-sans mt-2 flex items-center gap-2">
                  <span className="text-yellow-500">🌍</span>
                  <span>{lang === 'th' ? 'กรณีศึกษาจริง: การโอนเงินข้ามกองทุนไร้สายลับ' : 'Real-World Example: Bank Wire Security'}</span>
                </h3>
                <p className="text-[11.5px] text-slate-400 max-w-2xl mt-1 text-left">
                  {lang === 'th' 
                    ? 'ศึกษาวิธีการนำ BB84 ไปประยุกต์ใช้ในการส่งรหัสลับทางการเงินระหว่างสาขาธนาคารอย่างปลอดภัยไร้กังวล' 
                    : 'Watch step-by-step how Bank A secures multi-million dollar funds transfer to Bank B using quantum-sifted keys.'}
                </p>
              </div>

              {/* Graphical interactive roadmap */}
              <div className="bg-[#0A0B0E] border border-slate-800 p-5 space-y-6">
                {/* Visual Chain */}
                <div className="grid grid-cols-5 md:grid-cols-9 gap-2 items-center text-center font-mono text-[10px]">
                  
                  {/* Bank A Node */}
                  <div className={`p-2.5 border rounded-none transition-all ${realWorldStep >= 0 ? 'bg-cyan-950/20 border-cyan-500 text-white' : 'bg-[#14161A] border-slate-800 opacity-40'}`}>
                    <div className="text-xl">🏦</div>
                    <div className="font-black mt-1">BANK A</div>
                    <span className="text-[8px] text-[#00F0FF] block">ALICE END</span>
                  </div>

                  {/* Arrow line 1 */}
                  <div className="col-span-1 flex items-center justify-center">
                    <motion.span 
                      animate={realWorldStep === 1 ? { x: [ -5, 5, -5 ] } : {}}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                      className={`text-lg font-bold ${realWorldStep >= 1 ? 'text-cyan-400' : 'text-slate-700'}`}
                    >
                      ➔
                    </motion.span>
                  </div>

                  {/* BB84 Key Gen Node */}
                  <div className={`p-2.5 border col-span-1 md:col-span-2 rounded-none transition-all ${realWorldStep >= 1 ? 'bg-purple-950/20 border-purple-500 text-white' : 'bg-[#14161A] border-slate-800 opacity-40'}`}>
                    <div className="text-xl">🔑</div>
                    <div className="font-black mt-1">QKD ENGINE</div>
                    <span className="text-[7.5px] text-purple-400 block">Sift Key: 10101100</span>
                  </div>

                  {/* Arrow line 2 */}
                  <div className="col-span-1 flex items-center justify-center">
                    <span className={`text-lg font-bold ${realWorldStep >= 2 ? 'text-purple-400' : 'text-slate-700'}`}>➔</span>
                  </div>

                  {/* Encryption Node */}
                  <div className={`p-2.5 border col-span-1 md:col-span-1 rounded-none transition-all ${realWorldStep >= 2 ? 'bg-indigo-950/20 border-indigo-500 text-white' : 'bg-[#14161A] border-slate-800 opacity-40'}`}>
                    <div className="text-xl">⚙️</div>
                    <div className="font-black mt-1">XOR MASK</div>
                    <span className="text-[7.5px] text-indigo-400 block">Confidential Msg</span>
                  </div>

                  {/* Arrow line 3 */}
                  <div className="col-span-1 flex items-center justify-center">
                    <span className={`text-lg font-bold ${realWorldStep >= 3 ? 'text-indigo-400' : 'text-slate-700'}`}>➔</span>
                  </div>

                  {/* Public Channel with floating Eve threat */}
                  <div className={`p-2.5 border col-span-1 md:col-span-1 rounded-none transition-all relative ${realWorldStep >= 3 ? 'bg-rose-950/10 border-rose-500/40 text-rose-300' : 'bg-[#14161A] border-slate-800 opacity-40'}`}>
                    <div className="text-lg">☁️</div>
                    <div className="font-black text-[9px]">FIBER LINE</div>
                    <span className="text-[7px] text-rose-500 block">Eve Attempts Hack</span>
                    {/* Intruder icon overlay */}
                    {realWorldStep === 3 && (
                      <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-[11px] bg-rose-900 text-white px-1 py-0.2 animate-bounce border border-rose-500">🕵️‍♀️ EVE</span>
                    )}
                  </div>

                  {/* Arrow line 4 */}
                  <div className="col-span-1 flex items-center justify-center">
                    <span className={`text-lg font-bold ${realWorldStep >= 4 ? 'text-emerald-400' : 'text-slate-700'}`}>➔</span>
                  </div>

                  {/* Bank B Node */}
                  <div className={`p-2.5 border rounded-none transition-all ${realWorldStep >= 4 ? 'bg-emerald-950/20 border-emerald-500 text-white' : 'bg-[#14161A] border-slate-800 opacity-40'}`}>
                    <div className="text-xl">🏦</div>
                    <div className="font-black mt-1">BANK B</div>
                    <span className="text-[8px] text-emerald-400 block font-bold">DECRYPTED OK</span>
                  </div>

                </div>

                {/* Text Explanation matching state */}
                <div className="p-3 bg-[#14161A]/70 border border-slate-800 flex gap-4 items-start rounded-none">
                  <div className="w-8 h-8 rounded-full bg-yellow-500/10 flex items-center justify-center text-yellow-500 font-extrabold text-sm shrink-0">
                    {realWorldStep + 1}
                  </div>
                  <div className="space-y-1.5 flex-1 text-left">
                    <h5 className="text-xs font-black text-[#00F0FF] uppercase tracking-wider font-mono">
                      {realWorldStep === 0 && (lang === 'th' ? 'ขั้นตอนที่ 1: การเตรียมการของธนาคาร A' : 'Step 1: Bank A Initiates Transfer')}
                      {realWorldStep === 1 && (lang === 'th' ? 'ขั้นตอนที่ 2: สร้างคีย์ลับกระจายแสงเดี่ยว' : 'Step 2: BB84 Key Distribution')}
                      {realWorldStep === 2 && (lang === 'th' ? 'ขั้นตอนที่ 3: เข้ารหัสด้วยคีย์แบบสิทธิสารเดี่ยว' : 'Step 3: Message Masking (XOR)')}
                      {realWorldStep === 3 && (lang === 'th' ? 'ขั้นตอนที่ 4: การส่งผ่านช่องสายเคเบิ้ลสาธารณะ' : 'Step 4: Public Transport Fiber Transit')}
                      {realWorldStep === 4 && (lang === 'th' ? 'ขั้นตอนที่ 5: ธนาคาร B ถอดรหัสปลอดภัยสมบูรณ์!' : 'Step 5: Bank B Decrypts Securely!')}
                    </h5>
                    <p className="text-[11.5px] text-slate-300 leading-normal">
                      {realWorldStep === 0 && (lang === 'th' 
                        ? 'ธนาคาร A (อลิซ) เตรียมส่งคำร้องโอนเงินจำนวน $4.5 ล้านดอลลาร์ ข้ามสายไปยังธนาคาร B (บ๊อบ). เพื่อความปลอดภัยสูงสุด พวกเขาจะตกลงจัดตั้งคีย์ BB84 เป็น One-Time Pad' 
                        : 'Bank A wants to transmit a high-value $4.5M funds transfer payload to Bank B. Rather than sending it raw or using standard vulnerable web mathematics, they boot up quantum photon QKD lasers.')}
                      {realWorldStep === 1 && (lang === 'th' 
                        ? 'กลไกยิงโฟตอนเดี่ยวคัดแยกขัดฐาน (+) และ (x). หลังจากล้างสัญญาณและเช็คอัตราคลาดเคลื่อนไม่เกินระดับปลอดภัย (ได้ QBER ต่ำ <5%) ระบบยืนยันสร้างสำเร็จเป็นคีย์ลับ One-Time Pad: "10101100"'
                        : 'Alice fires specialized light photons through underground security optical fabrics. Bob measures them. Comparing random basis configurations matches exactly 8 bit coordinates. Key finalized: [10101100].')}
                      {realWorldStep === 2 && (lang === 'th' 
                        ? 'ธนาคาร A แปลเนื้อหารายตัวอักษรเป็นรหัสฐานสอง และนำไป XOR กับคีย์ความลับที่เราพึ่งกรองเพื่อทำสารรบกวน Ciphertext หน้าตาแปลกประหลาด เช่น "0x9E82A1"' 
                        : 'Bank A encodes "TRANS_FUNDS_$4.5M" and applies a byte-by-byte direct XOR mask using the secret cryptographic key. The cleartext instantly mutates into randomized garbage ciphertext: "0x8F9C4A".')}
                      {realWorldStep === 3 && (lang === 'th' 
                        ? 'สารเข้ารหัสเดินทางผ่านบสายไฟเบอร์ใยแก้วใต้ทะเล ทรัสตีแฮกเกอร์ดักตัดสายลอบก็อปข้อมูล แต่ไม่สามารถเอาไปไขได้เพราะไม่มีคีย์รหัสฟิสิกส์ "10101100"' 
                        : 'The randomized ciphertext travel across the normal public internet. Eve tapping the cable siphons the ciphertext block. However, mathematical crypto-cracking fails cleanly because a unique One-Time-Pad key holds high physical randomness.')}
                      {realWorldStep === 4 && (lang === 'th' 
                        ? 'ธนาคาร B (บ๊อบ) ไขข้อมูล ciphertext นำสายมา XOR อีกหนด้วยคีย์หมุดเดียวกัน ดึงผลลัพธ์ดั้งเดิมคืน: โอนเงินเสร็จสมบูรณ์ ธนาคารได้รับเต็มพิกัดอย่างปลอดภัย!' 
                        : 'Bank B receives the cipher, extracts the exact locally-held symmetric quantum key, and applies XOR. The raw transaction "TRANS_FUNDS_$4.5M" is fully recovered. The wire is completed with true physics security!')}
                    </p>
                  </div>
                </div>

                {/* Control triggers */}
                <div className="flex justify-between items-center bg-[#14161A] p-2 border border-slate-800">
                  <div className="flex gap-1.5 font-mono">
                    {[0, 1, 2, 3, 4].map((step) => (
                      <button 
                        key={step}
                        onClick={() => { sound.playClick(); setRealWorldStep(step); }}
                        className={`w-6 h-6 border text-[10px] flex items-center justify-center font-bold transition-all cursor-pointer ${
                          realWorldStep === step ? 'bg-cyan-400 text-black border-cyan-400 font-extrabold' : 'bg-[#0A0B0E] text-slate-400 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        {step + 1}
                      </button>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    {realWorldStep > 0 && (
                      <button
                        onClick={() => { sound.playClick(); setRealWorldStep(prev => prev - 1); }}
                        className="px-2.5 py-1 text-[10px] font-mono uppercase bg-slate-900 border border-slate-800 text-slate-300 hover:text-white cursor-pointer"
                      >
                        ◀ {lang === 'th' ? 'ย้อนขั้นตอน' : 'PREV'}
                      </button>
                    )}
                    {realWorldStep < 4 ? (
                      <button
                        onClick={() => { sound.playClick(); setRealWorldStep(prev => prev + 1); }}
                        className="px-3 py-1 text-[10px] font-mono font-black uppercase bg-[#00F0FF] text-black hover:bg-[#00D7E6] cursor-pointer"
                      >
                        {lang === 'th' ? 'ถัดไป ▶' : 'NEXT STEP ▶'}
                      </button>
                    ) : (
                      <button
                        onClick={() => { sound.playClick(); setRealWorldStep(0); }}
                        className="px-3 py-1 text-[10px] font-mono font-black uppercase bg-yellow-500 text-black hover:bg-yellow-400 cursor-pointer"
                      >
                        🔄 {lang === 'th' ? 'วนซ้ำจำลอง' : 'RESET CYCLE'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* INTEGRATED PROGRESS TRACKER & COURSE COMPLETION CERTIFICATE */}
            <div className="bg-[#14161A] border border-[#2D3139] p-6 relative">
              <div className="absolute top-2 right-3 font-mono text-[8px] text-slate-500 uppercase tracking-widest font-black">
                ACADEMIC_CREDENTIALS_VERIFIER_v2
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* Visual completion progress bar */}
                <div className="lg:col-span-5 space-y-4">
                  <div>
                    <span className="p-1 px-1.5 text-[8.5px] font-mono tracking-widest bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-black">
                      COURSE TRACKER STATUS
                    </span>
                    <h3 className="font-extrabold text-[#00F0FF] uppercase mt-2.5 text-xs tracking-wider text-left">
                      🎓 {lang === 'th' ? 'แผงวัดผลสัมฤทธิ์คอร์สเรียน' : 'Academy Progress Tracker'}
                    </h3>
                    <p className="text-[10px] text-slate-400 leading-normal mt-1 text-left">
                      {lang === 'th' 
                        ? 'คัดกรองความสำเร็จครบทุกหมวดหมู่วิชาการเพื่อทำใบประกาศนียบัตรเกียรติยศเชิงควอนตัมบิตของคุณ!' 
                        : 'Unlock your official science-fair verified certificate of mastery by completing the four core laboratory disciplines.'}
                    </p>
                  </div>

                  {/* ASCII Block indicator & percentage */}
                  <div className="bg-[#0A0B0E] p-4 border border-slate-800 space-y-3 font-mono text-left">
                    <div className="flex justify-between items-baseline">
                      <span className="text-[10px] text-slate-400">{lang === 'th' ? 'ความสำเร็จสะสม:' : 'LEARNING PROGRESS:'}</span>
                      <span className="text-xl font-bold animate-pulse text-[#00F0FF]">
                        {(() => {
                          const isSimDone = profile.stats.photonsSent >= 5;
                          const isDecoderDone = profile.stats.keysGenerated >= 1;
                          const isQuizDone = (profile.stats.quizzesCompleted || 0) > 0 || (profile.stats.quizAccuracy || 0) > 0;
                          const isMissionsDone = (profile.completedMissions || []).length > 0;
                          let tasksCompleted = 0;
                          if (isSimDone) tasksCompleted++;
                          if (isDecoderDone) tasksCompleted++;
                          if (isQuizDone) tasksCompleted++;
                          if (isMissionsDone) tasksCompleted++;
                          return tasksCompleted * 25;
                        })()}%
                      </span>
                    </div>

                    {/* ASCII visual array block */}
                    <div className="text-[12px] leading-none select-none tracking-widest font-mono text-emerald-400 text-center py-1">
                      {(() => {
                        const isSimDone = profile.stats.photonsSent >= 5;
                        const isDecoderDone = profile.stats.keysGenerated >= 1;
                        const isQuizDone = (profile.stats.quizzesCompleted || 0) > 0 || (profile.stats.quizAccuracy || 0) > 0;
                        const isMissionsDone = (profile.completedMissions || []).length > 0;
                        let tasksCompleted = 0;
                        if (isSimDone) tasksCompleted++;
                        if (isDecoderDone) tasksCompleted++;
                        if (isQuizDone) tasksCompleted++;
                        if (isMissionsDone) tasksCompleted++;
                        const pctCompleted = tasksCompleted * 25;
                        
                        const filledCount = Math.round(pctCompleted / 10);
                        const emptyCount = 10 - filledCount;
                        return '█'.repeat(filledCount) + '░'.repeat(emptyCount);
                      })()}
                    </div>

                    {/* Checkboxes indicators */}
                    <div className="space-y-2 mt-2 pt-2 border-t border-slate-900 text-[10px]">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-300">1. {lang === 'th' ? 'แล็บยิงอนุภาคเลเซอร์ BB84' : 'BB84 Sim Laser Practice (5+ bits)'}</span>
                        <span className={profile.stats.photonsSent >= 5 ? 'text-emerald-400 font-bold' : 'text-slate-600'}>
                          {profile.stats.photonsSent >= 5 ? '✓ COMPLETED' : 'LOCKED'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-300">2. {lang === 'th' ? 'การสกัดกลั่นถอดความลับ XOR' : 'XOR Message Decoder Practice'}</span>
                        <span className={profile.stats.keysGenerated >= 1 ? 'text-emerald-400 font-bold' : 'text-slate-600'}>
                          {profile.stats.keysGenerated >= 1 ? '✓ COMPLETED' : 'LOCKED'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-300">3. {lang === 'th' ? 'สอบวัดสมองนักดักสปาสำเร็จ' : 'Quiz System Accomplishment'}</span>
                        <span className={((profile.stats.quizzesCompleted || 0) > 0 || (profile.stats.quizAccuracy || 0) > 0) ? 'text-emerald-400 font-bold' : 'text-slate-600'}>
                          {((profile.stats.quizzesCompleted || 0) > 0 || (profile.stats.quizAccuracy || 0) > 0) ? '✓ COMPLETED' : 'LOCKED'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-300">4. {lang === 'th' ? 'พิชิตเป้าหมายแล็บด่านฝึกหัด' : 'Lab Mission Objective Mastered'}</span>
                        <span className={(profile.completedMissions || []).length > 0 ? 'text-emerald-400 font-bold' : 'text-slate-600'}>
                          {(profile.completedMissions || []).length > 0 ? '✓ COMPLETED' : 'LOCKED'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Certificate Generator UI */}
                <div className="lg:col-span-7 bg-[#0A0B0E] border border-slate-800 p-5 font-mono text-center relative select-none">
                  {(() => {
                    const isSimDone = profile.stats.photonsSent >= 5;
                    const isDecoderDone = profile.stats.keysGenerated >= 1;
                    const isQuizDone = (profile.stats.quizzesCompleted || 0) > 0 || (profile.stats.quizAccuracy || 0) > 0;
                    const isMissionsDone = (profile.completedMissions || []).length > 0;
                    const isFullyCompleted = isSimDone && isDecoderDone && isQuizDone && isMissionsDone;

                    const dateStr = new Date().toLocaleDateString(lang === 'th' ? 'th-TH' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' });
                    const certId = `QQ-BB84-X${profile.xp}-L${profile.level}-${5423 + profile.stats.photonsSent}`;
                    const levelStr = profile.level >= 5 
                      ? (lang === 'th' ? 'ผู้เชี่ยวชาญรหัสความลับเชิงฟิสิกส์ชั้นสูง' : 'Elite Quantum Specialist (Grade A)') 
                      : (lang === 'th' ? 'สฤษดิวิทยาลัยควอนตัมชั้นต้น' : 'Academic Excellence Rank (Grade B)');

                    const handleDownload = () => {
                      sound.playSuccess();
                      const canvas = document.createElement('canvas');
                      canvas.width = 1200;
                      canvas.height = 800;
                      const ctx = canvas.getContext('2d');
                      if (!ctx) return;

                      // Background
                      const bgGradient = ctx.createLinearGradient(0, 0, 1200, 800);
                      bgGradient.addColorStop(0, '#020617');
                      bgGradient.addColorStop(1, '#0f172a');
                      ctx.fillStyle = bgGradient;
                      ctx.fillRect(0, 0, canvas.width, canvas.height);

                      // Neon grid accents
                      ctx.strokeStyle = '#1e293b';
                      ctx.lineWidth = 1;
                      for (let i = 0; i < 1200; i += 40) {
                        ctx.beginPath();
                        ctx.moveTo(i, 0); ctx.lineTo(i, 800);
                        ctx.stroke();
                      }
                      for (let j = 0; j < 800; j += 40) {
                        ctx.beginPath();
                        ctx.moveTo(0, j); ctx.lineTo(1200, j);
                        ctx.stroke();
                      }

                      // Gold Border
                      ctx.strokeStyle = '#eab308';
                      ctx.lineWidth = 10;
                      ctx.strokeRect(30, 30, 1140, 740);

                      ctx.strokeStyle = '#22d3ee';
                      ctx.lineWidth = 2;
                      ctx.strokeRect(45, 45, 1110, 710);

                      // Certificate Text
                      ctx.textAlign = 'center';
                      
                      // Academy Title
                      ctx.font = '900 24px monospace';
                      ctx.fillStyle = '#22d3ee';
                      ctx.fillText('🏆 QUANTUM QUEST SCIENCE ACADEMY', 600, 120);

                      // Main Title
                      ctx.font = '900 48px sans-serif';
                      ctx.fillStyle = '#ffffff';
                      ctx.fillText('CERTIFICATE OF MASTER COMPLETION', 600, 210);

                      ctx.font = '500 20px sans-serif';
                      ctx.fillStyle = '#94a3b8';
                      ctx.fillText('This official credential of quantum mechanics is proudly awarded to:', 600, 300);

                      // Student Name
                      ctx.font = '900 52px sans-serif';
                      ctx.fillStyle = '#facc15';
                      ctx.fillText(certName.toUpperCase() || 'QUANTUM APPRENTICE', 600, 390);

                      // Achievements body
                      ctx.font = 'normal 18px sans-serif';
                      ctx.fillStyle = '#cbd5e1';
                      ctx.fillText('For demonstrating complete academic mastery of the BB84 Quantum Key Distribution protocol,', 600, 460);
                      ctx.fillText('eavesdropping forensic error assessment (QBER detection), cryptographic One-Time Pad encrypt/decrypt,', 600, 490);
                      ctx.fillText('and secure optical network propagation repeater systems.', 600, 520);

                      // Footer metadata
                      ctx.textAlign = 'left';
                      ctx.font = '14px monospace';
                      ctx.fillStyle = '#475569';
                      ctx.fillText(`DATE OF ISSUE: ${dateStr}`, 100, 640);
                      ctx.fillText(`ACHIEVEMENT LEVEL: ${levelStr}`, 100, 670);

                      ctx.textAlign = 'right';
                      ctx.font = '14px monospace';
                      ctx.fillStyle = '#475569';
                      ctx.fillText(`VERIFIABLE ID: ${certId}`, 1100, 640);
                      ctx.fillText('ENCRYPTION SECURITY: IMMUTABLE PHYSICAL LAWS', 1100, 670);

                      // Seal in center
                      ctx.textAlign = 'center';
                      ctx.fillStyle = 'rgba(234,179,8,0.06)';
                      ctx.font = '140px Arial';
                      ctx.fillText('⭐', 600, 680);

                      const link = document.createElement('a');
                      link.download = `QuantumQuest_Certificate_${certName.replace(/\s+/g, '_')}.png`;
                      link.href = canvas.toDataURL('image/png');
                      link.click();
                    };

                    if (isFullyCompleted) {
                      return (
                        <div className="space-y-4 py-2 animate-fadeIn text-left">
                          <div className="p-3 bg-emerald-950/20 border border-emerald-500/40 text-emerald-400 text-xs font-bold text-center block uppercase tracking-wider font-mono">
                            🎉 CONGRATULATIONS! ALL CURRICULUM MODULES COMPLETED
                          </div>

                          <div className="border-2 border-dashed border-yellow-500/50 p-6 bg-slate-950/60 rounded-none space-y-4 text-center">
                            <h4 className="text-sm font-black text-white tracking-widest uppercase font-mono">
                              🏆 QUANTUM QUEST CERTIFICATE
                            </h4>
                            
                            <div className="space-y-2 max-w-sm mx-auto text-left">
                              <label className="text-[9px] text-[#00F0FF] font-black uppercase tracking-widest block text-left font-mono">
                                {lang === 'th' ? 'กรอกนามผู้ได้รับเกียรติ:' : 'RECIPIENT FULL NAME:'}
                              </label>
                              <input 
                                type="text"
                                value={certName}
                                onChange={(e) => setCertName(e.target.value)}
                                className="w-full bg-[#14161A] border border-slate-800 focus:border-[#00F0FF] p-2 text-white font-mono text-xs font-bold uppercase rounded-none text-center outline-none focus:ring-1 focus:ring-[#00F0FF]"
                                placeholder="YOUR FULL NAME"
                              />
                            </div>

                            <div className="border border-slate-900 bg-[#0A0B0E] p-3 text-left space-y-1 font-mono text-[9px] text-slate-400">
                              <div>NAME: <strong className="text-white">{certName}</strong></div>
                              <div>DATE: <strong className="text-white">{dateStr}</strong></div>
                              <div>LEVEL: <strong className="text-emerald-400">{levelStr}</strong></div>
                              <div>CERTIFICATE ID: <strong className="text-yellow-500">{certId}</strong></div>
                            </div>

                            <button
                              onClick={handleDownload}
                              className="px-5 py-2.5 bg-yellow-500 text-black font-mono text-xs uppercase tracking-widest font-black rounded-none cursor-pointer hover:bg-yellow-400 w-full shadow-[0_0_15px_rgba(234,179,8,0.25)] flex items-center justify-center gap-2"
                            >
                              <Download className="w-4 h-4" />
                              <span>{lang === 'th' ? 'ดาวน์โหลดเกียรติบัตร PNG' : 'DOWNLOAD OFFICIAL CERTIFICATE'}</span>
                            </button>
                          </div>
                        </div>
                      );
                    }

                    return (
                      <div className="py-6 space-y-4">
                        <div className="text-4xl text-slate-600 animate-pulse">🔒</div>
                        <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest font-mono">
                          {lang === 'th' ? 'ใบรับรองความรู้ควอนตัมล็อคอยู่' : 'CREDENTIAL PENDING ASSESSMENT'}
                        </h4>
                        <p className="text-[11px] text-slate-500 max-w-md mx-auto leading-relaxed">
                          {lang === 'th'
                            ? 'ระบบรักษาความปลอดภัยจะคัดคีย์ปลดล็อคใบประกาศเกียรติยศเชิงฟิสิกส์ให้ท่าน เมื่อเคลียร์ครบถ้วน 4 หมวดพารามิเตอร์จำลอง!'
                            : 'Complete all 4 academy topics in the learning checker panel to unlock editing, formatting, and high-fidelity PNG downloading of your graduation certificate.'}
                        </p>
                        
                        <div className="inline-block p-2 border border-dashed border-slate-800 bg-slate-950/20 text-[9px] font-mono text-slate-600">
                          {lang === 'th' ? 'สถานะปัจจุบัน: ยังไม่จบหลักสูตร' : 'STATUS: REMAINING LAB MODULES NOT RESOLVED'}
                        </div>
                      </div>
                    );
                  })()}
                </div>

              </div>
            </div>

          </div>
        )}

        {/* ROOM 2: MISSIONS SYSTEM & EVE COMPROMISE ANALYSIS CHALLENGE MODE */}
        {activeSubTab === 'challenge_zone' && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* REQUIREMENT 1: EXTENSIVE LAB MISSION DIRECTIVES PANEL */}
            <div className="bg-[#14161A] border border-[#2D3139] p-5">
              <h3 className="font-extrabold text-xs text-white uppercase tracking-widest font-mono mb-4 flex items-center gap-2">
                <Trophy className="w-4 h-4 text-yellow-400" />
                <span>🎯 {lang === 'th' ? 'เป้าหมายภารกิจจำลองฝึกฝน (Missions)' : 'ACTIVE LABORATORY MISSION HUB'}</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                  {
                    id: 'm1',
                    titleTH: 'ภารกิจยิงอนุภาคโฟตอน',
                    titleEN: 'Send 5 Photons',
                    descTH: 'ปล่อยแสงความปลอดภัยสะสมขั้นพื้นฐานครบ 5 ดวงในเครื่องจำลอง',
                    descEN: 'Initialize safe quantum fibers and transmit 5 polarization bits.',
                    reward: 50,
                    progress: currentPhotons,
                    target: 5,
                    isDone: currentPhotons >= 5
                  },
                  {
                    id: 'm2',
                    titleTH: 'สกัดกรองกุญแจลับสำเร็จ',
                    titleEN: 'Generate 1 Secret Key',
                    descTH: 'จำลองสกัดเศษคีย์ที่เบสเทียบกันคู่ตรงพิกัดครบ 1 ครั้งสำเร็จ',
                    descEN: 'Complete bases sifting to finalize 1 shared secret key parameter.',
                    reward: 100,
                    progress: currentKeys,
                    target: 1,
                    isDone: currentKeys >= 1
                  },
                  {
                    id: 'm3',
                    titleTH: 'ดักตรวจสายลับลอกสาย',
                    titleEN: 'Detect Eve Successfully',
                    descTH: 'แอบเปิดฟิวเตอร์ดักสังเกตและล้อมจับสายสลัด "อีฟ" ดักฟัง',
                    descEN: 'Identify active eavesdropping disruption over public fibers.',
                    reward: 150,
                    progress: profile.stats.eveDetected ? 1 : 0,
                    target: 1,
                    isDone: profile.stats.eveDetected
                  },
                  {
                    id: 'm4',
                    titleTH: 'ผู้เสถียรสื่อสารปลอดภัย',
                    titleEN: 'Simulator Mastery',
                    descTH: 'ปล่อยแสงบิตและเกตครบ 15 โฟตอนเพื่อสกัดคีย์ความปลอดภัยบริสุทธิ์',
                    descEN: 'Operate the optical lab to dispatch 15 photons total, proving stable channel maintenance.',
                    reward: 200,
                    progress: currentPhotons,
                    target: 15,
                    isDone: currentPhotons >= 15
                  }
                ].map((mission) => {
                  const claimed = profile.completedMissions?.includes(mission.id);
                  const canClaim = mission.isDone && !claimed;
                  const ratio = Math.min(mission.progress / mission.target, 1);

                  return (
                    <div 
                      key={mission.id} 
                      className={`p-4 border flex flex-col justify-between space-y-4 ${
                        claimed 
                          ? 'bg-slate-900/10 border-slate-800 text-slate-500' 
                          : mission.isDone 
                            ? 'bg-emerald-950/10 border-emerald-500/40 text-white' 
                            : 'bg-[#0A0B0E] border-[#2D3139]'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex justify-between items-start">
                          <h4 className="font-extrabold text-[11px] uppercase tracking-wider">
                            {lang === 'th' ? mission.titleTH : mission.titleEN}
                          </h4>
                          <span className="text-[8px] font-mono font-black text-yellow-500">+{mission.reward} XP</span>
                        </div>
                        <p className="text-[10px] text-slate-400 leading-normal">
                          {lang === 'th' ? mission.descTH : mission.descEN}
                        </p>
                      </div>

                      {/* Progress representation */}
                      <div className="space-y-1">
                        <div className="flex justify-between font-mono text-[8px] text-slate-400">
                          <span>PROGRESS: {Math.round(ratio * 100)}%</span>
                          <span>{mission.progress} / {mission.target}</span>
                        </div>
                        <div className="w-full bg-[#14161A] h-1.5 border border-slate-800">
                          <div 
                            className={`h-full transition-all duration-300 ${
                              mission.isDone ? 'bg-emerald-400' : 'bg-[#00F0FF]'
                            }`} 
                            style={{ width: `${ratio * 100}%` }} 
                          />
                        </div>
                      </div>

                      {claimed ? (
                        <span className="text-[9px] font-mono text-emerald-400 font-extrabold text-center block uppercase">✓ CLAIMED REWARD</span>
                      ) : (
                        <button
                          disabled={!canClaim}
                          onClick={() => handleClaimMissionReward(mission.id, mission.reward)}
                          className={`w-full py-1.5 font-mono text-[9px] uppercase tracking-widest font-black rounded-none cursor-pointer border ${
                            canClaim 
                              ? 'bg-[#00F0FF] hover:bg-[#00D7E6] text-black border-[#00F0FF]' 
                              : 'bg-transparent text-slate-600 border-slate-800 cursor-not-allowed'
                          }`}
                        >
                          🎁 {mission.isDone ? (lang === 'th' ? 'เคลมรางวัล XP!' : 'CLAIM XP REWARD') : (lang === 'th' ? 'กำลังดำเนินการ...' : 'IN PROGRESS')}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* REQUIREMENT 4: EVE CHALLENGE MINI-GAME (IS EVE PRESENT?) */}
            <div className="bg-[#14161A] border border-[#2D3139] p-5 grid grid-cols-1 lg:grid-cols-12 gap-6 relative">
              <div className="absolute top-2 right-3 font-mono text-[8px] text-slate-500 uppercase tracking-widest font-black">
                CYBER_TACTICAL_SUITE_v5
              </div>

              {/* Game prompt */}
              <div className="lg:col-span-5 space-y-3.5">
                <div>
                  <span className="text-[8px] font-mono text-red-500 uppercase tracking-widest font-black">QUANTUM FORENSICS MINI-GAME</span>
                  <h3 className="font-extrabold text-xs text-white uppercase tracking-wider font-sans mt-0.5">
                    🚫 {lang === 'th' ? 'การประเมินวิเคราะห์สปาย "อีฟ" ดักฟัง' : 'EVE INTRUSION CHALLENGE ZONE'}
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-1">
                    {lang === 'th' 
                      ? 'สวมบทนักวิเคราะห์ตรวจพารามิเตอร์รังสีควอนตัม คํานวณอัตราความผิดพลาดสะสมเพื่อค้นหาว่าสายส่งนั้นถูกแทรกแซงโดยสปายหรือไม่ ออพชั่นคำตอบถูกต้องบวก XP +100 แต้ม!' 
                      : 'Act as a Satellite Operator! Analyze incoming photon stats to state whether Eve is tapping the fibers.'}
                  </p>
                </div>

                <div className="bg-[#0A0B0E] p-3 border border-red-500/10 space-y-1.5 font-mono text-[10.5px]">
                  <div className="font-bold text-[#FF00E5] uppercase">{lang === 'th' ? 'พารามิเตอร์เครือข่าย:' : 'NETWORK PARAMETERS:'}</div>
                  <div className="flex justify-between border-b border-slate-900 pb-1 text-slate-300">
                    <span>📡 {lang === 'th' ? 'อนุภาคแสงสะสม:' : 'TRANS_PHOTONS:'}</span>
                    <span className="text-white font-extrabold">{currentScenario.photons} bits</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-900 pb-1 text-slate-300">
                    <span>📏 {lang === 'th' ? 'เบสวัดไม่เชื่อมโยง:' : 'BASE_MISMATCHES:'}</span>
                    <span className="text-white font-extrabold">{currentScenario.mismatches} rounds</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-900 pb-1 text-slate-300">
                    <span>⚠️ {lang === 'th' ? 'อัตราความผิดคลาด QBER:' : 'QUANTUM_QBER_INDEX:'}</span>
                    <span className="text-red-400 font-black">{currentScenario.qber}</span>
                  </div>
                  <div className="text-[9.5px] leading-relaxed text-slate-400 font-sans mt-2 italic">
                    {lang === 'th' ? currentScenario.statusTH : currentScenario.statusEN}
                  </div>
                </div>

                <div className="p-2.5 bg-yellow-500/5 border border-yellow-500/20 text-yellow-500 font-mono text-[9px]">
                  💡 {lang === 'th' ? currentScenario.clueTH : currentScenario.clueEN}
                </div>
              </div>

              {/* Game interface */}
              <div className="lg:col-span-7 bg-[#0A0B0E] border border-[#2D3139] p-5 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-[10px] font-mono text-slate-500">
                    <span>SCENARIO {activeScenarioIdx + 1} / {eveScenarios.length}</span>
                    <span className="px-2 py-0.5 bg-[#FF00E5]/10 text-[#FF00E5]">SCORE: {eveScore} CORRECT</span>
                  </div>

                  <div className="p-4 bg-[#14161A]/60 border border-[#2D3139] text-center font-mono">
                    <div className="text-xs text-white uppercase font-extrabold mb-3">
                      {lang === 'th' ? 'คำวินิจฉัยของคุณ: พบ "อีฟ" แอบแทรกวัดระบบอยู่หรือไม่?' : 'YOUR VERDICT: IS EVE ACTIVELY INTERCEPTING PHOTONS?'}
                    </div>

                    <div className="flex gap-4 max-w-sm mx-auto">
                      <button
                        disabled={selectedScenarioChoice !== null}
                        onClick={() => handleEveScenarioGuess(true)}
                        className={`flex-1 py-3 text-xs uppercase font-mono tracking-widest font-extrabold cursor-pointer transition-all border ${
                          selectedScenarioChoice && currentScenario.isEvePresent
                            ? 'bg-emerald-500 text-black border-emerald-500'
                            : selectedScenarioChoice && !currentScenario.isEvePresent
                              ? 'bg-rose-500 text-black border-rose-500'
                              : 'bg-[#14161A] text-red-500 border-red-500/40 hover:bg-red-500/10'
                        }`}
                      >
                        ⚠️ YES, EVE DETECTED
                      </button>

                      <button
                        disabled={selectedScenarioChoice !== null}
                        onClick={() => handleEveScenarioGuess(false)}
                        className={`flex-1 py-3 text-xs uppercase font-mono tracking-widest font-extrabold cursor-pointer transition-all border ${
                          selectedScenarioChoice === false && !currentScenario.isEvePresent
                            ? 'bg-emerald-500 text-black border-emerald-500'
                            : selectedScenarioChoice === false && currentScenario.isEvePresent
                              ? 'bg-rose-500 text-black border-rose-500'
                              : 'bg-[#14161A] text-cyan-400 border-cyan-400/40 hover:bg-cyan-400/10'
                        }`}
                      >
                        ✅ NO, CHANNEL SECURE
                      </button>
                    </div>
                  </div>

                  {/* Resolution Text */}
                  {scenarioResolutionText && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`p-3 text-center text-[11px] font-mono uppercase ${
                        isScenarioCorrect ? 'bg-emerald-950/20 text-emerald-400 border border-emerald-500/20' : 'bg-rose-950/20 text-rose-400 border border-rose-500/20'
                      }`}
                    >
                      {scenarioResolutionText}
                    </motion.div>
                  )}
                </div>

                <div className="flex justify-end pt-4 mt-4 border-t border-[#2D3139]/40">
                  <button
                    onClick={handleNextEveScenario}
                    className="px-4 py-1.5 bg-[#FF00E5] hover:bg-[#E000CA] text-black font-mono text-[9.5px] uppercase tracking-widest font-black rounded-none flex items-center gap-1 cursor-pointer"
                  >
                    <span>{lang === 'th' ? 'ถัดไป' : 'NEXT SCENARIO'}</span>
                    <span>➔</span>
                  </button>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* ROOM 3: PHOTON POLARIZATION GRAPHICS GALLERY & CYBERSECURITY USES */}
        {activeSubTab === 'spec_app' && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* REQUIREMENT 6: DYNAMIC ROTATING PHOTONS GALLERY */}
            <div className="bg-[#14161A] border border-[#2D3139] p-5">
              <div className="mb-4">
                <span className="text-[8px] font-mono text-cyan-400 uppercase tracking-widest font-black">POLARIZATION ROTATION CHAMBER</span>
                <h3 className="font-extrabold text-xs text-white uppercase tracking-wider font-sans mt-0.5">
                  🔬 {lang === 'th' ? 'สารานุกรมแกลเลอรีสถานะควอนตัม' : 'POLARIZED PHOTONS VISUAL SPECIFICATION'}
                </h3>
                <p className="text-[10px] text-slate-400 leading-relaxed mt-1">
                  {lang === 'th' 
                    ? 'สลักแกลเลอรีจำลองพฤติกรรมการบิดเอียงระนาบรังสีแบบเอสวีจีหมุนวน เพื่อให้ผู้เรียนจดจำทิศทางเบสได้ทันท่วงที' 
                    : 'Analyze horizontal alignment vibration angles inside futuristic vacuum cells.'}
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 font-mono">
                {[
                  {
                    symbol: '↔',
                    nameTH: 'ระนาบนอน (Horizontal)',
                    nameEN: 'Horizontal Position',
                    basis: '+ Basis (Rectilinear)',
                    bit: '1',
                    color: 'text-cyan-400',
                    border: 'border-cyan-400/30'
                  },
                  {
                    symbol: '↕',
                    nameTH: 'ระนาบตั้ง (Vertical)',
                    nameEN: 'Vertical Position',
                    basis: '+ Basis (Rectilinear)',
                    bit: '0',
                    color: 'text-cyan-400',
                    border: 'border-cyan-400/30'
                  },
                  {
                    symbol: '↗',
                    nameTH: 'ระนาบเฉียง 45°',
                    nameEN: 'Diagonal 45° Position',
                    basis: 'X Basis (Diagonal)',
                    bit: '1',
                    color: 'text-[#FF00E5]',
                    border: 'border-pink-500/30'
                  },
                  {
                    symbol: '↖',
                    nameTH: 'ระนาบเฉียง 135°',
                    nameEN: 'Diagonal 135° Position',
                    basis: 'X Basis (Diagonal)',
                    bit: '0',
                    color: 'text-[#FF00E5]',
                    border: 'border-pink-500/30'
                  }
                ].map((ph, idx) => (
                  <div key={idx} className={`p-4 bg-[#0A0B0E] border rounded-none text-center space-y-4 ${ph.border}`}>
                    <div className="relative w-16 h-16 mx-auto bg-[#14161A] border border-[#2D3139]/85 rounded-none flex items-center justify-center">
                      
                      {/* CSS looped vibration based on direction layout */}
                      <span className={`text-2xl font-bold animate-pulse font-mono ${ph.color}`}>
                        {ph.symbol}
                      </span>

                      {/* Radar scan lines */}
                      <span className="absolute inset-1 border border-dashed border-[#00F0FF]/10 rounded-full animate-[spin_5s_linear_infinite] pointer-events-none" />
                    </div>

                    <div className="space-y-1 text-[10px] text-slate-300">
                      <div className="font-extrabold uppercase text-white">
                        {lang === 'th' ? ph.nameTH : ph.nameEN}
                      </div>
                      <div className="text-slate-400">{ph.basis}</div>
                      <div className="text-[10px] bg-[#14161A] p-1 border border-[#2D3139]/60 inline-block px-3 mt-1.5">
                        BIT VALUE: <span className="text-yellow-400 font-extrabold">{ph.bit}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* REQUIREMENT 5: COMPREHENSIVE REAL-WORLD CYBERSECURITY SUITES */}
            <div className="space-y-4">
              <div className="text-center max-w-xl mx-auto space-y-1">
                <span className="p-1 px-2.2 text-[9px] font-mono tracking-widest bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-black">
                  APPLICATION PROTECTION FIELDS
                </span>
                <h3 className="text-sm font-extrabold uppercase font-sans text-white">
                  🏦 {lang === 'th' ? 'การคุ้มครองความปลอดภัยแห่งศตวรรษในโลกจริง' : 'PRACTICAL REAL WORLD DEPLOYMENT AREAS'}
                </h3>
                <p className="text-[10px] text-slate-400">
                  {lang === 'th' ? 'ช่องการประยุกต์หลักการรหัสรังสีเดี่ยวเพื่อต้านการเจาะถอดข้อมูลของคอมพิวเตอร์ความทวีคูณยิ่งยวดในอุตสาหกรรมยักษ์ใหญ่' : 'Review why leading critical infrastructure organizations migrate to single-photon keys distribution.'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {[
                  {
                    titleTH: 'ธุรกรรมการเงินมั่นคง',
                    titleEN: 'Banking Security',
                    subtitle: 'FINANCIAL SECUREPAD',
                    descTH: 'ป้องกันสปายและพัลส์แฮกสายชิงข้อมูลโอนเงินล้านล้านข้ามประเทศ โดยเชื่อมไฟเบอร์ร่วม QKD',
                    descEN: 'Secures inter-bank telegrams, multi-billion currency transactions, and cryptographic credit approvals.',
                    glyph: '🏦',
                    vulnerability: '0.00% Risk'
                  },
                  {
                    titleTH: 'หน่วยราชการทหารมั่นคง',
                    titleEN: 'Government Comms',
                    subtitle: 'DEFENSE MATRIX',
                    descTH: 'ระบบคุ้มครองไฟล์คําสั่งสายตรงระหว่างประเทศ คลังDirectives ระดับพันธมิตรสงคราม',
                    descEN: 'Guards military diplomatic channels, national disaster direct wires, and deep defense servers.',
                    glyph: '🏛️',
                    vulnerability: 'Anti-Decryption'
                  },
                  {
                    titleTH: 'ประวัติโรคและไบโอดาต้า',
                    titleEN: 'Healthcare Data',
                    subtitle: 'BIOMETRIC ARCHIVE',
                    descTH: 'รักษาชุดสลัก DNA ผู้ป่วย ข้อมูลเวชระเบียนแบบปิด เพื่อป้องกันผู้แอบขโมยสวมอัตลักษณ์',
                    descEN: 'Secures genetic patient data, precision surgical telemetries, and pharmaceutical research databases.',
                    glyph: '🏥',
                    vulnerability: 'Tamper Proof'
                  },
                  {
                    titleTH: 'อินเทอร์เน็ตเชิงควอนตัม',
                    titleEN: 'Quantum Internet',
                    subtitle: 'GLOBAL FIBERMESH',
                    descTH: 'ระบบโครงสร้างพื้นฐานอินเทอร์เน็ตแห่งทศวรรษหน้า เชื่อมดาวเทียม QKD ลำแสงสั่นอนุภาค',
                    descEN: 'Constructing optical nodes grids and space satellite channels for high-density qubits routers.',
                    glyph: '🌐',
                    vulnerability: 'Next-Gen Core'
                  },
                  {
                    titleTH: 'ความมั่นคงทางไซเบอร์ชาติ',
                    titleEN: 'National Cyber Security',
                    subtitle: 'HOMELAND CONSOLE',
                    descTH: 'ป้องกันข้อมูลโครงสร้างการจ่ายพลังงานและเขื่อน เพื่อป้องกันคอมพิวเตอร์ควอนตัมทำลายรหัส',
                    descEN: 'Protects key civil structures, power grids, and hydrological telemetry from supercomputers.',
                    glyph: '🔐',
                    vulnerability: 'Zero compromise'
                  }
                ].map((item, idx) => (
                  <div key={idx} className="bg-[#14161A] p-4.5 border border-[#2D3139]/80 flex flex-col justify-between space-y-3">
                    <div className="space-y-2">
                      <span className="text-xl block">{item.glyph}</span>
                      <div>
                        <span className="text-[7px] font-mono text-slate-500 uppercase tracking-widest block">{item.subtitle}</span>
                        <h4 className="font-extrabold text-[11px] uppercase tracking-wider text-white">
                          {lang === 'th' ? item.titleTH : item.titleEN}
                        </h4>
                      </div>
                      <p className="text-[10px] text-slate-400 leading-normal">
                        {lang === 'th' ? item.descTH : item.descEN}
                      </p>
                    </div>

                    <span className="text-[8px] font-mono text-cyan-400 font-bold border-t border-slate-800 pt-1.5 block">
                      ⚡ SECURITY FIELD: {item.vulnerability}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* ROOM 4: PRE-TEST / POST-TEST ASSESSMENT SYSTEM */}
        {activeSubTab === 'assessment' && assessmentTestMode !== null && (
          <div className="bg-[#14161A] border border-[#2D3139] p-6 max-w-3xl mx-auto animate-fadeIn space-y-6">
            <div className="flex justify-between items-center border-b border-[#2D3139] pb-4">
              <div>
                <span className="text-[8px] font-mono text-[#00F0FF] uppercase tracking-widest block font-bold">
                  {assessmentTestMode === 'pre' ? 'Pre-Test Diagnostic Assessment' : 'Post-Test Learning Assessment'}
                </span>
                <h3 className="font-extrabold text-base text-white tracking-wider uppercase font-mono mt-1">
                  {lang === 'th' ? 'แบบทดสอบวัดผลสัมฤทธิ์' : 'QKD KNOWLEDGE TEST'}
                </h3>
              </div>
              <span className="font-mono text-xs text-slate-400 bg-[#0A0B0E] px-3 py-1 border border-slate-800">
                {lang === 'th' ? 'คำถามที่' : 'Question'} {assessmentQuestionIdx + 1} / 5
              </span>
            </div>

            {/* Question Progress bar */}
            <div className="w-full h-1 bg-slate-900 overflow-hidden">
              <div 
                className={`h-full transition-all duration-300 ${assessmentTestMode === 'pre' ? 'bg-[#00F0FF]' : 'bg-emerald-500'}`}
                style={{ width: `${((assessmentQuestionIdx + 1) / 5) * 100}%` }}
              />
            </div>

            {/* Question Text */}
            <div className="bg-[#0A0B0E] p-5 border border-[#2D3139]">
              <p className="text-sm font-sans font-medium text-white leading-relaxed">
                {assessmentQuestions[assessmentQuestionIdx].question[lang]}
              </p>
            </div>

            {/* Choices Grid */}
            <div className="grid grid-cols-1 gap-3">
              {assessmentQuestions[assessmentQuestionIdx].choices[lang].map((choiceText, index) => {
                const isSelected = assessmentSelectedChoice === index;
                return (
                  <button
                    key={index}
                    onClick={() => {
                      sound.playClick();
                      setAssessmentSelectedChoice(index);
                    }}
                    className={`p-4 border text-left text-xs font-sans font-medium rounded-none transition-all cursor-pointer flex items-center justify-between group ${
                      isSelected
                        ? 'bg-[#14161A] border-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.1)]'
                        : 'bg-[#0a0b0e] border-[#2D3139]/80 text-slate-300 hover:border-slate-600 hover:text-white'
                    }`}
                  >
                    <span>{choiceText}</span>
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ml-3 ${
                      isSelected ? 'border-emerald-500 bg-emerald-950/40 text-emerald-400' : 'border-slate-700'
                    }`}>
                      {isSelected && <span className="text-[10px] font-black">✓</span>}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Actions Footer */}
            <div className="flex justify-between items-center border-t border-slate-800 pt-5">
              <button
                onClick={() => {
                  sound.playClick();
                  setAssessmentTestMode(null);
                  setAssessmentQuestionIdx(0);
                  setAssessmentSelectedChoice(null);
                  setAssessmentAnswers([]);
                }}
                className="px-4 py-2 bg-transparent hover:bg-slate-900 border border-slate-700 hover:border-slate-500 text-slate-400 hover:text-white font-mono text-xs uppercase tracking-widest cursor-pointer"
              >
                {lang === 'th' ? 'ยกเลิกการสอบ' : 'QUIT TEST'}
              </button>

              <button
                disabled={assessmentSelectedChoice === null}
                onClick={() => {
                  sound.playSuccess();
                  const updatedAnswers = [...assessmentAnswers, assessmentSelectedChoice!];
                  setAssessmentAnswers(updatedAnswers);

                  if (assessmentQuestionIdx < 4) {
                    setAssessmentQuestionIdx(assessmentQuestionIdx + 1);
                    setAssessmentSelectedChoice(null);
                  } else {
                    // Test complete! Calculate score
                    let score = 0;
                    updatedAnswers.forEach((ans, idx) => {
                      if (ans === assessmentQuestions[idx].correctAnswer) {
                        score += 1;
                      }
                    });

                    // Save score
                    if (onUpdateAssessment) {
                      if (assessmentTestMode === 'pre') {
                        onUpdateAssessment({ preTestScore: score });
                      } else {
                        onUpdateAssessment({ postTestScore: score });
                      }
                    }

                    // Reset test states and go to dashboard
                    setAssessmentTestMode(null);
                    setAssessmentQuestionIdx(0);
                    setAssessmentSelectedChoice(null);
                    setAssessmentAnswers([]);
                  }
                }}
                className={`px-5 py-2.5 font-mono text-xs uppercase tracking-widest font-black rounded-none cursor-pointer border ${
                  assessmentSelectedChoice === null
                    ? 'bg-[#1e2025]/50 text-slate-600 border-slate-800/80 cursor-not-allowed'
                    : assessmentTestMode === 'pre'
                      ? 'bg-[#00F0FF] text-[#0A0B0E] border-[#00F0FF] hover:bg-[#00D7E6]'
                      : 'bg-emerald-500 text-[#0A0B0E] border-emerald-500 hover:bg-emerald-400'
                }`}
              >
                {assessmentQuestionIdx === 4
                  ? (lang === 'th' ? 'ส่งคำตอบ' : 'SUBMIT TEST')
                  : (lang === 'th' ? 'ข้อถัดไป' : 'NEXT QUESTION')}
              </button>
            </div>
          </div>
        )}

        {activeSubTab === 'assessment' && assessmentTestMode === null && (
          <div className="space-y-6 animate-fadeIn">
            {/* DIAGNOSTIC INTEL HEADER */}
            <div className="bg-[#14161A] p-5 border border-[#2D3139] flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-[8px] font-mono text-emerald-400 uppercase tracking-widest font-bold block">QKD Diagnostic Console</span>
                <h3 className="font-extrabold text-lg text-white uppercase tracking-wider font-mono mt-1">
                  {lang === 'th' ? '📊 ระบบประเมินผลการเรียนรู้นักศึกษา' : '📊 Learning Performance Assessment'}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed font-sans mt-1">
                  {lang === 'th' 
                    ? 'วิเคราะห์และเปรียบเทียบความก้าวหน้าก่อนเรียนและหลังเรียนด้วยระบบประเมินผลอัจฉริยะ' 
                    : 'Compare and measure your knowledge progression before and after the BB84 academy modules.'}
                </p>
              </div>
              <span className="shrink-0 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-mono text-[9px] px-3 py-1 uppercase tracking-widest font-black self-start md:self-auto">
                {lang === 'th' ? 'ปลอดภัยและบันทึกสด' : 'PERSISTED SYNC ACTIVE'}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* LEFT CARD: REPORT OR PRE-TEST ACTION */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* CASE 1: Pre-Test is not taken yet */}
                {assessment.preTestScore === null ? (
                  <div className="bg-[#14161A] border border-[#2D3139] p-6 text-center space-y-5 relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-500 to-[#00F0FF] opacity-60" />
                    
                    <div className="w-16 h-16 rounded-full bg-cyan-950/30 border border-[#00F0FF]/30 flex items-center justify-center text-3xl mx-auto">
                      🎓
                    </div>
                    
                    <div className="space-y-2">
                      <h4 className="font-extrabold text-sm text-white uppercase tracking-wider font-mono">
                        {lang === 'th' ? 'ขั้นตอนที่ 1: เริ่มการทดสอบก่อนเรียน (Pre-Test)' : 'Step 1: Complete the Diagnostic Pre-Test'}
                      </h4>
                      <p className="text-xs text-slate-300 leading-relaxed font-sans max-w-md mx-auto">
                        {lang === 'th'
                          ? 'แบบทดสอบสั้นจำนวน 5 ข้อ เพื่อวัดความรู้พื้นฐานและสร้างเกณฑ์เปรียบเทียบก่อนเข้าสู่โมดูลการเรียนรู้และระบบจำลอง'
                          : 'Establish your diagnostic baseline prior to starting the academy modules and interactive physical simulator.'}
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        sound.playClick();
                        setAssessmentTestMode('pre');
                        setAssessmentQuestionIdx(0);
                        setAssessmentSelectedChoice(null);
                        setAssessmentAnswers([]);
                      }}
                      className="px-6 py-3 bg-[#00F0FF] hover:bg-[#00D7E6] text-[#0A0B0E] font-mono text-xs font-black uppercase tracking-widest shadow-[0_0_15px_rgba(0,240,255,0.25)] transition-all cursor-pointer border border-[#00F0FF]"
                    >
                      {lang === 'th' ? 'เริ่มทดสอบก่อนเรียน ➔' : 'START PRE-TEST ➔'}
                    </button>
                  </div>
                ) : (
                  /* CASE 2 & 3: Pre-Test complete! Display Results Card */
                  <div className="bg-[#14161A] border border-[#2D3139] p-6 space-y-6 relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500 to-teal-500 opacity-60" />
                    
                    <h4 className="font-extrabold text-xs text-white uppercase tracking-widest font-mono flex items-center gap-2 border-b border-[#2D3139] pb-3">
                      <span className="text-emerald-400">📊</span>
                      <span>{lang === 'th' ? 'รายงานผลสัมฤทธิ์การเรียนรู้' : 'LEARNING IMPROVEMENT REPORT'}</span>
                    </h4>

                    {/* SCORE HIGHLIGHT GRIDS */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {/* PRE SCORE */}
                      <div className="bg-[#0A0B0E] p-4 border border-[#2D3139]/50">
                        <span className="text-[8px] font-mono text-slate-400 uppercase tracking-widest block font-bold">PRE-TEST SCORE</span>
                        <div className="flex items-baseline gap-1.5 mt-2">
                          <span className="text-3xl font-black font-mono text-cyan-400">{assessment.preTestScore}</span>
                          <span className="text-[10px] text-slate-500 font-mono">/ 5</span>
                        </div>
                        <span className="text-[8.5px] font-mono text-slate-500 block mt-1">
                          ({(assessment.preTestScore / 5) * 100}%)
                        </span>
                      </div>

                      {/* POST SCORE */}
                      <div className="bg-[#0A0B0E] p-4 border border-[#2D3139]/50">
                        <span className="text-[8px] font-mono text-slate-400 uppercase tracking-widest block font-bold">POST-TEST SCORE</span>
                        {assessment.postTestScore !== null ? (
                          <>
                            <div className="flex items-baseline gap-1.5 mt-2">
                              <span className="text-3xl font-black font-mono text-emerald-400">{assessment.postTestScore}</span>
                              <span className="text-[10px] text-slate-500 font-mono">/ 5</span>
                            </div>
                            <span className="text-[8.5px] font-mono text-slate-500 block mt-1">
                              ({(assessment.postTestScore / 5) * 100}%)
                            </span>
                          </>
                        ) : (
                          <div className="text-[10px] font-mono text-slate-500 mt-4 italic uppercase">
                            {lang === 'th' ? 'รอทดสอบหลังเรียน' : 'LOCKED - COMPLETE MODS'}
                          </div>
                        )}
                      </div>

                      {/* IMPROVEMENT */}
                      <div className="bg-[#0A0B0E] p-4 border border-[#2D3139]/50 col-span-2 md:col-span-1">
                        <span className="text-[8px] font-mono text-slate-400 uppercase tracking-widest block font-bold">IMPROVEMENT (%)</span>
                        {assessment.postTestScore !== null ? (
                          (() => {
                            const diff = assessment.postTestScore - assessment.preTestScore;
                            const diffPercent = Math.round((diff / 5) * 100);
                            const sign = diffPercent >= 0 ? '+' : '';
                            return (
                              <>
                                <div className="flex items-baseline gap-1 mt-2">
                                  <span className={`text-3xl font-black font-mono ${diffPercent >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                                    {sign}{diffPercent}%
                                  </span>
                                </div>
                                <span className="text-[8.5px] font-mono text-slate-500 block mt-1">
                                  {lang === 'th' ? 'ความเข้าใจเพิ่มขึ้น' : 'relative conceptual gain'}
                                </span>
                              </>
                            );
                          })()
                        ) : (
                          <div className="text-[10px] font-mono text-slate-500 mt-4 italic uppercase">
                            {lang === 'th' ? 'รอคำนวณผลสัมฤทธิ์' : 'AWAITING POST-TEST'}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* LEARNING PROGRESS BAR & METRIC */}
                    {assessment.postTestScore !== null && (
                      <div className="bg-[#0A0B0E] p-4 border border-emerald-500/20 space-y-3">
                        <div className="flex justify-between items-center font-mono text-[9px]">
                          <span className="text-slate-400 uppercase">{lang === 'th' ? 'ระดับผลสัมฤทธิ์เชิงวิชาการ' : 'ACADEMIC COMPETENCY LEVEL'}:</span>
                          <span className="text-emerald-400 font-extrabold uppercase">
                            {assessment.postTestScore === 5
                              ? (lang === 'th' ? '🏆 ผู้เชี่ยวชาญ QKD ระดับสูง (Expert QKD Specialist)' : '🏆 Expert QKD Specialist')
                              : assessment.postTestScore === 4
                                ? (lang === 'th' ? '⚡ ผู้ควบคุมเทคโนโลยีควอนตัม (Quantum Operator)' : '⚡ Quantum Operator')
                                : assessment.postTestScore >= 3
                                  ? (lang === 'th' ? '✓ ผู้ผ่านเกณฑ์พื้นฐาน (Competent Learner)' : '✓ Competent Learner')
                                  : (lang === 'th' ? '⚠ แนะนำให้ทบทวนเนื้อหาเพิ่มเติม (Review Recommended)' : 'Review Recommended')}
                          </span>
                        </div>

                        {/* VISUAL CHART COMPARING BEFORE & AFTER */}
                        <div className="space-y-4 pt-2 border-t border-slate-800/80">
                          <span className="text-[8px] font-mono text-slate-400 uppercase tracking-widest block font-bold">
                            📊 {lang === 'th' ? 'แผนภูมิวิเคราะห์ความก้าวหน้า (Performance Delta)' : 'PERFORMANCE DIAGNOSTIC CHART'}
                          </span>
                          
                          {/* PRE-TEST BAR */}
                          <div className="space-y-1">
                            <div className="flex justify-between text-[9px] font-mono">
                              <span className="text-cyan-400">Pre-Test Diagnostic</span>
                              <span className="text-slate-400">{(assessment.preTestScore / 5) * 100}%</span>
                            </div>
                            <div className="w-full h-3 bg-slate-900 border border-slate-800 rounded-none overflow-hidden flex">
                              <div 
                                className="h-full bg-cyan-500/80 shadow-[0_0_10px_rgba(6,182,212,0.3)] transition-all duration-1000"
                                style={{ width: `${(assessment.preTestScore / 5) * 100}%` }}
                              />
                            </div>
                          </div>

                          {/* POST-TEST BAR */}
                          <div className="space-y-1">
                            <div className="flex justify-between text-[9px] font-mono">
                              <span className="text-emerald-400">Post-Test Assessment</span>
                              <span className="text-slate-400">{(assessment.postTestScore / 5) * 100}%</span>
                            </div>
                            <div className="w-full h-3 bg-slate-900 border border-slate-800 rounded-none overflow-hidden flex">
                              <div 
                                className="h-full bg-emerald-500/80 shadow-[0_0_10px_rgba(16,185,129,0.3)] transition-all duration-1000"
                                style={{ width: `${(assessment.postTestScore / 5) * 100}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* RETAKE / RESET OPTIONS */}
                    <div className="flex justify-end gap-3 text-[10px] font-mono pt-2">
                      <button
                        onClick={() => {
                          if (window.confirm(lang === 'th' ? 'คุณต้องการรีเซ็ตผลคะแนนและเริ่มทำแบบทดสอบใหม่ใช่หรือไม่?' : 'Are you sure you want to reset and retake the assessment?')) {
                            sound.playClick();
                            if (onUpdateAssessment) {
                              onUpdateAssessment({ preTestScore: null, postTestScore: null });
                            }
                          }
                        }}
                        className="text-slate-500 hover:text-red-400 transition-all cursor-pointer underline bg-transparent border-none"
                      >
                        [ {lang === 'th' ? 'ล้างผลเพื่อประเมินใหม่' : 'Reset Assessment scores'} ]
                      </button>
                    </div>

                  </div>
                )}

              </div>

              {/* RIGHT CARD: POST-TEST PREREQUISITES & START */}
              <div className="lg:col-span-5">
                {assessment.preTestScore !== null && (
                  <div className="bg-[#14161A] border border-[#2D3139] p-5 space-y-5">
                    <span className="text-[8px] font-mono text-[#FF00E5] uppercase tracking-widest font-black block">Step 2: Practical Milestones</span>
                    <h4 className="font-extrabold text-sm text-white uppercase tracking-wider font-mono">
                      {lang === 'th' ? '🔒 ปลดล็อคแบบทดสอบหลังเรียน (Post-Test)' : '🔒 Unlock Post-Test Assessment'}
                    </h4>

                    <p className="text-[11px] text-slate-400 leading-normal font-sans">
                      {lang === 'th'
                        ? 'เพื่อประเมินพัฒนาการอย่างเที่ยงตรง คุณจำเป็นต้องศึกษาผ่านระบบจำลองเชิงปฏิบัติการและโมดูลการเรียนรู้หลักให้ครบถ้วนตามเกณฑ์ดังนี้:'
                        : 'To unlock your Post-Test and calculate improvement metrics, complete these core practical milestones across the platform:'}
                    </p>

                    {/* CHECKLIST */}
                    {(() => {
                      // Prerequisites logic
                      const preTestCompleted = assessment.preTestScore !== null;
                      const simCompleted = profile.stats.photonsSent >= 5;
                      const decoderCompleted = profile.stats.keysGenerated >= 1;
                      const learningCompleted = calcLearningProgress() >= 40;
                      const quizCompleted = profile.stats.quizAccuracy > 0;

                      const allPrereqsMet = preTestCompleted && simCompleted && decoderCompleted && learningCompleted && quizCompleted;

                      const checklist = [
                        { label: lang === 'th' ? 'แบบทดสอบวัดผลก่อนเรียน (Pre-Test)' : 'Pre-Test Diagnostic completed', status: preTestCompleted, value: '100%' },
                        { label: lang === 'th' ? 'ยิงโฟตอนจำลอง BB84 (อย่างน้อย 5 บิต)' : 'BB84 Simulator (Min 5 photons sent)', status: simCompleted, value: `${profile.stats.photonsSent}/5 bits` },
                        { label: lang === 'th' ? 'คัดกรองกุญแจลับด้วย Message Decoder' : 'Message Decoder used (Min 1 key)', status: decoderCompleted, value: `${profile.stats.keysGenerated}/1 key` },
                        { label: lang === 'th' ? 'เข้าเรียนโมดูลวิชาการ (Learning Modules)' : 'Learning Modules progress (Min 40%)', status: learningCompleted, value: `${calcLearningProgress()}%` },
                        { label: lang === 'th' ? 'ผ่านควิสทักษะย่อย (Conceptual Quiz)' : 'Passed Skill Quiz (Accuracy > 0%)', status: quizCompleted, value: `${profile.stats.quizAccuracy}%` }
                      ];

                      return (
                        <div className="space-y-3">
                          <div className="border border-slate-800 bg-[#0A0B0E] p-3 divide-y divide-slate-800/60">
                            {checklist.map((item, idx) => (
                              <div key={idx} className="flex justify-between items-center py-2 text-[10px] font-mono">
                                <span className="flex items-center gap-2 text-slate-300">
                                  <span>{item.status ? '✓' : '✗'}</span>
                                  <span className={item.status ? 'text-slate-300 line-through' : 'text-slate-400'}>
                                    {item.label}
                                  </span>
                                </span>
                                <span className={item.status ? 'text-emerald-400 font-bold' : 'text-yellow-500 font-bold'}>
                                  {item.value}
                                </span>
                              </div>
                            ))}
                          </div>

                          {assessment.postTestScore === null ? (
                            allPrereqsMet ? (
                              <button
                                onClick={() => {
                                  sound.playClick();
                                  setAssessmentTestMode('post');
                                  setAssessmentQuestionIdx(0);
                                  setAssessmentSelectedChoice(null);
                                  setAssessmentAnswers([]);
                                }}
                                className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-black font-mono text-xs font-black uppercase tracking-widest shadow-[0_0_15px_rgba(16,185,129,0.25)] transition-all cursor-pointer border border-emerald-500 rounded-none"
                              >
                                {lang === 'th' ? 'เริ่มทดสอบหลังเรียน ➔' : 'START POST-TEST ➔'}
                              </button>
                            ) : (
                              <div className="bg-[#0A0B0E] border border-red-500/10 p-3 text-center rounded-none">
                                <p className="text-[10.5px] font-mono text-yellow-500 uppercase tracking-wider font-extrabold flex items-center justify-center gap-1.5 animate-pulse">
                                  <span>🔒 POST-TEST LOCKED</span>
                                </p>
                                <p className="text-[9.5px] font-sans text-slate-500 mt-1">
                                  {lang === 'th'
                                    ? 'กรุณาผ่านเกณฑ์และศึกษาโมดูลทางปฏิบัติให้ครบถ้วนเพื่อเปิดระบบสอบวัดผล'
                                    : 'Please complete all other modules above to satisfy the academic diagnostic.'}
                                </p>
                              </div>
                            )
                          ) : (
                            <div className="bg-emerald-950/20 border border-emerald-500/20 p-3.5 text-center">
                              <p className="text-[10.5px] font-mono text-emerald-400 font-bold uppercase tracking-wider">
                                ✓ ASSESSMENT COMPLETED
                              </p>
                              <p className="text-[9.5px] font-sans text-slate-400 mt-1 leading-normal">
                                {lang === 'th'
                                  ? 'รายงานวิเคราะห์และผลสัมฤทธิ์ได้รับการตรวจสอบความถูกต้องและประทับตราแล้ว'
                                  : 'Academic pre-test and post-test results synced and saved securely to Server.'}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })()}

                  </div>
                )}
              </div>

            </div>
          </div>
        )}

      </div>

      {/* ============================================================================== */}
      {/* ACADEMIC REFERENCES & EDUCATIONAL FOUNDATION SECTION */}
      {/* ============================================================================== */}
      <section className="relative max-w-7xl mx-auto w-full px-4 md:px-6 mb-12 mt-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* LEFT PANEL: ACADEMIC REFERENCES (7 columns) */}
          <div className="lg:col-span-7 bg-[#14161A] border border-[#2D3139] p-6 shadow-xl relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500 to-teal-500 opacity-60" />
            
            <div>
              <div className="flex justify-between items-center mb-5 pb-3 border-b border-[#2D3139]/80">
                <h3 className="font-mono text-xs font-black text-white tracking-widest uppercase flex items-center gap-2">
                  <span className="text-emerald-400">📚</span>
                  <span>{lang === 'th' ? 'เอกสารอ้างอิงทางวิชาการ' : 'ACADEMIC REFERENCES'}</span>
                </h3>
                <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest">
                  {allReferences.length} {lang === 'th' ? 'รายการ' : 'Sources'}
                </span>
              </div>

              {/* Render References List */}
              <div className="space-y-4">
                {(showAllReferences ? allReferences : allReferences.slice(0, 4)).map((ref) => {
                  return (
                    <div key={ref.id} className="flex gap-3 items-start p-2.5 bg-[#0A0B0E]/60 border border-[#2D3139]/40 hover:border-emerald-500/20 transition-all rounded-none group">
                      {/* Icon Badge */}
                      <div className="shrink-0 p-1.5 bg-slate-900 border border-slate-800 text-emerald-400 group-hover:border-emerald-500/30 group-hover:text-emerald-300 transition-colors">
                        {ref.type === 'book' && <BookOpen className="w-3.5 h-3.5" />}
                        {ref.type === 'paper' && <FileText className="w-3.5 h-3.5" />}
                        {ref.type === 'portal' && <GraduationCap className="w-3.5 h-3.5" />}
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] text-emerald-400 font-extrabold">[{ref.id}]</span>
                          <span className="font-mono text-[8px] text-slate-500 uppercase tracking-wider bg-slate-900 px-1.5 py-0.5 border border-slate-800">
                            {ref.type === 'book' ? (lang === 'th' ? 'หนังสือ' : 'BOOK') : ref.type === 'paper' ? (lang === 'th' ? 'งานวิจัย' : 'PAPER') : (lang === 'th' ? 'พอร์ทัล' : 'PORTAL')}
                          </span>
                        </div>
                        <p className="text-slate-300 font-sans text-xs leading-relaxed">
                          {ref.text[lang] || ref.text.en}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Toggle Expand Button */}
            <div className="mt-5 pt-4 border-t border-slate-800/80 flex justify-between items-center flex-wrap gap-4">
              <button
                onClick={() => {
                  sound.playClick();
                  setShowAllReferences(!showAllReferences);
                }}
                className="px-4 py-2 bg-[#1E2127] hover:bg-[#2A2E38] border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white font-mono text-[10px] uppercase tracking-widest cursor-pointer transition-all flex items-center gap-2"
              >
                <span>{showAllReferences ? '[-] ' + (lang === 'th' ? 'แสดงน้อยลง' : 'SHOW LESS') : '[+] ' + (lang === 'th' ? 'แสดงทั้งหมด' : 'SHOW ALL REFERENCES')}</span>
              </button>

              <span className="text-[10px] font-mono text-slate-500 italic">
                * {lang === 'th' ? 'อ้างอิงตามมาตรฐานสากล' : 'Compiled according to IEEE / APA standard'}
              </span>
            </div>
          </div>

          {/* RIGHT PANEL: EDUCATIONAL FOUNDATION (5 columns) */}
          <div className="lg:col-span-5 bg-[#14161A] border border-[#2D3139] p-6 shadow-xl relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-purple-500 to-pink-500 opacity-60" />
            
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#2D3139]/80">
                <h3 className="font-mono text-xs font-black text-white tracking-widest uppercase flex items-center gap-2">
                  <span className="text-purple-400">📖</span>
                  <span>{lang === 'th' ? 'รากฐานทางการศึกษา' : 'EDUCATIONAL FOUNDATION'}</span>
                </h3>
                <Award className="w-4 h-4 text-purple-400 shrink-0" />
              </div>

              {/* Explanatory Quote block */}
              <div className="bg-[#0A0B0E]/80 border-l-2 border-l-purple-500 border border-[#2D3139]/50 p-4 space-y-3">
                <p className="text-slate-300 font-sans text-xs leading-relaxed">
                  {lang === 'th' 
                    ? 'Quantum Quest ได้รับการออกแบบขึ้นโดยอ้างอิงจากงานวิจัยด้านการสื่อสารควอนตัมและการเรียนรู้เชิงโต้ตอบ (Interactive Learning) ผลการศึกษาหลายชิ้นแสดงให้เห็นว่า สื่อจำลองสถานการณ์จำลองเชิงโต้ตอบที่ผู้เรียนสามารถควบคุมตัวแปรและสังเกตผลลัพธ์ได้ด้วยตนเอง ช่วยพัฒนาความเข้าใจในเชิงมโนทัศน์ ความมุ่งมั่นตั้งใจ และประสิทธิผลการเรียนรู้ได้ดีกว่าวิธีการเรียนรู้แบบรับฝ่ายเดียว (Passive Learning) เช่น การดูภาพนิ่งหรือวิดีโอเพียงอย่างเดียว'
                    : 'Quantum Quest is designed based on research in Quantum Communication and Interactive Learning. Studies have shown that interactive simulations, where learners can actively control variables and observe outcomes, improve conceptual understanding, engagement, and learning effectiveness compared to passive learning methods such as static images or video-only instruction.'
                  }
                </p>

                <p className="text-slate-300 font-sans text-xs leading-relaxed pt-2 border-t border-slate-800/40">
                  {lang === 'th'
                    ? 'ด้วยเหตุนี้ Quantum Quest จึงเปิดโอกาสให้ผู้เรียนสามารถเลือกค่าบิต กำหนดเบสการวัด ส่งสัญญาณโฟตอน วิเคราะห์สถานการณ์ที่มีผู้ดักฟัง และสังเกตกระบวนการสร้างกุญแจลับได้แบบเรียลไทม์ แนวทางเชิงโต้ตอบนี้จะช่วยให้นักศึกษาสามารถสร้างความเข้าใจที่ลึกซึ้งยิ่งขึ้นเกี่ยวกับโปรโตคอลการแจกจ่ายกุญแจควอนตัม BB84 และหลักการพื้นฐานของการสื่อสารควอนตัม'
                    : 'For this reason, Quantum Quest allows learners to select bits, choose measurement bases, transmit photons, analyze eavesdropping scenarios, and observe secret key generation in real time. This interactive approach helps students develop a deeper understanding of the BB84 Quantum Key Distribution protocol and quantum communication concepts.'
                  }
                </p>
              </div>
            </div>

            {/* Bottom Citation Notice */}
            <div className="mt-5 pt-4 border-t border-slate-800/80 text-[10.5px] font-medium text-slate-500 italic text-center md:text-left">
              "
              {lang === 'th' 
                ? 'แพลตฟอร์มนี้มุ่งยกระดับการเรียนรู้ฟิสิกส์เชิงปฏิบัติการและวิทยาการรหัสลับสำหรับนักเรียน ครูผู้สอน และคณะกรรมการวิทยาศาสตร์'
                : 'This platform serves to enhance physical learning & cryptography sciences for students, educators, and science judges.'
              }
              "
            </div>
          </div>

        </div>
      </section>

      {/* ============================================================================== */}
      {/* 5-MINUTE BEGINNER TUTORIAL OVERLAY MODAL */}
      {/* ============================================================================== */}
      <AnimatePresence>
        {isTutorialOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-lg bg-[#14161A] border border-[#00F0FF] p-6 shadow-[0_0_35px_rgba(0,240,255,0.25)] text-left"
            >
              <button
                onClick={() => setIsTutorialOpen(false)}
                className="absolute top-3 right-3 text-slate-400 hover:text-white font-mono text-[9px] cursor-pointer"
              >
                [X] CLOSE
              </button>

              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-none bg-slate-900 border border-cyan-400/30 flex items-center justify-center text-lg">💡</span>
                  <div>
                    <span className="text-[7.5px] font-mono text-[#00F0FF] tracking-widest block uppercase">BB84 INTEL DECK</span>
                    <h3 className="font-extrabold text-sm text-white uppercase tracking-wider">{lang === 'th' ? 'ภาพรวมโปรโตคอล BB84 ใน 5 นาที' : 'BB84 Core Concept Overview'}</h3>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed font-sans font-medium">
                  {lang === 'th'
                    ? 'โปรโตคอลนี้เป็นระบบแลกเปลี่ยนกุญแจลับเชิงฟิสิกส์ โดยผู้ส่งทอนอนุภาคแสงให้สว่างน้อยที่สุดเหลือเพียง โฟตอนเดี่ยวทีละ 1 ดวงเท่านั้น แฮกเกอร์สายลับจึงส่องก็อปปี้ไม่ได้โดยไม่รบกวนเฟสแสงให้เราจับกุมจับสายลับได้!'
                    : 'Quantum Key Distribution share symmetric OTP secret keys via absolute physics attributes. Transmitting single light photons disables cloning. Eve forcing measurement will disturb state outcomes and alert operators instantly.'}
                </p>

                <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-none text-left space-y-1 font-mono text-[9px] text-[#00F0FF]">
                  <div>📡 TRANSMISSION PROTOCOL: BB84 SECURE CHANNELS</div>
                  <div>📏 RECIPROCAL BASES: RECTILINEAR (+) / DIAGONAL (X)</div>
                  <div>🔒 OPTICAL DECAY SECURITY PREVAILS AGAINST EVE SPIES</div>
                </div>
              </div>

              <div className="flex justify-end pt-4 border-t border-slate-800 mt-6">
                <button
                  onClick={() => setIsTutorialOpen(false)}
                  className="px-4 py-2 bg-[#00F0FF] hover:bg-[#00D7E6] text-black font-mono text-xs uppercase tracking-widest font-black rounded-none cursor-pointer"
                >
                  🎉 {lang === 'th' ? 'เข้าใจกระจ่างแล้ว!' : 'GOT IT!'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ============================================================================== */}
      {/* UPGRADED FLOATING INTERACTIVE QUANTUM ASSISTANT QA */}
      {/* ============================================================================== */}
      <div className="fixed bottom-4 right-4 z-40 max-w-sm w-[345px] md:w-[380px]">
        <AnimatePresence>
          {isAssistantOpen ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              className="bg-[#14161A]/95 backdrop-blur-md border border-[#00F0FF]/50 p-4 shadow-[0_12px_44px_rgba(0,0,0,0.8)] flex gap-3.5 relative rounded-none text-left"
            >
              <div className="absolute top-0 bottom-0 left-0 w-[3px] bg-[#00F0FF]" />

              <button
                onClick={() => { sound.playClick(); setIsAssistantOpen(false); }}
                className="absolute top-2 right-2.5 text-[9.5px] font-mono text-slate-500 hover:text-white cursor-pointer select-none bg-transparent border-none"
              >
                [X]
              </button>

              <div className="w-10 h-10 rounded-sm bg-[#0A0B0E] border border-[#00F0FF]/30 flex items-center justify-center shrink-0">
                <span className="text-xl">🤖</span>
              </div>

              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-1.5 justify-start">
                  <span className="text-[10px] font-mono font-black text-[#00F0FF] uppercase tracking-wider">
                    {lang === 'th' ? 'ผู้ช่วยควอนตัมอัจฉริยะ' : 'QUANTUM TUTORIAL bot'}
                  </span>
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                </div>

                {assistantReply ? (
                  <div className="space-y-2">
                    <p className="text-[11.5px] text-slate-100 leading-relaxed font-sans font-medium bg-[#0A0B0E] p-2.5 border border-slate-800">
                      {assistantReply}
                    </p>
                    <button
                      onClick={() => setAssistantReply(null)}
                      className="text-[9px] text-[#FF00E5] font-mono uppercase tracking-wider font-bold underline bg-transparent border-none cursor-pointer"
                    >
                      ↫ {lang === 'th' ? 'กลับไปถามคำถามหลัก' : 'Ask another question'}
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <p className="text-[11px] text-slate-300 leading-normal">
                      {lang === 'th' ? 'สวัสดีนักคิดโสภณ! เลือกหัวข้อวิชาการฟิสิกส์ควอนตัมยอดฮิตด้านล่าง คลังผู้ช่วยจะสรุปกฎคณิตศาสตร์ให้อ่านในทันดี:' : 'Hello future secure code designer! Pick any baseline quantum physics concept below to view a simplified educational reply:'}
                    </p>

                    <div className="grid grid-cols-2 gap-1.5 pt-1.5">
                      {assistantQA.map((qaItem, index) => (
                        <button
                          key={index}
                          onClick={() => {
                            sound.playClick();
                            setAssistantReply(lang === 'th' ? qaItem.a.th : qaItem.a.en);
                          }}
                          className="p-1 px-1.5 bg-[#0A0B0E] border border-[#2D3139] hover:border-[#00F0FF] text-[9.5px] font-mono text-left text-slate-300 hover:text-white rounded-none cursor-pointer truncate transition-all text-ellipsis"
                        >
                          ✦ {lang === 'th' ? qaItem.q.th : qaItem.q.en}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.button
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              onClick={() => { sound.playClick(); setIsAssistantOpen(true); }}
              className="bg-[#0A0B0E] border border-[#00F0FF] p-3 shadow-[0_0_15px_rgba(0,240,255,0.45)] hover:bg-[#14161A]/80 text-white flex items-center gap-2 rounded-none font-mono text-xs uppercase tracking-wider font-extrabold cursor-pointer"
            >
              <span className="animate-pulse">🤖</span>
              <span>ASK QUANTUM TUTOR</span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
