import React, { useEffect, useRef, useState } from 'react';

const CustomCursor: React.FC = () => {
  // The "Singularity" (Main Pointer)
  const cursorRef = useRef<HTMLDivElement>(null);
  
  // The "Surface Area" (Trailing Rings representing the Trumpet wireframe)
  // We use 3 rings with different friction coefficients to create the cone shape
  const ring1Ref = useRef<HTMLDivElement>(null);
  const ring2Ref = useRef<HTMLDivElement>(null);
  const ring3Ref = useRef<HTMLDivElement>(null);

  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [cursorType, setCursorType] = useState<'default' | 'link' | 'text'>('default');

  // Physics state
  const mouse = useRef({ x: 0, y: 0 });
  const ring1 = useRef({ x: 0, y: 0 });
  const ring2 = useRef({ x: 0, y: 0 });
  const ring3 = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Hide default cursor
    document.body.style.cursor = 'none';

    const onMouseMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      
      // Update Singularity immediately
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }

      // Context Awareness
      const target = e.target as HTMLElement;
      const isLink = target.closest('a, button, .cursor-pointer, input, select');
      const isText = target.closest('p, span, h1, h2, h3, h4, h5, h6') && !isLink;

      if (isLink) {
        setIsHovering(true);
        setCursorType('link');
      } else if (isText) {
        setIsHovering(true);
        setCursorType('text');
      } else {
        setIsHovering(false);
        setCursorType('default');
      }
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);

    // Animation Loop (LERP Physics for the Trumpet effect)
    const animateTrail = () => {
      // Ring 1 (Throat - Fast)
      ring1.current.x += (mouse.current.x - ring1.current.x) * 0.3;
      ring1.current.y += (mouse.current.y - ring1.current.y) * 0.3;

      // Ring 2 (Mid - Medium)
      ring2.current.x += (mouse.current.x - ring2.current.x) * 0.2;
      ring2.current.y += (mouse.current.y - ring2.current.y) * 0.2;

      // Ring 3 (Mouth - Slowest, creating the trail tail)
      ring3.current.x += (mouse.current.x - ring3.current.x) * 0.12;
      ring3.current.y += (mouse.current.y - ring3.current.y) * 0.12;

      if (ring1Ref.current) ring1Ref.current.style.transform = `translate3d(${ring1.current.x}px, ${ring1.current.y}px, 0)`;
      if (ring2Ref.current) ring2Ref.current.style.transform = `translate3d(${ring2.current.x}px, ${ring2.current.y}px, 0)`;
      if (ring3Ref.current) ring3Ref.current.style.transform = `translate3d(${ring3.current.x}px, ${ring3.current.y}px, 0)`;

      requestAnimationFrame(animateTrail);
    };

    const animationId = requestAnimationFrame(animateTrail);

    return () => {
      document.body.style.cursor = 'auto';
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      cancelAnimationFrame(animationId);
    };
  }, []);

  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null; 
  }

  // Helper styles for hover states
  const getScale = (index: number) => {
      if (isClicking) return 'scale-75';
      if (isHovering && cursorType === 'link') return index === 3 ? 'scale-[1.5]' : 'scale-0'; // Outer ring expands, inner collapse
      if (isHovering && cursorType === 'text') return 'scale-[0.5]'; // Precision mode
      return 'scale-100';
  };

  const getOpacity = (index: number) => {
      if (isHovering && cursorType === 'link' && index !== 3) return 'opacity-0';
      return 'opacity-100';
  }

  return (
    <>
      {/* 1. The Singularity (Center Point) */}
      <div 
        ref={cursorRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
        style={{ marginTop: -2, marginLeft: -2 }}
      >
        <div className={`w-1 h-1 bg-teal rounded-full transition-transform duration-300 ${isHovering ? 'scale-[0]' : 'scale-100'}`} />
      </div>

      {/* 
         THE TORRICELLI TRUMPET WIREFRAME
         Three concentric rings that separate based on velocity.
      */}

      {/* Ring 1: The Throat (Closest to mouse) */}
      <div 
        ref={ring1Ref}
        className={`fixed top-0 left-0 pointer-events-none z-[9998] transition-opacity duration-300 ${getOpacity(1)}`}
        style={{ marginTop: -6, marginLeft: -6 }} // 12px / 2
      >
        <div className={`w-3 h-3 rounded-full border-[0.5px] border-teal/80 transition-transform duration-300 ${getScale(1)}`} />
      </div>

      {/* Ring 2: The Body (Mid-range) */}
      <div 
        ref={ring2Ref}
        className={`fixed top-0 left-0 pointer-events-none z-[9997] transition-opacity duration-300 ${getOpacity(2)}`}
        style={{ marginTop: -12, marginLeft: -12 }} // 24px / 2
      >
        <div className={`w-6 h-6 rounded-full border-[0.5px] border-teal/40 transition-transform duration-300 ${getScale(2)}`} />
      </div>

      {/* Ring 3: The Mouth (Trailing Infinity) */}
      <div 
        ref={ring3Ref}
        className="fixed top-0 left-0 pointer-events-none z-[9996]"
        style={{ marginTop: -24, marginLeft: -24 }} // 48px / 2
      >
        <div className={`
            w-12 h-12 rounded-full border border-teal/20 
            flex items-center justify-center
            transition-all duration-300 ease-out
            ${getScale(3)}
            ${isHovering ? 'border-teal bg-teal/5' : 'bg-transparent'}
        `}>
             {/* Small crosshair inside the largest ring for precision feel */}
             <div className={`w-[1px] h-2 bg-teal/30 absolute ${isHovering ? 'opacity-100' : 'opacity-0'}`}></div>
             <div className={`h-[1px] w-2 bg-teal/30 absolute ${isHovering ? 'opacity-100' : 'opacity-0'}`}></div>
        </div>
      </div>
    </>
  );
};

export default CustomCursor;