import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Header } from './components/layout/Header';
import { MobileBottomNav } from './components/layout/MobileBottomNav';
import { Sidebar } from './components/layout/Sidebar';
import { DashboardView } from './components/views/DashboardView';
import { WorkoutsView } from './components/views/WorkoutsView';
import { AdaptiveIntelligenceView } from './components/views/AdaptiveIntelligenceView';
import { NutritionView } from './components/views/NutritionView';
import { ProgressView } from './components/views/ProgressView';
import { ElderlyWellnessView } from './components/views/ElderlyWellnessView';
import { BattlesView } from './components/views/BattlesView';
import { CommunityView } from './components/views/CommunityView';
import { RecoveryView } from './components/views/RecoveryView';
import { ProfileView } from './components/views/ProfileView';
import { LandingView } from './components/views/LandingView';
import { AuthModal } from './components/auth/AuthModal';
import { OnboardingWizard } from './components/auth/OnboardingWizard';
import { DevDemoModal } from './components/auth/DevDemoModal';
import { AICoachWidget } from './components/coach/AICoachWidget';

const MainLayout: React.FC = () => {
  const { isAuthenticated, setLoginModalOpen } = useAuth();
  const [currentTab, setCurrentTab] = useState<string>(isAuthenticated ? 'dashboard' : 'landing');

  // Sync tab state when auth state changes
  React.useEffect(() => {
    if (!isAuthenticated && currentTab !== 'landing') {
      setCurrentTab('landing');
    } else if (isAuthenticated && currentTab === 'landing') {
      setCurrentTab('dashboard');
    }
  }, [isAuthenticated]);

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-100 flex flex-col font-sans antialiased selection:bg-rose-500 selection:text-white">
      {/* Header Navbar */}
      <Header currentTab={currentTab} onTabChange={setCurrentTab} />

      {/* Main Workspace Layout */}
      <div className="flex-1 max-w-7xl w-full mx-auto flex items-start px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 gap-6">
        {/* Desktop Sidebar (Only visible for authenticated users when not on landing) */}
        {isAuthenticated && currentTab !== 'landing' && <Sidebar currentTab={currentTab} onTabChange={setCurrentTab} />}

        {/* Main Content Router */}
        <main className="flex-1 w-full min-w-0">
          {(!isAuthenticated || currentTab === 'landing') && (
            <LandingView
              onEnterApp={() => {
                if (isAuthenticated) setCurrentTab('dashboard');
                else setLoginModalOpen(true);
              }}
              onOpenAuth={() => setLoginModalOpen(true)}
            />
          )}
          {isAuthenticated && currentTab === 'dashboard' && <DashboardView onNavigate={setCurrentTab} />}
          {isAuthenticated && currentTab === 'workouts' && <WorkoutsView />}
          {isAuthenticated && currentTab === 'adaptive_ai' && <AdaptiveIntelligenceView />}
          {isAuthenticated && currentTab === 'nutrition' && <NutritionView />}
          {isAuthenticated && currentTab === 'progress' && <ProgressView />}
          {isAuthenticated && currentTab === 'elderly_wellness' && <ElderlyWellnessView />}
          {isAuthenticated && currentTab === 'battles' && <BattlesView />}
          {isAuthenticated && currentTab === 'community' && <CommunityView />}
          {isAuthenticated && currentTab === 'recovery' && <RecoveryView />}
          {isAuthenticated && currentTab === 'profile' && <ProfileView />}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar (Only visible for authenticated users) */}
      {isAuthenticated && currentTab !== 'landing' && <MobileBottomNav currentTab={currentTab} onTabChange={setCurrentTab} />}

      {/* Global Modals & AI Floating Companion */}
      <AuthModal />
      <OnboardingWizard />
      <DevDemoModal />
      {isAuthenticated && <AICoachWidget />}
    </div>
  );
};

export function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <MainLayout />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
