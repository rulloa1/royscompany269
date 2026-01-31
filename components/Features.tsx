import React from 'react';
import { Cpu, BoxSelect } from 'lucide-react';
import FadeIn from './FadeIn';
import { useScroll3D } from '../hooks/useScroll3D';

const Features: React.FC = () => {
  // Apply 3D rotation to the image container based on scroll
  const imageRef = useScroll3D({ 
    type: 'rotate', 
    axis: 'both', 
    intensity: 15, 
    perspective: 1000 
  });

  return (
    <section id="about" className="md:px-24 bg-[#0A0A0F]/80 border-white/5 border-t pt-32 pr-6 pb-32 pl-6 relative backdrop-blur-sm">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
        <FadeIn className="space-y-8">
          <div className="flex items-center gap-4 text-neon">
            <Cpu className="w-5 h-5" />
            <span className="font-code text-xs tracking-widest">NEURAL_CORE_V1</span>
          </div>
          <h2 className="md:text-6xl leading-none text-4xl font-semibold tracking-tight font-orbitron">
            WHO ARE WE? <br/>
            <span className="text-quantum">ARCHITECTS</span>
          </h2>
          <p className="leading-relaxed text-lg font-medium text-gray-400 font-rajdhani">
            We are not a traditional agency. We are the architects of the automated future. RoysCompany constructs digital nervous systems for businesses that refuse to be slowed down by human latency.
            <br/><br/>
            Based in Spring, Texas, we deploy three core vectors: Workflow Connectivity (connecting your tech stack), Conversational AI (replacing call centers), and Growth Pipelines (automating revenue).
            <br/><br/>
            We partner with forward-thinking entities in healthcare, real estate, and construction who understand that in the age of AI, speed is the only currency that matters.
          </p>
          
          <div className="grid grid-cols-2 gap-4 mt-8">
            <div className="p-6 border border-white/10 bg-white/5 hover:bg-white/10 transition-colors cursor-none group">
              <h3 className="font-orbitron text-2xl mb-1 group-hover:text-cyan">98.4%</h3>
              <p className="font-code text-[10px] text-gray-500">OPERATIONAL EFFICIENCY</p>
            </div>
            <div className="p-6 border border-white/10 bg-white/5 hover:bg-white/10 transition-colors cursor-none group">
              <h3 className="font-orbitron text-2xl mb-1 group-hover:text-psych">24/7</h3>
              <p className="font-code text-[10px] text-gray-500">SYSTEM UPTIME</p>
            </div>
          </div>
        </FadeIn>
        
        {/* Wrapped 3D Image Section */}
        <div ref={imageRef} className="perspective-1000 will-change-transform">
            <FadeIn delay={200} className="relative h-[400px] w-full group transform-style-preserve-3d">
            <div className="absolute inset-0 border border-quantum/30 bg-quantum/5 transition-transform duration-700 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-luminosity"></div>
                <div className="bg-gradient-to-t from-black to-transparent absolute top-0 right-0 bottom-0 left-0"></div>
                <BoxSelect className="w-16 h-16 text-quantum relative z-10 animate-pulse" />
            </div>
            
            {/* Floating Elements with slight parallax offset via CSS translate Z */}
            <div className="absolute -top-10 -right-10 w-32 h-32 border border-neon/50 rounded-full animate-[spin_10s_linear_infinite]" style={{ transform: 'translateZ(50px)' }}></div>
            <div className="absolute -bottom-5 -left-5 w-24 h-24 border border-psych/50 transform rotate-45" style={{ transform: 'translateZ(30px)' }}></div>
            </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default Features;