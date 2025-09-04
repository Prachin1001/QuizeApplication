import React from 'react';

const ProgressBar = ({ current, total, timeRemaining }) => {
  const percentage = Math.round((current / total) * 100);
  const timePercentage = Math.round((timeRemaining / 30) * 100);

  return (
    <div className="w-full mb-8 animate-slide-up">
      {/* Question Progress */}
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm font-semibold text-dark-300 bg-dark-800/50 px-3 py-1 rounded-lg">
          Question {current} of {total}
        </span>
        <span className="text-sm font-semibold text-primary-400 bg-primary-500/20 px-3 py-1 rounded-lg">
          {percentage}% Complete
        </span>
      </div>
      
      <div className="w-full bg-dark-700 rounded-full h-3 mb-6 shadow-inner">
        <div 
          className="bg-gradient-to-r from-primary-500 to-secondary-500 h-3 rounded-full transition-all duration-500 shadow-lg"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>

      {/* Timer */}
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm font-semibold text-dark-300 bg-dark-800/50 px-3 py-1 rounded-lg">
          Time Remaining
        </span>
        <span className={`text-sm font-bold px-3 py-1 rounded-lg ${
          timeRemaining <= 10 ? 'text-red-400 bg-red-500/20' : 
          timeRemaining <= 20 ? 'text-yellow-400 bg-yellow-500/20' : 
          'text-green-400 bg-green-500/20'
        }`}>
          {timeRemaining}s
        </span>
      </div>
      
      <div className="w-full bg-dark-700 rounded-full h-3 shadow-inner">
        <div 
          className={`h-3 rounded-full transition-all duration-1000 shadow-lg ${
            timeRemaining <= 10 ? 'bg-gradient-to-r from-red-500 to-red-600' : 
            timeRemaining <= 20 ? 'bg-gradient-to-r from-yellow-500 to-orange-500' : 
            'bg-gradient-to-r from-green-500 to-emerald-500'
          }`}
          style={{ width: `${timePercentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ProgressBar;