import React, { useState, useEffect, useRef } from 'react';
import { Send, X, Bot, Sparkles, MessageSquare } from 'lucide-react';
import { translations, Language, ChatMessage } from '../types';

interface GuideAIProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  simulatorState?: {
    aliceBit: number;
    aliceBasis: string;
    bobBasis: string;
    eveActive: boolean;
    keyLength: number;
    qber: number;
  };
}

export default function GuideAI({ isOpen, onClose, lang, simulatorState }: GuideAIProps) {
  const t = translations[lang];
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isSending, setIsSending] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Initialize opening assistant messages
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: 'welcome',
          sender: 'assistant',
          text:
            lang === 'th'
              ? 'สวัสดีครับ! ยินดีต้อนรับสู่ Quantum Quest ผมคือ "ผู้ช่วยควันตัม AI" สามารถอธิบายขั้นตอนของ BB84, ทำไมเบสตรงกันถึงได้ข้อมูลเดียวกัน หรือผลดักฟังของ Eve ดักอย่างไร ถามคำถามผมมาได้เลย!'
              : 'Greetings! I am the Quantum AI Guide. Ask me anything about the BB84 protocol, polarization, intercept-resend attacks, or how the No-Cloning theorem ensures absolute security.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }
  }, [lang]);

  // Keep scrolls at bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isSending) return;

    const userText = inputValue;
    setInputValue('');
    setIsSending(true);

    const userMessage: ChatMessage = {
      id: Math.random().toString(),
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [...messages, userMessage],
          simulatorState,
        }),
      });

      if (!response.ok) {
        throw new Error('API server unreachable');
      }

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          sender: 'assistant',
          text: data.text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch (err) {
      console.error('Chat error:', err);
      // Fallback response translation
      const fallbackErrorMsg =
        lang === 'th'
          ? 'ขออภัยครับ เกิดปัญหาทางด้านการสื่อสารกับโมเดลกรุณาลองใหม่อีกครั้ง!'
          : 'Pardon, I experienced a minor signal disruption. Please retry your inquiry.';

      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          sender: 'assistant',
          text: fallbackErrorMsg,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 w-full sm:w-[480px] bg-[#14161A] border-l border-[#2D3139] z-50 shadow-2xl flex flex-col justify-between">
      {/* Sidebar Header */}
      <div className="p-4 border-b border-[#2D3139] flex items-center justify-between bg-[#0A0B0E]">
        <div className="flex items-center gap-2">
          <Bot className="w-4 h-4 text-[#00F0FF]" />
          <div>
            <h4 className="text-xs font-extrabold text-[#E1E1E6] flex items-center gap-1.5 uppercase font-[#00F0FF] tracking-widest font-mono">
              {t.guideTitle}
              <Sparkles className="w-3.5 h-3.5 text-[#FF00E5] animate-pulse" />
            </h4>
            <p className="text-[9px] text-[#8E9299] font-mono tracking-widest uppercase">MODEL_STATIONS : GEMINI-2.5-FLASH</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1 px-2.5 rounded-none border border-[#2D3139] hover:border-slate-500 bg-[#14161A] text-[#8E9299] hover:text-white text-xs cursor-pointer font-mono"
        >
          [X]
        </button>
      </div>

      {/* Message history */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => {
          const isAI = message.sender === 'assistant';
          return (
            <div
              key={message.id}
              className={`flex gap-3 max-w-[88%] ${isAI ? 'mr-auto text-left' : 'ml-auto text-right flex-row-reverse'}`}
            >
              {isAI && (
                <div className="w-8 h-8 rounded-none bg-[#0A0B0E] border border-[#2D3139] flex items-center justify-center shrink-0">
                  <span className="text-sm">🤖</span>
                </div>
              )}
              <div className="space-y-1">
                <div
                  className={`p-3 rounded-none text-xs leading-relaxed ${
                    isAI
                      ? 'bg-[#0A0B0E] border border-[#2D3139] text-[#E1E1E6]'
                      : 'bg-[#0A0B0E] border border-[#FF00E5]/60 text-white'
                  }`}
                  style={{ whiteSpace: 'pre-line' }}
                >
                  {message.text}
                </div>
                <div className="text-[9px] text-slate-500 font-mono">{message.timestamp}</div>
              </div>
            </div>
          );
        })}
        {isSending && (
          <div className="flex gap-3 mr-auto items-center">
            <div className="w-8 h-8 rounded-none bg-[#0A0B0E] border border-[#2D3139] flex items-center justify-center">
              <span className="text-xs animate-spin text-[#00F0FF]">🌀</span>
            </div>
            <span className="text-[10px] text-[#8E9299] font-mono animate-pulse">QUANTUM_DECODING_MATRIX...</span>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Input container */}
      <form onSubmit={handleSendMessage} className="p-4 border-t border-[#2D3139] bg-[#0A0B0E] flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={t.guidePlaceholder}
          className="flex-1 bg-[#14161A] border border-[#2D3139] rounded-none px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#00F0FF] font-mono"
          disabled={isSending}
        />
        <button
          type="submit"
          className="p-3 bg-[#00F0FF] hover:bg-[#00D7E6] text-[#0A0B0E] rounded-none flex items-center justify-center shadow transition-all cursor-pointer"
          disabled={isSending}
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
}
