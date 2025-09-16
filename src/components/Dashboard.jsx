import React from 'react';
import { Crown, TrendingUp, AlertTriangle } from 'lucide-react';
import MetricCard from './MetricCard';
import BenchmarkChart from './BenchmarkChart';
import UpgradeCard from './UpgradeCard';
import ActionButton from './ActionButton';
import ProgressBar from './ProgressBar';
import { useApp } from '../contexts/AppContext';

const Dashboard = () => {
  const { user, benchmarkData, subscriptionStatus, upgradeToPremium, runBenchmark, isRunningBenchmark } = useApp();

  if (!benchmarkData) {
    return (
      <div className="text-center py-12">
        <p className="text-text-secondary mb-6">No benchmark data available. Run a benchmark to get started.</p>
        <ActionButton
          variant="primary"
          onClick={runBenchmark}
          loading={isRunningBenchmark}
        >
          Run Benchmark
        </ActionButton>
      </div>
    );
  }

  const isPremium = subscriptionStatus === 'premium';
  
  // Mock upgrade recommendations
  const upgradeRecommendations = [
    {
      component: { name: 'Samsung 980 Pro 2TB', type: 'NVMe SSD' },
      currentScore: benchmarkData.storageInfo.score,
      expectedScore: 8500,
      price: 249,
      roi: 8.5
    },
    {
      component: { name: 'Corsair Vengeance 32GB DDR4-3600', type: 'RAM' },
      currentScore: benchmarkData.ramInfo.score,
      expectedScore: 7800,
      price: 189,
      roi: 6.2
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Performance Dashboard</h1>
          <p className="text-text-secondary">
            Last benchmark: {new Date(benchmarkData.timestamp).toLocaleDateString()}
          </p>
        </div>
        
        <div className="flex items-center space-x-4">
          {!isPremium && (
            <ActionButton
              variant="outline"
              onClick={upgradeToPremium}
              icon={Crown}
            >
              Upgrade to Premium
            </ActionButton>
          )}
          
          <ActionButton
            variant="primary"
            onClick={runBenchmark}
            loading={isRunningBenchmark}
          >
            Run New Benchmark
          </ActionButton>
        </div>
      </div>

      {/* Overall Score */}
      <div className="bg-surface rounded-xl p-8 border border-surface/50 text-center">
        <h2 className="text-2xl font-semibold text-text-primary mb-4">Overall Performance Score</h2>
        <div className="text-6xl font-bold text-accent mb-4">{benchmarkData.overallScore}</div>
        <ProgressBar 
          progress={Math.round(benchmarkData.overallScore / 100)} 
          variant="goal" 
          label="Performance Rating"
          showPercentage={false}
        />
        <p className="text-text-secondary mt-4">
          Your PC performs better than {Math.round(benchmarkData.overallScore / 100)}% of similar systems
        </p>
      </div>

      {/* Bottleneck Alert */}
      {benchmarkData.bottlenecks.length > 0 && (
        <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6">
          <div className="flex items-center space-x-3 mb-3">
            <AlertTriangle className="w-6 h-6 text-red-400" />
            <h3 className="text-lg font-semibold text-red-400">Performance Bottleneck Detected</h3>
          </div>
          <p className="text-text-secondary">
            Your <strong className="text-red-400">{benchmarkData.bottlenecks.join(', ')}</strong> is limiting overall system performance. 
            Consider upgrading for significant performance gains.
          </p>
        </div>
      )}

      {/* Component Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="CPU"
          value={benchmarkData.cpuInfo.name}
          score={benchmarkData.cpuInfo.score}
          percentile={benchmarkData.cpuInfo.percentile}
          temperature={benchmarkData.cpuInfo.temperature}
          variant={benchmarkData.bottlenecks.includes('cpu') ? 'highlighted' : 'default'}
        />
        
        <MetricCard
          title="GPU"
          value={benchmarkData.gpuInfo.name}
          score={benchmarkData.gpuInfo.score}
          percentile={benchmarkData.gpuInfo.percentile}
          temperature={benchmarkData.gpuInfo.temperature}
          variant={benchmarkData.bottlenecks.includes('gpu') ? 'highlighted' : 'default'}
        />
        
        <MetricCard
          title="RAM"
          value={`${benchmarkData.ramInfo.total}GB DDR4-${benchmarkData.ramInfo.speed}`}
          score={benchmarkData.ramInfo.score}
          percentile={benchmarkData.ramInfo.percentile}
          variant={benchmarkData.bottlenecks.includes('ram') ? 'highlighted' : 'default'}
        />
        
        <MetricCard
          title="Storage"
          value={`${benchmarkData.storageInfo.type} ${benchmarkData.storageInfo.capacity}GB`}
          score={benchmarkData.storageInfo.score}
          percentile={benchmarkData.storageInfo.percentile}
          variant={benchmarkData.bottlenecks.includes('storage') ? 'highlighted' : 'default'}
        />
      </div>

      {/* Performance Chart */}
      <BenchmarkChart data={benchmarkData} />

      {/* Upgrade Recommendations */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-text-primary">Upgrade Recommendations</h2>
          {!isPremium && (
            <span className="text-text-secondary text-sm">
              Upgrade to Premium for detailed ROI analysis
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {upgradeRecommendations.map((upgrade, index) => (
            <UpgradeCard
              key={index}
              {...upgrade}
              isPremium={index > 0 && !isPremium}
              onViewDetails={() => {
                if (index > 0 && !isPremium) {
                  upgradeToPremium();
                } else {
                  alert('Detailed upgrade analysis would open here');
                }
              }}
            />
          ))}
        </div>
      </div>

      {/* Premium Upsell */}
      {!isPremium && (
        <div className="bg-gradient-to-r from-accent/10 to-primary/10 border border-accent/30 rounded-xl p-8 text-center">
          <Crown className="w-12 h-12 text-accent mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-text-primary mb-2">Unlock Premium Features</h3>
          <p className="text-text-secondary mb-6">
            Get advanced recommendations, detailed ROI calculations, and priority support for just $5/month.
          </p>
          <ActionButton
            variant="primary"
            onClick={upgradeToPremium}
            icon={Crown}
          >
            Upgrade to Premium - $5/month
          </ActionButton>
        </div>
      )}
    </div>
  );
};

export default Dashboard;