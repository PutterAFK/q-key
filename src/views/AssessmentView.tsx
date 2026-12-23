import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  ShieldCheck, 
  HelpCircle, 
  Award, 
  CheckCircle2, 
  XCircle, 
  RotateCcw,
  Sparkles,
  Clock,
  ArrowRight,
  ArrowLeft,
  AlertTriangle,
  BookOpen,
  Lock,
  Unlock,
  Check,
  ChevronRight,
  TrendingUp,
  BarChart3,
  Layers,
  FileQuestion,
  GraduationCap
} from 'lucide-react';
import { 
  loadAssessmentState, 
  startOrResumeExamAttempt, 
  recordExamAnswer, 
  submitExamAttempt, 
  resetExamAttempt, 
  checkLearningPrerequisites,
  checkCertificateEligibility,
  markAllLessonsCompleted,
  ExamAttempt
} from '../services/assessmentStore';
import { ExamQuestion, getExamSet, TOPIC_METADATA, AssessmentTopicId } from '../data/examSetsData';
import { useLanguage } from '../context/LanguageContext';

interface AssessmentViewProps {
  onOpenAi: () => void;
  onNavigateToAchievements: (postScore?: number) => void;
  onNavigateToLearningPath?: () => void;
}

type TabMode = 'pre-test' | 'post-test' | 'comparison';

export const AssessmentView: React.FC<AssessmentViewProps> = ({
  onOpenAi,
  onNavigateToAchievements,
  onNavigateToLearningPath,
}) => {
  const { t, language } = useLanguage();

  // Primary tab state: 'pre-test', 'post-test', or 'comparison'
  const [activeTab, setActiveTab] = useState<TabMode>('pre-test');

  // Exam state loaded from persistent assessment store
  const [assessmentState, setAssessmentState] = useState(loadAssessmentState());
  const [prereqs, setPrereqs] = useState(checkLearningPrerequisites());

  // Current active attempt & questions
  const [currentAttempt, setCurrentAttempt] = useState<ExamAttempt | null>(null);
  const [currentQuestions, setCurrentQuestions] = useState<ExamQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);

  // Time remaining in seconds
  const [timeRemaining, setTimeRemaining] = useState<number>(1200);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState<boolean>(false);
  const [showAutoSubmitAlert, setShowAutoSubmitAlert] = useState<boolean>(false);

  // Refresh assessment state and prerequisites
  const refreshState = () => {
    const s = loadAssessmentState();
    setAssessmentState(s);
    setPrereqs(checkLearningPrerequisites());
    return s;
  };

  // Sync tab with available attempt or default
  useEffect(() => {
    const s = refreshState();
    if (activeTab === 'pre-test') {
      if (s.preTestAttempt) {
        const qList = getExamSet(s.preTestAttempt.setId);
        setCurrentAttempt(s.preTestAttempt);
        setCurrentQuestions(qList);
      } else {
        setCurrentAttempt(null);
        setCurrentQuestions([]);
      }
    } else if (activeTab === 'post-test') {
      if (s.postTestAttempt) {
        const qList = getExamSet(s.postTestAttempt.setId);
        setCurrentAttempt(s.postTestAttempt);
        setCurrentQuestions(qList);
      } else {
        setCurrentAttempt(null);
        setCurrentQuestions([]);
      }
    }
  }, [activeTab]);

  // Countdown timer effect
  useEffect(() => {
    if (!currentAttempt || currentAttempt.status !== 'in-progress') return;

    const timerInterval = setInterval(() => {
      const elapsedSeconds = Math.floor((Date.now() - currentAttempt.startedAt) / 1000);
      const remaining = Math.max(0, currentAttempt.durationSeconds - elapsedSeconds);
      setTimeRemaining(remaining);

      // Auto-submit when timer expires
      if (remaining === 0) {
        clearInterval(timerInterval);
        handleAutoSubmit();
      }
    }, 1000);

    return () => clearInterval(timerInterval);
  }, [currentAttempt]);

  // Auto-submit handler
  const handleAutoSubmit = () => {
    if (!currentAttempt || currentAttempt.status !== 'in-progress') return;
    setShowAutoSubmitAlert(true);
    const result = submitExamAttempt(currentAttempt.type);
    if (result) {
      setCurrentAttempt(result.attempt);
      refreshState();
    }
  };

  // Start or resume an exam
  const handleStartExam = (type: 'pre-test' | 'post-test', forceRestart = false) => {
    const { attempt, questions } = startOrResumeExamAttempt(type, forceRestart);
    setCurrentAttempt(attempt);
    setCurrentQuestions(questions);
    setCurrentQuestionIndex(0);
    const elapsed = Math.floor((Date.now() - attempt.startedAt) / 1000);
    setTimeRemaining(Math.max(0, attempt.durationSeconds - elapsed));
    refreshState();
  };

  // Select answer for the current question
  const handleAnswer = (questionId: string, origOptionIndex: number) => {
    if (!currentAttempt || currentAttempt.status !== 'in-progress') return;
    const updated = recordExamAnswer(currentAttempt.type, questionId, origOptionIndex);
    if (updated) {
      setCurrentAttempt({ ...updated });
    }
  };

  // Final manual submission
  const handleFinalSubmit = () => {
    if (!currentAttempt || currentAttempt.status !== 'in-progress') return;
    setIsSubmitModalOpen(false);
    const result = submitExamAttempt(currentAttempt.type);
    if (result) {
      setCurrentAttempt(result.attempt);
      const s = refreshState();
      if (currentAttempt.type === 'post-test' && result.attempt.isPassed) {
        // Automatically check if user wants to view certificate
      }
    }
  };

  // Retake exam
  const handleRetake = (type: 'pre-test' | 'post-test') => {
    resetExamAttempt(type);
    handleStartExam(type, true);
  };

  // Unlock all prerequisites in demo mode
  const handleUnlockPrereqsDemo = () => {
    markAllLessonsCompleted();
    refreshState();
  };

  // Format seconds to mm:ss
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Current question mapping
  const currentQId = currentAttempt?.shuffledQuestionIds[currentQuestionIndex];
  const activeQuestion = currentQuestions.find((q) => q.id === currentQId);
  const activeOptionPermutation = currentAttempt && currentQId
    ? currentAttempt.optionPermutations[currentQId] || [0, 1, 2, 3]
    : [0, 1, 2, 3];

  const totalAnswered = currentAttempt ? Object.keys(currentAttempt.answers).length : 0;
  const unansweredCount = (currentAttempt?.totalQuestions || 20) - totalAnswered;

  // Comparison metrics between Pre and Post
  const preAttempt = assessmentState.preTestAttempt;
  const postAttempt = assessmentState.postTestAttempt;
  const isBothCompleted = preAttempt?.status === 'completed' && postAttempt?.status === 'completed';
  const scoreImprovement = isBothCompleted
    ? postAttempt.percentage - preAttempt.percentage
    : null;

  const certEligibility = checkCertificateEligibility();

  return (
    <div className="space-y-8 py-4">
      
      {/* 1. Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="text-xs font-mono text-cyan-400 mb-1 flex items-center gap-2">
            <FileQuestion className="w-3.5 h-3.5 text-cyan-400" />
            <span>{t('quiz.kicker')}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {t('quiz.title')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-3xl leading-relaxed">
            {t('quiz.desc')}
          </p>
        </div>

        <button
          onClick={onOpenAi}
          className="px-3.5 py-2 rounded-lg bg-purple-950/70 hover:bg-purple-900 text-purple-200 border border-purple-500/30 text-xs font-medium flex items-center gap-1.5 transition-colors self-start md:self-auto"
        >
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          <span>{t('quiz.ask_assessment_ai')}</span>
        </button>
      </div>

      {/* 2. Primary Workflow Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2 text-xs font-mono">
        {/* Pre-Test Tab */}
        <button
          onClick={() => setActiveTab('pre-test')}
          className={`px-4 py-2.5 rounded-xl font-bold transition-all flex items-center gap-2 ${
            activeTab === 'pre-test'
              ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/25'
              : 'bg-[#111A2E] text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          <span>{language === 'th' ? '1. แบบทดสอบก่อนเรียน (Pre-Test)' : '1. Pre-Test Assessment'}</span>
          {preAttempt?.status === 'completed' && (
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_6px_#10B981]" />
          )}
        </button>

        {/* Post-Test Tab */}
        <button
          onClick={() => setActiveTab('post-test')}
          className={`px-4 py-2.5 rounded-xl font-bold transition-all flex items-center gap-2 ${
            activeTab === 'post-test'
              ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/25'
              : 'bg-[#111A2E] text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          {!prereqs.preTestCompleted || !prereqs.learningPathCompleted ? (
            <Lock className="w-3.5 h-3.5 text-slate-500" />
          ) : (
            <Unlock className="w-3.5 h-3.5 text-purple-400" />
          )}
          <span>{language === 'th' ? '2. แบบทดสอบหลังเรียน (Post-Test)' : '2. Post-Test Certification'}</span>
          {postAttempt?.status === 'completed' && (
            <span className={`w-2 h-2 rounded-full ${postAttempt.isPassed ? 'bg-emerald-400' : 'bg-rose-400'}`} />
          )}
        </button>

        {/* Comparison & Growth Tab */}
        <button
          onClick={() => setActiveTab('comparison')}
          className={`px-4 py-2.5 rounded-xl font-bold transition-all flex items-center gap-2 ${
            activeTab === 'comparison'
              ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
              : 'bg-[#111A2E] text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
          <span>{language === 'th' ? '3. เปรียบเทียบผลสัมฤทธิ์ (Pre vs Post)' : '3. Score Comparison & Growth'}</span>
        </button>
      </div>

      {/* Auto Submit Notification Alert */}
      {showAutoSubmitAlert && (
        <div className="p-4 rounded-xl bg-amber-950/60 border border-amber-500/50 text-amber-200 text-xs flex items-center justify-between gap-3 animate-fadeIn">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{t('quiz.auto_submit_notice')}</span>
          </div>
          <button
            onClick={() => setShowAutoSubmitAlert(false)}
            className="text-amber-400 hover:text-white font-bold"
          >
            ✕
          </button>
        </div>
      )}

      {/* =========================================================================
          TAB 1: PRE-TEST WORKFLOW
         ========================================================================= */}
      {activeTab === 'pre-test' && (
        <div className="space-y-6">
          
          {/* State 1: Pre-test Intro & Guidelines (Not Started) */}
          {!currentAttempt && (
            <div className="max-w-3xl mx-auto bg-gradient-to-b from-[#111A2E] to-[#0D1528] border border-cyan-500/30 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
              <div className="space-y-2 text-center sm:text-left">
                <span className="text-xs font-mono px-3 py-1 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                  {t('quiz.set_label')}: {assessmentState.preTestSetId.toUpperCase()}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
                  {t('quiz.pre_intro_title')}
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {t('quiz.pre_intro_desc')}
                </p>
              </div>

              {/* Guidelines Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
                <div className="p-4 rounded-xl bg-[#0A0F1F] border border-slate-800 space-y-1">
                  <div className="text-slate-400">{t('quiz.time_limit_label')}</div>
                  <div className="text-lg font-bold text-white flex items-center gap-2">
                    <Clock className="w-4 h-4 text-cyan-400" />
                    <span>20:00</span>
                  </div>
                  <div className="text-[10px] text-slate-500">Auto-submit when timer expires</div>
                </div>

                <div className="p-4 rounded-xl bg-[#0A0F1F] border border-slate-800 space-y-1">
                  <div className="text-slate-400">Total Questions</div>
                  <div className="text-lg font-bold text-white flex items-center gap-2">
                    <FileQuestion className="w-4 h-4 text-purple-400" />
                    <span>20 Questions</span>
                  </div>
                  <div className="text-[10px] text-slate-500">4 options per question</div>
                </div>

                <div className="p-4 rounded-xl bg-[#0A0F1F] border border-slate-800 space-y-1">
                  <div className="text-slate-400">Passing Criteria</div>
                  <div className="text-lg font-bold text-emerald-400 flex items-center gap-2">
                    <Check className="w-4 h-4" />
                    <span>Diagnostic Only</span>
                  </div>
                  <div className="text-[10px] text-slate-500">No minimum pass required</div>
                </div>
              </div>

              {/* Blueprint Topics Covered */}
              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider">
                  Curriculum Blueprint Topics (Balanced 20 Questions)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {Object.entries(TOPIC_METADATA).map(([key, meta]) => (
                    <div key={key} className="p-2.5 rounded-lg bg-[#0A0F1F] border border-slate-800 flex items-center justify-between text-slate-300 font-mono">
                      <span>{language === 'th' ? meta.nameTh : meta.nameEn}</span>
                      <span className="text-cyan-400 font-bold">{meta.count} Qs</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Start Button */}
              <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-[11px] font-mono text-slate-400">
                  {t('quiz.set_unique_note')}
                </span>
                <button
                  onClick={() => handleStartExam('pre-test')}
                  className="w-full sm:w-auto px-8 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 hover:from-cyan-300 hover:to-sky-300 text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/25 transition-all"
                >
                  <span>{t('quiz.start_pre_btn')}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* State 2: Pre-test In-Progress (Exam Interface) */}
          {currentAttempt && currentAttempt.status === 'in-progress' && (
            <ExamRunner
              attempt={currentAttempt}
              questionIndex={currentQuestionIndex}
              activeQuestion={activeQuestion}
              optionPermutation={activeOptionPermutation}
              timeRemaining={timeRemaining}
              formatTime={formatTime}
              language={language}
              onSelectAnswer={handleAnswer}
              onNextQuestion={() => setCurrentQuestionIndex((idx) => Math.min(idx + 1, currentAttempt.totalQuestions - 1))}
              onPrevQuestion={() => setCurrentQuestionIndex((idx) => Math.max(idx - 1, 0))}
              onJumpToQuestion={(idx) => setCurrentQuestionIndex(idx)}
              onOpenSubmitModal={() => setIsSubmitModalOpen(true)}
              t={t}
            />
          )}

          {/* State 3: Pre-test Completed (Score Summary & Proceed to Learning) */}
          {currentAttempt && currentAttempt.status === 'completed' && (
            <ExamResultView
              attempt={currentAttempt}
              questions={currentQuestions}
              language={language}
              onRetake={() => handleRetake('pre-test')}
              onProceedToLearn={() => onNavigateToLearningPath ? onNavigateToLearningPath() : setActiveTab('post-test')}
              t={t}
            />
          )}

        </div>
      )}

      {/* =========================================================================
          TAB 2: POST-TEST WORKFLOW
         ========================================================================= */}
      {activeTab === 'post-test' && (
        <div className="space-y-6">
          
          {/* Prerequisites Check: Locked Screen */}
          {(!prereqs.preTestCompleted || !prereqs.learningPathCompleted) && !currentAttempt && (
            <div className="max-w-3xl mx-auto bg-[#111A2E] border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
              <div className="flex items-center gap-3 text-rose-400">
                <Lock className="w-6 h-6" />
                <h2 className="text-xl sm:text-2xl font-bold text-white">
                  {t('quiz.post_locked_title')}
                </h2>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {t('quiz.post_locked_desc')}
              </p>

              {/* Checklist */}
              <div className="p-4 rounded-xl bg-[#0A0F1F] border border-slate-800 space-y-3 font-mono text-xs">
                <div className="text-cyan-400 font-bold uppercase tracking-wider">
                  {t('quiz.prereq_heading')}
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2.5 rounded bg-[#111A2E] border border-slate-800/80">
                    <span className="flex items-center gap-2 text-slate-300">
                      {prereqs.preTestCompleted ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <XCircle className="w-4 h-4 text-slate-500" />
                      )}
                      {t('quiz.prereq_pre_test')}
                    </span>
                    <span className={prereqs.preTestCompleted ? 'text-emerald-400' : 'text-slate-500'}>
                      {prereqs.preTestCompleted ? 'COMPLETED' : 'PENDING'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-2.5 rounded bg-[#111A2E] border border-slate-800/80">
                    <span className="flex items-center gap-2 text-slate-300">
                      {prereqs.learningPathCompleted ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <XCircle className="w-4 h-4 text-slate-500" />
                      )}
                      {t('quiz.prereq_learning_path')} ({prereqs.completedLessonCount}/{prereqs.totalLessonCount})
                    </span>
                    <span className={prereqs.learningPathCompleted ? 'text-emerald-400' : 'text-slate-500'}>
                      {prereqs.learningPathCompleted ? 'PASSED' : 'INCOMPLETE'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-2.5 rounded bg-[#111A2E] border border-slate-800/80">
                    <span className="flex items-center gap-2 text-slate-300">
                      {prereqs.mandatoryMissionsCompleted ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <XCircle className="w-4 h-4 text-slate-500" />
                      )}
                      {t('quiz.prereq_missions')}
                    </span>
                    <span className={prereqs.mandatoryMissionsCompleted ? 'text-emerald-400' : 'text-slate-500'}>
                      {prereqs.mandatoryMissionsCompleted ? 'PASSED' : 'PENDING'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Actions: Proceed to Learning or Demo Mode fast-forward */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                <button
                  onClick={handleUnlockPrereqsDemo}
                  className="w-full sm:w-auto px-4 py-2.5 rounded-lg bg-purple-950/70 hover:bg-purple-900 text-purple-300 border border-purple-500/40 text-xs font-mono flex items-center justify-center gap-2 transition-colors"
                  title="Unlock all prerequisites for demonstration/evaluation purposes"
                >
                  <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                  <span>{t('quiz.unlock_demo_btn')}</span>
                </button>

                <button
                  onClick={() => setActiveTab('pre-test')}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Complete Pre-Test First</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* State 1: Post-test Intro & Guidelines (Unlocked & Ready) */}
          {prereqs.preTestCompleted && prereqs.learningPathCompleted && !currentAttempt && (
            <div className="max-w-3xl mx-auto bg-gradient-to-b from-[#111A2E] to-[#0D1528] border border-purple-500/40 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl">
              <div className="space-y-2 text-center sm:text-left">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono px-3 py-1 rounded bg-purple-950 text-purple-300 border border-purple-500/30">
                    {t('quiz.set_label')}: {assessmentState.postTestSetId.toUpperCase()} (Parallel Exam Set)
                  </span>
                  <span className="text-xs font-mono px-3 py-1 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                    DIFFERENT FROM PRE-TEST ({assessmentState.preTestSetId.toUpperCase()})
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
                  {t('quiz.post_intro_title')}
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Congratulations on finishing the learning curriculum! This final comprehensive exam tests your deep mastery across BB84 mechanics, photon polarization, intercept attacks, and key distillation.
                </p>
              </div>

              {/* Guidelines Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
                <div className="p-4 rounded-xl bg-[#0A0F1F] border border-slate-800 space-y-1">
                  <div className="text-slate-400">{t('quiz.time_limit_label')}</div>
                  <div className="text-lg font-bold text-white flex items-center gap-2">
                    <Clock className="w-4 h-4 text-purple-400" />
                    <span>20:00</span>
                  </div>
                  <div className="text-[10px] text-slate-500">Auto-submit when timer expires</div>
                </div>

                <div className="p-4 rounded-xl bg-[#0A0F1F] border border-slate-800 space-y-1">
                  <div className="text-slate-400">Total Questions</div>
                  <div className="text-lg font-bold text-white flex items-center gap-2">
                    <FileQuestion className="w-4 h-4 text-cyan-400" />
                    <span>20 Questions</span>
                  </div>
                  <div className="text-[10px] text-slate-500">Randomized question & option order</div>
                </div>

                <div className="p-4 rounded-xl bg-[#0A0F1F] border border-slate-800 space-y-1">
                  <div className="text-slate-400">Certification Threshold</div>
                  <div className="text-lg font-bold text-emerald-400 flex items-center gap-2">
                    <Award className="w-4 h-4" />
                    <span>Strictly &gt; 65.0%</span>
                  </div>
                  <div className="text-[10px] text-slate-500">65.0% does not pass (14+ required)</div>
                </div>
              </div>

              {/* Start Exam Button */}
              <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-[11px] font-mono text-slate-400">
                  {t('quiz.pass_condition_note')}
                </span>
                <button
                  onClick={() => handleStartExam('post-test')}
                  className="w-full sm:w-auto px-8 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-purple-600/30 transition-all"
                >
                  <span>{t('quiz.start_post_btn')}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* State 2: Post-test In-Progress */}
          {currentAttempt && currentAttempt.status === 'in-progress' && (
            <ExamRunner
              attempt={currentAttempt}
              questionIndex={currentQuestionIndex}
              activeQuestion={activeQuestion}
              optionPermutation={activeOptionPermutation}
              timeRemaining={timeRemaining}
              formatTime={formatTime}
              language={language}
              onSelectAnswer={handleAnswer}
              onNextQuestion={() => setCurrentQuestionIndex((idx) => Math.min(idx + 1, currentAttempt.totalQuestions - 1))}
              onPrevQuestion={() => setCurrentQuestionIndex((idx) => Math.max(idx - 1, 0))}
              onJumpToQuestion={(idx) => setCurrentQuestionIndex(idx)}
              onOpenSubmitModal={() => setIsSubmitModalOpen(true)}
              t={t}
            />
          )}

          {/* State 3: Post-test Completed (Score, Review, & Certificate Eligibility) */}
          {currentAttempt && currentAttempt.status === 'completed' && (
            <ExamResultView
              attempt={currentAttempt}
              questions={currentQuestions}
              language={language}
              onRetake={() => handleRetake('post-test')}
              onViewCertificate={() => onNavigateToAchievements(currentAttempt.percentage)}
              t={t}
            />
          )}

        </div>
      )}

      {/* =========================================================================
          TAB 3: PRE-TEST VS POST-TEST COMPARATIVE ANALYSIS
         ========================================================================= */}
      {activeTab === 'comparison' && (
        <div className="space-y-6">
          <div className="bg-[#111A2E] border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
              <div>
                <span className="text-xs font-mono text-purple-400 uppercase tracking-wider">
                  Academic Analytics
                </span>
                <h2 className="text-2xl font-extrabold text-white mt-1">
                  {language === 'th' ? 'การเปรียบเทียบผลสัมฤทธิ์ทางการเรียนรู้ (Pre-Test vs Post-Test)' : 'Diagnostic Learning Score Comparison'}
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  {t('quiz.score_diff_note')}
                </p>
              </div>

              {certEligibility.isEligible && (
                <button
                  onClick={() => onNavigateToAchievements(postAttempt?.percentage || 0)}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-bold text-xs font-mono flex items-center gap-2 shadow-lg shadow-emerald-500/20 transition-all shrink-0"
                >
                  <Award className="w-4 h-4 fill-current" />
                  <span>Claim Certificate</span>
                </button>
              )}
            </div>

            {/* Score Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
              {/* Pre-Test Card */}
              <div className="p-5 rounded-xl bg-[#0A0F1F] border border-slate-800 space-y-2">
                <span className="text-[10px] uppercase text-slate-400 block">Pre-Test Diagnostic</span>
                <div className="text-3xl font-black text-cyan-300">
                  {preAttempt ? `${preAttempt.percentage}%` : 'Not Taken'}
                </div>
                <div className="text-[11px] text-slate-400">
                  {preAttempt ? `${preAttempt.score} / ${preAttempt.totalQuestions} Questions · Set ${preAttempt.setId.toUpperCase()}` : 'Complete before learning path'}
                </div>
              </div>

              {/* Post-Test Card */}
              <div className="p-5 rounded-xl bg-[#0A0F1F] border border-purple-500/30 space-y-2">
                <span className="text-[10px] uppercase text-slate-400 block">Post-Test Certification</span>
                <div className={`text-3xl font-black ${
                  postAttempt ? (postAttempt.isPassed ? 'text-emerald-400' : 'text-rose-400') : 'text-slate-500'
                }`}>
                  {postAttempt ? `${postAttempt.percentage}%` : 'Locked / Incomplete'}
                </div>
                <div className="text-[11px] text-slate-400">
                  {postAttempt ? `${postAttempt.score} / ${postAttempt.totalQuestions} Questions · Set ${postAttempt.setId.toUpperCase()}` : 'Strict pass threshold > 65%'}
                </div>
              </div>

              {/* Difference / Improvement Card */}
              <div className="p-5 rounded-xl bg-[#0A0F1F] border border-emerald-500/30 space-y-2">
                <span className="text-[10px] uppercase text-slate-400 block">{t('quiz.score_improvement')}</span>
                <div className={`text-3xl font-black ${
                  scoreImprovement !== null ? (scoreImprovement >= 0 ? 'text-emerald-400' : 'text-rose-400') : 'text-slate-500'
                }`}>
                  {scoreImprovement !== null ? `${scoreImprovement > 0 ? '+' : ''}${scoreImprovement} % pts` : '—'}
                </div>
                <div className="text-[11px] text-slate-400">
                  Difference between parallel sets
                </div>
              </div>
            </div>

            {/* Topic by Topic Comparison Breakdown */}
            <div className="space-y-4 pt-2">
              <h3 className="text-sm font-bold text-white font-mono flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-cyan-400" />
                <span>{t('quiz.topic_breakdown_title')}</span>
              </h3>

              <div className="space-y-3 font-mono text-xs">
                {(Object.keys(TOPIC_METADATA) as AssessmentTopicId[]).map((topicId) => {
                  const meta = TOPIC_METADATA[topicId];
                  const preTopic = preAttempt?.topicBreakdown[topicId];
                  const postTopic = postAttempt?.topicBreakdown[topicId];

                  return (
                    <div key={topicId} className="p-4 rounded-xl bg-[#0A0F1F] border border-slate-800 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-white">
                          {language === 'th' ? meta.nameTh : meta.nameEn}
                        </span>
                        <div className="flex items-center gap-4 text-[11px]">
                          <span className="text-cyan-300">
                            Pre: {preTopic ? `${preTopic.percentage}%` : '—'}
                          </span>
                          <span className="text-purple-300">
                            Post: {postTopic ? `${postTopic.percentage}%` : '—'}
                          </span>
                        </div>
                      </div>

                      {/* Double Progress Bars */}
                      <div className="space-y-1.5">
                        <div className="w-full bg-slate-800/80 h-2 rounded-full overflow-hidden">
                          <div
                            className="bg-cyan-400 h-full rounded-full transition-all duration-500"
                            style={{ width: `${preTopic ? preTopic.percentage : 0}%` }}
                          />
                        </div>
                        <div className="w-full bg-slate-800/80 h-2 rounded-full overflow-hidden">
                          <div
                            className="bg-purple-500 h-full rounded-full transition-all duration-500"
                            style={{ width: `${postTopic ? postTopic.percentage : 0}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Certificate Criteria Evaluation Box */}
            <div className="p-5 rounded-xl bg-gradient-to-r from-[#0D1528] to-[#0A0F1F] border border-cyan-500/30 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-cyan-300 uppercase">
                  Institutional Certificate Eligibility Status
                </span>
                <span className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded-full ${
                  certEligibility.isEligible ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40' : 'bg-slate-800 text-slate-400'
                }`}>
                  {certEligibility.isEligible ? 'ELIGIBLE' : 'PENDING REQUIREMENTS'}
                </span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                Official certificates are verifiable on the public ledger. To qualify, students must complete both diagnostic and post-test assessments, finish all mandatory curriculum units, and achieve strictly greater than 65.0% on the final exam.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          SUBMISSION CONFIRMATION MODAL
         ========================================================================= */}
      {isSubmitModalOpen && currentAttempt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md bg-[#111A2E] border border-cyan-500/40 rounded-2xl p-6 space-y-5 shadow-2xl">
            <div className="flex items-center gap-3 text-cyan-400">
              <AlertTriangle className="w-6 h-6" />
              <h3 className="text-lg font-bold text-white">
                {t('quiz.submit_confirm_title')}
              </h3>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              {t('quiz.submit_confirm_msg')}
            </p>

            {/* Answer Status Summary */}
            <div className="p-3.5 rounded-xl bg-[#0A0F1F] border border-slate-800 text-xs font-mono space-y-1.5">
              <div className="flex justify-between text-slate-300">
                <span>Answered:</span>
                <span className="text-emerald-400 font-bold">{totalAnswered} / {currentAttempt.totalQuestions}</span>
              </div>
              {unansweredCount > 0 ? (
                <div className="flex justify-between text-amber-400">
                  <span>Unanswered:</span>
                  <span className="font-bold">{unansweredCount} questions</span>
                </div>
              ) : (
                <div className="text-emerald-400 text-[11px]">
                  All questions have been answered.
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setIsSubmitModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-[#0A0F1F] hover:bg-slate-800 text-slate-300 text-xs font-mono border border-slate-700 transition-colors"
              >
                {t('quiz.cancel_btn')}
              </button>

              <button
                onClick={handleFinalSubmit}
                className="px-5 py-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs font-mono transition-colors shadow-md shadow-cyan-500/25"
              >
                {t('quiz.confirm_submit_btn')}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

// =========================================================================
// SUBCOMPONENT: EXAM RUNNER (Active Test Interface)
// =========================================================================
interface ExamRunnerProps {
  attempt: ExamAttempt;
  questionIndex: number;
  activeQuestion: ExamQuestion | undefined;
  optionPermutation: number[];
  timeRemaining: number;
  formatTime: (sec: number) => string;
  language: string;
  onSelectAnswer: (qId: string, origIdx: number) => void;
  onNextQuestion: () => void;
  onPrevQuestion: () => void;
  onJumpToQuestion: (idx: number) => void;
  onOpenSubmitModal: () => void;
  t: (key: string) => string;
}

const ExamRunner: React.FC<ExamRunnerProps> = ({
  attempt,
  questionIndex,
  activeQuestion,
  optionPermutation,
  timeRemaining,
  formatTime,
  language,
  onSelectAnswer,
  onNextQuestion,
  onPrevQuestion,
  onJumpToQuestion,
  onOpenSubmitModal,
  t,
}) => {
  if (!activeQuestion) {
    return <div className="p-8 text-center text-slate-400 font-mono">Loading examination question...</div>;
  }

  const selectedAnswer = attempt.answers[activeQuestion.id];
  const progressPercent = Math.round(
    (Object.keys(attempt.answers).length / attempt.totalQuestions) * 100
  );

  return (
    <div className="space-y-6">
      
      {/* Top Exam Header Bar: Timer, Progress, Question Counter */}
      <div className="bg-[#111A2E] border border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        
        {/* Question Counter & Topic */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono font-bold px-3 py-1 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30">
            Q {questionIndex + 1} / {attempt.totalQuestions}
          </span>
          <span className="text-xs text-slate-400 font-mono hidden sm:inline">
            Topic: {language === 'th' ? activeQuestion.topicNameTh : activeQuestion.topicNameEn}
          </span>
        </div>

        {/* Countdown Timer with color-coded alerts */}
        <div className={`flex items-center gap-2 font-mono text-sm px-4 py-1.5 rounded-xl border ${
          timeRemaining < 120 
            ? 'bg-rose-950/80 border-rose-500 text-rose-300 animate-pulse font-bold' 
            : timeRemaining < 300 
            ? 'bg-amber-950/60 border-amber-500 text-amber-300 font-bold'
            : 'bg-[#0A0F1F] border-slate-700 text-cyan-300'
        }`}>
          <Clock className="w-4 h-4" />
          <span>{formatTime(timeRemaining)}</span>
        </div>

        {/* Progress bar */}
        <div className="flex items-center gap-3">
          <div className="w-28 sm:w-36 h-2 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
            <div
              className="bg-cyan-400 h-full rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span className="text-xs font-mono text-slate-400">
            {Object.keys(attempt.answers).length} / {attempt.totalQuestions}
          </span>
        </div>

      </div>

      {/* Main Runner Layout: 12 Cols (Question 8 cols, Navigator 4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Active Question & 4 Choices (8 Cols) */}
        <div className="lg:col-span-8 bg-[#111A2E] border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
          
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400">
              <span className="text-cyan-400">
                {attempt.type === 'pre-test' ? 'Diagnostic Pre-Test' : 'Post-Test Certification'} · Set {attempt.setId.toUpperCase()}
              </span>
              <span className="px-2 py-0.5 rounded bg-[#0A0F1F] border border-slate-800 text-[10px]">
                {activeQuestion.difficulty}
              </span>
            </div>

            {/* Question Heading */}
            <h3 className="text-base sm:text-lg font-bold text-white leading-relaxed">
              {language === 'th' ? activeQuestion.questionTh : activeQuestion.questionEn}
            </h3>
          </div>

          {/* 4 Answer Options (Mapped via Randomized Permutation) */}
          <div className="space-y-3">
            {optionPermutation.map((origOptionIdx, displayIdx) => {
              const optionText = language === 'th'
                ? activeQuestion.optionsTh[origOptionIdx]
                : activeQuestion.optionsEn[origOptionIdx];
              const isSelected = selectedAnswer === origOptionIdx;
              const letter = String.fromCharCode(65 + displayIdx);

              return (
                <button
                  key={displayIdx}
                  onClick={() => onSelectAnswer(activeQuestion.id, origOptionIdx)}
                  className={`w-full p-4 rounded-xl text-left text-xs transition-all border flex items-center gap-3.5 ${
                    isSelected
                      ? 'bg-cyan-950/80 border-cyan-400 text-white shadow-lg shadow-cyan-950/50 font-semibold'
                      : 'bg-[#0A0F1F] border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900/60'
                  }`}
                >
                  <span className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 text-xs font-mono font-bold ${
                    isSelected
                      ? 'bg-cyan-400 text-slate-950 border-cyan-300'
                      : 'border-slate-700 bg-slate-800/80 text-slate-400'
                  }`}>
                    {letter}
                  </span>
                  <span className="leading-relaxed">{optionText}</span>
                </button>
              );
            })}
          </div>

          {/* Bottom Nav: Prev, Next, Submit */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-800">
            <button
              onClick={onPrevQuestion}
              disabled={questionIndex === 0}
              className="px-4 py-2.5 rounded-xl bg-[#0A0F1F] hover:bg-slate-800 text-slate-300 disabled:opacity-30 disabled:cursor-not-allowed text-xs font-mono flex items-center gap-2 border border-slate-800 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t('learn.prev')}</span>
            </button>

            {questionIndex < attempt.totalQuestions - 1 ? (
              <button
                onClick={onNextQuestion}
                className="px-6 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs font-mono flex items-center gap-2 transition-colors shadow-md shadow-cyan-500/20"
              >
                <span>{t('learn.next')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={onOpenSubmitModal}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 text-slate-950 font-bold text-xs font-mono flex items-center gap-2 transition-colors shadow-lg shadow-emerald-500/30"
              >
                <span>Submit Exam</span>
                <Check className="w-4 h-4" />
              </button>
            )}
          </div>

        </div>

        {/* Right Column: Question Navigator Grid (4 Cols) */}
        <div className="lg:col-span-4 bg-[#111A2E] border border-slate-800 rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between text-xs font-mono text-slate-300 border-b border-slate-800 pb-3">
            <span className="font-bold flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-cyan-400" />
              {t('quiz.question_navigator')}
            </span>
            <span className="text-slate-400">
              {Object.keys(attempt.answers).length} / {attempt.totalQuestions}
            </span>
          </div>

          {/* 1 to 20 Navigator Buttons Grid */}
          <div className="grid grid-cols-5 gap-2 font-mono text-xs">
            {attempt.shuffledQuestionIds.map((qId, idx) => {
              const isCurrent = idx === questionIndex;
              const isAnswered = attempt.answers[qId] !== undefined;

              return (
                <button
                  key={qId}
                  onClick={() => onJumpToQuestion(idx)}
                  className={`h-9 rounded-lg font-bold transition-all border flex items-center justify-center ${
                    isCurrent
                      ? 'bg-cyan-400 text-slate-950 border-white ring-2 ring-cyan-400 shadow-md scale-105'
                      : isAnswered
                      ? 'bg-emerald-950/70 text-emerald-300 border-emerald-600/40 hover:bg-emerald-900/60'
                      : 'bg-[#0A0F1F] text-slate-400 border-slate-800 hover:bg-slate-800'
                  }`}
                  title={`Question ${idx + 1}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="pt-2 text-[11px] font-mono text-slate-400 space-y-1.5 border-t border-slate-800">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-cyan-400" />
              <span>Current Question</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-emerald-950 border border-emerald-500/40" />
              <span>Answered</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-[#0A0F1F] border border-slate-800" />
              <span>Unanswered</span>
            </div>
          </div>

          {/* Direct Submit Button from Navigator */}
          <div className="pt-2">
            <button
              onClick={onOpenSubmitModal}
              className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-cyan-500 hover:text-slate-950 text-slate-300 font-bold text-xs font-mono transition-all border border-slate-700"
            >
              Finish & Review Submission
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};

// =========================================================================
// SUBCOMPONENT: EXAM RESULT & SCIENTIFIC QUESTION REVIEW
// =========================================================================
interface ExamResultViewProps {
  attempt: ExamAttempt;
  questions: ExamQuestion[];
  language: string;
  onRetake: () => void;
  onProceedToLearn?: () => void;
  onViewCertificate?: () => void;
  t: (key: string) => string;
}

const ExamResultView: React.FC<ExamResultViewProps> = ({
  attempt,
  questions,
  language,
  onRetake,
  onProceedToLearn,
  onViewCertificate,
  t,
}) => {
  const isPost = attempt.type === 'post-test';
  const isPassed = attempt.isPassed;
  const questionMap = new Map(questions.map((q) => [q.id, q]));

  return (
    <div className="space-y-6">
      
      {/* 1. Score Summary Banner */}
      <div className={`p-6 sm:p-8 rounded-2xl border flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl ${
        isPost
          ? isPassed
            ? 'bg-gradient-to-r from-emerald-950/60 to-[#0A0F1F] border-emerald-500/60 text-emerald-200'
            : 'bg-gradient-to-r from-rose-950/60 to-[#0A0F1F] border-rose-500/60 text-rose-200'
          : 'bg-gradient-to-r from-cyan-950/60 to-[#0A0F1F] border-cyan-500/40 text-cyan-200'
      }`}>
        <div className="space-y-2 text-center sm:text-left">
          <div className="text-xs font-mono uppercase tracking-widest font-bold">
            {isPost ? t('quiz.post_res_title') : t('quiz.pre_res_title')} · Set {attempt.setId.toUpperCase()}
          </div>
          <div className="text-3xl sm:text-4xl font-black text-white">
            {attempt.score} / {attempt.totalQuestions} {t('quiz.correct_label')}{' '}
            <span className="text-cyan-300">({attempt.percentage}%)</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
            {isPost
              ? isPassed
                ? t('quiz.post_passed_msg')
                : t('quiz.post_failed_msg')
              : t('quiz.pre_completed_msg')}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
          <button
            onClick={onRetake}
            className="px-4 py-2.5 rounded-xl bg-[#0A0F1F] hover:bg-slate-800 text-slate-300 text-xs font-mono border border-slate-700 flex items-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t('quiz.retake_btn')}</span>
          </button>

          {!isPost && onProceedToLearn && (
            <button
              onClick={onProceedToLearn}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 hover:from-cyan-300 hover:to-sky-300 text-slate-950 font-bold text-xs font-mono flex items-center gap-2 shadow-lg shadow-cyan-500/25 transition-all"
            >
              <span>{t('quiz.proceed_to_learn')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          {isPost && isPassed && onViewCertificate && (
            <button
              onClick={onViewCertificate}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 text-slate-950 font-bold text-xs font-mono flex items-center gap-2 shadow-lg shadow-emerald-500/25 transition-all"
            >
              <Award className="w-4 h-4" />
              <span>{t('quiz.view_cert_btn')}</span>
            </button>
          )}
        </div>
      </div>

      {/* 2. Topic Breakdown Grid */}
      <div className="bg-[#111A2E] border border-slate-800 rounded-2xl p-6 space-y-4">
        <h3 className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-cyan-400" />
          <span>{t('quiz.topic_breakdown_title')}</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs font-mono">
          {(Object.keys(attempt.topicBreakdown) as AssessmentTopicId[]).map((topicId) => {
            const topic = attempt.topicBreakdown[topicId];
            const meta = TOPIC_METADATA[topicId];
            return (
              <div key={topicId} className="p-3.5 rounded-xl bg-[#0A0F1F] border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-slate-300">
                  <span className="font-semibold line-clamp-1">{language === 'th' ? meta.nameTh : meta.nameEn}</span>
                  <span className="text-cyan-400 font-bold">{topic.percentage}%</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-cyan-400 h-full rounded-full"
                    style={{ width: `${topic.percentage}%` }}
                  />
                </div>
                <div className="text-[10px] text-slate-500">
                  {topic.correct} / {topic.total} questions correct
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Question by Question Scientific Review */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs font-mono text-slate-300 px-1">
          <span className="font-bold uppercase tracking-wider text-cyan-400">
            {t('quiz.review_questions_title')}
          </span>
          <span>{attempt.totalQuestions} Questions Evaluated</span>
        </div>

        <div className="space-y-4">
          {attempt.shuffledQuestionIds.map((qId, index) => {
            const q = questionMap.get(qId);
            if (!q) return null;

            const userAnswer = attempt.answers[qId];
            const isCorrect = userAnswer === q.correctAnswerIndex;
            const permutation = attempt.optionPermutations[qId] || [0, 1, 2, 3];

            return (
              <div
                key={qId}
                className={`p-6 rounded-2xl border transition-all space-y-4 ${
                  isCorrect
                    ? 'bg-[#0D1528] border-emerald-500/40'
                    : 'bg-[#111A2E] border-rose-500/40'
                }`}
              >
                {/* Header */}
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-cyan-300 font-bold">
                    Question {index + 1} of {attempt.totalQuestions} · {language === 'th' ? q.topicNameTh : q.topicNameEn}
                  </span>
                  <span className={`px-2.5 py-0.5 rounded-full font-bold flex items-center gap-1 ${
                    isCorrect
                      ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30'
                      : 'bg-rose-950 text-rose-300 border border-rose-500/30'
                  }`}>
                    {isCorrect ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                    <span>{isCorrect ? 'Correct' : 'Incorrect'}</span>
                  </span>
                </div>

                {/* Question */}
                <h4 className="text-sm sm:text-base font-bold text-white leading-relaxed">
                  {language === 'th' ? q.questionTh : q.questionEn}
                </h4>

                {/* 4 Choices Review */}
                <div className="space-y-2 text-xs">
                  {permutation.map((origOptionIdx, displayIdx) => {
                    const isUserChoice = userAnswer === origOptionIdx;
                    const isRightAnswer = origOptionIdx === q.correctAnswerIndex;
                    const letter = String.fromCharCode(65 + displayIdx);
                    const optionText = language === 'th' ? q.optionsTh[origOptionIdx] : q.optionsEn[origOptionIdx];

                    let boxClass = 'bg-[#0A0F1F] border-slate-800 text-slate-400';
                    if (isRightAnswer) {
                      boxClass = 'bg-emerald-950/70 border-emerald-500 text-emerald-200 font-bold';
                    } else if (isUserChoice && !isCorrect) {
                      boxClass = 'bg-rose-950/70 border-rose-500 text-rose-200 line-through';
                    }

                    return (
                      <div
                        key={displayIdx}
                        className={`p-3 rounded-xl border flex items-center justify-between gap-3 ${boxClass}`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="w-5 h-5 rounded border border-slate-700 flex items-center justify-center shrink-0 font-mono text-[11px]">
                            {letter}
                          </span>
                          <span>{optionText}</span>
                        </div>
                        {isRightAnswer && (
                          <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase shrink-0">
                            {t('quiz.correct_answer')}
                          </span>
                        )}
                        {isUserChoice && !isCorrect && (
                          <span className="text-[10px] font-mono text-rose-400 font-bold uppercase shrink-0">
                            {t('quiz.your_answer')}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Scientific Explanation */}
                <div className="p-3.5 rounded-xl bg-[#080D1A] border border-cyan-500/30 text-xs leading-relaxed text-slate-300">
                  <span className="font-bold text-cyan-300 block mb-1 font-mono">
                    {t('learn.explanation')}
                  </span>
                  {language === 'th' ? q.explanationTh : q.explanationEn}
                </div>

              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
