import React from 'react';

const ProgressBar = ({ 
  progress, 
  variant = 'default',
  label,
  showPercentage = true 
}) => {
  const isGoal = variant === 'goal';
  
  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-text-primary">{label}</span>
          {showPercentage && (
            <span className="text-sm text-text-secondary">{progress}%</span>
          )}
        </div>
      )}
      
      <div className="w-full bg-bg rounded-full h-2 overflow-hidden">
        <div 
          className={`h-full transition-all duration-500 ease-out ${
            isGoal ? 'bg-gradient-to-r from-accent to-primary' : 'bg-accent'
          }`}
          style={{ 
            width: `${Math.min(progress, 100)}%`,
            transform: `translateX(${progress > 100 ? '0%' : '0%'})` 
          }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;