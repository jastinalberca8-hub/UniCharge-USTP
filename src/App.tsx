import React from 'react';
import { UniChargeProvider, useUniCharge } from './context/UniChargeContext';
import { UnifiedAuthPage } from './components/auth/UnifiedAuthPage';
import { GoogleOnboardingPage } from './components/auth/GoogleOnboardingPage';
import { PortalLayout } from './components/layout/PortalLayout';
import { FirestoreErrorBoundary } from './components/common/FirestoreErrorBoundary';
import { ThemeProvider } from './context/ThemeContext';

const AppRouter: React.FC = () => {
  const { isAuthenticated, currentUser, currentRoute } = useUniCharge();

  if (!isAuthenticated || !currentUser) {
    return <UnifiedAuthPage />;
  }

  if (currentRoute === '/login' || currentRoute === '/signup') {
    return <UnifiedAuthPage />;
  }

  if (
    currentRoute === '/onboarding' ||
    (currentUser.role !== 'admin' && currentUser.profileCompleted === false)
  ) {
    return <GoogleOnboardingPage />;
  }

  return <PortalLayout />;
};

export default function App() {
  return (
    <ThemeProvider>
      <FirestoreErrorBoundary>
        <UniChargeProvider>
          <AppRouter />
        </UniChargeProvider>
      </FirestoreErrorBoundary>
    </ThemeProvider>
  );
}
