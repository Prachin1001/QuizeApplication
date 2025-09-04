import React from 'react';

const LoadingSpinner = ({ size = 'md', message = 'Loading...' }) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 min-h-screen">
      <div className="glass-card p-8 text-center">
        <div className={`${sizes[size]} border-4 border-dark-600 border-t-primary-500 rounded-full animate-spin mx-auto mb-6`}></div>
        <p className="text-dark-300 text-center text-lg">{message}</p>
      </div>
    </div>
  );
};

export default LoadingSpinner;