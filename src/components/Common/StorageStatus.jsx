import React, { useState, useEffect } from 'react';
import { storageManager } from '../utils/localStorage.js';

const StorageStatus = () => {
  const [storageInfo, setStorageInfo] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const info = storageManager.getStorageInfo();
    setStorageInfo(info);
  }, []);

  if (!storageInfo || !storageInfo.available) {
    return (
      <div className="fixed bottom-4 right-4 bg-gradient-to-r from-red-500/20 to-pink-500/20 border border-red-500/30 rounded-xl p-4 text-sm backdrop-blur-lg">
        <div className="flex items-center text-red-400">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
          localStorage unavailable
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {/* Toggle button */}
      <button
        onClick={() => setIsVisible(!isVisible)}
        className="bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 text-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 hover-lift"
        title="Storage Status"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
        </svg>
      </button>

      {/* Storage info panel */}
      {isVisible && (
        <div className="absolute bottom-16 right-0 glass-card p-6 min-w-[250px] animate-slide-up">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-white">Storage Status</h3>
            <button
              onClick={() => setIsVisible(false)}
              className="text-dark-400 hover:text-white transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="space-y-3 text-sm">
            <div className="flex items-center text-green-400">
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              localStorage active
            </div>
            
            <div className="text-dark-300">
              Used: {Math.round(storageInfo.used / 1024)} KB
            </div>
            
            <div className="text-dark-300">
              Available: {Math.round((storageInfo.total - storageInfo.used) / 1024)} KB
            </div>
            
            <div className="w-full bg-dark-700 rounded-full h-2 shadow-inner">
              <div 
                className="bg-gradient-to-r from-primary-500 to-secondary-500 h-2 rounded-full transition-all duration-300 shadow-lg"
                style={{ width: `${storageInfo.percentage}%` }}
              ></div>
            </div>
            
            <div className="text-dark-400 text-center font-medium">
              {storageInfo.percentage}% used
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StorageStatus;
