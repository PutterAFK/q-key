import React, { useState } from 'react';
import { 
  Globe2, 
  Cpu, 
  Activity, 
  AlertCircle, 
  BookOpen, 
  Sparkles
} from 'lucide-react';
import { getLocalizedCaseStudies, getLocalizedCaseStudy } from '../data/localizedData';
import { useLanguage } from '../context/LanguageContext';

interface ApplicationsViewProps {
  onOpenAi: () => void;
  onNavigateToAi?: (mode?: string) => void;
}

export const ApplicationsView: React.FC<ApplicationsViewProps> = ({ onOpenAi, onNavigateToAi }) => {
  const { t, language } = useLanguage();
  const caseStudies = getLocalizedCaseStudies(language);
  const [selectedCaseId, setSelectedCaseId] = useState<string>(caseStudies[0].id);

  const selectedCase = getLocalizedCaseStudy(selectedCaseId, language);

  return (
    <div className="space-y-8 py-4">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="text-xs font-mono text-cyan-400 mb-1">
            {t('app.kicker')}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            {t('app.title')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
            {t('app.desc')}
          </p>
        </div>

        <button
          onClick={() => {
            if (onNavigateToAi) {
              onNavigateToAi('explorer');
            } else {
              onOpenAi();
            }
          }}
          className="px-3.5 py-2 rounded-lg bg-gradient-to-r from-purple-900/80 to-cyan-900/80 hover:from-purple-800 hover:to-cyan-800 text-cyan-200 border border-cyan-500/40 text-xs font-medium flex items-center gap-1.5 transition-all shadow-[0_0_12px_rgba(0,229,255,0.2)]"
        >
          <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
          <span>{t('app.ask_explorer')}</span>
        </button>
      </div>

      {/* Case Study Selection Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {caseStudies.map((cs) => {
          const isSelected = cs.id === selectedCase.id;
          return (
            <button
              key={cs.id}
              onClick={() => setSelectedCaseId(cs.id)}
              className={`p-5 rounded-xl text-left transition-all border flex flex-col justify-between space-y-3 ${
                isSelected
                  ? 'bg-[#152238] border-cyan-400 shadow-[0_0_15px_rgba(0,229,255,0.15)]'
                  : 'bg-[#111A2E] border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="space-y-1">
                <div className="text-xs text-slate-400 font-mono">
                  {cs.timeline} · {cs.country}
                </div>
                <h3 className="text-sm font-bold text-white">{cs.title}</h3>
                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                  {cs.overview}
                </p>
              </div>

              <div className="text-[11px] font-mono text-cyan-300">
                {cs.experimentalResults.keyRate.split(';')[0]}
              </div>
            </button>
          );
        })}
      </div>

      {/* Reusable Case Study Layout */}
      <div className="bg-[#111A2E] border border-slate-800 rounded-xl p-6 sm:p-8 space-y-8">
        
        {/* Dossier Header */}
        <div className="border-b border-slate-800 pb-6 space-y-3">
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 font-mono">
            <span>{t('app.dossier_kicker')}</span>
            <span>·</span>
            <span className="text-cyan-400 font-semibold">{selectedCase.timeline}</span>
            <span>·</span>
            <span>{selectedCase.country}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-snug">
            {selectedCase.title}
          </h2>

          <p className="text-sm text-slate-300 leading-relaxed max-w-4xl">
            {selectedCase.overview}
          </p>

          {/* Participating Organizations */}
          <div className="pt-2">
            <div className="text-xs font-mono text-slate-400 uppercase mb-2">
              {t('app.participating_orgs')}
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              {selectedCase.organizations.map((org, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded bg-[#0A0F1F] border border-slate-800 text-slate-300"
                >
                  {org}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 2-Column Specs: Technology & How It Works */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Cpu className="w-4 h-4 text-cyan-400" />
              {t('app.tech_title')}
            </h3>
            <div className="space-y-2">
              {selectedCase.technologyUsed.map((tech, i) => (
                <div
                  key={i}
                  className="p-3 rounded-lg bg-[#0A0F1F] border border-slate-800 text-xs text-slate-300 flex items-start gap-2.5"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0 mt-1.5" />
                  <span>{tech}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-purple-400" />
              {t('app.mechanism_title')}
            </h3>
            <div className="p-4 rounded-xl bg-[#0A0F1F] border border-slate-800 text-xs text-slate-300 leading-relaxed space-y-3">
              <p>{selectedCase.howItWorks}</p>
              <div className="pt-2 border-t border-slate-800 text-cyan-300 text-[11px] font-mono">
                {t('app.connection_bb84')} {selectedCase.connectionToBB84}
              </div>
            </div>
          </div>

        </div>

        {/* Experimental Results Matrix */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-white">
            {t('app.metrics_title')}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-mono">
            <div className="p-4 rounded-xl bg-[#0D1528] border border-slate-800">
              <div className="text-[10px] text-slate-400">{t('app.key_rate_label')}</div>
              <div className="text-sm font-bold text-cyan-300 mt-1">
                {selectedCase.experimentalResults.keyRate}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#0D1528] border border-slate-800">
              <div className="text-[10px] text-slate-400">{t('app.distance_label')}</div>
              <div className="text-sm font-bold text-white mt-1">
                {selectedCase.experimentalResults.distance}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#0D1528] border border-slate-800">
              <div className="text-[10px] text-slate-400">{t('app.qber_label')}</div>
              <div className="text-sm font-bold text-emerald-400 mt-1">
                {selectedCase.experimentalResults.qber}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#0D1528] border border-slate-800">
              <div className="text-[10px] text-slate-400">{t('app.duration_label')}</div>
              <div className="text-sm font-bold text-purple-300 mt-1">
                {selectedCase.experimentalResults.duration}
              </div>
            </div>
          </div>
        </div>

        {/* Limitations & Engineering Constraints */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-400" />
            {t('app.limitations_title')}
          </h3>
          <div className="space-y-2">
            {selectedCase.limitations.map((lim, i) => (
              <div
                key={i}
                className="p-3 rounded-lg bg-amber-950/20 border border-amber-500/20 text-xs text-amber-200/90 flex items-start gap-2.5"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0 mt-1.5" />
                <span>{lim}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Original Literature References */}
        <div className="space-y-3 pt-2 border-t border-slate-800">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-cyan-400" />
            {t('app.citations_title')}
          </h3>
          <div className="space-y-2">
            {selectedCase.references.map((ref, i) => (
              <div
                key={i}
                className="p-4 rounded-lg bg-[#0A0F1F] border border-slate-800 text-xs text-slate-300 space-y-1"
              >
                <div className="font-semibold text-white">{ref.title}</div>
                <div className="text-slate-400 text-[11px]">
                  {ref.authors} · <span className="text-cyan-300">{ref.source} ({ref.year})</span>
                </div>
                {ref.doi && (
                  <div className="text-[10px] font-mono text-slate-500">
                    DOI: {ref.doi}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
