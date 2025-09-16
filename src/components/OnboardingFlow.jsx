import React, { useState } from 'react';
import { Monitor, Play, User } from 'lucide-react';
import ActionButton from './ActionButton';
import { useApp } from '../contexts/AppContext';

const OnboardingFlow = () => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const { login, runBenchmark, isRunningBenchmark } = useApp();

  const handleGetStarted = () => {
    setStep(2);
  };

  const handleRunBenchmark = async () => {
    await runBenchmark();
    setStep(3);
  };

  const handleCreateAccount = (e) => {
    e.preventDefault();
    if (email) {
      login(email);
    }
  };

  if (step === 1) {
    return (
      <div className="max-w-4xl mx-auto text-center animate-fade-in">
        <div className="mb-8">
          <Monitor className="w-24 h-24 text-accent mx-auto mb-6" />
          <h1 className="text-5xl font-bold text-text-primary mb-4">
            Welcome to BenchBuddy
          </h1>
          <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
            Unlock Your PC's Potential: One Click Performance Insights. 
            Get simplified performance snapshots, identify bottlenecks, and receive targeted upgrade recommendations.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-surface rounded-xl p-6 border border-surface/50">
            <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Play className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">One-Click Snapshot</h3>
            <p className="text-text-secondary text-sm">
              Quick and easy system performance analysis without technical complexity.
            </p>
          </div>

          <div className="bg-surface rounded-xl p-6 border border-surface/50">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Monitor className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">Identify Bottlenecks</h3>
            <p className="text-text-secondary text-sm">
              Pinpoint exactly which components are limiting your PC's performance.
            </p>
          </div>

          <div className="bg-surface rounded-xl p-6 border border-surface/50">
            <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center mx-auto mb-4">
              <User className="w-6 h-6 text-yellow-500" />
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">Smart Recommendations</h3>
            <p className="text-text-secondary text-sm">
              Get personalized upgrade suggestions with ROI calculations.
            </p>
          </div>
        </div>

        <ActionButton
          variant="primary"
          onClick={handleGetStarted}
          icon={Play}
          className="text-lg px-8 py-4"
        >
          Get Started - Run Your First Benchmark
        </ActionButton>

        <p className="text-text-secondary text-sm mt-4">
          Free tier includes basic snapshots and bottleneck identification
        </p>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="max-w-2xl mx-auto text-center animate-slide-up">
        <h2 className="text-3xl font-bold text-text-primary mb-6">
          Ready to Analyze Your PC?
        </h2>
        <p className="text-text-secondary mb-8">
          We'll run a quick performance snapshot of your system components. 
          This process is safe and only analyzes publicly available system information.
        </p>

        <div className="bg-surface rounded-xl p-8 border border-surface/50 mb-8">
          <Monitor className="w-16 h-16 text-accent mx-auto mb-4" />
          {isRunningBenchmark ? (
            <div className="space-y-4">
              <p className="text-text-primary font-medium">Running Performance Analysis...</p>
              <div className="w-full bg-bg rounded-full h-2">
                <div className="bg-accent h-2 rounded-full animate-pulse" style={{ width: '60%' }} />
              </div>
              <p className="text-text-secondary text-sm">
                Analyzing CPU, GPU, RAM, and Storage performance...
              </p>
            </div>
          ) : (
            <div>
              <h3 className="text-xl font-semibold text-text-primary mb-2">
                System Performance Snapshot
              </h3>
              <p className="text-text-secondary mb-6">
                Get insights into your CPU, GPU, RAM, and Storage performance
              </p>
              <ActionButton
                variant="primary"
                onClick={handleRunBenchmark}
                icon={Play}
                loading={isRunningBenchmark}
              >
                Start Benchmark
              </ActionButton>
            </div>
          )}
        </div>

        <p className="text-text-secondary text-xs">
          Note: This is a demo version. In a real implementation, this would require a downloadable client or browser extension to access detailed system information.
        </p>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="max-w-2xl mx-auto text-center animate-slide-up">
        <h2 className="text-3xl font-bold text-text-primary mb-6">
          Benchmark Complete!
        </h2>
        <p className="text-text-secondary mb-8">
          Create an account to save your results and get personalized upgrade recommendations.
        </p>

        <form onSubmit={handleCreateAccount} className="bg-surface rounded-xl p-8 border border-surface/50">
          <div className="mb-6">
            <label htmlFor="email" className="block text-text-primary font-medium mb-2">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-bg border border-surface/50 rounded-lg text-text-primary focus:border-accent focus:outline-none transition-colors"
              placeholder="Enter your email address"
              required
            />
          </div>

          <ActionButton
            variant="primary"
            type="submit"
            className="w-full"
            icon={User}
          >
            Create Account & View Results
          </ActionButton>

          <p className="text-text-secondary text-xs mt-4">
            By creating an account, you agree to our terms of service and privacy policy.
          </p>
        </form>
      </div>
    );
  }

  return null;
};

export default OnboardingFlow;