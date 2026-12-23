import React from 'react';
import { Play, Pause, RotateCcw, Info, Sparkles, Activity } from 'lucide-react';
import { Language } from '../../context/LanguageContext';

export interface ExplanationPoint {
  title: string;
  detail: string;
}

interface EducationalAnimationProps {
  language: Language;
  title: string;
  subtitle: string;
  conceptTag: string;
  isPlaying?: boolean;
  onTogglePlay?: () => void;
  onReset?: () => void;
  onStep?: () => void;
  canStep?: boolean;
  showPlaybackControls?: boolean;
  whatHappened: {
    summary: string;
    points: ExplanationPoint[];
    formula?: string;
  };
  children: React.ReactNode;
}

export const EducationalAnimation: React.FC<EducationalAnimationProps> = ({
  language,
  title,
  subtitle,
  conceptTag,
  isPlaying,
  onTogglePlay,
  onReset,
  onStep,
  canStep = false,
  showPlaybackControls = false,
  whatHappened,
  children,
}) => {
  const isTh = language === 'th';

  return (
    <div className="rounded-xl bg-[#0B1222] border border-cyan-500/30 overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.4)] my-6">
      {/* Animation Header Bar */}
      <div className="px-5 py-3.5 bg-[#0F172A] border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2 text-[11px] font-mono text-cyan-400">
            <Activity className="w-3.5 h-3.5 text-cyan-400" />
            <span className="uppercase tracking-wider font-semibold">
              {isTh ? 'แบบจำลองเชิงปฏิสัมพันธ์เพื่อการเรียนรู้' : 'Interactive Educational Simulation'}
            </span>
            <span className="text-slate-600">·</span>
            <span className="text-slate-400">{conceptTag}</span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
            {title}
          </h3>
          <p className="text-xs text-slate-400 leading-snug">
            {subtitle}
          </p>
        </div>

        {/* Global Playback Controls if enabled */}
        {showPlaybackControls && (
          <div className="flex items-center gap-1.5 bg-[#152238] p-1 rounded-lg border border-slate-800">
            {onTogglePlay && (
              <button
                onClick={onTogglePlay}
                aria-label={isPlaying ? (isTh ? 'หยุดชั่วคราว' : 'Pause') : (isTh ? 'เล่น' : 'Play')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium flex items-center gap-1.5 transition-colors ${
                  isPlaying
                    ? 'bg-cyan-500 text-slate-950 font-bold'
                    : 'bg-slate-800 text-slate-200 hover:text-white hover:bg-slate-700'
                }`}
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3 h-3" />
                    <span>{isTh ? 'หยุดชั่วคราว' : 'Pause'}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3" />
                    <span>{isTh ? 'เริ่มเล่น' : 'Play'}</span>
                  </>
                )}
              </button>
            )}

            {canStep && onStep && (
              <button
                onClick={onStep}
                className="px-2.5 py-1.5 rounded-md text-xs font-medium bg-slate-800 text-slate-200 hover:text-white hover:bg-slate-700 transition-colors"
                title={isTh ? 'ก้าวไปข้างหน้า 1 ขั้น' : 'Step Forward'}
              >
                {isTh ? 'ขั้นถัดไป' : 'Step'}
              </button>
            )}

            {onReset && (
              <button
                onClick={onReset}
                className="p-1.5 rounded-md text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
                title={isTh ? 'รีเซ็ต' : 'Reset'}
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Interactive Simulation Stage Area */}
      <div className="p-4 sm:p-6 bg-[#080D1B]">
        {children}
      </div>

      {/* "What Happened in this Animation?" / "เกิดอะไรขึ้นในแอนิเมชันนี้?" Section */}
      <div className="px-5 py-4 bg-[#0A101F] border-t border-slate-800/90 space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-cyan-300">
          <Info className="w-4 h-4 text-cyan-400 shrink-0" />
          <span className="text-sm font-bold text-white">
            {isTh ? 'เกิดอะไรขึ้นในแอนิเมชันนี้?' : 'What Happened in This Animation?'}
          </span>
        </div>

        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          {whatHappened.summary}
        </p>

        {whatHappened.formula && (
          <div className="p-2.5 rounded-md bg-[#050914] border border-cyan-500/20 font-mono text-xs text-cyan-300 overflow-x-auto">
            {whatHappened.formula}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
          {whatHappened.points.map((pt, idx) => (
            <div
              key={idx}
              className="p-2.5 rounded-lg bg-[#0E172B] border border-slate-800/80 text-xs space-y-1"
            >
              <div className="font-semibold text-slate-200 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                <span>{pt.title}</span>
              </div>
              <p className="text-slate-400 leading-relaxed text-[11px] sm:text-xs pl-3">
                {pt.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
