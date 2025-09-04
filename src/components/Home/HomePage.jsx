import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../Common/Button.jsx';
import { QUIZ_CONFIG } from '../utils/constants.js';
import { getHighScores, clearHighScores, cleanDuplicateScores, getPlayerPreferences, savePlayerPreferences } from '../utils/localStorage.js';

const HomePage = () => {
  const navigate = useNavigate();
  
  // Get player preferences from localStorage
  const playerPrefs = getPlayerPreferences();
  const [selectedDifficulty, setSelectedDifficulty] = useState(playerPrefs.defaultDifficulty || 'mixed');
  const [questionCount, setQuestionCount] = useState(playerPrefs.defaultQuestionCount || QUIZ_CONFIG.TOTAL_QUESTIONS);
  const [playerName, setPlayerName] = useState(playerPrefs.lastPlayerName || '');

  // Clean duplicates on component mount
  React.useEffect(() => {
    cleanDuplicateScores();
  }, []);

  const highScores = getHighScores();

  const handleStartQuiz = () => {
    // Validate name input
    if (!playerName.trim()) {
      alert('Please enter your name to start the quiz!');
      return;
    }
    
    // Save player preferences to localStorage
    savePlayerPreferences({
      defaultDifficulty: selectedDifficulty,
      defaultQuestionCount: questionCount,
      lastPlayerName: playerName.trim()
    });
    
    navigate('/quiz', { 
      state: { 
        difficulty: selectedDifficulty,
        questionCount: questionCount,
        playerName: playerName.trim()
      } 
    });
  };

  const handleClearHighScores = () => {
    clearHighScores();
    window.location.reload(); // Simple way to refresh the component
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16 animate-fade-in">
          <div className="text-8xl mb-6 animate-pulse-slow">🧠</div>
          <h1 className="text-6xl font-bold gradient-text mb-6">
            Quiz Master
          </h1>
          <p className="text-xl text-dark-200 max-w-3xl mx-auto leading-relaxed">
            Challenge yourself with trivia questions from various categories. 
            Test your knowledge and track your progress in this immersive experience!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Quiz Configuration */}
          <div className="glass-card p-8 animate-slide-up">
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center">
              <span className="text-3xl mr-3">🚀</span>
              Start New Quiz
            </h2>
            
            {/* Player Name Input */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-dark-200 mb-4">
                Your Name
              </label>
              <input
                type="text"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="Enter your name..."
                className="w-full px-6 py-4 bg-dark-800/50 border-2 border-dark-600 rounded-xl focus:border-primary-400 focus:outline-none transition-all duration-300 text-lg text-white placeholder-dark-400 backdrop-blur-sm"
                maxLength={30}
              />
              <p className="text-xs text-dark-400 mt-2">
                Your name will be saved with your high scores
              </p>
            </div>
            
            {/* Difficulty Selection */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-dark-200 mb-4">
                Difficulty Level
              </label>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: 'mixed', label: 'Mixed', icon: '🎯', desc: 'All difficulties', color: 'from-purple-500 to-pink-500' },
                  { value: 'easy', label: 'Easy', icon: '😊', desc: 'Beginner friendly', color: 'from-green-500 to-emerald-500' },
                  { value: 'medium', label: 'Medium', icon: '🤔', desc: 'Moderate challenge', color: 'from-yellow-500 to-orange-500' },
                  { value: 'hard', label: 'Hard', icon: '😤', desc: 'Expert level', color: 'from-red-500 to-pink-500' }
                ].map((difficulty) => (
                  <button
                    key={difficulty.value}
                    onClick={() => setSelectedDifficulty(difficulty.value)}
                    className={`p-6 rounded-xl border-2 text-left transition-all duration-300 hover-lift ${
                      selectedDifficulty === difficulty.value
                        ? `border-primary-400 bg-gradient-to-r ${difficulty.color} bg-opacity-20 shadow-lg`
                        : 'border-dark-600 hover:border-dark-500 hover:bg-dark-800/30'
                    }`}
                  >
                    <div className="flex items-center mb-2">
                      <span className="text-3xl mr-3">{difficulty.icon}</span>
                      <span className="font-semibold text-white text-lg">{difficulty.label}</span>
                    </div>
                    <p className="text-sm text-dark-300">{difficulty.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Question Count */}
            <div className="mb-10">
              <label className="block text-sm font-semibold text-dark-200 mb-4">
                Number of Questions
              </label>
              <div className="flex items-center space-x-6">
                <input
                  type="range"
                  min="5"
                  max="20"
                  value={questionCount}
                  onChange={(e) => setQuestionCount(Number(e.target.value))}
                  className="flex-1 h-3 bg-dark-700 rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-4 py-2 rounded-lg font-bold min-w-[4rem] text-center text-lg">
                  {questionCount}
                </div>
              </div>
              <div className="flex justify-between text-sm text-dark-400 mt-2">
                <span>5 questions</span>
                <span>20 questions</span>
              </div>
            </div>

            {/* Start Button */}
            <Button
              onClick={handleStartQuiz}
              variant="primary"
              size="lg"
              className="w-full text-xl hover-lift"
            >
              🚀 Start Quiz
            </Button>

            {/* Quiz Info */}
            <div className="mt-8 p-6 bg-dark-800/50 rounded-xl border border-dark-600">
              <h3 className="font-semibold text-white mb-4 flex items-center">
                <span className="text-xl mr-2">✨</span>
                Quiz Features:
              </h3>
              <ul className="text-sm text-dark-300 space-y-2">
                <li className="flex items-center"><span className="text-primary-400 mr-2">•</span>Timer for each question (30 seconds)</li>
                <li className="flex items-center"><span className="text-primary-400 mr-2">•</span>Multiple choice questions</li>
                <li className="flex items-center"><span className="text-primary-400 mr-2">•</span>Detailed results and explanations</li>
                <li className="flex items-center"><span className="text-primary-400 mr-2">•</span>Track your high scores</li>
                <li className="flex items-center"><span className="text-primary-400 mr-2">•</span>Questions from Open Trivia Database</li>
              </ul>
            </div>
          </div>

          {/* High Scores & Stats */}
          <div className="space-y-8">
            {/* High Scores */}
            <div className="glass-card p-8 animate-slide-up">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold text-white flex items-center">
                  <span className="text-3xl mr-3">🏆</span>
                  High Scores
                </h2>
                {highScores.length > 0 && (
                  <button
                    onClick={handleClearHighScores}
                    className="text-sm text-dark-400 hover:text-red-400 transition-colors duration-300"
                  >
                    Clear All
                  </button>
                )}
              </div>

              {highScores.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4 animate-pulse-slow">🎯</div>
                  <p className="text-dark-300 text-lg mb-2">No high scores yet!</p>
                  <p className="text-sm text-dark-400">Take a quiz to get started</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {highScores.map((score, index) => (
                    <div 
                      key={score.id} 
                      className={`flex items-center justify-between p-4 rounded-xl transition-all duration-300 hover-lift ${
                        index === 0 ? 'bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30' : 'bg-dark-800/50 border border-dark-600'
                      }`}
                    >
                      <div className="flex items-center">
                        <span className={`text-lg font-bold w-8 ${
                          index === 0 ? 'text-yellow-400' : 'text-dark-400'
                        }`}>
                          #{index + 1}
                        </span>
                        <div className="ml-4">
                          <div className="font-semibold text-white text-lg">
                            {score.playerName || 'Anonymous'}
                          </div>
                          <div className="text-sm text-dark-300">
                            {score.score}/{score.totalQuestions} • {new Date(score.date).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                      <div className={`text-xl font-bold ${
                        score.percentage >= 90 ? 'text-green-400' :
                        score.percentage >= 80 ? 'text-blue-400' :
                        score.percentage >= 70 ? 'text-yellow-400' :
                        'text-dark-300'
                      }`}>
                        {score.percentage}%
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Stats */}
            <div className="glass-card p-8 animate-slide-up">
              <h2 className="text-3xl font-bold text-white mb-8 flex items-center">
                <span className="text-3xl mr-3">📊</span>
                Your Stats
              </h2>
              
              {highScores.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-dark-300 text-lg">Take your first quiz to see stats!</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-6 bg-gradient-to-r from-primary-500/20 to-primary-600/20 rounded-xl border border-primary-500/30">
                    <div className="text-3xl font-bold text-primary-400 mb-2">
                      {highScores.length}
                    </div>
                    <div className="text-sm text-dark-300">Quizzes Taken</div>
                  </div>
                  
                  <div className="text-center p-6 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-xl border border-green-500/30">
                    <div className="text-3xl font-bold text-green-400 mb-2">
                      {Math.round(highScores.reduce((acc, score) => acc + score.percentage, 0) / highScores.length)}%
                    </div>
                    <div className="text-sm text-dark-300">Average Score</div>
                  </div>
                  
                  <div className="text-center p-6 bg-gradient-to-r from-secondary-500/20 to-purple-500/20 rounded-xl border border-secondary-500/30">
                    <div className="text-3xl font-bold text-secondary-400 mb-2">
                      {Math.max(...highScores.map(s => s.percentage))}%
                    </div>
                    <div className="text-sm text-dark-300">Best Score</div>
                  </div>
                  
                  <div className="text-center p-6 bg-gradient-to-r from-accent-500/20 to-orange-500/20 rounded-xl border border-accent-500/30">
                    <div className="text-3xl font-bold text-accent-400 mb-2">
                      {highScores.filter(s => s.percentage >= 80).length}
                    </div>
                    <div className="text-sm text-dark-300">Great Scores</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;