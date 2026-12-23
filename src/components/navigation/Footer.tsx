import React from 'react';
import { Atom } from 'lucide-react';
import { NavigationPage } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

interface FooterProps {
  onNavigate: (page: NavigationPage) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#070B16] border-t border-slate-800/80 text-slate-400 text-sm mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1: Platform Brand & Mission */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-cyan-950 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
                <Atom className="w-4 h-4" />
              </div>
              <span className="font-bold text-white text-base tracking-wide">Q-KEY</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {t('foot.desc')}
            </p>
            <div className="text-[11px] font-mono text-cyan-400/80">
              {t('foot.focus')}
            </div>
          </div>

          {/* Col 2: Educational Modules */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-3">
              {t('foot.curriculum_tools')}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('learning-path')} className="hover:text-cyan-300 transition-colors">
                  {t('nav.learning_path')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('simulation')} className="hover:text-cyan-300 transition-colors">
                  {t('nav.simulation')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('message-decoder')} className="hover:text-cyan-300 transition-colors">
                  {t('nav.message_decoder')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('missions')} className="hover:text-cyan-300 transition-colors">
                  {t('nav.missions')}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Research & Verification */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-3">
              {t('foot.research_portals')}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('applications')} className="hover:text-cyan-300 transition-colors">
                  {t('nav.applications')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('research')} className="hover:text-cyan-300 transition-colors">
                  {t('nav.research')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('assessment')} className="hover:text-cyan-300 transition-colors">
                  {t('nav.assessment')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('certificate-verification')} className="hover:text-cyan-300 transition-colors">
                  {t('nav.verify_certificate')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('admin-dashboard')} className="hover:text-cyan-300 transition-colors">
                  {t('nav.admin_portal')}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Scientific Attribution */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-3">
              {t('foot.citations')}
            </h4>
            <div className="text-xs space-y-2 text-slate-400">
              <p className="leading-snug">
                <span className="text-slate-300 font-medium">Bennett & Brassard (1984)</span> — Quantum Cryptography: Public Key Distribution
              </p>
              <p className="leading-snug">
                <span className="text-slate-300 font-medium">Wootters & Zurek (1982)</span> — A Single Quantum Cannot Be Cloned
              </p>
              <p className="leading-snug">
                <span className="text-slate-300 font-medium">Claude Shannon (1949)</span> — Communication Theory of Secrecy Systems
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} {t('foot.copyright')}</p>
          <div className="flex items-center gap-4 text-xs text-slate-400">
            <span>{t('foot.telecom_spec')}</span>
            <span>·</span>
            <span>{t('foot.protocol_spec')}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
