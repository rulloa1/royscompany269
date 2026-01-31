import { useEffect, useRef } from 'react';

interface Scroll3DConfig {
  type: 'rotate' | 'parallax' | 'scale' | 'complex';
  intensity?: number;
  axis?: 'x' | 'y' | 'both';
  perspective?: number;
  direction?: 1 | -1;
}

export function useScroll3D(config: Scroll3DConfig = { type: 'rotate', intensity: 10 }) {
  const ref = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleScroll = () => {
      const rect = element.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const centerY = windowHeight / 2;
      const elementCenterY = rect.top + rect.height / 2;
      
      // Calculate normalized position (-1 at top, 0 at center, 1 at bottom)
      const progress = (elementCenterY - centerY) / (windowHeight / 2);
      
      // Clamp values slightly to prevent extreme distortions
      const clampedProgress = Math.max(-1.5, Math.min(1.5, progress));
      
      const intensity = config.intensity || 10;
      const direction = config.direction || 1;
      const persp = config.perspective || 1000;

      let transform = '';

      switch (config.type) {
        case 'rotate':
          if (config.axis === 'x') {
            const rotateX = clampedProgress * intensity * direction;
            transform = `perspective(${persp}px) rotateX(${rotateX}deg)`;
          } else if (config.axis === 'y') {
            const rotateY = clampedProgress * intensity * direction;
            transform = `perspective(${persp}px) rotateY(${rotateY}deg)`;
          } else {
             // Complex rotation
             transform = `perspective(${persp}px) rotateX(${clampedProgress * intensity}deg) rotateY(${clampedProgress * (intensity * 0.5)}deg)`;
          }
          break;
          
        case 'parallax':
          const translateY = clampedProgress * intensity * direction;
          transform = `translate3d(0, ${translateY}px, 0)`;
          break;

        case 'scale':
           // Scale down as it leaves center
           const scale = 1 - (Math.abs(clampedProgress) * (intensity / 100));
           transform = `scale(${Math.max(0.8, scale)})`;
           break;
           
        case 'complex':
           const rX = clampedProgress * intensity;
           const tZ = Math.abs(clampedProgress) * -100; // Push back when not in center
           transform = `perspective(${persp}px) rotateX(${rX}deg) translateZ(${tZ}px)`;
           break;
      }

      element.style.transform = transform;
    };

    const loop = () => {
      handleScroll();
      frameRef.current = requestAnimationFrame(loop);
    };

    loop();

    return () => {
      cancelAnimationFrame(frameRef.current);
      // Reset transform on cleanup
      if (element) element.style.transform = '';
    };
  }, [config.type, config.intensity, config.axis, config.perspective, config.direction]);

  return ref;
}