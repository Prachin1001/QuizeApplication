import React from 'react';
import { useNavigate } from 'react-router-dom';
import QuestionCard from './QuestionCard.jsx';
import ProgressBar from './ProgressBar.jsx';
import LoadingSpinner from '../Common/LoadingSpinner.jsx';
import ErrorMessage from '../Common/ErrorMessage.jsx';
import { useQuiz } from '../../hooks/useQuiz.js';

const QuizContainer = ({ questions, loading, error, onRetry, retryCount = 0, playerName = 'Player' }) => {
  const navigate = useNavigate();
  
  const {
    currentQuestion,
    currentQuestionIndex,
    userAnswers,
    timeRemaining,
    isCompleted,
    score,
    progress,
    selectAnswer,
    handleNextQuestion,
    handlePreviousQuestion,
    canGoNext,
    canGoPrevious,
    isLastQuestion
  } = useQuiz(questions);

  // Handle quiz completion
  React.useEffect(() => {
    if (isCompleted) {
      // Pass results to the results page
      navigate('/results', {
        state: {
          score,
          totalQuestions: questions.length,
          userAnswers,
          questions,
          percentage: Math.round((score / questions.length) * 100),
          playerName
        }
      });
    }
  }, [isCompleted, score, questions, userAnswers, navigate]);

  if (loading) {
    return <LoadingSpinner size="lg" message="Loading quiz questions..." />;
  }

  if (error) {
    return (
      <ErrorMessage 
        message={error}
        onRetry={onRetry}
        retryCount={retryCount}
      />
    );
  }

  if (!questions || questions.length === 0) {
    return (
      <ErrorMessage 
        message="No questions available. Please try again."
        onRetry={onRetry}
        retryCount={retryCount}
      />
    );
  }

  if (!currentQuestion) {
    return <LoadingSpinner message="Preparing question..." />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Progress Bar */}
        <ProgressBar 
          current={progress.current}
          total={progress.total}
          timeRemaining={timeRemaining}
        />

        {/* Question Card */}
        <QuestionCard
          question={currentQuestion.question}
          options={currentQuestion.options}
          selectedAnswer={userAnswers[currentQuestionIndex]}
          onSelectAnswer={selectAnswer}
          onNext={handleNextQuestion}
          onPrevious={handlePreviousQuestion}
          canGoNext={canGoNext}
          canGoPrevious={canGoPrevious}
          isLastQuestion={isLastQuestion}
          timeRemaining={timeRemaining}
          questionNumber={progress.current}
          totalQuestions={progress.total}
        />

        {/* Quiz Stats */}
        <div className="mt-8 text-center">
          <div className="glass-card p-6 inline-block">
            <div className="flex items-center justify-center space-x-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-400">{progress.current}</div>
                <div className="text-sm text-dark-300">Question</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-secondary-400">{score}</div>
                <div className="text-sm text-dark-300">Correct</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent-400">{timeRemaining}s</div>
                <div className="text-sm text-dark-300">Time Left</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizContainer;