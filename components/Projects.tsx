import React from 'react';
import { Grid3x3, List } from 'lucide-react';
import FadeIn from './FadeIn';
import { useScroll3D } from '../hooks/useScroll3D';

// Internal component to handle individual 3D logic for each card
const ProjectCard3D: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
}> = ({ children, delay = 0, className = '' }) => {
  // Complex 3D rotation: Rotates X (tilts back/forward) and pushes Z (depth) based on scroll position
  const cardRef = useScroll3D({ 
    type: 'complex', 
    intensity: 15, 
    perspective: 1200 
  });

  return (
    <div ref={cardRef} className="will-change-transform transform-style-preserve-3d">
      <FadeIn delay={delay} className={className}>
        {children}
      </FadeIn>
    </div>
  );
};

const Projects: React.FC = () => {
  return (
    <section id="services" className="py-24 px-6 md:px-12 bg-black relative perspective-distant">
      <FadeIn className="flex justify-between items-end mb-16 max-w-[1920px] mx-auto">
        <h2 className="text-5xl font-semibold tracking-tighter font-orbitron">NEURAL INFRASTRUCTURE</h2>
        <div className="hidden md:flex gap-2">
          <button className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all">
            <Grid3x3 className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all">
            <List className="w-5 h-5" />
          </button>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-[1920px] mx-auto perspective-1000">
        {/* Project Card 1: Intelligent Workflows */}
        <ProjectCard3D delay={100} className="group relative h-[50vh] min-h-[400px] border border-white/10 overflow-hidden cursor-none shadow-2xl">
          <img src="https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=2232&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter grayscale group-hover:grayscale-0" alt="Intelligent Workflows" />
          <div className="transition-opacity group-hover:opacity-60 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90 absolute top-0 right-0 bottom-0 left-0"></div>
          
          <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            <div className="flex items-center gap-2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity delay-100">
              <span className="w-2 h-2 bg-quantum rounded-full animate-pulse"></span>
              <span className="text-[10px] text-quantum tracking-widest font-code">WORKFLOW AUTOMATION // CONNECTIVITY</span>
            </div>
            <h3 className="text-3xl font-semibold tracking-tight font-orbitron mb-2">Intelligent Workflows</h3>
            <p className="text-sm font-rajdhani text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 mb-4">
              Seamless integration of Make.com & n8n nodes to eliminate manual redundancy.
            </p>
            <div className="h-[1px] w-0 group-hover:w-full bg-quantum transition-all duration-700 ease-out"></div>
          </div>
        </ProjectCard3D>

        {/* Project Card 2: Voice AI Agent */}
        <ProjectCard3D delay={200} className="group relative h-[50vh] min-h-[400px] border border-white/10 overflow-hidden cursor-none shadow-2xl">
          <img src="https://images.unsplash.com/photo-1617791160505-6f00504e3519?q=80&w=2070&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter grayscale group-hover:grayscale-0" alt="Voice AI Agent" />
          <div className="transition-opacity group-hover:opacity-60 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90 absolute top-0 right-0 bottom-0 left-0"></div>
          
          <div className="group-hover:translate-y-0 transition-transform duration-500 w-full pt-8 pr-8 pb-8 pl-8 absolute bottom-0 left-0 translate-y-4">
            <div className="flex items-center gap-2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity delay-100">
              <span className="w-2 h-2 bg-psych rounded-full animate-pulse"></span>
              <span className="text-[10px] text-psych tracking-widest font-code">CONVERSATIONAL AI // VAPI</span>
            </div>
            <h3 className="text-3xl font-semibold tracking-tight font-orbitron mb-2">Voice AI Agent</h3>
            <p className="text-sm font-rajdhani text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 mb-4">
              Autonomous conversational units handling 24/7 inbound/outbound communications.
            </p>
            <div className="h-[1px] w-0 group-hover:w-full bg-psych transition-all duration-700 ease-out"></div>
          </div>
        </ProjectCard3D>

        {/* Project Card 3: Pipeline Builder */}
        <ProjectCard3D delay={300} className="group relative h-[50vh] min-h-[400px] border border-white/10 overflow-hidden cursor-none shadow-2xl">
          <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter grayscale group-hover:grayscale-0" alt="Pipeline Builder" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90 transition-opacity group-hover:opacity-60"></div>
          
          <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            <div className="flex items-center gap-2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity delay-100">
              <span className="w-2 h-2 bg-neon rounded-full animate-pulse"></span>
              <span className="text-[10px] text-neon tracking-widest font-code">GROWTH SYSTEMS // LEAD GEN</span>
            </div>
            <h3 className="text-3xl font-semibold tracking-tight font-orbitron mb-2">Pipeline Builder</h3>
            <p className="text-sm font-rajdhani text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 mb-4">
              Automated acquisition funnels structured for high-volume data processing.
            </p>
            <div className="h-[1px] w-0 group-hover:w-full bg-neon transition-all duration-700 ease-out"></div>
          </div>
        </ProjectCard3D>

        {/* Project Card 4: Web Design (New) */}
        <ProjectCard3D delay={400} className="group relative h-[50vh] min-h-[400px] border border-white/10 overflow-hidden cursor-none shadow-2xl">
          <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter grayscale group-hover:grayscale-0" alt="Web Design" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90 transition-opacity group-hover:opacity-60"></div>
          
          <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            <div className="flex items-center gap-2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity delay-100">
              <span className="w-2 h-2 bg-cyan rounded-full animate-pulse"></span>
              <span className="text-[10px] text-cyan tracking-widest font-code">DIGITAL ARCHITECTURE // UI/UX</span>
            </div>
            <h3 className="text-3xl font-semibold tracking-tight font-orbitron mb-2">Web Design</h3>
            <p className="text-sm font-rajdhani text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 mb-4">
               High-performance web interfaces designed for conversion and aesthetic dominance.
            </p>
            <div className="h-[1px] w-0 group-hover:w-full bg-cyan transition-all duration-700 ease-out"></div>
          </div>
        </ProjectCard3D>
      </div>
    </section>
  );
};

export default Projects;