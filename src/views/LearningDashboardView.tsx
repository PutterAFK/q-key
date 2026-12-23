import React from 'react';
import { 
  BarChart3, 
  BookOpen, 
  Award, 
  Cpu, 
  SlidersHorizontal, 
  Sparkles, 
  Database,
  ArrowRight
} from 'lucide-react';
import { NavigationPage } from '../types';
import { getCurriculumLevels, getLocalizedMission } from '../data/localizedData';
import { useLanguage } from '../context/LanguageContext';

interface LearningDashboardViewProps {
  onNavigate: (page: NavigationPage) => void;
  onOpenAi: () => void;
}

export const LearningDashboardView: React.FC<LearningDashboardViewProps> = ({
  onNavigate,
  onOpenAi,
}) => {
  const { t, language } = useLanguage();
  const curriculumLevels = getCurriculumLevels(language);

  return (
    <div className="space-y-8 py-4">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="text-xs font-mono text-cyan-400 mb-1">
            {t('dash.kicker')}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            {t('dash.title')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
            {t('dash.desc')}
          </p>
        </div>

        <button
          onClick={onOpenAi}
          className="px-3.5 py-2 rounded-lg bg-purple-950/70 hover:bg-purple-900 text-purple-200 border border-purple-500/30 text-xs font-medium flex items-center gap-1.5 transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          <span>{t('dash.ask_coach')}</span>
        </button>
      </div>

      {/* Honest Backend Telemetry Banner */}
      <div className="p-4 rounded-xl bg-[#0D1528] border border-cyan-500/20 text-xs text-slate-300 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Database className="w-4 h-4 text-cyan-400 shrink-0" />
          <span>
            {t('dash.backend_telemetry')}
          </span>
        </div>
        <span className="text-[10px] font-mono text-slate-400 hidden sm:inline">
          {t('dash.sync_status')}
        </span>
      </div>

      {/* 4 KPI Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
        <div className="p-5 rounded-xl bg-[#111A2E] border border-slate-800">
          <div className="text-[10px] text-slate-400 uppercase">{t('dash.modules_kpi')}</div>
          <div className="text-2xl font-bold text-white mt-1">1 / 22</div>
          <div className="text-[10px] text-cyan-400 mt-1">{t('dash.level1_init')}</div>
        </div>

        <div className="p-5 rounded-xl bg-[#111A2E] border border-slate-800">
          <div className="text-[10px] text-slate-400 uppercase">{t('dash.pre_kpi')}</div>
          <div className="text-2xl font-bold text-slate-300 mt-1">
            {language === 'th' ? 'รอดำเนินการ' : 'Pending'}
          </div>
          <div className="text-[10px] text-slate-500 mt-1">{t('dash.baseline_qs')}</div>
        </div>

        <div className="p-5 rounded-xl bg-[#111A2E] border border-slate-800">
          <div className="text-[10px] text-slate-400 uppercase">{t('dash.post_kpi')}</div>
          <div className="text-2xl font-bold text-slate-300 mt-1">—</div>
          <div className="text-[10px] text-slate-500 mt-1">{t('dash.complete_post')}</div>
        </div>

        <div className="p-5 rounded-xl bg-[#111A2E] border border-slate-800">
          <div className="text-[10px] text-slate-400 uppercase">{t('dash.cert_kpi')}</div>
          <div className="text-sm font-bold text-amber-400 mt-2">{t('dash.pending_req')}</div>
          <div className="text-[10px] text-slate-500 mt-1">{t('dash.complete_post')}</div>
        </div>
      </div>

      {/* 2-Column Split: Curriculum Progress & Mission History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Module 1: Curriculum Pacing */}
        <div className="p-6 rounded-xl bg-[#111A2E] border border-slate-800 space-y-4">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-cyan-400 font-semibold flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" /> {t('dash.curr_prog_title')}
            </span>
            <button
              onClick={() => onNavigate('learning-path')}
              className="hover:text-cyan-300 flex items-center gap-1 text-[11px]"
            >
              <span>{t('dash.view_syllabus')}</span> <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-4 text-xs">
            <div className="space-y-1.5">
              <div className="flex justify-between text-slate-300 font-mono">
                <span>{curriculumLevels[0]?.title}</span>
                <span className="text-cyan-300 font-bold">
                  {language === 'th' ? '1 / 6 บทเรียน' : '1 / 6 lessons'}
                </span>
              </div>
              <div className="w-full bg-[#0A0F1F] h-2 rounded-full overflow-hidden">
                <div className="bg-cyan-400 h-full rounded-full" style={{ width: '16%' }} />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-slate-300 font-mono">
                <span>{curriculumLevels[1]?.title}</span>
                <span className="text-slate-500">
                  {language === 'th' ? '0 / 7 บทเรียน' : '0 / 7 lessons'}
                </span>
              </div>
              <div className="w-full bg-[#0A0F1F] h-2 rounded-full overflow-hidden">
                <div className="bg-purple-400 h-full rounded-full" style={{ width: '0%' }} />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-slate-300 font-mono">
                <span>{curriculumLevels[2]?.title}</span>
                <span className="text-slate-500">
                  {language === 'th' ? '0 / 9 บทเรียน' : '0 / 9 lessons'}
                </span>
              </div>
              <div className="w-full bg-[#0A0F1F] h-2 rounded-full overflow-hidden">
                <div className="bg-sky-400 h-full rounded-full" style={{ width: '0%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Module 2: Mission Telemetry */}
        <div className="p-6 rounded-xl bg-[#111A2E] border border-slate-800 space-y-4">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-purple-400 font-semibold flex items-center gap-1.5">
              <SlidersHorizontal className="w-4 h-4" /> {t('dash.mission_prog_title')}
            </span>
            <button
              onClick={() => onNavigate('missions')}
              className="hover:text-cyan-300 flex items-center gap-1 text-[11px]"
            >
              <span>{t('dash.go_missions')}</span> <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-2.5 text-xs">
            {(() => {
              const m1 = getLocalizedMission('m1-binary-explorer', language);
              const m2 = getLocalizedMission('m1-secret-message', language);
              const m3 = getLocalizedMission('m2-photon-polarization', language);
              return (
                <>
                  <div className="p-3 rounded-lg bg-[#0A0F1F] border border-slate-800 flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-white">{m1.title}</div>
                      <div className="text-[11px] text-slate-400 font-mono">
                        {language === 'th' ? 'ระดับ 1 · เวกเตอร์ฐานสอง' : 'Level 1 · Binary Vectors'}
                      </div>
                    </div>
                    <span className="text-cyan-400 font-mono font-medium">{t('dash.ready_status')}</span>
                  </div>

                  <div className="p-3 rounded-lg bg-[#0A0F1F] border border-slate-800 flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-white">{m2.title}</div>
                      <div className="text-[11px] text-slate-400 font-mono">
                        {language === 'th' ? 'ระดับ 1 · One-Time Pad' : 'Level 1 · One-Time Pad'}
                      </div>
                    </div>
                    <span className="text-cyan-400 font-mono font-medium">{t('dash.ready_status')}</span>
                  </div>

                  <div className="p-3 rounded-lg bg-[#0A0F1F] border border-slate-800 flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-slate-400">{m3.title}</div>
                      <div className="text-[11px] text-slate-500 font-mono">
                        {language === 'th' ? 'ระดับ 2' : 'Level 2'} · {t('dash.prereq_req')}
                      </div>
                    </div>
                    <span className="text-slate-600 font-mono">{t('dash.locked_status')}</span>
                  </div>
                </>
              );
            })()}
          </div>
        </div>

      </div>

      {/* Empty State for Simulation History */}
      <div className="p-8 rounded-xl bg-[#0D152A] border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Cpu className="w-4 h-4 text-cyan-400" />
            {t('dash.sim_hist_title')}
          </h3>
          <button
            onClick={() => onNavigate('simulation')}
            className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-mono"
          >
            {t('dash.launch_wb')} <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="p-8 rounded-lg bg-[#0A0F1F] border border-dashed border-slate-800 text-center space-y-2">
          <p className="text-xs text-slate-300 font-medium">
            {t('dash.empty_hist_title')}
          </p>
          <p className="text-[11px] text-slate-400 max-w-md mx-auto">
            {t('dash.empty_hist_desc')}
          </p>
        </div>
      </div>

    </div>
  );
};
