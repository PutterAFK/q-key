import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { translations, quizQuestions, Language, UserProfile, QuizQuestion } from '../types';
import { sound } from './SoundManager';
import { HelpCircle, ChevronRight, RotateCcw, Award, Check, X, ShieldAlert, BookOpen } from 'lucide-react';

interface QuizTabProps {
  lang: Language;
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  onTriggerActivity?: (activityType: string, options?: any) => void;
}

export default function QuizTab({ lang, profile, setProfile, onTriggerActivity }: QuizTabProps) {
  const t = translations[lang];

  const [selectedLevel, setSelectedLevel] = useState<'beginner' | 'intermediate' | 'advanced' | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedChoiceIndex, setSelectedChoiceIndex] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [correctAnswersCount, setCorrectAnswersCount] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // Sub-select questions based on the active level
  const activeLevelQuestions = quizQuestions.filter((q) => q.level === selectedLevel);
  const currentQuestion = activeLevelQuestions[currentQuestionIndex];

  // Selecting difficulty level
  const handleSelectLevel = (level: 'beginner' | 'intermediate' | 'advanced') => {
    sound.playClick();
    setSelectedLevel(level);
    setCurrentQuestionIndex(0);
    setSelectedChoiceIndex(null);
    setIsAnswered(false);
    setCorrectAnswersCount(0);
    setQuizFinished(false);
  };

  // Submitting an MCQ selection
  const handleChoiceClick = (index: number) => {
    if (isAnswered) return;
    setSelectedChoiceIndex(index);
  };

  const handleVerifyAnswer = () => {
    if (selectedChoiceIndex === null || isAnswered) return;

    setIsAnswered(true);
    const isCorrect = selectedChoiceIndex === currentQuestion.correctAnswer;

    if (isCorrect) {
      sound.playSuccess();
      setCorrectAnswersCount((prev) => prev + 1);
      if (onTriggerActivity) {
        onTriggerActivity('correct_quiz_answer');
      }
    } else {
      sound.playError();
    }
  };

  // Advancing to the next question
  const handleNextQuestion = () => {
    sound.playClick();
    if (currentQuestionIndex + 1 < activeLevelQuestions.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedChoiceIndex(null);
      setIsAnswered(false);
    } else {
      // Quiz finished
      setQuizFinished(true);

      // Distribute awards
      const scorePercentage = (correctAnswersCount / activeLevelQuestions.length) * 100;
      let coinsGained = Math.round(scorePercentage * 1.5);

      if (onTriggerActivity) {
        onTriggerActivity('quizzes_completed');
        if (correctAnswersCount === activeLevelQuestions.length) {
          onTriggerActivity('perfect_quiz_score');
        }
      }

      setProfile({
        ...profile,
        stats: {
          ...profile.stats,
          quizAccuracy: Math.round(
            (profile.stats.quizAccuracy + scorePercentage) / (profile.stats.quizAccuracy > 0 ? 2 : 1)
          ),
          quizzesCompleted: (profile.stats.quizzesCompleted || 0) + 1,
        },
        coins: profile.coins + coinsGained,
      });
    }
  };

  // Going back to level menu select
  const handleBackToSelect = () => {
    sound.playClick();
    setSelectedLevel(null);
    setQuizFinished(false);
  };

  return (
    <div className="bg-[#0A0B0E] min-h-[calc(100vh-61px)] text-[#E1E1E6] p-4 md:p-6 font-sans relative tech-grid-bg">
      {/* Background Cyber-quantum Grid Decor */}
      <div className="absolute inset-x-0 top-0 h-full bg-[linear-gradient(to_right,#2D3139_1px,transparent_1px),linear-gradient(to_bottom,#2D3139_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-10 pointer-events-none"></div>

      <div className="max-w-[800px] mx-auto space-y-6 relative z-10">
        
        {/* Intros Headers */}
        <div className="bg-[#14161A] border border-[#2D3139] rounded-none p-5 shadow-md text-center space-y-2">
          <h2 className="text-lg md:text-xl font-extrabold text-[#00F0FF] uppercase tracking-widest font-mono">
            🧠 {t.quizTitle}
          </h2>
          <p className="text-[11px] text-[#8E9299] max-w-xl mx-auto leading-relaxed font-sans">
            {t.quizDesc}
          </p>
        </div>

        {/* --- LEVEL SELECTION SCREEN --- */}
        {!selectedLevel && (
          <div className="bg-[#14161A] border border-[#2D3139] rounded-none p-5 shadow-xl space-y-6">
            <h3 className="font-extrabold text-xs text-white font-mono text-center uppercase tracking-widest">
              {t.quizSelectLevel}
            </h3>

            <div className="grid grid-cols-1 gap-4">
              {/* Beginner button */}
              <button
                onClick={() => handleSelectLevel('beginner')}
                className="group flex items-center justify-between p-5 bg-[#0A0B0E] hover:bg-[#1C1E24] border border-[#2D3139] hover:border-[#FF00E5] rounded-none transition-all text-left cursor-pointer"
              >
                <div className="space-y-1">
                  <div className="font-bold text-white text-xs md:text-sm group-hover:text-[#FF00E5] uppercase tracking-wider font-mono">
                    {t.btnBeginner}
                  </div>
                  <p className="text-[11px] text-[#8E9299]">
                    {lang === 'th'
                      ? 'เรียนรู้โฟตอน อนุภาคแสง เบสแนวบวกและแนวทแยงเบื้องต้น'
                      : 'Cover basic photon carriers, Rectilinear/Diagonal coordinates.'}
                  </p>
                </div>
                <div className="w-8 h-8 rounded-none bg-[#14161A] flex items-center justify-center shrink-0 text-[#8E9299] group-hover:bg-[#FF00E5] group-hover:text-[#0A0B0E] transition-colors text-xs font-mono">
                  &gt;
                </div>
              </button>

              {/* Intermediate button */}
              <button
                onClick={() => handleSelectLevel('intermediate')}
                className="group flex items-center justify-between p-5 bg-[#0A0B0E] hover:bg-[#1C1E24] border border-[#2D3139] hover:border-purple-500 rounded-none transition-all text-left cursor-pointer"
              >
                <div className="space-y-1">
                  <div className="font-bold text-white text-xs md:text-sm group-hover:text-purple-400 uppercase tracking-wider font-mono">
                    {t.btnIntermediate}
                  </div>
                  <p className="text-[11px] text-[#8E9299]">
                    {lang === 'th'
                      ? 'หัวข้อทิศทางการบิดตัว โพลาไรเซชัน ตารางคัดกรองเบส Sifting'
                      : 'Cover polarization alignments, sifting, and Bob outcomes.'}
                  </p>
                </div>
                <div className="w-8 h-8 rounded-none bg-[#14161A] flex items-center justify-center shrink-0 text-[#8E9299] group-hover:bg-purple-500 group-hover:text-[#0A0B0E] transition-colors text-xs font-mono">
                  &gt;
                </div>
              </button>

              {/* Advanced button */}
              <button
                onClick={() => handleSelectLevel('advanced')}
                className="group flex items-center justify-between p-5 bg-[#0A0B0E] hover:bg-[#1C1E24] border border-[#2D3139] hover:border-[#00F0FF] rounded-none transition-all text-left cursor-pointer"
              >
                <div className="space-y-1">
                  <div className="font-bold text-white text-xs md:text-sm group-hover:text-[#00F0FF] uppercase tracking-wider font-mono">
                    {t.btnAdvanced}
                  </div>
                  <p className="text-[11px] text-[#8E9299]">
                    {lang === 'th'
                      ? 'วิเคราะห์บุกรุกดักจับของ Eve, อัตราผิดเพี้ยน QBER, และความปลอดภัยทางฟิสิกส์'
                      : 'Cover Eve intercept-resend, error rates (QBER) and No-Cloning theorem.'}
                  </p>
                </div>
                <div className="w-8 h-8 rounded-none bg-[#14161A] flex items-center justify-center shrink-0 text-[#8E9299] group-hover:bg-[#00F0FF] group-hover:text-[#0A0B0E] transition-colors text-xs font-mono">
                  &gt;
                </div>
              </button>
            </div>
          </div>
        )}

        {/* --- DYNAMIC QUIZ BODY SCREEN --- */}
        {selectedLevel && !quizFinished && (
          <div className="bg-[#14161A] border border-[#2D3139] rounded-none p-5 shadow-xl space-y-6">
            {/* Header statistics info */}
            <div className="flex justify-between items-center text-xs font-mono pb-3 border-b border-[#2D3139]">
              <span className="text-[#8E9299]">
                {t.qNumber} {currentQuestionIndex + 1} / {activeLevelQuestions.length}
              </span>
              <span className="text-[#FF00E5] uppercase tracking-widest font-extrabold text-[10px]">
                {selectedLevel} LEVEL
              </span>
            </div>

            {/* Question Card */}
            <div className="bg-[#0A0B0E] border border-[#2D3139] rounded-none p-5 shadow-inner">
              <p className="text-sm md:text-base text-white font-bold leading-relaxed">
                {currentQuestion.question[lang]}
              </p>
            </div>

            {/* Option Choices */}
            <div className="grid grid-cols-1 gap-3">
              {currentQuestion.choices[lang].map((choice, index) => {
                const isSelected = selectedChoiceIndex === index;
                const isCorrectIndex = index === currentQuestion.correctAnswer;
                
                let buttonStyle = 'bg-[#0A0B0E] border-[#2D3139] text-[#E1E1E6] hover:border-[#8E9299]';

                if (isAnswered) {
                  if (isCorrectIndex) {
                    buttonStyle = 'bg-emerald-500/10 border-emerald-500 text-emerald-400';
                  } else if (isSelected) {
                    buttonStyle = 'bg-red-500/10 border-red-500 text-red-400';
                  } else {
                    buttonStyle = 'bg-[#0A0B0E]/50 border-[#2D3139] text-[#8E9299] opacity-65';
                  }
                } else if (isSelected) {
                  buttonStyle = 'bg-purple-950/20 border-[#FF00E5] text-white shadow-[0_0_8px_rgba(255,0,229,0.1)]';
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleChoiceClick(index)}
                    disabled={isAnswered}
                    className={`p-4 rounded-none border text-xs md:text-sm text-left transition-all font-medium flex justify-between items-center gap-4 cursor-pointer ${buttonStyle}`}
                  >
                    <span>{choice}</span>
                    <div className="shrink-0">
                      {isAnswered ? (
                        isCorrectIndex ? (
                          <Check className="w-4 h-4 text-emerald-400" />
                        ) : isSelected ? (
                          <X className="w-4 h-4 text-red-400" />
                        ) : null
                      ) : isSelected ? (
                        <div className="w-3 h-3 bg-[#FF00E5]"></div>
                      ) : (
                        <div className="w-3 h-3 border border-[#2D3139]"></div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* AI helper block explanations */}
            <AnimatePresence>
              {isAnswered && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-[#0A0B0E] border border-[#2D3139] rounded-none p-4 space-y-2"
                >
                  <span className="text-[9px] font-mono font-bold text-[#FF00E5] uppercase tracking-widest block">
                    🤖 Quantum Teacher's Explain Mode:
                  </span>
                  <p className="text-xs text-[#E1E1E6] leading-relaxed font-sans">
                    {currentQuestion.explanation[lang]}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Bottom Actions Row */}
            <div className="flex gap-4">
              <button
                onClick={handleBackToSelect}
                className="px-5 py-3 rounded-none border border-[#2D3139] hover:border-[#8E9299] text-xs font-mono font-bold hover:text-white text-[#8E9299] transition-colors cursor-pointer bg-transparent"
              >
                ← Back
              </button>

              {!isAnswered ? (
                <button
                  onClick={handleVerifyAnswer}
                  disabled={selectedChoiceIndex === null}
                  className="flex-1 py-3 bg-[#00F0FF] disabled:opacity-30 text-[#0A0B0E] font-mono font-black rounded-none shadow cursor-pointer text-xs uppercase tracking-widest"
                >
                  Verify Choice
                </button>
              ) : (
                <button
                  onClick={handleNextQuestion}
                  className="flex-1 py-3 bg-[#FF00E5] text-white font-mono font-black rounded-none shadow cursor-pointer text-xs uppercase tracking-widest flex items-center justify-center gap-1.5"
                >
                  <span>{t.btnNext}</span>
                  <ChevronRight className="w-4 h-4 animate-ping" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* --- SUMMARY FINISHED SCREEN --- */}
        {quizFinished && (
          <div className="bg-[#14161A] border border-[#2D3139] rounded-none p-8 shadow-xl text-center space-y-6">
            <span className="text-4xl block leading-none">🏆</span>

            <div className="space-y-1">
              <h3 className="text-xl font-black text-white uppercase tracking-wider font-mono">{t.congratulation}</h3>
              <p className="text-[11px] text-[#8E9299] max-w-sm mx-auto leading-relaxed">
                {t.quizFinishedText}
              </p>
            </div>

            {/* Score circle visualization */}
            <div className="relative w-36 h-36 bg-[#0A0B0E] rounded-none border border-[#2D3139] p-2 mx-auto flex flex-col justify-center items-center shadow-inner">
              <div className="text-[#8E9299] text-[9px] font-mono tracking-widest uppercase">SCORE</div>
              <div className="text-3xl font-black text-white font-mono mt-1">
                {correctAnswersCount} <span className="text-sm text-[#8E9299]">/ {activeLevelQuestions.length}</span>
              </div>
              <div className="text-[11px] font-black text-[#00F0FF] mt-1 font-mono">
                {Math.round((correctAnswersCount / activeLevelQuestions.length) * 100)}%
              </div>
            </div>

            {/* Rewards Card */}
            <div className="max-w-xs mx-auto bg-[#0A0B0E] border border-[#2D3139] p-4 rounded-none text-[10px] space-y-1 text-[#8E9299] font-mono">
              <span className="font-bold text-white pb-1 border-b border-[#2D3139] block text-center uppercase tracking-widest">
                {t.rewardXp}
              </span>
              <div className="flex justify-between pt-1">
                <span>⭐ XP ALLOCATED:</span>
                <span className="text-[#FF00E5] font-black">+{Math.round((correctAnswersCount / activeLevelQuestions.length) * 100 * 2.5)} XP</span>
              </div>
              <div className="flex justify-between">
                <span>🪙 TOKENS:</span>
                <span className="text-yellow-400 font-black">+{Math.round((correctAnswersCount / activeLevelQuestions.length) * 100 * 1.5)} TC</span>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={handleBackToSelect}
                className="flex-1 py-3 bg-transparent border border-[#2D3139] text-[#8E9299] hover:text-white font-mono font-bold rounded-none transition-all cursor-pointer text-xs"
              >
                Other Levels
              </button>
              <button
                onClick={() => handleSelectLevel(selectedLevel!)}
                className="flex-1 py-3 bg-[#00F0FF] text-[#0A0B0E] font-mono font-black rounded-none transition-all shadow cursor-pointer text-xs flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t.btnRestart}</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
