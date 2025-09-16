import React from 'react';

const ActionButton = ({ 
  children, 
  variant = 'primary', 
  onClick,
  disabled = false,
  loading = false,
  icon: Icon,
  className = ''
}) => {
  const baseClasses = "flex items-center justify-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variantClasses = {
    primary: "bg-accent hover:bg-accent/90 text-white shadow-lg hover:shadow-xl active:scale-95",
    secondary: "bg-surface hover:bg-surface/80 text-text-primary border border-surface/50 hover:border-surface",
    outline: "border-2 border-accent text-accent hover:bg-accent hover:text-white"
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {loading ? (
        <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : Icon ? (
        <Icon className="w-5 h-5" />
      ) : null}
      <span>{children}</span>
    </button>
  );
};

export default ActionButton;