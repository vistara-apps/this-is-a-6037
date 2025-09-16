import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const MetricCard = ({ 
  title, 
  value, 
  score, 
  percentile, 
  variant = 'default',
  temperature,
  unit = ''
}) => {
  const isHighlighted = variant === 'highlighted';
  const isBottleneck = percentile < 50;
  
  return (
    <div className={`
      p-6 rounded-xl shadow-card transition-all duration-200 hover:shadow-lg
      ${isHighlighted 
        ? 'bg-accent/10 border-2 border-accent' 
        : 'bg-surface border border-surface/50'
      }
    `}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
        {isBottleneck ? (
          <TrendingDown className="w-5 h-5 text-red-400" />
        ) : (
          <TrendingUp className="w-5 h-5 text-accent" />
        )}
      </div>
      
      <div className="space-y-3">
        <div>
          <p className="text-text-secondary text-sm mb-1">Component</p>
          <p className="text-text-primary font-medium">{value}</p>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-text-secondary text-sm mb-1">Score</p>
            <p className="text-xl font-bold text-text-primary">{score}{unit}</p>
          </div>
          
          <div>
            <p className="text-text-secondary text-sm mb-1">Percentile</p>
            <p className={`text-xl font-bold ${
              percentile >= 70 ? 'text-accent' : 
              percentile >= 50 ? 'text-yellow-400' : 
              'text-red-400'
            }`}>
              {percentile}%
            </p>
          </div>
        </div>
        
        {temperature && (
          <div>
            <p className="text-text-secondary text-sm mb-1">Temperature</p>
            <p className={`font-medium ${
              temperature >= 80 ? 'text-red-400' : 
              temperature >= 70 ? 'text-yellow-400' : 
              'text-accent'
            }`}>
              {temperature}°C
            </p>
          </div>
        )}
        
        {/* Performance Bar */}
        <div className="mt-4">
          <div className="flex justify-between text-xs text-text-secondary mb-1">
            <span>Performance</span>
            <span>{percentile}%</span>
          </div>
          <div className="w-full bg-bg rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-500 ${
                percentile >= 70 ? 'bg-accent' : 
                percentile >= 50 ? 'bg-yellow-400' : 
                'bg-red-400'
              }`}
              style={{ width: `${percentile}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MetricCard;