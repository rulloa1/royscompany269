import React, { useEffect, useRef, useState } from 'react';

const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        // Slight delay for ring is handled by CSS transition usually, but let's keep it simple and sync
        // To add a real delay we'd need a requestAnimationFrame loop, but CSS transition is cleaner.
        // The user code uses simple style updates.
        setTimeout(() => {
             if(ringRef.current) ringRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
        }, 50);
      }
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Check for interactive elements
      if (target.matches('a, button, input, textarea, .group, .group *')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', onMouseOver);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
    };
  }, []);

  return (
    <>
      <div 
        ref={dotRef}
        id="cursor-dot" 
        className="fixed top-0 left-0 bg-quantum rounded-full pointer-events-none z-[9999]"
        style={{ width: '4px', height: '4px', transform: 'translate(-50%, -50%)' }}
      />
      <div 
        ref={ringRef}
        id="cursor-ring" 
        className={`fixed top-0 left-0 border rounded-full pointer-events-none z-[9999] transition-all duration-300 ease-out ${isHovering ? 'w-[60px] h-[60px] border-neon mix-blend-difference' : 'w-[40px] h-[40px] border-quantum/50'}`}
        style={{ transform: 'translate(-50%, -50%)' }}
      />
    </>
  );
};

export default CustomCursor;