import React, { useRef, ReactNode } from 'react';
import { useOnScreen } from '../hooks/useOnScreen';

interface ScrollAnimatedProps {
  children: ReactNode;
  className?: string;
  transitionDelay?: string;
}

const ScrollAnimated: React.FC<ScrollAnimatedProps> = ({ children, className, transitionDelay = '0ms' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const onScreen = useOnScreen(ref, 0.2);

  return (
    <div
      ref={ref}
      style={{ transitionDelay }}
      className={`${className} transition-all duration-700 ease-out ${onScreen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
    >
      {children}
    </div>
  );
};

export default ScrollAnimated;
