import React, { useEffect, useState } from 'react';

const Loader: React.FC = () => {
  const [opacity, setOpacity] = useState(1);

  // Trigger fade out before unmounting logic handles it in parent
  // This is just for the visual style of the loader itself fading
  
  return (
    <div 
      id="loader" 
      className="fixed inset-0 bg-black z-[10000] flex justify-center items-center transition-opacity duration-1000"
      style={{ opacity }}
    >
      <div className="flex flex-col items-center">
        <div className="font-orbitron text-4xl md:text-6xl tracking-tighter mb-4 animate-pulse text-quantum">
          EAST HOME
        </div>
        <div className="font-code text-xs text-gray-500 tracking-[0.5em]">
          INITIALIZING QUANTUM ENGINE
        </div>
        <div className="w-64 h-0.5 bg-gray-800 mt-4 overflow-hidden relative">
          <div className="absolute inset-0 bg-quantum w-full origin-left animate-[growth_2s_ease-out]"></div>
        </div>
      </div>
    </div>
  );
};

export default Loader;