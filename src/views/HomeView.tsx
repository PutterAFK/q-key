import React from 'react';
import { 
  Atom, 
  ArrowRight, 
  ShieldCheck, 
  Cpu, 
  BookOpen, 
  Lock, 
  Sparkles, 
  Layers, 
  Database
} from 'lucide-react';
import { NavigationPage } from '../types';
import { getCurriculumLevels, getLocalizedCaseStudies, getLocalizedResearch } from '../data/localizedData';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { loadAssessmentState } from '../services/assessmentStore';

interface HomeViewProps {
  onNavigate: (page: NavigationPage) => void;
  onOpenAi: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate, onOpenAi }) => {
  const { t, language } = useLanguage();
  const { user } = useAuth();
  const curriculumLevels = getCurriculumLevels(language);
  const caseStudies = getLocalizedCaseStudies(language);
  const researchDocs = getLocalizedResearch(language);
  const assessmentState = loadAssessmentState();
  const isPreTestCompleted = assessmentState.preTestAttempt?.status === 'completed';

  return (
    <div className="space-y-14 lg:space-y-20 py-8">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#111A2E] via-[#0D1527] to-[#0A0F1F] border border-cyan-500/20 p-6 sm:p-10 lg:p-14 shadow-[0_0_50px_rgba(0,229,255,0.06)]">
        {/* Subtle quantum grid + ambient glow */}
        <div className="absolute inset-0 quantum-grid pointer-events-none opacity-80" />
        <div className="absolute -top-24 right-1/4 w-96 h-96 bg-cyan-500/12 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 right-0 w-80 h-80 bg-purple-500/12 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            {user && (
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-xs text-emerald-300 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>
                  {language === 'th' ? `ยินดีต้อนรับ, ${user.displayName}` : `Welcome back, ${user.displayName}`}
                </span>
              </div>
            )}

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-cyan-950/80 border border-cyan-500/30 text-xs font-mono text-cyan-300">
              <Atom className="w-3.5 h-3.5 text-cyan-400" />
              <span>{t('home.badge')}</span>
            </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.2]" style={{ textWrap: 'balance' }}>
            {t('home.hero_title_1')}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400">
              {t('home.hero_title_accent')}
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            {t('home.hero_desc')}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            {!isPreTestCompleted ? (
              <button
                onClick={() => onNavigate('assessment')}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 hover:from-cyan-300 hover:to-sky-300 text-slate-950 font-bold text-sm flex items-center gap-2 shadow-[0_0_25px_rgba(0,229,255,0.35)] transition-all"
              >
                <BookOpen className="w-4 h-4" />
                <span>{language === 'th' ? 'ทำแบบทดสอบก่อนเรียน (Pre-Test)' : 'Step 1: Take Pre-Test Diagnostic'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => onNavigate('learning-path')}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 hover:from-cyan-300 hover:to-sky-300 text-slate-950 font-bold text-sm flex items-center gap-2 shadow-[0_0_25px_rgba(0,229,255,0.35)] transition-all"
              >
                <BookOpen className="w-4 h-4" />
                <span>{t('home.btn_start_learning')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

            <button
              onClick={() => onNavigate('simulation')}
              className="px-6 py-3 rounded-xl bg-[#152238] hover:bg-[#1A2C49] text-white border border-cyan-500/30 hover:border-cyan-400 font-semibold text-sm flex items-center gap-2 transition-all shadow-sm"
            >
              <Cpu className="w-4 h-4 text-cyan-400" />
              <span>{t('home.btn_explore_bb84')}</span>
            </button>

            <button
              onClick={() => onNavigate('qkey-ai')}
              className="px-4 py-3 rounded-xl bg-purple-950/50 hover:bg-purple-900/60 text-purple-200 border border-purple-500/30 font-medium text-sm flex items-center gap-2 transition-all hover:border-purple-400"
            >
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>{t('home.btn_launch_ai')}</span>
            </button>
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> {t('home.tag_info_sec')}
            </span>
            <span className="flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-cyan-400" /> {t('home.tag_otp')}
            </span>
            <span className="flex items-center gap-1.5">
              <Atom className="w-4 h-4 text-purple-400" /> {t('home.tag_no_cloning')}
            </span>
          </div>
          </div>

          {/* Right-side Quantum BB84 Visual Card */}
          <div className="lg:col-span-5">
            <div className="quantum-card animate-float-slow rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-cyan-300 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                  BB84 Live States
                </span>
                <span className="px-2 py-0.5 rounded bg-slate-900/90 border border-slate-700 text-slate-400">
                  QBER &lt; 11%
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { ket: '|0⟩', angle: '0°', basis: '+', label: 'Horizontal', color: 'text-cyan-300 border-cyan-500/30 bg-cyan-950/30' },
                  { ket: '|1⟩', angle: '90°', basis: '+', label: 'Vertical', color: 'text-sky-300 border-sky-500/30 bg-sky-950/30' },
                  { ket: '|+⟩', angle: '45°', basis: '×', label: 'Diagonal +', color: 'text-purple-300 border-purple-500/30 bg-purple-950/30' },
                  { ket: '|-⟩', angle: '135°', basis: '×', label: 'Diagonal -', color: 'text-indigo-300 border-indigo-500/30 bg-indigo-950/30' },
                ].map((state) => (
                  <div
                    key={state.ket}
                    className={`rounded-xl border p-3.5 text-center space-y-1 transition-transform hover:scale-[1.03] ${state.color}`}
                  >
                    <div className="text-lg font-mono font-bold text-white">{state.ket}</div>
                    <div className="text-xs font-mono opacity-90">
                      Basis {state.basis} · {state.angle}
                    </div>
                    <div className="text-[10px] text-slate-400">{state.label}</div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => onNavigate('simulation')}
                className="w-full py-2 rounded-lg bg-[#0A0F1F]/90 hover:bg-cyan-950/60 border border-cyan-500/25 hover:border-cyan-400/60 text-xs font-mono text-cyan-300 flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>{language === 'th' ? 'ทดลองส่งโฟตอนจริง →' : 'Launch Interactive Simulator →'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STANDARDIZED LEARNING & CERTIFICATION WORKFLOW ROADMAP */}
      <section className="p-6 sm:p-8 rounded-2xl bg-[#0D1528] border border-cyan-500/30 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest font-semibold">
              Official Academic Roadmap
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-white mt-0.5">
              {language === 'th' ? 'ลำดับขั้นตอนการเรียนรู้และการรับรองวุฒิบัตร Q-KEY' : 'Q-KEY Learning & Certification Pathway'}
            </h2>
          </div>
          <span className="text-xs font-mono px-2.5 py-1 rounded bg-[#0A0F1F] text-slate-400 border border-slate-800">
            {isPreTestCompleted ? (language === 'th' ? 'ผ่าน Pre-Test แล้ว' : 'Pre-Test Completed') : (language === 'th' ? 'รอเริ่ม Pre-Test' : 'Pre-Test Pending')}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 text-xs font-mono">
          {[
            { id: 1, nameEn: 'Home', nameTh: 'หน้าแรก', page: 'home' as NavigationPage, status: 'completed' },
            { id: 2, nameEn: 'Pre-Test', nameTh: 'แบบทดสอบก่อนเรียน', page: 'assessment' as NavigationPage, status: isPreTestCompleted ? 'completed' : 'active' },
            { id: 3, nameEn: 'Learning Path', nameTh: 'บทเรียน 22 บท', page: 'learning-path' as NavigationPage, status: isPreTestCompleted ? 'active' : 'pending' },
            { id: 4, nameEn: 'Knowledge Checks', nameTh: 'ควิซท้ายบทเรียน', page: 'learning-path' as NavigationPage, status: 'pending' },
            { id: 5, nameEn: 'Missions', nameTh: 'ภารกิจปฏิบัติการ', page: 'missions' as NavigationPage, status: 'pending' },
            { id: 6, nameEn: 'BB84 Lab', nameTh: 'ห้องทดลอง BB84', page: 'simulation' as NavigationPage, status: 'pending' },
            { id: 7, nameEn: 'Post-Test', nameTh: 'สอบหลังเรียน >65%', page: 'assessment' as NavigationPage, status: 'pending' },
            { id: 8, nameEn: 'Certificate', nameTh: 'รับใบรับรอง', page: 'achievements' as NavigationPage, status: 'pending' },
          ].map((step) => (
            <button
              key={step.id}
              onClick={() => onNavigate(step.page)}
              className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between min-h-[92px] ${
                step.status === 'completed'
                  ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200 hover:bg-emerald-950/60'
                  : step.status === 'active'
                  ? 'bg-cyan-950/70 border-cyan-400 text-white shadow-md shadow-cyan-950/40 hover:bg-cyan-900/60'
                  : 'bg-[#0A0F1F] border-slate-800 text-slate-400 hover:bg-slate-900 hover:text-slate-300'
              }`}
            >
              <div className="flex items-center justify-between w-full text-[10px]">
                <span className={step.status === 'active' ? 'text-cyan-300 font-bold' : 'text-slate-500'}>0{step.id}</span>
                <span className={`w-2 h-2 rounded-full ${
                  step.status === 'completed' ? 'bg-emerald-400' : step.status === 'active' ? 'bg-cyan-400 animate-pulse' : 'bg-slate-700'
                }`} />
              </div>
              <div className="font-bold text-white text-[11px] line-clamp-2 mt-1">
                {language === 'th' ? step.nameTh : step.nameEn}
              </div>
              <span className="text-[9px] text-slate-500 uppercase mt-1">
                {step.status === 'completed' ? 'Done' : step.status === 'active' ? 'Current' : 'Step'}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 3. THE BB84 PROTOCOL INTRO & CONCEPT STRIP */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">
              {t('home.protocol_kicker')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              {t('home.protocol_title')}
            </h2>
          </div>
          <button
            onClick={() => onNavigate('simulation')}
            className="text-xs font-medium text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
          >
            {t('home.protocol_link')} <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-5 rounded-xl bg-[#111A2E] border border-slate-800 space-y-3">
            <div className="text-xs font-mono text-purple-400 font-semibold">{t('home.stage1_num')}</div>
            <h3 className="text-sm font-bold text-white">{t('home.stage1_title')}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              {t('home.stage1_desc')}
            </p>
            <div className="text-[11px] font-mono text-slate-400 bg-[#0A0F1F] p-2 rounded border border-slate-800">
              {t('home.stage1_tag')}
            </div>
          </div>

          <div className="p-5 rounded-xl bg-[#111A2E] border border-slate-800 space-y-3">
            <div className="text-xs font-mono text-cyan-400 font-semibold">{t('home.stage2_num')}</div>
            <h3 className="text-sm font-bold text-white">{t('home.stage2_title')}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              {t('home.stage2_desc')}
            </p>
            <div className="text-[11px] font-mono text-slate-400 bg-[#0A0F1F] p-2 rounded border border-slate-800">
              {t('home.stage2_tag')}
            </div>
          </div>

          <div className="p-5 rounded-xl bg-[#111A2E] border border-slate-800 space-y-3">
            <div className="text-xs font-mono text-sky-400 font-semibold">{t('home.stage3_num')}</div>
            <h3 className="text-sm font-bold text-white">{t('home.stage3_title')}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              {t('home.stage3_desc')}
            </p>
            <div className="text-[11px] font-mono text-slate-400 bg-[#0A0F1F] p-2 rounded border border-slate-800">
              {t('home.stage3_tag')}
            </div>
          </div>

          <div className="p-5 rounded-xl bg-[#111A2E] border border-slate-800 space-y-3">
            <div className="text-xs font-mono text-emerald-400 font-semibold">{t('home.stage4_num')}</div>
            <h3 className="text-sm font-bold text-white">{t('home.stage4_title')}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              {t('home.stage4_desc')}
            </p>
            <div className="text-[11px] font-mono text-slate-400 bg-[#0A0F1F] p-2 rounded border border-slate-800">
              {t('home.stage4_tag')}
            </div>
          </div>
        </div>
      </section>

      {/* 3. LEARNING PATH OVERVIEW */}
      <section className="space-y-6">
        <div>
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">
            {t('home.syllabus_kicker')}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            {t('home.syllabus_title')}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {curriculumLevels.map((tier) => (
            <div
              key={tier.level}
              className="p-6 rounded-xl bg-[#111A2E] border border-slate-800 hover:border-cyan-500/40 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="text-xs font-mono text-cyan-400">
                  {tier.badge}
                </div>
                <h3 className="text-lg font-bold text-white leading-snug">{tier.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {tier.subtitle}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <span className="text-[11px] text-slate-400 font-mono">
                  {language === 'th'
                    ? (tier.level === 1 ? '6 บทเรียน' : tier.level === 2 ? '7 บทเรียน' : '9 บทเรียน')
                    : (tier.level === 1 ? '6 Lessons' : tier.level === 2 ? '7 Lessons' : '9 Lessons')}
                </span>
                <button
                  onClick={() => onNavigate('learning-path')}
                  className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
                >
                  {t('home.view_level')} {tier.level} <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. REAL-WORLD APPLICATIONS HIGHLIGHT */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">
              {t('home.empirical_kicker')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              {t('home.empirical_title')}
            </h2>
          </div>
          <button
            onClick={() => onNavigate('applications')}
            className="text-xs font-medium text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
          >
            {t('home.all_case_studies')} <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {caseStudies.map((cs) => (
            <div
              key={cs.id}
              className="p-6 rounded-xl bg-[#111A2E] border border-slate-800 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="text-xs text-slate-400">
                  <span>{cs.timeline}</span>
                  <span className="mx-1.5">·</span>
                  <span>{cs.country}</span>
                </div>
                <h3 className="text-base font-bold text-white">{cs.title}</h3>
                <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
                  {cs.overview}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800/80 space-y-2">
                <div className="text-[11px] text-cyan-300 font-mono">
                  {cs.experimentalResults.keyRate}
                </div>
                <button
                  onClick={() => onNavigate('applications')}
                  className="text-xs font-medium text-slate-300 hover:text-cyan-300 flex items-center gap-1"
                >
                  {t('home.inspect_case_study')} <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. RESEARCH HIGHLIGHTS */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">
              {t('home.research_kicker')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              {t('home.research_title')}
            </h2>
          </div>
          <button
            onClick={() => onNavigate('research')}
            className="text-xs font-medium text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
          >
            {t('home.view_bibliography')} <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {researchDocs.slice(0, 4).map((doc) => (
            <div
              key={doc.id}
              className="p-5 rounded-xl bg-[#111A2E] border border-slate-800 space-y-2.5"
            >
              <div className="text-xs text-slate-400">
                <span>{doc.year}</span>
                <span className="mx-1.5">·</span>
                <span>{doc.category}</span>
                <span className="mx-1.5">·</span>
                <span className="text-cyan-400 font-medium">{doc.verificationStatus}</span>
              </div>
              <h3 className="text-sm font-bold text-white leading-snug">{doc.title}</h3>
              <p className="text-xs text-slate-400 line-clamp-2">{doc.abstract}</p>
              <div className="pt-1 text-[11px] font-mono text-slate-400">
                DOI: {doc.doi}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. REAL PLATFORM STATISTICS SECTION (HONEST EMPTY STATE) */}
      <section className="p-8 rounded-xl bg-[#0D152A] border border-slate-800 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Database className="w-4 h-4 text-cyan-400" />
              {t('home.telemetry_title')}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              {t('home.telemetry_sub')}
            </p>
          </div>
          <div className="text-[11px] font-mono text-slate-400 bg-slate-900 px-3 py-1.5 rounded border border-slate-800">
            {t('home.storage_engine_label')}
          </div>
        </div>

        <div className="p-8 rounded-lg bg-[#0A0F1F] border border-dashed border-slate-800 text-center space-y-3">
          <div className="w-10 h-10 mx-auto rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400">
            <Layers className="w-5 h-5" />
          </div>
          <div className="max-w-md mx-auto space-y-1">
            <h4 className="text-sm font-semibold text-slate-200">
              {t('home.empty_stats_title')}
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              {t('home.empty_stats_desc')}
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};
