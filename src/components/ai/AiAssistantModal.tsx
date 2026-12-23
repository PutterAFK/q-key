import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, 
  X, 
  Send, 
  BookOpen, 
  Cpu, 
  FileSearch, 
  HelpCircle, 
  Info,
  Bot,
  User,
  ArrowRight,
  Maximize2,
  ExternalLink,
  ShieldCheck,
  RotateCcw
} from 'lucide-react';
import { ChatMessage, NavigationPage } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { getAiActiveContext } from '../../services/aiContextStore';
import { getLiveSimulationState } from '../../services/simulationStateStore';

interface AiAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToFullAi?: () => void;
  initialMode?: 'tutor' | 'researcher' | 'paper_analyzer' | 'simulation_assistant' | 'explorer';
}

type AssistantMode = 'tutor' | 'researcher' | 'paper_analyzer' | 'simulation_assistant' | 'explorer';

export const AiAssistantModal: React.FC<AiAssistantModalProps> = ({
  isOpen,
  onClose,
  onNavigateToFullAi,
  initialMode,
}) => {
  const { t, language } = useLanguage();
  const isThai = language === 'th';
  const [currentMode, setCurrentMode] = useState<AssistantMode>(initialMode || 'tutor');
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      timestamp: 'Online',
      mode: 'tutor',
      content: t('ai.welcome'),
      model: 'gemini-3.8-flash',
      isGrounded: true,
      scientificConfidence: 'verified',
    },
  ]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  if (!isOpen) return null;

  const modeDescriptions: Record<AssistantMode, { title: string; desc: string; icon: React.ReactNode }> = {
    tutor: {
      title: t('ai.mode_tutor_title'),
      desc: t('ai.mode_tutor_desc'),
      icon: <BookOpen className="w-4 h-4 text-cyan-400" />,
    },
    researcher: {
      title: t('ai.mode_researcher_title'),
      desc: t('ai.mode_researcher_desc'),
      icon: <FileSearch className="w-4 h-4 text-purple-400" />,
    },
    paper_analyzer: {
      title: t('ai.mode_paper_title'),
      desc: t('ai.mode_paper_desc'),
      icon: <Info className="w-4 h-4 text-sky-400" />,
    },
    simulation_assistant: {
      title: t('ai.mode_sim_title'),
      desc: t('ai.mode_sim_desc'),
      icon: <Cpu className="w-4 h-4 text-emerald-400" />,
    },
    explorer: {
      title: t('ai.mode_explorer_title'),
      desc: t('ai.mode_explorer_desc'),
      icon: <HelpCircle className="w-4 h-4 text-amber-400" />,
    },
  };

  const samplePromptsEn: Record<AssistantMode, string[]> = {
    tutor: [
      'Why does Eve introduce exactly 25% QBER in an intercept-resend attack?',
      'Explain the difference between rectilinear (+) and diagonal (×) bases.',
      'Why does the No-Cloning Theorem prevent passive eavesdropping?',
    ],
    researcher: [
      'Summarize Bennett & Brassard (1984) foundational paper with verified DOI.',
      'Explain how Decoy State QKD neutralizes Photon Number Splitting (PNS) attacks.',
    ],
    paper_analyzer: [
      'How does Q-KEY AI analyze uploaded research papers across the 7 academic sections?',
      'Explain the Shor-Preskill 11% QBER threshold proof.',
    ],
    simulation_assistant: [
      'Analyze my live simulation telemetry: is the distilled key secure?',
      'Why does Eve introduce an expected 25% QBER in BB84?',
    ],
    explorer: [
      'How does commercial QKD coexist with 100G/400G classical DWDM data?',
      'Why are 1550 nm single photons preferred over 850 nm photons?',
    ],
  };

  const samplePromptsTh: Record<AssistantMode, string[]> = {
    tutor: [
      'ทำไมการดักฟังแบบ Intercept-resend ของ Eve จึงทำให้เกิด QBER 25% เสมอ?',
      'อธิบายความแตกต่างระหว่างฐานแนวตั้งฉาก (+) และฐานทะแยง (×)',
      'ทฤษฎีบท No-Cloning ป้องกันการดักฟังแบบพาสซีฟได้อย่างไร?',
    ],
    researcher: [
      'สรุปจุดเปลี่ยนสำคัญของงานวิจัย Bennett & Brassard (1984) พร้อม DOI',
      'ข้อจำกัดทางกายภาพที่สำคัญที่สุดที่พบในการทดลอง SECOQC คืออะไร?',
    ],
    paper_analyzer: [
      'ระบบวิเคราะห์งานวิจัยครอบคลุม 7 หมวดสำคัญอย่างไรบ้าง?',
      'อธิบายข้อพิสูจน์เกณฑ์ความปลอดภัย QBER 11% ของ Shor-Preskill',
    ],
    simulation_assistant: [
      'ช่วยตรวจสอบผลการจำลองล่าสุด: ปลอดภัยพอที่จะสกัดกุญแจลับหรือไม่?',
      'ทำไมการดักฟังของ Eve จึงทำให้บิตในกุญแจที่ร่อนแล้วผิดพลาด 25%?',
    ],
    explorer: [
      'ระบบ Tokyo QKD Network ทำการเข้ารหัสวิดีโอสดด้วย One-Time Pad อย่างไร?',
      'ทำไมโฟตอนเดี่ยวที่ 1550 nm จึงเหมาะกับการสื่อสารระยะไกลที่สุด?',
    ],
  };

  const samplePrompts = language === 'th' ? samplePromptsTh : samplePromptsEn;

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      mode: currentMode,
      content: text,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const activeContext = getAiActiveContext();
      const simState = getLiveSimulationState();

      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: currentMode,
          message: text,
          language,
          context: {
            currentPage: activeContext.currentPage,
            lessonId: activeContext.lesson?.id,
            lessonTitle: activeContext.lesson?.title,
            level: activeContext.lesson?.level,
            simulationState: simState,
          },
          history: messages.slice(-4).map((m) => ({
            sender: m.sender,
            content: m.content,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error(`Server returned HTTP ${response.status}`);
      }

      const data = await response.json();

      const assistantMsg: ChatMessage = {
        id: `ast-${Date.now()}`,
        sender: 'assistant',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        mode: currentMode,
        content: data.reply || (isThai ? 'ได้รับคำตอบเรียบร้อยแล้ว' : 'Response received successfully.'),
        sources: data.sources || [],
        model: data.model || 'gemini-3.8-flash',
        isGrounded: true,
        scientificConfidence: data.scientificConfidence || 'verified',
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: any) {
      console.error('[AiAssistantModal] Error:', err);
      const fallbackMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: 'assistant',
        timestamp: 'Notice',
        mode: currentMode,
        content: isThai
          ? `เกิดข้อผิดพลาดในการเชื่อมต่อ Q-KEY AI: ${err.message || 'โปรดลองใหม่อีกครั้ง'}`
          : `Connection issue: ${err.message || 'Please retry in a moment.'}`,
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-2xl bg-[#0F172A] border border-cyan-500/30 rounded-xl shadow-2xl overflow-hidden flex flex-col h-[660px] max-h-[92vh]">
        
        {/* Header */}
        <div className="px-5 py-3 bg-[#111A2E] border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400/20 to-purple-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
              <Sparkles className="w-4 h-4 animate-pulse" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                {t('ai.title')}
                <span className="text-[10px] font-mono font-normal text-cyan-400 bg-cyan-950 px-1.5 py-0.5 rounded border border-cyan-500/30">
                  Gemini 3.8 Flash
                </span>
              </h3>
              <p className="text-[11px] text-slate-400">
                {t('ai.subtitle')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onNavigateToFullAi && (
              <button
                onClick={() => {
                  onClose();
                  onNavigateToFullAi();
                }}
                className="p-1.5 rounded text-cyan-400 hover:text-white hover:bg-slate-800 transition-colors flex items-center gap-1 text-xs font-mono"
                title={isThai ? 'เปิดหน้าเวิร์กสเปซเต็มจอ' : 'Expand to Full Workspace'}
              >
                <Maximize2 className="w-4 h-4" />
                <span className="hidden sm:inline text-[11px]">{isThai ? 'เต็มจอ' : 'Full Workspace'}</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mode Selector Tabs */}
        <div className="px-3 py-2 bg-[#0A0F1F] border-b border-slate-800 flex items-center gap-1 overflow-x-auto text-xs">
          {(Object.keys(modeDescriptions) as AssistantMode[]).map((mode) => {
            const config = modeDescriptions[mode];
            const isActive = currentMode === mode;
            return (
              <button
                key={mode}
                onClick={() => setCurrentMode(mode)}
                className={`px-2.5 py-1.5 rounded-md flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-slate-800 text-white border border-cyan-500/40 font-medium shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-850'
                }`}
              >
                {config.icon}
                <span>{config.title}</span>
              </button>
            );
          })}
        </div>

        {/* Backend Status Notice */}
        <div className="px-4 py-1.5 bg-cyan-950/40 border-b border-cyan-500/20 text-[11px] text-cyan-300/90 flex items-center justify-between">
          <span className="truncate">
            {modeDescriptions[currentMode].desc}
          </span>
          <span className="text-slate-400 text-[10px] font-mono shrink-0 pl-2">
            {t('ai.backend_status')}
          </span>
        </div>

        {/* Messages Stream */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex gap-3 text-xs leading-relaxed ${
                  isUser ? 'justify-end' : 'justify-start'
                }`}
              >
                {!isUser && (
                  <div className="w-7 h-7 rounded-md bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shrink-0 mt-0.5">
                    <Bot className="w-4 h-4" />
                  </div>
                )}
                <div
                  className={`max-w-[84%] rounded-xl p-3.5 space-y-1.5 ${
                    isUser
                      ? 'bg-gradient-to-r from-cyan-600 to-sky-600 text-white shadow-md'
                      : 'bg-[#152238] border border-slate-700/80 text-slate-200 shadow-md'
                  }`}
                >
                  <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>

                  {/* Sources citation chip */}
                  {!isUser && msg.sources && msg.sources.length > 0 && (
                    <div className="pt-2 border-t border-slate-700/60 mt-1 flex flex-wrap gap-1">
                      {msg.sources.map((s, idx) => (
                        <span
                          key={s.id || idx}
                          className="px-2 py-0.5 rounded bg-[#0A0F1F] border border-cyan-500/30 text-[10px] text-cyan-300 font-mono"
                        >
                          {s.titleEn.slice(0, 30)}...
                        </span>
                      ))}
                    </div>
                  )}

                  <div
                    className={`mt-1 text-[10px] ${
                      isUser ? 'text-cyan-200' : 'text-slate-400'
                    }`}
                  >
                    {msg.timestamp}
                  </div>
                </div>
                {isUser && (
                  <div className="w-7 h-7 rounded-md bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 shrink-0 mt-0.5">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}

          {isLoading && (
            <div className="flex gap-3 justify-start items-center">
              <div className="w-7 h-7 rounded-md bg-cyan-950 border border-cyan-500/40 flex items-center justify-center text-cyan-400 animate-spin">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <div className="p-3 rounded-lg bg-[#152238] border border-cyan-500/20 text-xs text-cyan-300 font-mono flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                <span>{isThai ? 'Q-KEY AI กำลังประมวลผล...' : 'Analyzing quantum context...'}</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Prompt Suggestions */}
        <div className="px-4 py-2 bg-[#0A0F1F] border-t border-slate-800">
          <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1.5">
            {t('ai.suggested_queries')} {modeDescriptions[currentMode].title}:
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
            {samplePrompts[currentMode].map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(prompt)}
                disabled={isLoading}
                className="px-2.5 py-1 rounded bg-[#111A2E] hover:bg-slate-800 text-slate-300 hover:text-cyan-300 border border-slate-700/80 transition-colors whitespace-nowrap shrink-0 flex items-center gap-1"
              >
                <span className="truncate max-w-[240px]">{prompt}</span>
                <ArrowRight className="w-3 h-3 opacity-60" />
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-[#111A2E] border-t border-slate-800 flex items-center gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !isLoading && handleSendMessage()}
            placeholder={t('ai.input_placeholder')}
            disabled={isLoading}
            className="flex-1 bg-[#0A0F1F] border border-slate-700 rounded-md px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
          />
          <button
            onClick={() => handleSendMessage()}
            disabled={!inputText.trim() || isLoading}
            className="p-2 rounded-md bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold disabled:opacity-40 disabled:hover:bg-cyan-500 transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
