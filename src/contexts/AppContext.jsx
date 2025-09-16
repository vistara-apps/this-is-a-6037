import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [benchmarkData, setBenchmarkData] = useState(null);
  const [subscriptionStatus, setSubscriptionStatus] = useState('free'); // 'free' or 'premium'
  const [isRunningBenchmark, setIsRunningBenchmark] = useState(false);

  // Mock user login
  const login = (email) => {
    setUser({
      userId: Date.now().toString(),
      email,
      subscriptionStatus,
      benchmarkHistory: []
    });
  };

  const logout = () => {
    setUser(null);
    setBenchmarkData(null);
  };

  const upgradeToPremium = () => {
    setSubscriptionStatus('premium');
    if (user) {
      setUser({ ...user, subscriptionStatus: 'premium' });
    }
  };

  // Mock benchmark data generation
  const runBenchmark = async () => {
    setIsRunningBenchmark(true);
    
    // Simulate benchmark process
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const mockBenchmark = {
      benchmarkId: Date.now().toString(),
      userId: user?.userId || 'anonymous',
      timestamp: new Date().toISOString(),
      cpuInfo: {
        name: 'Intel Core i7-9700K',
        score: 7420,
        percentile: 65,
        temperature: 72
      },
      gpuInfo: {
        name: 'NVIDIA RTX 3070',
        score: 8950,
        percentile: 78,
        temperature: 68
      },
      ramInfo: {
        total: 16,
        speed: 3200,
        score: 6800,
        percentile: 72
      },
      storageInfo: {
        type: 'NVMe SSD',
        capacity: 1000,
        score: 5200,
        percentile: 45
      },
      overallScore: 7093,
      bottlenecks: ['storage']
    };
    
    setBenchmarkData(mockBenchmark);
    setIsRunningBenchmark(false);
  };

  const value = {
    user,
    benchmarkData,
    subscriptionStatus,
    isRunningBenchmark,
    login,
    logout,
    upgradeToPremium,
    runBenchmark
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};