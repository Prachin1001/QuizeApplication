import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Button from '../Common/Button.jsx';
import ScoreCard from './ScoreCard.jsx';
import { saveHighScore, saveQuizStats } from '../utils/localStorage.js';

const ResultsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [scoreSaved, setScoreSaved] = React.useState(false);
  
  // Get results from navigation state
  const results = location.state;

  // Redirect if no results data
  React.useEffect(() => {
    if (!results) {
      navigate('/');
    }
  }, [results, navigate]);

  if (!results) {
    return null; // Will redirect
  }

  const { score, totalQuestions, userAnswers, questions, percentage, playerName = 'Player' } = results;

  const handleRestartQuiz = () => {
    navigate('/quiz');
  };

  const handleGoHome = () => {
    navigate('/');
  };

  // Save high score and stats to localStorage (only once)
  React.useEffect(() => {
    if (!scoreSaved && results) {
      // Save high score
      const scoreData = {
        score,
        totalQuestions,
        percentage,
        playerName
      };
      
      saveHighScore(scoreData);
      
      // Save quiz statistics
      const statsData = {
        totalQuestions,
        correctAnswers: score,
        percentage
      };
      
      saveQuizStats(statsData);
      
      setScoreSaved(true);
    }
  }, [score, totalQuestions, percentage, playerName, scoreSaved, results]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Score Card */}
        <ScoreCard 
          score={score}
          totalQuestions={totalQuestions}
          percentage={percentage}
          playerName={playerName}
        />

        {/* Detailed Results */}
        <div className="glass-card p-8 mb-8 animate-slide-up">
          <h2 className="text-3xl font-bold text-white mb-8 flex items-center">
            <span className="text-3xl mr-3">📋</span>
            Detailed Results
          </h2>
          
          <div className="space-y-6">
            {questions.map((question, index) => {
              const userAnswer = userAnswers[index];
              const isCorrect = userAnswer === question.correctAnswer;
              
              return (
                <div 
                  key={question.id} 
                  className={`p-6 rounded-xl border-2 transition-all duration-300 hover-lift ${
                    isCorrect ? 'border-green-500/30 bg-gradient-to-r from-green-500/10 to-emerald-500/10' : 'border-red-500/30 bg-gradient-to-r from-red-500/10 to-pink-500/10'
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-semibold text-white flex-1 mr-6 leading-relaxed">
                      {index + 1}. {question.question}
                    </h3>
                    <div className={`flex items-center p-3 rounded-full ${
                      isCorrect ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                    }`}>
                      {isCorrect ? (
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      ) : (
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                                d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      )}
                    </div>
                  </div>
                  
                  <div className="text-base space-y-3">
                    <div className="flex items-center">
                      <span className="font-semibold text-dark-300 w-32">Your answer:</span>
                      <span className={`${
                        isCorrect ? 'text-green-400' : 'text-red-400'
                      } font-medium`}>
                        {userAnswer || 'No answer selected'}
                      </span>
                    </div>
                    
                    {!isCorrect && (
                      <div className="flex items-center">
                        <span className="font-semibold text-dark-300 w-32">Correct answer:</span>
                        <span className="text-green-400 font-medium">{question.correctAnswer}</span>
                      </div>
                    )}
                    
                    <div className="flex items-center">
                      <span className="font-semibold text-dark-300 w-32">Category:</span>
                      <span className="text-white">{question.category}</span>
                    </div>
                    
                    <div className="flex items-center">
                      <span className="font-semibold text-dark-300 w-32">Difficulty:</span>
                      <span className={`capitalize font-medium px-3 py-1 rounded-lg ${
                        question.difficulty === 'easy' ? 'text-green-400 bg-green-500/20' :
                        question.difficulty === 'medium' ? 'text-yellow-400 bg-yellow-500/20' :
                        'text-red-400 bg-red-500/20'
                      }`}>
                        {question.difficulty}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Button 
            onClick={handleRestartQuiz}
            variant="primary"
            size="lg"
            className="px-10 hover-lift"
          >
            🚀 Take Quiz Again
          </Button>
          
          <Button 
            onClick={handleGoHome}
            variant="outline"
            size="lg"
            className="px-10 hover-lift"
          >
            🏠 Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;