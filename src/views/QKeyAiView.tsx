import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  Send,
  BookOpen,
  Cpu,
  FileSearch,
  FileText,
  Globe2,
  Paperclip,
  X,
  Copy,
  Check,
  RotateCcw,
  ExternalLink,
  ChevronRight,
  Info,
  Shield,
  Layers,
  ArrowRight,
  CheckCircle2,
  Atom,
  HelpCircle,
  AlertTriangle,
  UploadCloud,
  FileCheck
} from 'lucide-react';
import { ChatMessage, NavigationPage } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { getAiActiveContext, setAiActiveContext } from '../services/aiContextStore';
import { getLiveSimulationState, LiveSimulationState } from '../services/simulationStateStore';
import { KnowledgeSource, QKEY_KNOWLEDGE_BASE } from '../services/ragKnowledgeBase';

interface QKeyAiViewProps {
  onNavigate: (page: NavigationPage) => void;
  initialMode?: 'tutor' | 'researcher' | 'paper_analyzer' | 'simulation_assistant' | 'explorer';
}

type AssistantMode = 'tutor' | 'researcher' | 'paper_analyzer' | 'simulation_assistant' | 'explorer';

export const QKeyAiView: React.FC<QKeyAiViewProps> = ({ onNavigate, initialMode }) => {
  const { t, language } = useLanguage();
  const isThai = language === 'th';

  const [activeContext, setActiveContextState] = useState(getAiActiveContext());
  const [currentMode, setCurrentMode] = useState<AssistantMode>(
    initialMode || activeContext.targetMode || 'tutor'
  );

  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<{ name: string; base64: string; mimeType: string } | null>(null);
  const [fileAnalysisMode, setFileAnalysisMode] = useState(false);
  const [activeRightTab, setActiveRightTab] = useState<'context' | 'sources' | 'invariants'>('context');
  const [latestRetrievedSources, setLatestRetrievedSources] = useState<KnowledgeSource[]>([]);
  const [liveSim, setLiveSim] = useState<LiveSimulationState>(getLiveSimulationState());

  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initial welcome message per mode
  const getInitialMessage = (mode: AssistantMode): string => {
    if (isThai) {
      switch (mode) {
        case 'tutor':
          return 'สวัสดีครับ ผมคือ Q-KEY AI ผู้ช่วยสอนฟิสิกส์ควอนตัมประจำหลักสูตร QKD มีข้อสงสัยเรื่องโพลาไรเซชัน, ฐานคอนจูเกต (+ / ×), หรือต้องการคำอธิบายเพิ่มเติมเกี่ยวกับบทเรียนและข้อสอบ สามารถสอบถามได้เลยครับ';
        case 'simulation_assistant':
          return 'ยินดีต้อนรับสู่โหมดวิเคราะห์ผลการจำลอง BB84 ผมเชื่อมต่อกับข้อมูลการส่งโฟตอนจริงจากห้องแล็บของคุณแล้ว สามารถสอบถามเกี่ยวกับค่า QBER, การร่อนกุญแจ, หรือพฤติกรรมการดักฟังของ Eve ได้ทันทีครับ';
        case 'researcher':
          return 'ยินดีต้อนรับสู่นักวิจัยอัจฉริยะ Q-KEY AI ผมพร้อมค้นหา สรุป และวิเคราะห์งานวิจัยที่มีการตรวจสอบทางวิชาการ (เช่น Bennett-Brassard 1984, Shor-Preskill 2000, Wootters-Zurek 1982) พร้อมลิงก์ DOI แท้จริงครับ';
        case 'paper_analyzer':
          return 'ยินดีต้อนรับสู่โหมดวิเคราะห์เอกสารงานวิจัย คุณสามารถอัปโหลดไฟล์ PDF งานวิจัยด้านควอนตัมเพื่อให้ผมช่วยสกัดบทคัดย่อ, วัตถุประสงค์, ระเบียบวิธี, ผลลัพธ์ และข้อจำกัดได้อย่างเป็นระบบครับ';
        case 'explorer':
          return 'สำรวจการประยุกต์ใช้งาน QKD ในโลกจริง เช่น Tokyo QKD Network, SECOQC Vienna, ระบบดาวเทียม Micius หรือการนำไปใช้ในระบบใยแก้วนำแสงเชิงพาณิชย์ร่วมกับ DWDM ถามได้เลยครับ';
      }
    } else {
      switch (mode) {
        case 'tutor':
          return 'Welcome to Q-KEY AI Tutor. I specialize in breaking down quantum foundations, photon polarization, conjugate bases (+ and ×), and BB84 cryptography. How can I assist your studies today?';
        case 'simulation_assistant':
          return 'Connected to your active BB84 Quantum Communication Laboratory telemetry. I can analyze your measured QBER, explain basis mismatch discards, examine Eve interception dynamics, or verify the Shor-Preskill bound.';
        case 'researcher':
          return 'Q-KEY Research Assistant ready. Ask me to search, synthesize, and contrast peer-reviewed publications with exact DOIs and methodology breakdowns without synthetic citations.';
        case 'paper_analyzer':
          return 'Quantum Research Paper Analyzer initialized. Upload a PDF paper to extract Abstract, Objectives, Optical Setup, Experimental Results, Limitations, and Future Directions with section citations.';
        case 'explorer':
          return 'Welcome to Real-World Application Explorer. Ask me about the Tokyo QKD Network, European SECOQC, Micius satellite links, or commercial coexistence with 100G/400G telecom networks.';
      }
    }
  };

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      sender: 'assistant',
      timestamp: 'Online',
      mode: currentMode,
      content: getInitialMessage(currentMode),
      model: 'gemini-3.8-flash',
      isGrounded: true,
      scientificConfidence: 'verified',
    },
  ]);

  // Refresh live simulation state
  const handleRefreshSimulation = () => {
    const fresh = getLiveSimulationState();
    setLiveSim(fresh);
    setActiveContextState(getAiActiveContext());
  };

  // Scroll to bottom on message update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // When mode changes, add an intro greeting if last message was not from user
  const handleSelectMode = (newMode: AssistantMode) => {
    setCurrentMode(newMode);
    setAiActiveContext({ targetMode: newMode });
    if (newMode === 'paper_analyzer') {
      setFileAnalysisMode(true);
    }
  };

  // Preset suggested prompts based on current mode
  const suggestedPrompts: Record<AssistantMode, string[]> = isThai
    ? {
        tutor: [
          'ทำไมการวัดโฟตอนด้วยฐานที่ไม่ตรงกับฐานส่งจึงได้ผลลัพธ์แบบสุ่มสมบูรณ์ 50%?',
          'อธิบายเกณฑ์ความปลอดภัย QBER 11% ของ Shor-Preskill อย่างเข้าใจง่าย',
          'ทฤษฎีบทห้ามโคลน (No-Cloning) ป้องกันการดักฟังแบบพาสซีฟได้อย่างไร?',
        ],
        simulation_assistant: [
          'ทำไมการจำลองรอบนี้ถึงมีค่า QBER สูงกว่า 0% ทั้งที่ยังไม่ได้เปิด Eve?',
          'ช่วยตรวจสอบผลการจำลองล่าสุด: ปลอดภัยพอที่จะสกัดกุญแจ One-Time Pad หรือไม่?',
          'ทำไมการสกัดกั้นของ Eve ถึงทำให้เกิด QBER เฉลี่ย 25% พอดี?',
        ],
        researcher: [
          'สรุปจุดเปลี่ยนสำคัญของงานวิจัย Bennett & Brassard (1984) พร้อม DOI',
          'เปรียบเทียบวิธีการแก้ปัญหา Photon Number Splitting (PNS) ด้วย Decoy State',
          'ข้อสรุปสำคัญของการพิสูจน์ความปลอดภัยโดย Peter Shor และ John Preskill (2000)',
        ],
        paper_analyzer: [
          'กรุณาวิเคราะห์เอกสารงานวิจัยนี้โดยแบ่งเป็น 7 หัวข้อตามมาตรฐานวิทยาศาสตร์',
          'ช่วยตรวจสอบค่าพารามิเตอร์ของระบบตรวจจับโฟตอนเดี่ยว (SPAD/SNSPD) ในเอกสารนี้',
          'มีข้อจำกัดด้านความปลอดภัยหรือช่องโหว่อะไรบ้างที่ผู้วิจัยระบุไว้?',
        ],
        explorer: [
          'เครือข่าย Tokyo QKD Network ทำการเข้ารหัสวิดีโอคอลสดด้วย One-Time Pad อย่างไร?',
          'ทำไมระบบดาวเทียม Micius ถึงสามารถส่งกุญแจควอนตัมได้ไกลกว่าสายใยแก้วนำแสง?',
          'ทำไมระบบ QKD เชิงพาณิชย์ส่วนใหญ่จึงใช้ Decoy-State BB84 แทนโฟตอนเดี่ยวแท้?',
        ],
      }
    : {
        tutor: [
          'Why does measuring in the wrong conjugate basis produce 50% random collapse?',
          'Explain the Shor-Preskill 11% QBER security bound in intuitive terms.',
          'How does the No-Cloning Theorem prevent passive eavesdropping?',
        ],
        simulation_assistant: [
          'Analyze my live BB84 simulation telemetry: is the distilled key secure?',
          'Why does Eve introduce an expected 25% QBER in intercept-resend attacks?',
          'Why were roughly 50% of transmitted photons discarded during classical sifting?',
        ],
        researcher: [
          'Summarize Bennett & Brassard (1984) foundational paper with verified DOI.',
          'Explain how Decoy State QKD (Lo, Ma, Chen 2005) neutralizes PNS attacks.',
          'What was the key mathematical contribution of Shor & Preskill (2000)?',
        ],
        paper_analyzer: [
          'Analyze this research paper across the 7 structured academic sections.',
          'What single-photon detector technologies and dark count rates are reported?',
          'Extract the reported secret key rate (SKR) and transmission distance.',
        ],
        explorer: [
          'How did Tokyo QKD Network achieve real-time OTP video conferencing?',
          'Why can Micius satellite reach 1,200 km while optical fiber attenuates at ~100 km?',
          'Does every commercial QKD network deploy pure BB84?',
        ],
      };

  // Handle file selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      // Strip data url prefix (e.g. "data:application/pdf;base64,")
      const base64Clean = result.includes(',') ? result.split(',')[1] : result;
      setSelectedFile({
        name: file.name,
        base64: base64Clean,
        mimeType: file.type || 'application/pdf',
      });
      setFileAnalysisMode(true);
      setCurrentMode('paper_analyzer');
    };
    reader.readAsDataURL(file);
  };

  // Copy message text
  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Clear chat history
  const handleClearChat = () => {
    setMessages([
      {
        id: `clear-${Date.now()}`,
        sender: 'assistant',
        timestamp: 'Just now',
        mode: currentMode,
        content: getInitialMessage(currentMode),
        model: 'gemini-3.8-flash',
        isGrounded: true,
        scientificConfidence: 'verified',
      },
    ]);
  };

  // Dispatch message to server
  const handleSendMessage = async (textOverride?: string) => {
    const text = (textOverride || inputText).trim();
    if (!text && !selectedFile) return;

    const userMessageText = text || (selectedFile ? `Analyze paper: ${selectedFile.name}` : '');

    const userMessage: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      mode: currentMode,
      content: userMessageText,
      attachmentName: selectedFile?.name,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      const activeState = getLiveSimulationState();
      const currentContext = getAiActiveContext();

      let endpoint = '/api/ai/chat';
      let requestBody: any = {
        mode: currentMode,
        message: userMessageText,
        language,
        context: {
          currentPage: currentContext.currentPage,
          lessonId: currentContext.lesson?.id,
          lessonTitle: currentContext.lesson?.title,
          level: currentContext.lesson?.level,
          missionId: currentContext.mission?.id,
          simulationState: activeState,
        },
        history: messages.slice(-4).map((m) => ({
          sender: m.sender,
          content: m.content,
        })),
      };

      if (selectedFile && currentMode === 'paper_analyzer') {
        endpoint = '/api/ai/analyze-paper';
        requestBody = {
          filename: selectedFile.name,
          base64Data: selectedFile.base64,
          mimeType: selectedFile.mimeType,
          language,
          customQuery: text !== `Analyze paper: ${selectedFile.name}` ? text : undefined,
        };
      } else if (currentMode === 'simulation_assistant') {
        endpoint = '/api/ai/simulation-analysis';
        requestBody = {
          simulationState: activeState,
          query: text,
          language,
        };
      }

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        throw new Error(`Server returned HTTP ${response.status}`);
      }

      const data = await response.json();

      const assistantReply: ChatMessage = {
        id: `ast-${Date.now()}`,
        sender: 'assistant',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        mode: currentMode,
        content: data.reply || (isThai ? 'ได้รับคำตอบเรียบร้อยแล้ว' : 'Response received successfully.'),
        sources: data.sources || [],
        model: data.model || 'gemini-3.8-flash',
        isGrounded: data.isGrounded !== false,
        scientificConfidence: data.scientificConfidence || 'peer-reviewed',
      };

      if (data.sources && Array.isArray(data.sources)) {
        setLatestRetrievedSources(data.sources);
      }

      setMessages((prev) => [...prev, assistantReply]);

      // Clear file after analysis if uploaded
      if (selectedFile) {
        setSelectedFile(null);
      }
    } catch (err: any) {
      console.error('[Q-KEY AI View] Fetch Error:', err);
      // Fallback message
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: 'assistant',
        timestamp: 'Notice',
        mode: currentMode,
        content: isThai
          ? `เกิดข้อผิดพลาดในการเชื่อมต่อเซิร์ฟเวอร์ AI: ${err.message || 'โปรดลองใหม่อีกครั้ง'}`
          : `AI Service connection issue: ${err.message || 'Please retry in a moment.'}`,
        model: 'offline-fallback',
        scientificConfidence: 'educational',
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const modeDescriptions: Record<AssistantMode, { title: string; subtitle: string; icon: React.ReactNode; color: string; border: string }> = {
    tutor: {
      title: isThai ? 'ผู้ช่วยสอนควอนตัม (AI Tutor)' : 'Quantum AI Tutor',
      subtitle: isThai ? 'อธิบายบทเรียน ฟิสิกส์โพลาไรเซชัน และคำถามแบบทดสอบ' : 'Curriculum explanations, polarization physics & quiz review',
      icon: <BookOpen className="w-4 h-4 text-cyan-400" />,
      color: 'text-cyan-400',
      border: 'border-cyan-500/40',
    },
    simulation_assistant: {
      title: isThai ? 'นักวิเคราะห์ห้องแล็บ BB84' : 'BB84 Simulation Analyst',
      subtitle: isThai ? 'เชื่อมโยงข้อมูลจริง ค่า QBER และการตรวจจับ Eve' : 'Live telemetry audit, QBER evaluation & eavesdropping detection',
      icon: <Cpu className="w-4 h-4 text-emerald-400" />,
      color: 'text-emerald-400',
      border: 'border-emerald-500/40',
    },
    researcher: {
      title: isThai ? 'นักวิจัยงานวิชาการ (Researcher)' : 'Scientific Researcher',
      subtitle: isThai ? 'ค้นคว้า สรุป และอ้างอิงเอกสารวิจัยพร้อม DOI แท้จริง' : 'Search, synthesize & cite peer-reviewed papers with real DOIs',
      icon: <FileSearch className="w-4 h-4 text-purple-400" />,
      color: 'text-purple-400',
      border: 'border-purple-500/40',
    },
    paper_analyzer: {
      title: isThai ? 'ผู้วิเคราะห์เอกสาร PDF' : 'Research Paper Analyzer',
      subtitle: isThai ? 'สกัดบทคัดย่อ ระเบียบวิธี ผลลัพธ์ และข้อจำกัดจาก PDF' : 'Structured PDF extraction across objectives, optics & limitations',
      icon: <FileText className="w-4 h-4 text-sky-400" />,
      color: 'text-sky-400',
      border: 'border-sky-500/40',
    },
    explorer: {
      title: isThai ? 'ผู้เชี่ยวชาญการประยุกต์ใช้จริง' : 'Real-World Explorer',
      subtitle: isThai ? 'Tokyo QKD, SECOQC, ดาวเทียม Micius และเครือข่ายโทรคมนาคม' : 'Case studies on Tokyo QKD, SECOQC, Micius satellite & DWDM',
      icon: <Globe2 className="w-4 h-4 text-amber-400" />,
      color: 'text-amber-400',
      border: 'border-amber-500/40',
    },
  };

  return (
    <div className="py-6 space-y-6">
      
      {/* Page Title & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-cyan-500/20">
        <div>
          <div className="flex items-center gap-2 text-xs text-cyan-400 font-mono tracking-wider uppercase mb-1">
            <Atom className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '8s' }} />
            <span>Q-KEY AI Laboratory • Scientific Intelligence Engine</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
            <span>{isThai ? 'Q-KEY AI — ผู้ช่วยวิจัยและวิเคราะห์ควอนตัม' : 'Q-KEY AI — Quantum Intelligence Assistant'}</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/40 font-mono">
              v2.5 Hybrid
            </span>
          </h1>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            {isThai
              ? 'ระบบ AI อัจฉริยะที่เชื่อมโยงกับฐานความรู้ฟิสิกส์ควอนตัม งานวิจัยที่ผ่านการประเมิน และผลการจำลอง BB84 จริง'
              : 'Grounded in peer-reviewed quantum physics, foundational research papers, and live BB84 optical lab telemetry.'}
          </p>
        </div>

        {/* Global Fast Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigate('simulation')}
            className="px-3 py-1.5 rounded-lg bg-[#111A2E] hover:bg-slate-800 text-slate-300 border border-slate-700 text-xs font-mono flex items-center gap-1.5 transition-colors"
          >
            <Cpu className="w-3.5 h-3.5 text-emerald-400" />
            <span>{isThai ? 'เปิดห้องแล็บ BB84' : 'BB84 Lab'}</span>
          </button>
          <button
            onClick={() => onNavigate('learning-path')}
            className="px-3 py-1.5 rounded-lg bg-[#111A2E] hover:bg-slate-800 text-slate-300 border border-slate-700 text-xs font-mono flex items-center gap-1.5 transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
            <span>{isThai ? 'หลักสูตร' : 'Curriculum'}</span>
          </button>
        </div>
      </div>

      {/* Main 3-Column AI Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 h-[calc(100vh-230px)] min-h-[680px]">
        
        {/* ========================================================
            LEFT PANEL: 5 CAPABILITY MODES & SESSION SETTINGS (col 3)
            ======================================================== */}
        <div className="lg:col-span-3 flex flex-col gap-3 h-full overflow-hidden">
          
          {/* Mode Switcher Container */}
          <div className="flex-1 bg-[#0D1528] rounded-xl border border-slate-800 p-3.5 flex flex-col justify-between overflow-y-auto">
            <div className="space-y-2">
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 px-2 py-1 flex items-center justify-between">
                <span>{isThai ? 'โหมดความสามารถ (5 โหมด)' : 'Core AI Modes (5)'}</span>
                <Sparkles className="w-3 h-3 text-cyan-400" />
              </div>

              {(Object.keys(modeDescriptions) as AssistantMode[]).map((modeKey) => {
                const conf = modeDescriptions[modeKey];
                const isSelected = currentMode === modeKey;
                return (
                  <button
                    key={modeKey}
                    onClick={() => handleSelectMode(modeKey)}
                    className={`w-full text-left p-2.5 rounded-lg transition-all border flex items-start gap-2.5 ${
                      isSelected
                        ? `bg-slate-800/90 text-white ${conf.border} shadow-[0_0_15px_rgba(0,229,255,0.1)]`
                        : 'bg-[#111A2E]/60 text-slate-400 border-slate-800/80 hover:bg-[#111A2E] hover:text-slate-200'
                    }`}
                  >
                    <div className="p-1.5 rounded-md bg-[#0A0F1F] border border-slate-700 shrink-0 mt-0.5">
                      {conf.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className={`text-xs font-bold truncate ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                        {conf.title}
                      </div>
                      <div className="text-[10px] text-slate-400 line-clamp-2 mt-0.5 leading-snug">
                        {conf.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Quick Session Controls & Knowledge Status */}
            <div className="pt-3 border-t border-slate-800/80 space-y-2">
              <div className="p-2.5 rounded-lg bg-[#0A0F1F] border border-slate-800 text-[11px] space-y-1.5">
                <div className="flex items-center justify-between text-slate-400">
                  <span>{isThai ? 'โมเดลประมวลผล' : 'Active Model'}</span>
                  <span className="font-mono text-cyan-300 font-bold">Gemini 3.8 Flash</span>
                </div>
                <div className="flex items-center justify-between text-slate-400">
                  <span>{isThai ? 'คลังเอกสารอ้างอิง' : 'Verified Sources'}</span>
                  <span className="font-mono text-purple-300 font-bold">{QKEY_KNOWLEDGE_BASE.length} Papers & Cases</span>
                </div>
                <div className="flex items-center justify-between text-slate-400">
                  <span>{isThai ? 'ภาษาที่เลือก' : 'Target Language'}</span>
                  <span className="font-mono text-emerald-300 uppercase">{language}</span>
                </div>
              </div>

              <button
                onClick={handleClearChat}
                className="w-full py-2 px-3 rounded-lg bg-slate-800/60 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/60 text-xs font-mono flex items-center justify-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
                <span>{isThai ? 'ล้างประวัติการสนทนา' : 'Reset Conversation'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* ========================================================
            CENTER PANEL: QUANTUM CHAT INTERFACE & INPUT (col 6)
            ======================================================== */}
        <div className="lg:col-span-6 flex flex-col bg-[#0D1528] rounded-xl border border-slate-800 overflow-hidden shadow-2xl">
          
          {/* Active Mode Header */}
          <div className="px-4 py-3 bg-[#111A2E] border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-500/40 flex items-center justify-center">
                {modeDescriptions[currentMode].icon}
              </div>
              <div>
                <h2 className="text-sm font-bold text-white flex items-center gap-2">
                  <span>{modeDescriptions[currentMode].title}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30 font-mono">
                    Grounded RAG
                  </span>
                </h2>
                <p className="text-[11px] text-slate-400 line-clamp-1">
                  {modeDescriptions[currentMode].subtitle}
                </p>
              </div>
            </div>

            {/* Quick Upload Indicator */}
            {selectedFile && (
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-purple-950/70 border border-purple-500/40 text-[11px] text-purple-200">
                <FileCheck className="w-3.5 h-3.5 text-purple-300" />
                <span className="max-w-[120px] truncate">{selectedFile.name}</span>
                <button
                  onClick={() => setSelectedFile(null)}
                  className="p-0.5 hover:text-white text-purple-300"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs font-sans">
            {messages.map((msg) => {
              const isAssistant = msg.sender === 'assistant';
              return (
                <div
                  key={msg.id}
                  className={`flex gap-3 ${isAssistant ? 'justify-start' : 'justify-end'}`}
                >
                  {isAssistant && (
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-500/30 to-purple-600/30 border border-cyan-400/40 flex items-center justify-center shrink-0 mt-0.5 text-cyan-300">
                      <Sparkles className="w-3.5 h-3.5" />
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] rounded-xl p-3.5 space-y-2 border ${
                      isAssistant
                        ? 'bg-[#111A2E]/90 text-slate-200 border-slate-700/80 shadow-md'
                        : 'bg-gradient-to-r from-purple-900/80 to-cyan-900/80 text-white border-cyan-500/40 ml-4'
                    }`}
                  >
                    {/* Header info for assistant */}
                    {isAssistant && (
                      <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-slate-800 text-[10px] font-mono text-slate-400">
                        <div className="flex items-center gap-2">
                          <span className="text-cyan-400 font-bold">Q-KEY AI</span>
                          {msg.model && (
                            <span className="px-1.5 py-0.2 rounded bg-slate-800 text-slate-300 border border-slate-700">
                              {msg.model}
                            </span>
                          )}
                          {msg.scientificConfidence && (
                            <span className="px-1.5 py-0.2 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                              {msg.scientificConfidence}
                            </span>
                          )}
                        </div>
                        <button
                          onClick={() => handleCopy(msg.id, msg.content)}
                          className="hover:text-white flex items-center gap-1 transition-colors"
                          title="Copy text"
                        >
                          {copiedId === msg.id ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-400" />
                              <span className="text-emerald-400">Copied</span>
                            </>
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </button>
                      </div>
                    )}

                    {/* Attachment badge for user */}
                    {!isAssistant && msg.attachmentName && (
                      <div className="text-[10px] text-cyan-200 flex items-center gap-1 font-mono bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-500/30 w-fit">
                        <Paperclip className="w-3 h-3" />
                        <span>{msg.attachmentName}</span>
                      </div>
                    )}

                    {/* Message Body (Markdown formatted with linebreaks) */}
                    <div className="leading-relaxed whitespace-pre-wrap break-words text-slate-200 text-xs">
                      {msg.content}
                    </div>

                    {/* Citations block if grounded */}
                    {isAssistant && msg.sources && msg.sources.length > 0 && (
                      <div className="pt-2 border-t border-slate-800/80 mt-2 space-y-1">
                        <div className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider flex items-center gap-1">
                          <Shield className="w-3 h-3" />
                          <span>{isThai ? 'เอกสารอ้างอิงทางวิชาการที่ใช้:' : 'Verified Sources Cited:'}</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {msg.sources.map((s, idx) => (
                            <a
                              key={s.id || idx}
                              href={s.doi ? `https://doi.org/${s.doi}` : '#'}
                              target="_blank"
                              rel="noreferrer"
                              className="px-2 py-0.5 rounded bg-[#0A0F1F] hover:bg-slate-800 border border-cyan-500/30 text-[10px] text-cyan-300 hover:text-white flex items-center gap-1 transition-colors font-mono"
                            >
                              <span>{s.titleEn.slice(0, 32)}...</span>
                              <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex gap-3 justify-start items-center">
                <div className="w-7 h-7 rounded-lg bg-cyan-950 border border-cyan-500/40 flex items-center justify-center text-cyan-400 animate-spin">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <div className="p-3 rounded-xl bg-[#111A2E] border border-cyan-500/20 text-xs text-cyan-300 font-mono flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                  <span>{isThai ? 'Q-KEY AI กำลังวิเคราะห์และตรวจสอบหลักฐาน...' : 'Analyzing quantum states and retrieving sources...'}</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Prompts Shelf */}
          <div className="px-3 py-2 bg-[#0A0F1F] border-t border-slate-800 flex items-center gap-2 overflow-x-auto text-[11px]">
            <span className="text-slate-400 shrink-0 font-mono text-[10px] uppercase">
              {isThai ? 'คำถามแนะนำ:' : 'Suggested:'}
            </span>
            {suggestedPrompts[currentMode].map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(prompt)}
                disabled={isLoading}
                className="px-2.5 py-1 rounded-full bg-[#111A2E] hover:bg-slate-800 text-slate-300 hover:text-cyan-300 border border-slate-700/80 hover:border-cyan-500/40 transition-colors whitespace-nowrap shrink-0"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input & Upload Bar */}
          <div className="p-3 bg-[#111A2E] border-t border-slate-800">
            {selectedFile && (
              <div className="mb-2 p-2 rounded-lg bg-[#0A0F1F] border border-cyan-500/30 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-cyan-300 font-mono">
                  <FileText className="w-4 h-4 text-purple-400" />
                  <span className="truncate max-w-[280px]">{selectedFile.name}</span>
                  <span className="text-[10px] text-slate-400">({selectedFile.mimeType})</span>
                </div>
                <button
                  onClick={() => setSelectedFile(null)}
                  className="p-1 text-slate-400 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <div className="flex items-center gap-2">
              {/* Hidden file input */}
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept=".pdf,.txt,.md,.json"
                className="hidden"
              />

              <button
                onClick={() => fileInputRef.current?.click()}
                className={`p-2.5 rounded-lg border transition-colors shrink-0 ${
                  selectedFile
                    ? 'bg-purple-950 text-purple-300 border-purple-500/50'
                    : 'bg-[#0A0F1F] text-slate-400 hover:text-cyan-300 border-slate-700 hover:border-cyan-500/40'
                }`}
                title={isThai ? 'อัปโหลดเอกสารงานวิจัย (PDF, TXT)' : 'Upload research paper (PDF, TXT)'}
              >
                <Paperclip className="w-4 h-4" />
              </button>

              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !isLoading && handleSendMessage()}
                placeholder={
                  selectedFile
                    ? (isThai ? 'ระบุคำถามเพิ่มเติมสำหรับเอกสารนี้ หรือกดส่งเพื่อวิเคราะห์...' : 'Ask specific questions about this paper, or click send to analyze...')
                    : isThai
                    ? 'พิมพ์คำถามเชิงฟิสิกส์ การจำลอง หรือค้นคว้างานวิจัย...'
                    : 'Ask about quantum states, BB84 simulation results, or research...'
                }
                disabled={isLoading}
                className="flex-1 px-3.5 py-2.5 rounded-lg bg-[#0A0F1F] border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
              />

              <button
                onClick={() => handleSendMessage()}
                disabled={isLoading || (!inputText.trim() && !selectedFile)}
                className="px-4 py-2.5 rounded-lg bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-400 hover:to-sky-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow-[0_0_12px_rgba(0,229,255,0.3)] disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{isThai ? 'ส่ง' : 'Send'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* ========================================================
            RIGHT PANEL: CONTEXT INSPECTOR & RESEARCH SOURCES (col 3)
            ======================================================== */}
        <div className="lg:col-span-3 flex flex-col bg-[#0D1528] rounded-xl border border-slate-800 overflow-hidden">
          
          {/* Right Panel Tabs */}
          <div className="px-3 py-2 bg-[#111A2E] border-b border-slate-800 flex items-center justify-between text-xs font-mono">
            <button
              onClick={() => setActiveRightTab('context')}
              className={`px-2 py-1 rounded transition-colors ${
                activeRightTab === 'context'
                  ? 'text-cyan-300 bg-cyan-950 border border-cyan-500/30 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {isThai ? 'บริบทปัจจุบัน' : 'Live Context'}
            </button>
            <button
              onClick={() => setActiveRightTab('sources')}
              className={`px-2 py-1 rounded transition-colors ${
                activeRightTab === 'sources'
                  ? 'text-purple-300 bg-purple-950 border border-purple-500/30 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {isThai ? 'คลังอ้างอิง' : 'Sources'}
            </button>
            <button
              onClick={() => setActiveRightTab('invariants')}
              className={`px-2 py-1 rounded transition-colors ${
                activeRightTab === 'invariants'
                  ? 'text-emerald-300 bg-emerald-950 border border-emerald-500/30 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {isThai ? 'สมการหลัก' : 'Invariants'}
            </button>
          </div>

          <div className="flex-1 p-3.5 overflow-y-auto space-y-3 text-xs">
            
            {/* TAB 1: LIVE CONTEXT */}
            {activeRightTab === 'context' && (
              <div className="space-y-3">
                {/* Simulation Telemetry Card */}
                <div className="p-3 rounded-lg bg-[#0A0F1F] border border-cyan-500/30 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="text-[11px] font-mono text-cyan-400 font-bold flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5" />
                      <span>{isThai ? 'ผลแล็บ BB84 ล่าสุด' : 'Active BB84 Run'}</span>
                    </div>
                    <button
                      onClick={handleRefreshSimulation}
                      className="p-1 hover:text-white text-slate-400 transition-colors"
                      title="Sync from Lab"
                    >
                      <RotateCcw className="w-3 h-3" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
                    <div className="p-1.5 rounded bg-slate-900/80 border border-slate-800">
                      <span className="text-slate-400 block text-[9px] uppercase">Photons</span>
                      <span className="text-white font-bold text-xs">{liveSim.totalPhotons}</span>
                    </div>
                    <div className="p-1.5 rounded bg-slate-900/80 border border-slate-800">
                      <span className="text-slate-400 block text-[9px] uppercase">Eve Eavesdrop</span>
                      <span className={liveSim.eveActive ? 'text-amber-400 font-bold text-xs' : 'text-emerald-400 font-bold text-xs'}>
                        {liveSim.eveActive ? 'DETECTED' : 'CLEAN'}
                      </span>
                    </div>
                    <div className="p-1.5 rounded bg-slate-900/80 border border-slate-800">
                      <span className="text-slate-400 block text-[9px] uppercase">Sifted Yield</span>
                      <span className="text-cyan-300 font-bold text-xs">{liveSim.siftedCount} bits</span>
                    </div>
                    <div className="p-1.5 rounded bg-slate-900/80 border border-slate-800">
                      <span className="text-slate-400 block text-[9px] uppercase">QBER Rate</span>
                      <span className={liveSim.qber > 11 ? 'text-red-400 font-bold text-xs' : 'text-emerald-400 font-bold text-xs'}>
                        {liveSim.qber}%
                      </span>
                    </div>
                  </div>

                  <div className="pt-1.5 border-t border-slate-800 flex items-center justify-between text-[10px]">
                    <span className="text-slate-400">Security Bound (&lt;11%):</span>
                    <span className={liveSim.qber <= 11 ? 'text-emerald-400 font-mono font-bold' : 'text-red-400 font-mono font-bold'}>
                      {liveSim.qber <= 11 ? 'Distillable Key' : 'Compromised'}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      setCurrentMode('simulation_assistant');
                      handleSendMessage(
                        isThai
                          ? 'วิเคราะห์ข้อมูลการส่งโฟตอนจริงชุดนี้อย่างละเอียด ค่า QBER เกิดจากอะไร และมีความปลอดภัยระดับใด?'
                          : 'Analyze this live BB84 transmission run: what caused the measured QBER, and what is the security verdict?'
                      );
                    }}
                    className="w-full py-1.5 rounded bg-cyan-950 hover:bg-cyan-900 text-cyan-200 border border-cyan-500/40 text-[10px] font-mono flex items-center justify-center gap-1 transition-colors"
                  >
                    <span>{isThai ? 'ส่งข้อมูลเข้า AI วิเคราะห์' : 'Analyze in Q-KEY AI'}</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>

                {/* Active Curriculum Context Card */}
                {activeContext.lesson && (
                  <div className="p-3 rounded-lg bg-[#0A0F1F] border border-slate-800 space-y-1.5">
                    <div className="text-[11px] font-mono text-purple-400 font-bold flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{isThai ? 'บทเรียนที่กำลังศึกษา' : 'Active Lesson'}</span>
                    </div>
                    <div className="text-xs font-semibold text-white">
                      {activeContext.lesson.title}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      Level {activeContext.lesson.level} • {activeContext.lesson.overview || 'Fundamental concepts'}
                    </div>
                    <button
                      onClick={() => {
                        setCurrentMode('tutor');
                        handleSendMessage(
                          isThai
                            ? `ช่วยสรุปแนวคิดสำคัญและยกตัวอย่างของบทเรียน "${activeContext.lesson?.title}" ให้เข้าใจง่ายหน่อยครับ`
                            : `Please explain the key intuition and physical examples for the lesson "${activeContext.lesson?.title}".`
                        );
                      }}
                      className="w-full mt-1 py-1 rounded bg-purple-950/70 hover:bg-purple-900 text-purple-200 border border-purple-500/30 text-[10px] font-mono flex items-center justify-center gap-1 transition-colors"
                    >
                      <span>{isThai ? 'ถามเกี่ยวกับบทเรียนนี้' : 'Ask About Lesson'}</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: VERIFIED SOURCES & PAPERS */}
            {activeRightTab === 'sources' && (
              <div className="space-y-2.5">
                <div className="text-[11px] font-mono text-slate-400">
                  {isThai ? 'เอกสารวิจัยที่ผ่านการตรวจสอบในระบบ:' : 'Peer-Reviewed Knowledge Repository:'}
                </div>
                {QKEY_KNOWLEDGE_BASE.map((src) => (
                  <div
                    key={src.id}
                    className="p-2.5 rounded-lg bg-[#0A0F1F] border border-slate-800 hover:border-cyan-500/30 transition-all space-y-1.5"
                  >
                    <div className="flex items-start justify-between gap-1">
                      <div className="text-xs font-bold text-cyan-200 line-clamp-1">
                        {isThai ? src.titleTh : src.titleEn}
                      </div>
                      <span className="text-[9px] px-1.5 py-0.2 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30 font-mono shrink-0">
                        {src.year}
                      </span>
                    </div>
                    <div className="text-[10px] text-slate-400 line-clamp-1 font-mono">
                      {src.authors}
                    </div>
                    <div className="flex items-center justify-between text-[10px] pt-1 border-t border-slate-800/80">
                      <span className="text-emerald-400 font-mono">{src.verifiedStatus}</span>
                      {src.doi && (
                        <a
                          href={`https://doi.org/${src.doi}`}
                          target="_blank"
                          rel="noreferrer"
                          className="text-cyan-400 hover:underline flex items-center gap-0.5 font-mono"
                        >
                          <span>DOI</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TAB 3: SCIENTIFIC INVARIANTS & FORMULAS */}
            {activeRightTab === 'invariants' && (
              <div className="space-y-2.5">
                <div className="p-2.5 rounded-lg bg-[#0A0F1F] border border-slate-800 space-y-1">
                  <div className="text-xs font-bold text-cyan-300 font-mono">
                    Shor-Preskill Bound
                  </div>
                  <div className="text-xs font-mono text-white bg-slate-900 p-1.5 rounded">
                    QBER &lt; 11.04%
                  </div>
                  <p className="text-[10px] text-slate-400 leading-snug">
                    {isThai
                      ? 'ขีดจำกัดความปลอดภัยสูงสุด หาก QBER เกิน 11% จะไม่สามารถสกัดกุญแจลับได้อย่างปลอดภัย'
                      : 'Upper security bound for 1-way BB84 with infinite key length; abort session above this.'}
                  </p>
                </div>

                <div className="p-2.5 rounded-lg bg-[#0A0F1F] border border-slate-800 space-y-1">
                  <div className="text-xs font-bold text-amber-300 font-mono">
                    Eve Intercept-Resend
                  </div>
                  <div className="text-xs font-mono text-white bg-slate-900 p-1.5 rounded">
                    QBER = 0.5 × 0.5 = 25%
                  </div>
                  <p className="text-[10px] text-slate-400 leading-snug">
                    {isThai
                      ? 'Eve สุ่มฐานผิด 50% ทำให้ Bob มีโอกาสวัดผิดพลาด 50% ในรอบนั้น จึงเกิดค่าความคลาดเคลื่อน 25%'
                      : '50% wrong basis selection collapses qubit, introducing 50% error probability in Bob measurements.'}
                  </p>
                </div>

                <div className="p-2.5 rounded-lg bg-[#0A0F1F] border border-slate-800 space-y-1">
                  <div className="text-xs font-bold text-purple-300 font-mono">
                    Sifting Efficiency
                  </div>
                  <div className="text-xs font-mono text-white bg-slate-900 p-1.5 rounded">
                    Yield ≈ 50%
                  </div>
                  <p className="text-[10px] text-slate-400 leading-snug">
                    {isThai
                      ? 'Alice และ Bob สุ่มเลือกฐานอิสระ ทำให้ฐานตรงกันเฉลี่ย 50% ของโฟตอนทั้งหมด'
                      : 'Alice and Bob select conjugate bases independently at random; match probability is 1/2.'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
