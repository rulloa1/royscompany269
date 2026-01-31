import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface FadeInProps {
  children: React.ReactNode;
  delay?: number; // delay in ms
  className?: string;
}

const FadeIn: React.FC<FadeInProps> = ({ children, delay = 0, className = '' }) => {
  const { ref, isVisible } = useScrollAnimation();

  const style = {
    transitionDelay: `${delay}ms`,
  };

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      } ${className}`}
      style={style}
    >
      {children}
    </div>
  );
};

export default FadeIn;