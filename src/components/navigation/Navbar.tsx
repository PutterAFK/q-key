import React, { useState } from 'react';
import { 
  Atom, 
  Menu, 
  X, 
  BookOpen, 
  Cpu, 
  Lock, 
  ShieldCheck, 
  Globe2, 
  FileText, 
  Award, 
  BarChart3, 
  SlidersHorizontal,
  ChevronDown,
  Sparkles,
  User,
  LogOut,
  Sun,
  Moon
} from 'lucide-react';
import { NavigationPage } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { LanguageSwitcher } from './LanguageSwitcher';

interface NavbarProps {
  currentPage: NavigationPage;
  onNavigate: (page: NavigationPage) => void;
  onOpenAiAssistant: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenAiAssistant,
}) => {
  const { t, language } = useLanguage();
  const { user, openLoginModal, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);

  const primaryNavItems: { id: NavigationPage; labelKey: string; icon: React.ReactNode }[] = [
    { id: 'home', labelKey: 'nav.home', icon: <Atom className="w-4 h-4" /> },
    { id: 'learning-path', labelKey: 'nav.learning_path', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'simulation', labelKey: 'nav.simulation', icon: <Cpu className="w-4 h-4" /> },
    { id: 'message-decoder', labelKey: 'nav.message_decoder', icon: <Lock className="w-4 h-4" /> },
    { id: 'missions', labelKey: 'nav.missions', icon: <SlidersHorizontal className="w-4 h-4" /> },
    { id: 'applications', labelKey: 'nav.applications', icon: <Globe2 className="w-4 h-4" /> },
  ];

  const secondaryNavItems: { id: NavigationPage; labelKey: string; icon: React.ReactNode }[] = [
    { id: 'qkey-ai', labelKey: 'nav.qkey_ai', icon: <Sparkles className="w-4 h-4 text-cyan-400" /> },
    { id: 'assessment', labelKey: 'nav.assessment', icon: <ShieldCheck className="w-4 h-4" /> },
    { id: 'achievements', labelKey: 'nav.achievements', icon: <Award className="w-4 h-4" /> },
    { id: 'research', labelKey: 'nav.research', icon: <FileText className="w-4 h-4" /> },
    { id: 'learning-dashboard', labelKey: 'nav.learning_dashboard', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'certificate-verification', labelKey: 'nav.verify_certificate', icon: <ShieldCheck className="w-4 h-4" /> },
    { id: 'admin-dashboard', labelKey: 'nav.admin_portal', icon: <SlidersHorizontal className="w-4 h-4" /> },
  ];

  const handleSelectPage = (page: NavigationPage) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    setMoreDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0b0c0f]/90 backdrop-blur-md border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Zone 1: Brand Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => handleSelectPage('home')}
            className="flex items-center gap-2.5 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-md"
          >
            <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center text-zinc-100 group-hover:border-white/25 transition-colors">
              <Atom className="w-4 h-4" />
            </div>
            <div>
              <span className="font-semibold text-base tracking-tight text-zinc-100 flex items-center gap-2">
                {t('nav.brand')} <span className="text-[10px] tracking-normal px-1.5 py-0.5 rounded bg-zinc-900 border border-white/10 text-zinc-400 font-mono">{t('nav.qkd_lab')}</span>
              </span>
            </div>
          </button>
        </div>

        {/* Zone 2: Primary Nav Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2 text-sm font-medium text-slate-300">
          {primaryNavItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelectPage(item.id)}
                className={`px-2.5 xl:px-3 py-1.5 rounded-md transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5 text-xs xl:text-sm ${
                  isActive
                    ? 'text-cyan-300 bg-cyan-950/60 border border-cyan-500/30 font-semibold shadow-[0_0_10px_rgba(0,229,255,0.1)]'
                    : 'hover:text-white hover:bg-slate-800/40 text-slate-300'
                }`}
              >
                {t(item.labelKey)}
              </button>
            );
          })}

          {/* More Dropdown */}
          <div className="relative">
            <button
              onClick={() => setMoreDropdownOpen(!moreDropdownOpen)}
              className={`px-2.5 xl:px-3 py-1.5 rounded-md transition-all whitespace-nowrap shrink-0 flex items-center gap-1 text-xs xl:text-sm ${
                secondaryNavItems.some((s) => s.id === currentPage)
                  ? 'text-cyan-300 bg-cyan-950/60 border border-cyan-500/30 font-semibold'
                  : 'hover:text-white hover:bg-slate-800/40 text-slate-300'
              }`}
            >
              <span>{t('nav.explore_more')}</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-70" />
            </button>

            {moreDropdownOpen && (
              <div 
                className="absolute right-0 mt-2 w-56 rounded-lg bg-[#111A2E] border border-cyan-500/20 shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-1"
                onMouseLeave={() => setMoreDropdownOpen(false)}
              >
                {secondaryNavItems.map((sub) => (
                  <button
                    key={sub.id}
                    onClick={() => handleSelectPage(sub.id)}
                    className={`w-full px-4 py-2 text-left text-xs flex items-center gap-2.5 transition-colors ${
                      currentPage === sub.id
                        ? 'text-cyan-300 bg-cyan-950/70 font-semibold'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                    }`}
                  >
                    <span className="text-cyan-400">{sub.icon}</span>
                    <span>{t(sub.labelKey)}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: Action Controls & Language Switcher */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          
          {/* Language Switcher in top bar */}
          <LanguageSwitcher />

          {/* Light / Dark Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-1.5 rounded-md bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-zinc-300 hover:text-white transition-colors"
            title={theme === 'dark' ? (language === 'th' ? 'สลับเป็นโหมดสว่าง' : 'Switch to Light Mode') : (language === 'th' ? 'สลับเป็นโหมดมืด' : 'Switch to Dark Mode')}
            aria-label="Toggle color theme"
          >
            {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>

          {/* Learner Login / Profile */}
          {user ? (
            <div className="flex items-center gap-1 rounded-md bg-slate-800/70 border border-cyan-500/30 px-2 py-1">
              <button
                onClick={openLoginModal}
                className="flex items-center gap-1.5 text-xs text-cyan-200 hover:text-white max-w-[110px]"
                title={user.displayName}
              >
                <User className="w-3.5 h-3.5 shrink-0 text-cyan-400" />
                <span className="truncate">{user.displayName}</span>
              </button>
              <button
                onClick={logout}
                className="p-0.5 text-slate-400 hover:text-rose-400 transition-colors"
                title={language === 'th' ? 'ออกจากระบบ' : 'Sign out'}
                aria-label="Sign out"
              >
                <LogOut className="w-3 h-3" />
              </button>
            </div>
          ) : (
            <button
              onClick={openLoginModal}
              className="px-2.5 py-1.5 rounded-md text-xs font-medium bg-slate-800/70 hover:bg-slate-700 border border-slate-700 text-slate-200 hover:text-white flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <User className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden sm:inline">{language === 'th' ? 'เข้าสู่ระบบ' : 'Sign In'}</span>
            </button>
          )}

          <button
            onClick={onOpenAiAssistant}
            className="hidden 2xl:flex px-3 py-1.5 rounded-md text-xs font-medium bg-gradient-to-r from-purple-900/60 to-cyan-900/60 border border-purple-400/40 text-purple-200 hover:text-white hover:border-cyan-400 transition-all items-center gap-1.5 shadow-[0_0_12px_rgba(168,85,247,0.2)]"
            title={t('nav.ask_ai')}
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
            <span>{t('nav.ask_ai')}</span>
          </button>

          <button
            onClick={() => handleSelectPage('simulation')}
            className="px-3.5 py-1.5 text-xs font-medium text-zinc-950 bg-zinc-100 rounded-md hover:bg-white transition-colors whitespace-nowrap"
          >
            {t('nav.launch_lab')}
          </button>

          {/* Mobile hamburger button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800/60 focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0D152A] border-b border-cyan-500/20 px-4 pt-3 pb-6 space-y-2">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800/80">
            <span className="text-xs text-slate-400 font-mono">{t('lang.switch')}</span>
            <LanguageSwitcher />
          </div>

          <div className="text-[11px] font-mono text-cyan-400/70 uppercase tracking-wider px-2 py-1">
            {t('nav.core_curriculum')}
          </div>
          {primaryNavItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleSelectPage(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm text-left transition-colors ${
                currentPage === item.id
                  ? 'bg-cyan-950/70 text-cyan-300 border border-cyan-500/30 font-medium'
                  : 'text-slate-300 hover:bg-slate-800/40 hover:text-white'
              }`}
            >
              <span className="text-cyan-400">{item.icon}</span>
              <span>{t(item.labelKey)}</span>
            </button>
          ))}

          <div className="text-[11px] font-mono text-cyan-400/70 uppercase tracking-wider px-2 pt-3 pb-1">
            {t('nav.research_assessments')}
          </div>
          {secondaryNavItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleSelectPage(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm text-left transition-colors ${
                currentPage === item.id
                  ? 'bg-cyan-950/70 text-cyan-300 border border-cyan-500/30 font-medium'
                  : 'text-slate-300 hover:bg-slate-800/40 hover:text-white'
              }`}
            >
              <span className="text-cyan-400">{item.icon}</span>
              <span>{t(subItemToLabel(item))}</span>
            </button>
          ))}
        </div>
      )}
    </header>
  );

  function subItemToLabel(item: { labelKey: string }) {
    return item.labelKey;
  }
};
