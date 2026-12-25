import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Sparkles } from 'lucide-react';
import { NavigationPage } from './types';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { LoginModal } from './components/auth/LoginModal';
import { Navbar } from './components/navigation/Navbar';
import { Footer } from './components/navigation/Footer';
import { AiAssistantModal } from './components/ai/AiAssistantModal';

// Keep HomeView eager for fast initial load; lazy-load all other views
import { HomeView } from './views/HomeView';
const LearningPathView = lazy(() => import('./views/LearningPathView').then(m => ({ default: m.LearningPathView })));
const SimulationView = lazy(() => import('./views/SimulationView').then(m => ({ default: m.SimulationView })));
const MessageDecoderView = lazy(() => import('./views/MessageDecoderView').then(m => ({ default: m.MessageDecoderView })));
const MissionsView = lazy(() => import('./views/MissionsView').then(m => ({ default: m.MissionsView })));
const ApplicationsView = lazy(() => import('./views/ApplicationsView').then(m => ({ default: m.ApplicationsView })));
const AssessmentView = lazy(() => import('./views/AssessmentView').then(m => ({ default: m.AssessmentView })));
const AchievementsView = lazy(() => import('./views/AchievementsView').then(m => ({ default: m.AchievementsView })));
const ResearchView = lazy(() => import('./views/ResearchView').then(m => ({ default: m.ResearchView })));
const LearningDashboardView = lazy(() => import('./views/LearningDashboardView').then(m => ({ default: m.LearningDashboardView })));
const AdminDashboardView = lazy(() => import('./views/AdminDashboardView').then(m => ({ default: m.AdminDashboardView })));
const CertificateVerificationView = lazy(() => import('./views/CertificateVerificationView').then(m => ({ default: m.CertificateVerificationView })));
const QKeyAiView = lazy(() => import('./views/QKeyAiView').then(m => ({ default: m.QKeyAiView })));
import { loadAssessmentState } from './services/assessmentStore';

function AppContent() {
  const { t } = useLanguage();
  const [currentPage, setCurrentPage] = useState<NavigationPage>('home');
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [siftedKeyForDecoder, setSiftedKeyForDecoder] = useState<string>('');
  const [postTestScore, setPostTestScore] = useState<number | null>(() => {
    const s = loadAssessmentState();
    return s.postTestAttempt?.status === 'completed' ? s.postTestAttempt.percentage : null;
  });

  // Scroll to top on page transition
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const handleNavigate = (page: NavigationPage) => {
    setCurrentPage(page);
  };

  const handleNavigateToDecoder = (key: string) => {
    setSiftedKeyForDecoder(key);
    setCurrentPage('message-decoder');
  };

  const handlePostTestCompleted = (score?: number) => {
    if (score !== undefined) {
      setPostTestScore(score);
    }
    setCurrentPage('achievements');
  };

  return (
    <div className="min-h-screen bg-[#0b0c0f] text-zinc-200 flex flex-col font-sans selection:bg-sky-500/30 selection:text-sky-100">
      
      {/* Top Navbar with Language Switcher */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenAiAssistant={() => setIsAiOpen(true)}
      />

      {/* Main Content Viewport */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <div className="py-20 text-center text-sm font-mono text-zinc-400">
              Loading module...
            </div>
          }
        >
        {currentPage === 'home' && (
          <HomeView
            onNavigate={handleNavigate}
            onOpenAi={() => setIsAiOpen(true)}
          />
        )}

        {currentPage === 'learning-path' && (
          <LearningPathView
            onOpenAi={() => setIsAiOpen(true)}
            onNavigateToSimulation={() => setCurrentPage('simulation')}
          />
        )}

        {currentPage === 'simulation' && (
          <SimulationView
            onOpenAi={() => setIsAiOpen(true)}
            onNavigateToDecoder={handleNavigateToDecoder}
            onNavigateToAi={() => setCurrentPage('qkey-ai')}
          />
        )}

        {currentPage === 'message-decoder' && (
          <MessageDecoderView
            initialKey={siftedKeyForDecoder}
            onOpenAi={() => setIsAiOpen(true)}
          />
        )}

        {currentPage === 'missions' && (
          <MissionsView
            onOpenAi={() => setIsAiOpen(true)}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'applications' && (
          <ApplicationsView
            onOpenAi={() => setIsAiOpen(true)}
            onNavigateToAi={() => setCurrentPage('qkey-ai')}
          />
        )}

        {currentPage === 'assessment' && (
          <AssessmentView
            onOpenAi={() => setIsAiOpen(true)}
            onNavigateToAchievements={handlePostTestCompleted}
            onNavigateToLearningPath={() => setCurrentPage('learning-path')}
          />
        )}

        {currentPage === 'achievements' && (
          <AchievementsView
            postTestScore={postTestScore}
            onNavigate={handleNavigate}
            onOpenAi={() => setIsAiOpen(true)}
          />
        )}

        {currentPage === 'research' && (
          <ResearchView
            onOpenAi={() => setIsAiOpen(true)}
            onNavigateToAi={() => setCurrentPage('qkey-ai')}
          />
        )}

        {currentPage === 'learning-dashboard' && (
          <LearningDashboardView
            onNavigate={handleNavigate}
            onOpenAi={() => setIsAiOpen(true)}
          />
        )}

        {currentPage === 'admin-dashboard' && <AdminDashboardView />}

        {currentPage === 'certificate-verification' && (
          <CertificateVerificationView onOpenAi={() => setIsAiOpen(true)} />
        )}

        {currentPage === 'qkey-ai' && (
          <QKeyAiView onNavigate={handleNavigate} />
        )}
        </Suspense>
      </main>

      {/* Persistent Floating Q-KEY AI Button */}
      <div className="fixed bottom-6 right-6 z-40 print:hidden">
        <button
          onClick={() => setIsAiOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-100 border border-white/15 hover:border-white/30 font-medium text-xs shadow-lg transition-colors"
          aria-label="Open Q-KEY Scientific AI Assistant"
        >
          <Sparkles className="w-3.5 h-3.5 text-sky-400" />
          <span>{t('nav.ask_ai')}</span>
        </button>
      </div>

      {/* AI Assistant Modal */}
      <AiAssistantModal
        isOpen={isAiOpen}
        onClose={() => setIsAiOpen(false)}
        onNavigateToFullAi={() => setCurrentPage('qkey-ai')}
      />

      {/* Learner Login Modal */}
      <LoginModal />

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
