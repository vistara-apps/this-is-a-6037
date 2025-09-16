import React from 'react';
import { TrendingUp, DollarSign, Zap } from 'lucide-react';
import ActionButton from './ActionButton';

const UpgradeCard = ({ 
  component, 
  currentScore, 
  expectedScore, 
  price, 
  roi, 
  isPremium = false,
  onViewDetails 
}) => {
  const performanceGain = ((expectedScore - currentScore) / currentScore * 100).toFixed(1);
  
  return (
    <div className="bg-surface border border-surface/50 rounded-xl p-6 hover:shadow-card transition-all duration-200">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-text-primary mb-1">{component.name}</h3>
          <p className="text-text-secondary text-sm">{component.type} Upgrade</p>
        </div>
        
        {isPremium && (
          <span className="px-2 py-1 bg-accent/20 text-accent text-xs font-medium rounded">
            Premium
          </span>
        )}
      </div>
      
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center">
          <div className="flex items-center justify-center w-10 h-10 bg-accent/20 rounded-lg mb-2 mx-auto">
            <TrendingUp className="w-5 h-5 text-accent" />
          </div>
          <p className="text-text-secondary text-xs mb-1">Performance Gain</p>
          <p className="text-accent font-bold">{performanceGain}%</p>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center w-10 h-10 bg-primary/20 rounded-lg mb-2 mx-auto">
            <DollarSign className="w-5 h-5 text-primary" />
          </div>
          <p className="text-text-secondary text-xs mb-1">Est. Cost</p>
          <p className="text-text-primary font-bold">${price}</p>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center w-10 h-10 bg-yellow-500/20 rounded-lg mb-2 mx-auto">
            <Zap className="w-5 h-5 text-yellow-500" />
          </div>
          <p className="text-text-secondary text-xs mb-1">ROI Score</p>
          <p className="text-yellow-500 font-bold">{roi}/10</p>
        </div>
      </div>
      
      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-text-secondary">Current Score:</span>
          <span className="text-text-primary font-medium">{currentScore}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-text-secondary">Expected Score:</span>
          <span className="text-accent font-medium">{expectedScore}</span>
        </div>
      </div>
      
      <ActionButton
        variant="outline"
        onClick={onViewDetails}
        className="w-full"
      >
        View Details
      </ActionButton>
    </div>
  );
};

export default UpgradeCard;