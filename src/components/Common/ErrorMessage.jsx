import React from 'react';
import Button from './Button.jsx';

const ErrorMessage = ({ message, onRetry, showRetry = true, retryCount = 0 }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 flex items-center justify-center p-4">
      <div className="glass-card p-8 max-w-md w-full text-center animate-fade-in">
        {/* Error Icon */}
        <div className="w-20 h-20 bg-gradient-to-r from-red-500/20 to-pink-500/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-red-500/30">
          <svg className="w-10 h-10 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
        </div>

        {/* Error Title */}
        <h3 className="text-2xl font-bold text-white mb-4">
          Oops! Something went wrong
        </h3>

        {/* Error Message */}
        <p className="text-dark-300 text-lg mb-8">
          {message}
        </p>

        {/* Retry Count */}
        {retryCount > 0 && (
          <div className="mb-6 p-4 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-xl">
            <p className="text-sm text-yellow-400">
              Attempt {retryCount + 1} - The system is working to resolve this issue.
            </p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-4">
          {showRetry && onRetry && (
            <Button 
              onClick={onRetry}
              variant="primary"
              className="w-full"
            >
              🔄 Try Again
            </Button>
          )}
          
          <Button 
            onClick={() => window.location.href = '/'}
            variant="outline"
            className="w-full"
          >
            🏠 Go Home
          </Button>
        </div>

        {/* Additional Help */}
        <div className="mt-8 pt-6 border-t border-dark-600">
          <p className="text-sm text-dark-400">
            If the problem persists, please check your internet connection or try again later.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ErrorMessage;