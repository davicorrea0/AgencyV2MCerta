import React, { useState, useEffect, useRef } from 'react';

interface SystemButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  isActive?: boolean; // If true, forces the active/loading state
}

const SystemButton: React.FC<SystemButtonProps> = ({ children, onClick, className = '', isActive = false }) => {
  const [text, setText] = useState(children);
  const [progress, setProgress] = useState(0);
  const originalText = useRef(children?.toString() || "");
  const [internalActive, setInternalActive] = useState(false);

  // Sync internal state with external isActive prop
  useEffect(() => {
    setInternalActive(isActive);
  }, [isActive]);

  useEffect(() => {
    if (internalActive) {
      // 1. Text Glitch Effect
      const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$#%&@";
      let iteration = 0;
      const interval = setInterval(() => {
        setText(prev =>
          originalText.current
            .split("")
            .map((letter, index) => {
              if (index < iteration) return originalText.current[index];
              return chars[Math.floor(Math.random() * chars.length)]
            })
            .join("")
        );
        if (iteration >= originalText.current.length) clearInterval(interval);
        iteration += 1 / 3;
      }, 30);

      // 2. Progress Bar Fill
      const progressInterval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(progressInterval);
            return 100;
          }
          return prev + 2; // Speed of fill
        })
      }, 10);

      return () => {
        clearInterval(interval);
        clearInterval(progressInterval);
      }
    } else {
      setText(originalText.current);
      setProgress(0);
    }
  }, [internalActive]);

  const handleClick = (e: React.MouseEvent) => {
    if (internalActive) return;
    setInternalActive(true);
    if (onClick) onClick();
  };

  return (
    <button
      onClick={handleClick}
      className={`group relative overflow-hidden font-bold text-sm uppercase tracking-widest transition-all duration-300 border select-none ${className} ${internalActive ? 'bg-black border-teal text-teal shadow-[0_0_30px_rgba(0,240,255,0.3)]' : 'bg-white text-black border-white hover:border-teal hover:text-teal hover:bg-black'}`}
    >
      {/* Progress Fill Background */}
      <div
        className="absolute top-0 left-0 h-full bg-teal transition-all duration-[800ms] ease-out z-0 mix-blend-difference"
        style={{ width: internalActive ? '100%' : '0%' }}
      ></div>

      {/* Glitch Overlay Text (for style) */}
      {internalActive && (
        <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none z-0">
          <span className="animate-pulse text-xs">{Math.floor(progress)}%</span>
        </div>
      )}

      <span className="relative z-10 font-mono">
        {internalActive ? text : children}
      </span>
    </button>
  );
};

export default SystemButton;