import React, { useEffect, useState } from 'react';
import { useScroll3D } from '../hooks/useScroll3D';

const Hero: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  
  // 3D Refs
  const titleRef = useScroll3D({ type: 'rotate', axis: 'x', intensity: 20, perspective: 1000, direction: -1 });
  const subtitleRef = useScroll3D({ type: 'parallax', intensity: 50 });
  const descRef = useScroll3D({ type: 'parallax', intensity: 100 });

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section id="vision" className="relative min-h-screen flex items-center justify-center perspective-1000 overflow-hidden">
      <div className={`transition-all duration-1000 z-0 bg-gradient-to-b from-transparent via-[#0A0A0F]/50 to-[#0A0A0F] absolute top-0 right-0 bottom-0 left-0 ${mounted ? 'opacity-100' : 'opacity-0'}`}></div>
      
      {/* 3D Container */}
      <div className="z-10 text-center mix-blend-overlay relative perspective-1000">
        
        <div ref={subtitleRef} className={`text-xs text-cyan tracking-[1em] font-rajdhani mb-6 transition-all duration-1000 delay-500 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          ARCHITECTURAL SINGULARITY
        </div>
        
        {/* Main Title with 3D Rotation based on Scroll */}
        <div ref={titleRef} className="origin-center will-change-transform">
          <h1 className={`bg-clip-text leading-[0.85] select-none glitch-hover cursor-none md:text-8xl text-7xl font-black text-transparent tracking-tighter font-orbitron text-center bg-gradient-to-b from-white to-gray-600 transition-all duration-1000 delay-700 ${mounted ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            SOLUTIONS MATRIX
          </h1>
        </div>
        
        <div ref={descRef} className={`transition-all duration-1000 delay-1000 will-change-transform ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="md:text-sm leading-relaxed text-xs text-gray-500 font-code text-left max-w-md border-psych border-l-2 mt-8 mx-auto pl-4 bg-black/20 backdrop-blur-sm p-4">
            AI automation systems that eliminate busywork and fill pipelines.
            <br />
            <span className="text-quantum text-[10px] block mt-2">SCROLL TO INITIALIZE 3D ENVIRONMENT</span>
          </p>
        </div>
      </div>

      <div className={`absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-all duration-1000 delay-[1200ms] ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="w-[1px] h-24 bg-gradient-to-b from-quantum to-transparent"></div>
        <span className="font-code text-[10px] tracking-widest text-gray-400">SCROLL TO BUILD</span>
      </div>
    </section>
  );
};

export default Hero;