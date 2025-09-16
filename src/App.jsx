import React from 'react';
import { AppProvider, useApp } from './contexts/AppContext';
import AppShell from './components/AppShell';
import OnboardingFlow from './components/OnboardingFlow';
import Dashboard from './components/Dashboard';

const AppContent = () => {
  const { user, benchmarkData } = useApp();

  // Show onboarding for new users or users without benchmark data
  if (!user || !benchmarkData) {
    return <OnboardingFlow />;
  }

  // Show dashboard for authenticated users with benchmark data
  return <Dashboard />;
};

const App = () => {
  return (
    <AppProvider>
      <AppShell>
        <AppContent />
      </AppShell>
    </AppProvider>
  );
};

export default App;