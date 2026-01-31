import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface TimelineStepProps {
  number: string;
  title: string;
  description: string;
  alignment: 'left' | 'right';
  textColor: string;
  borderColor: string;
  hoverBgColor: string;
  shadowColor: string;
}

const TimelineStep: React.FC<TimelineStepProps> = ({ 
    number, 
    title, 
    description, 
    alignment, 
    textColor, 
    borderColor,
    hoverBgColor,
    shadowColor 
}) => {
    const { ref, isVisible } = useScrollAnimation(0.2);
    const isLeft = alignment === 'left';
    
    return (
        <div ref={ref} className="flex justify-between items-center mb-32 relative group w-full">
            {/* Left Side */}
            <div className={`w-1/2 pr-12 text-right transition-all duration-700 ease-out ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}>
                {isLeft ? (
                    <div>
                        <h3 className={`font-orbitron text-4xl mb-2 text-white group-hover:${textColor} transition-colors duration-300`}>{number}</h3>
                        <p className={`font-rajdhani text-xl font-bold tracking-widest ${textColor}`}>{title}</p>
                    </div>
                ) : (
                    <p className={`font-code text-xs text-gray-400 max-w-xs ml-auto leading-relaxed transition-all duration-700 delay-300 ${isVisible ? 'opacity-80 translate-x-0' : 'opacity-0 -translate-x-4'} group-hover:opacity-100`}>
                        {description}
                    </p>
                )}
            </div>

            {/* Center Icon */}
            <div className={`absolute left-1/2 -translate-x-1/2 z-10 transition-all duration-500 delay-150 ${
                isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
            }`}>
                <div className={`w-4 h-4 bg-black border-2 ${borderColor} rotate-45 group-hover:scale-150 ${hoverBgColor} transition-all duration-300 ${shadowColor}`}></div>
            </div>

            {/* Right Side */}
            <div className={`w-1/2 pl-12 transition-all duration-700 ease-out delay-100 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}>
                {!isLeft ? (
                    <div>
                        <h3 className={`font-orbitron text-4xl mb-2 text-white group-hover:${textColor} transition-colors duration-300`}>{number}</h3>
                        <p className={`font-rajdhani text-xl font-bold tracking-widest ${textColor}`}>{title}</p>
                    </div>
                ) : (
                    <p className={`font-code text-xs text-gray-400 max-w-xs leading-relaxed transition-all duration-700 delay-300 ${isVisible ? 'opacity-80 translate-x-0' : 'opacity-0 translate-x-4'} group-hover:opacity-100`}>
                        {description}
                    </p>
                )}
            </div>
        </div>
    );
};

const Timeline: React.FC = () => {
    const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();

  return (
    <section className="overflow-hidden pt-32 pb-32 relative bg-space/50" id="process">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-quantum to-transparent opacity-30"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center">
        <div 
            ref={headerRef} 
            className={`transition-all duration-1000 mb-20 text-center ${headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
            <h2 className="text-3xl font-semibold tracking-tight font-orbitron">EXECUTION PROTOCOL</h2>
        </div>
        
        <TimelineStep 
            number="01"
            title="AUDIT"
            description="System Analysis. We deconstruct your current workflows to identify bottlenecks and redundancy."
            alignment="left"
            textColor="text-cyan"
            borderColor="border-quantum"
            hoverBgColor="group-hover:bg-quantum"
            shadowColor="shadow-[0_0_20px_#00FF9D]"
        />

        <TimelineStep 
            number="02"
            title="ARCHITECT"
            description="Blueprint Creation. Designing the neural map of your new automation infrastructure."
            alignment="right"
            textColor="text-neon"
            borderColor="border-neon"
            hoverBgColor="group-hover:bg-neon"
            shadowColor="shadow-[0_0_20px_#FF006E]"
        />

        <TimelineStep 
            number="03"
            title="INTEGRATE"
            description="Deployment. Connecting nodes, API endpoints, and AI agents into a live production environment."
            alignment="left"
            textColor="text-psych"
            borderColor="border-psych"
            hoverBgColor="group-hover:bg-psych"
            shadowColor="shadow-[0_0_20px_#7B2CBF]"
        />

        <TimelineStep 
            number="04"
            title="OPTIMIZE"
            description="Continuous Improvement. Monitoring telemetry data to refine efficiency and latency."
            alignment="right"
            textColor="text-quantum"
            borderColor="border-quantum"
            hoverBgColor="group-hover:bg-quantum"
            shadowColor="shadow-[0_0_20px_#00FF9D]"
        />
      </div>
    </section>
  );
};

export default Timeline;