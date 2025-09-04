import React from 'react';

const ScoreCard = ({ score, totalQuestions, percentage, playerName = 'Player' }) => {
  // Determine performance level and styling
  const getPerformanceData = (percentage) => {
    if (percentage >= 90) {
      return {
        level: 'Excellent!',
        message: 'Outstanding performance! You nailed it!',
        color: 'text-green-400',
        bgColor: 'from-green-500 to-emerald-500',
        icon: '🏆',
        glow: 'shadow-green-500/50'
      };
    } else if (percentage >= 80) {
      return {
        level: 'Very Good!',
        message: 'Great job! You did really well!',
        color: 'text-blue-400',
        bgColor: 'from-blue-500 to-indigo-500',
        icon: '🎉',
        glow: 'shadow-blue-500/50'
      };
    } else if (percentage >= 70) {
      return {
        level: 'Good!',
        message: 'Nice work! Keep it up!',
        color: 'text-yellow-400',
        bgColor: 'from-yellow-500 to-orange-500',
        icon: '👍',
        glow: 'shadow-yellow-500/50'
      };
    } else if (percentage >= 50) {
      return {
        level: 'Not Bad!',
        message: 'You can do better with some practice!',
        color: 'text-orange-400',
        bgColor: 'from-orange-500 to-red-500',
        icon: '📚',
        glow: 'shadow-orange-500/50'
      };
    } else {
      return {
        level: 'Keep Trying!',
        message: 'Practice makes perfect! Try again!',
        color: 'text-red-400',
        bgColor: 'from-red-500 to-pink-500',
        icon: '💪',
        glow: 'shadow-red-500/50'
      };
    }
  };

  const performanceData = getPerformanceData(percentage);

  return (
    <div className="glass-card p-8 mb-8 text-center animate-fade-in">
      {/* Congratulations Header */}
      <div className="mb-8">
        <div className="text-8xl mb-6 animate-pulse-slow">{performanceData.icon}</div>
        <h1 className="text-4xl font-bold text-white mb-4">
          Quiz Complete, {playerName}!
        </h1>
        <p className={`text-2xl font-bold ${performanceData.color} mb-3`}>
          {performanceData.level}
        </p>
        <p className="text-dark-300 text-lg">
          {performanceData.message}
        </p>
      </div>

      {/* Score Display */}
      <div className="flex justify-center mb-10">
        <div className="relative">
          {/* Circular Progress */}
          <div className="w-48 h-48 rounded-full border-8 border-dark-700 flex items-center justify-center relative shadow-2xl">
            <div 
              className={`absolute inset-0 rounded-full border-8 border-transparent bg-gradient-to-r ${performanceData.bgColor}`}
              style={{
                transform: `rotate(${(percentage / 100) * 360 - 90}deg)`,
                filter: 'drop-shadow(0 0 20px rgba(59, 130, 246, 0.5))'
              }}
            ></div>
            <div className="text-center z-10">
              <div className="text-4xl font-bold text-white mb-2">
                {percentage}%
              </div>
              <div className="text-lg text-dark-300">
                {score}/{totalQuestions}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-xl p-6 border border-green-500/30">
          <div className="text-3xl font-bold text-green-400 mb-2">
            {score}
          </div>
          <div className="text-sm text-dark-300">
            Correct Answers
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-red-500/20 to-pink-500/20 rounded-xl p-6 border border-red-500/30">
          <div className="text-3xl font-bold text-red-400 mb-2">
            {totalQuestions - score}
          </div>
          <div className="text-sm text-dark-300">
            Incorrect Answers
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-blue-500/20 to-indigo-500/20 rounded-xl p-6 border border-blue-500/30">
          <div className="text-3xl font-bold text-blue-400 mb-2">
            {Math.round((score / totalQuestions) * 100)}%
          </div>
          <div className="text-sm text-dark-300">
            Accuracy
          </div>
        </div>
      </div>

      {/* High Score Achievement */}
      {percentage >= 80 && (
        <div className="mt-8 p-6 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border-2 border-yellow-500/30 rounded-xl animate-pulse-slow">
          <div className="flex items-center justify-center text-yellow-400">
            <svg className="w-8 h-8 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                    d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
            <span className="font-bold text-xl">
              New High Score! Well done!
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScoreCard;