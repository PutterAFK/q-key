import React, { useState } from 'react';
import { 
  BookOpen, 
  CheckCircle2, 
  ChevronRight, 
  Sparkles, 
  HelpCircle, 
  ArrowLeft, 
  ArrowRight,
  ShieldCheck,
  Cpu,
  Layers,
  GraduationCap
} from 'lucide-react';
import { LESSONS } from '../data/curriculumData';
import { getCurriculumLevels, getLocalizedLesson } from '../data/localizedData';
import { LessonContent } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { loadAssessmentState, markLessonCompleted } from '../services/assessmentStore';
import { setAiActiveContext } from '../services/aiContextStore';

import { LessonAnimationRouter } from '../components/learning/LessonAnimationRouter';

interface LearningPathViewProps {
  onOpenAi: () => void;
  onNavigateToSimulation: () => void;
  onNavigateToAi?: () => void;
}

export const LearningPathView: React.FC<LearningPathViewProps> = ({
  onOpenAi,
  onNavigateToSimulation,
}) => {
  const { t, language } = useLanguage();
  const curriculumLevels = getCurriculumLevels(language);

  const [selectedLevel, setSelectedLevel] = useState<number>(1);
  const [activeLessonId, setActiveLessonId] = useState<string>(LESSONS[0].id);
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>(() => {
    return loadAssessmentState().completedLessonIds;
  });
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState<boolean>(false);

  const rawActiveLesson = LESSONS.find((l) => l.id === activeLessonId) || LESSONS[0];
  const activeLesson = getLocalizedLesson(rawActiveLesson, language);
  const levelLessons = LESSONS.filter((l) => l.level === selectedLevel).map((l) =>
    getLocalizedLesson(l, language)
  );

  const handleSelectLesson = (lesson: LessonContent) => {
    setActiveLessonId(lesson.id);
    setSelectedLevel(lesson.level);
    setQuizAnswer(null);
    setShowExplanation(false);
  };

  const handleAnswerQuiz = (optionIdx: number) => {
    setQuizAnswer(optionIdx);
    setShowExplanation(true);
    if (optionIdx === activeLesson.quickCheck.correctIndex) {
      markLessonCompleted(activeLesson.id);
      if (!completedLessonIds.includes(activeLesson.id)) {
        setCompletedLessonIds((prev) => [...prev, activeLesson.id]);
      }
    }
  };

  const currentLessonIndex = LESSONS.findIndex((l) => l.id === activeLesson.id);
  const prevLesson = currentLessonIndex > 0 ? getLocalizedLesson(LESSONS[currentLessonIndex - 1], language) : null;
  const nextLesson = currentLessonIndex < LESSONS.length - 1 ? getLocalizedLesson(LESSONS[currentLessonIndex + 1], language) : null;

  return (
    <div className="space-y-8 py-4">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-1">
            <GraduationCap className="w-4 h-4" />
            <span>{t('learn.kicker')}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            {t('learn.title')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
            {t('learn.desc')}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right text-xs">
            <div className="text-slate-400">{t('learn.completed_label')}</div>
            <div className="text-cyan-300 font-mono font-bold">
              {completedLessonIds.length} {t('sim.of')} {LESSONS.length} ({Math.round((completedLessonIds.length / LESSONS.length) * 100)}%)
            </div>
          </div>
          <button
            onClick={() => {
              setAiActiveContext({
                currentPage: 'learning-path',
                targetMode: 'tutor',
                lesson: {
                  id: activeLesson.id,
                  title: activeLesson.title,
                  level: activeLesson.level,
                  overview: activeLesson.overview,
                  keyConcepts: activeLesson.keyConcepts,
                  quickCheck: {
                    question: activeLesson.quickCheck.question,
                    explanation: activeLesson.quickCheck.explanation,
                  },
                },
              });
              onOpenAi();
            }}
            className="px-3.5 py-2 rounded-lg bg-gradient-to-r from-purple-900/80 to-cyan-900/80 hover:from-purple-800 hover:to-cyan-800 text-cyan-200 border border-cyan-500/40 text-xs font-medium flex items-center gap-1.5 transition-all shadow-[0_0_12px_rgba(0,229,255,0.2)]"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
            <span>{t('learn.ask_tutor')}</span>
          </button>
        </div>
      </div>

      {/* Level Selector Tabs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {curriculumLevels.map((tier) => {
          const isSelected = selectedLevel === tier.level;
          const tierLessons = LESSONS.filter((l) => l.level === tier.level);
          const completedInTier = tierLessons.filter((l) => completedLessonIds.includes(l.id)).length;

          return (
            <button
              key={tier.level}
              onClick={() => {
                setSelectedLevel(tier.level);
                const firstInTier = LESSONS.find((l) => l.level === tier.level);
                if (firstInTier) handleSelectLesson(firstInTier);
              }}
              className={`p-4 rounded-xl text-left transition-all border ${
                isSelected
                  ? 'bg-[#152238] border-cyan-400 shadow-[0_0_15px_rgba(0,229,255,0.15)]'
                  : 'bg-[#111A2E] border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono mb-1">
                <span className={isSelected ? 'text-cyan-300 font-bold' : 'text-slate-400'}>
                  {language === 'th' ? `ระดับ 0${tier.level}` : `LEVEL 0${tier.level}`}
                </span>
                <span className="text-slate-400">
                  {completedInTier}/{tierLessons.length}
                </span>
              </div>
              <h3 className="text-sm font-bold text-white leading-snug">{tier.title}</h3>
              <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">{tier.subtitle}</p>
            </button>
          );
        })}
      </div>

      {/* Main Lesson Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Lesson Directory (4 cols) */}
        <div className="lg:col-span-4 bg-[#111A2E] border border-slate-800 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-300 px-1">
            <span>{t('learn.syllabus_title')} {selectedLevel}</span>
            <span className="text-[11px] text-slate-400 font-mono">
              {levelLessons.length} {t('learn.modules_count')}
            </span>
          </div>

          <div className="space-y-1.5 max-h-[640px] overflow-y-auto pr-1">
            {levelLessons.map((lesson, idx) => {
              const isActive = lesson.id === activeLesson.id;
              const isCompleted = completedLessonIds.includes(lesson.id);

              return (
                <button
                  key={lesson.id}
                  onClick={() => handleSelectLesson(lesson)}
                  className={`w-full p-3 rounded-lg text-left transition-all flex items-start justify-between gap-2 text-xs border ${
                    isActive
                      ? 'bg-cyan-950/60 border-cyan-500/40 text-cyan-200'
                      : 'bg-[#0E1626] border-slate-800/80 hover:bg-slate-800/40 text-slate-300'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="text-[10px] font-mono text-slate-400">
                      {language === 'th' ? `โมดูลที่ ${idx + 1}` : `Module ${idx + 1}`} · {lesson.readingTime}
                    </div>
                    <div className="font-semibold text-white leading-tight">
                      {lesson.title}
                    </div>
                  </div>
                  {isCompleted ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>

          {selectedLevel === 3 && (
            <div className="pt-2 border-t border-slate-800">
              <button
                onClick={onNavigateToSimulation}
                className="w-full py-2.5 px-3 rounded-lg bg-gradient-to-r from-cyan-500/20 to-sky-500/20 border border-cyan-500/30 hover:border-cyan-400 text-cyan-300 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <Cpu className="w-4 h-4 text-cyan-400" />
                <span>{t('learn.launch_workbench')}</span>
              </button>
            </div>
          )}
        </div>

        {/* Right Column: Reusable Lesson Detail Reader (8 cols) */}
        <div className="lg:col-span-8 bg-[#111A2E] border border-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
          
          {/* 1. Lesson Header & 2. Overview */}
          <div className="border-b border-slate-800 pb-5 space-y-3">
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
              <span className="font-mono text-cyan-400">
                {language === 'th' ? `ระดับที่ ${activeLesson.level}` : `Level ${activeLesson.level}`}: {activeLesson.levelName}
              </span>
              <span>·</span>
              <span>{activeLesson.readingTime}</span>
              {completedLessonIds.includes(activeLesson.id) && (
                <>
                  <span>·</span>
                  <span className="text-emerald-400 font-medium flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> {t('learn.completed_badge')}
                  </span>
                </>
              )}
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              {activeLesson.title}
            </h2>

            <p className="text-sm text-slate-300 leading-relaxed">
              {activeLesson.overview}
            </p>
          </div>

          {/* 3. Interactive Educational Animation System & 4. Explanation */}
          <LessonAnimationRouter lessonId={activeLesson.id} language={language} />

          {/* 5. Detailed Content Sections */}
          <div className="space-y-6 text-sm text-slate-300 leading-relaxed">
            {activeLesson.detailedContent.map((sec, idx) => (
              <div key={idx} className="space-y-3">
                <h3 className="text-base font-bold text-white">
                  {sec.sectionTitle}
                </h3>
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="leading-relaxed">
                    {p}
                  </p>
                ))}
                {sec.formulaOrCode && (
                  <div className="p-3.5 rounded-lg bg-[#0A0F1F] border border-slate-800 font-mono text-xs text-cyan-300 overflow-x-auto">
                    {sec.formulaOrCode}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* 6. Key Takeaways / Core Concepts */}
          <div className="p-4 rounded-xl bg-[#0C1428] border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase font-semibold">
              <Layers className="w-3.5 h-3.5 text-cyan-400" />
              <span>{t('learn.core_concepts')}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {activeLesson.keyConcepts.map((kc, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded-md bg-[#111A2E] border border-slate-700/80 text-slate-200 font-medium"
                >
                  {kc}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Check Knowledge Check */}
          <div className="p-5 rounded-xl bg-[#0D1528] border border-cyan-500/20 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-300">
              <HelpCircle className="w-4 h-4 text-cyan-400" />
              <span>{t('learn.knowledge_check')}</span>
            </div>

            <h4 className="text-sm font-semibold text-white">
              {activeLesson.quickCheck.question}
            </h4>

            <div className="space-y-2">
              {activeLesson.quickCheck.options.map((option, optIdx) => {
                const isSelected = quizAnswer === optIdx;
                const isCorrect = optIdx === activeLesson.quickCheck.correctIndex;
                let optionStyle = 'bg-[#111A2E] border-slate-800 text-slate-300 hover:border-slate-700';

                if (showExplanation) {
                  if (isCorrect) {
                    optionStyle = 'bg-emerald-950/60 border-emerald-500 text-emerald-200 font-medium';
                  } else if (isSelected) {
                    optionStyle = 'bg-rose-950/60 border-rose-500 text-rose-200';
                  }
                }

                return (
                  <button
                    key={optIdx}
                    onClick={() => handleAnswerQuiz(optIdx)}
                    className={`w-full p-3 rounded-lg text-left text-xs transition-colors border flex items-center justify-between gap-3 ${optionStyle}`}
                  >
                    <span>{option}</span>
                    {showExplanation && isCorrect && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {showExplanation && (
              <div className="pt-2 text-xs text-slate-300 bg-[#0A0F1F] p-3 rounded-lg border border-slate-800 leading-relaxed">
                <span className="font-semibold text-cyan-300">{t('learn.explanation')} </span>
                {activeLesson.quickCheck.explanation}
              </div>
            )}
          </div>

          {/* Prev / Next Pagination Controls */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
            {prevLesson ? (
              <button
                onClick={() => handleSelectLesson(prevLesson)}
                className="px-4 py-2 rounded-lg bg-[#152238] hover:bg-slate-800 text-xs text-slate-300 flex items-center gap-2 transition-colors border border-slate-800"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{t('learn.prev')}: {prevLesson.title}</span>
              </button>
            ) : <div />}

            {nextLesson ? (
              <button
                onClick={() => handleSelectLesson(nextLesson)}
                className="px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-xs text-slate-950 font-bold flex items-center gap-2 transition-colors"
              >
                <span>{t('learn.next')}: {nextLesson.title}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={onNavigateToSimulation}
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-400 to-sky-400 text-xs text-slate-950 font-bold flex items-center gap-2 transition-colors"
              >
                <span>{t('learn.proceed_to_lab')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
