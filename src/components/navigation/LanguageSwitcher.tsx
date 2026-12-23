import React from 'react';
import { Globe } from 'lucide-react';
import { useLanguage, Language } from '../../context/LanguageContext';

interface LanguageSwitcherProps {
  className?: string;
  isCompact?: boolean;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  className = '',
  isCompact = false,
}) => {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className={`inline-flex items-center p-0.5 rounded-lg bg-[#0D1528] border border-cyan-500/30 text-xs font-mono shadow-[0_0_10px_rgba(0,229,255,0.08)] ${className}`}
      role="group"
      aria-label="Language selector"
    >
      <div className="pl-1.5 pr-1 text-cyan-400 flex items-center" aria-hidden="true">
        <Globe className="w-3.5 h-3.5" />
      </div>

      <button
        type="button"
        onClick={() => setLanguage('en')}
        className={`px-2 py-1 rounded-md transition-all font-semibold ${
          language === 'en'
            ? 'bg-cyan-500 text-slate-950 shadow-[0_0_8px_rgba(0,229,255,0.4)]'
            : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
        }`}
        aria-pressed={language === 'en'}
        title="Switch to English"
      >
        EN
      </button>

      <button
        type="button"
        onClick={() => setLanguage('th')}
        className={`px-2 py-1 rounded-md transition-all font-semibold ${
          language === 'th'
            ? 'bg-cyan-500 text-slate-950 shadow-[0_0_8px_rgba(0,229,255,0.4)]'
            : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
        }`}
        aria-pressed={language === 'th'}
        title="เปลี่ยนเป็นภาษาไทย (Switch to Thai)"
      >
        TH
      </button>
    </div>
  );
};
