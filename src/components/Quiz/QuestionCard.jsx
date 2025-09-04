import React from 'react';
import Button from '../Common/Button.jsx';

const QuestionCard = ({ 
  question, 
  options, 
  selectedAnswer, 
  onSelectAnswer, 
  onNext, 
  onPrevious,
  canGoNext,
  canGoPrevious,
  isLastQuestion,
  timeRemaining,
  questionNumber,
  totalQuestions
}) => {
  return (
    <div className="glass-card p-8 max-w-5xl mx-auto animate-fade-in">
      {/* Question Header */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <span className="text-sm font-semibold text-dark-300 bg-dark-800/50 px-4 py-2 rounded-lg">
            Question {questionNumber} of {totalQuestions}
          </span>
          <div className="flex items-center space-x-3">
            <div className={`w-4 h-4 rounded-full animate-pulse ${
              timeRemaining <= 10 ? 'bg-red-500 shadow-lg shadow-red-500/50' : 
              timeRemaining <= 20 ? 'bg-yellow-500 shadow-lg shadow-yellow-500/50' : 
              'bg-green-500 shadow-lg shadow-green-500/50'
            }`}></div>
            <span className={`text-lg font-bold px-3 py-1 rounded-lg ${
              timeRemaining <= 10 ? 'text-red-400 bg-red-500/20' : 
              timeRemaining <= 20 ? 'text-yellow-400 bg-yellow-500/20' : 
              'text-green-400 bg-green-500/20'
            }`}>
              {timeRemaining}s
            </span>
          </div>
        </div>
        
        <h2 className="text-3xl font-bold text-white leading-relaxed">
          {question}
        </h2>
      </div>

      {/* Options */}
      <div className="space-y-4 mb-10">
        {options.map((option, index) => {
          const isSelected = selectedAnswer === option;
          const optionLabel = String.fromCharCode(65 + index); // A, B, C, D
          
          return (
            <button
              key={index}
              onClick={() => onSelectAnswer(option)}
              className={`w-full p-6 text-left rounded-xl border-2 transition-all duration-300 hover-lift ${
                isSelected
                  ? 'border-primary-400 bg-gradient-to-r from-primary-500/20 to-primary-600/20 shadow-lg shadow-primary-500/25'
                  : 'border-dark-600 bg-dark-800/50 hover:border-dark-500 hover:bg-dark-700/50'
              }`}
            >
              <div className="flex items-center">
                <span className={`flex items-center justify-center w-10 h-10 rounded-full text-lg font-bold mr-6 transition-all duration-300 ${
                  isSelected 
                    ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg' 
                    : 'bg-dark-700 text-dark-300 border border-dark-600'
                }`}>
                  {optionLabel}
                </span>
                <span className="text-white font-medium text-lg">{option}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between items-center">
        <Button
          onClick={onPrevious}
          variant="outline"
          disabled={!canGoPrevious}
          className="px-8"
        >
          ← Previous
        </Button>

        <div className="text-sm text-dark-300 bg-dark-800/50 px-4 py-2 rounded-lg">
          {!selectedAnswer && "Please select an answer to continue"}
        </div>

        <Button
          onClick={onNext}
          variant="primary"
          disabled={!canGoNext}
          className="px-8"
        >
          {isLastQuestion ? '🏁 Finish Quiz' : 'Next Question →'}
        </Button>
      </div>
    </div>
  );
};

export default QuestionCard;