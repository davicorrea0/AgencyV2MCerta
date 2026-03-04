import React, { useEffect, useState, useCallback, useRef } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

const statusMessages = [
  'INITIALIZING CORE...',
  'LOADING MODULES...',
  'CALCULATING VECTORS...',
  'ESTABLISHING UPLINK...',
  'CALIBRATING INTERFACE...',
  'V²M SYSTEM ONLINE',
];

const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const isReady = progress >= 100;

  // Progress timer
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 25);
    return () => clearInterval(interval);
  }, []);

  // Cycle status messages based on progress
  useEffect(() => {
    if (isReady) {
      setMessageIndex(statusMessages.length - 1);
    } else {
      const idx = Math.min(
        Math.floor((progress / 100) * (statusMessages.length - 1)),
        statusMessages.length - 2
      );
      setMessageIndex(idx);
    }
  }, [progress, isReady]);

  // Completion — fires once when progress hits 100
  useEffect(() => {
    if (!isReady) return;

    const exitTimer = setTimeout(() => {
      setIsExiting(true);
    }, 400);

    const completeTimer = setTimeout(() => {
      onCompleteRef.current();
    }, 1200);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(completeTimer);
    };
  }, [isReady]);

  return (
    <div
      className={`fixed inset-0 z-[100] bg-black flex items-center justify-center overflow-hidden transition-all duration-800 ease-in-out ${isExiting ? 'opacity-0 scale-105' : ''
        }`}
    >
      {/* Subtle radial glow */}
      <div
        className={`absolute w-[400px] h-[400px] rounded-full transition-all duration-1000 ${isReady ? 'opacity-30 scale-110' : 'opacity-10 scale-90'
          }`}
        style={{
          background: 'radial-gradient(circle, rgba(0,240,255,0.15) 0%, transparent 70%)',
        }}
      />

      {/* Center Content */}
      <div className="relative z-20 flex flex-col items-center">
        {/* V² Logo */}
        <h1
          className={`text-7xl md:text-9xl font-heading font-bold tracking-tighter transition-all duration-700 ${isReady
              ? 'text-white drop-shadow-[0_0_60px_rgba(0,240,255,0.8)]'
              : 'text-white drop-shadow-[0_0_20px_rgba(0,240,255,0.3)]'
            }`}
        >
          V²
        </h1>

        {/* Progress Bar */}
        <div className="w-48 mt-8">
          <div className="w-full h-[2px] bg-white/10 overflow-hidden">
            <div
              className={`h-full transition-all duration-100 ease-linear ${isReady ? 'bg-teal shadow-[0_0_10px_rgba(0,240,255,0.8)]' : 'bg-white/40'
                }`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Status Messages */}
        <span
          className={`mt-4 font-mono text-[10px] tracking-[0.3em] uppercase transition-colors duration-500 ${isReady ? 'text-teal' : 'text-white/40'
            }`}
        >
          {statusMessages[messageIndex]}
        </span>
      </div>
    </div>
  );
};

export default Preloader;