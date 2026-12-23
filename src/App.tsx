import React, { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import { NavigationPage } from './types';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { AuthProvider } from './context/AuthContext';
import { LoginModal } from './components/auth/LoginModal';
import { Navbar } from './components/navigation/Navbar';
import { Footer } from './components/navigation/Footer';
import { AiAssistantModal } from './components/ai/AiAssistantModal';

// Views
import { HomeView } from './views/HomeView';
import { LearningPathView } from './views/LearningPathView';
import { SimulationView } from './views/SimulationView';
import { MessageDecoderView } from './views/MessageDecoderView';
import { MissionsView } from './views/MissionsView';
import { ApplicationsView } from './views/ApplicationsView';
import { AssessmentView } from './views/AssessmentView';
import { AchievementsView } from './views/AchievementsView';
import { ResearchView } from './views/ResearchView';
import { LearningDashboardView } from './views/LearningDashboardView';
import { AdminDashboardView } from './views/AdminDashboardView';
import { CertificateVerificationView } from './views/CertificateVerificationView';
import { QKeyAiView } from './views/QKeyAiView';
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
    <div className="min-h-screen bg-[#0A0F1F] text-slate-200 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      
      {/* Top Navbar with Language Switcher */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenAiAssistant={() => setIsAiOpen(true)}
      />

      {/* Main Content Viewport */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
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
      </main>

      {/* Persistent Floating Q-KEY AI Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsAiOpen(true)}
          className="group relative flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 text-white font-bold text-xs shadow-[0_0_25px_rgba(0,229,255,0.4)] hover:shadow-[0_0_35px_rgba(168,85,247,0.6)] hover:scale-105 transition-all duration-300"
          aria-label="Open Q-KEY Scientific AI Assistant"
        >
          <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-cyan-200 animate-spin" style={{ animationDuration: '6s' }} />
          </div>
          <span className="tracking-wide">{t('nav.ask_ai')}</span>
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
    <LanguageProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </LanguageProvider>
  );
}
