import React from 'react';
import { Monitor, User, Settings } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

const AppShell = ({ children }) => {
  const { user, logout, subscriptionStatus } = useApp();

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="border-b border-surface bg-surface/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-5 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Monitor className="w-8 h-8 text-accent" />
              <h1 className="text-2xl font-bold text-text-primary">BenchBuddy</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              {subscriptionStatus === 'premium' && (
                <span className="px-3 py-1 bg-accent/20 text-accent text-sm font-medium rounded-full">
                  Premium
                </span>
              )}
              
              {user ? (
                <div className="flex items-center space-x-3">
                  <span className="text-text-secondary text-sm">{user.email}</span>
                  <button
                    onClick={logout}
                    className="text-text-secondary hover:text-text-primary transition-colors"
                  >
                    <User className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <User className="w-5 h-5 text-text-secondary" />
                  <span className="text-text-secondary text-sm">Guest</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-5 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-surface bg-surface/30 mt-16">
        <div className="max-w-6xl mx-auto px-5 py-6">
          <div className="text-center text-text-secondary text-sm">
            <p>© 2024 BenchBuddy. Unlock Your PC's Potential: One Click Performance Insights.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AppShell;