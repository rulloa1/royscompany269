import React from 'react';
import { Check } from 'lucide-react';
import FadeIn from './FadeIn';

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 px-6 relative border-t border-white/5 bg-black">
      <div className="max-w-7xl mx-auto">
        <FadeIn className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter font-orbitron mb-4">SYSTEM ACCESS</h2>
          <p className="text-gray-500 font-code text-xs tracking-widest">SELECT YOUR INTEGRATION LEVEL</p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Tier 1 */}
          <FadeIn delay={100} className="border border-white/10 p-8 bg-white/5 backdrop-blur-sm relative group hover:border-quantum/50 transition-colors">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-quantum to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <h3 className="text-2xl font-orbitron text-white mb-2">PROTOCOL ALPHA</h3>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-4xl font-bold text-quantum">$199</span>
              <span className="text-sm text-gray-500 font-code">/MO</span>
            </div>
            <p className="text-gray-400 font-rajdhani text-sm mb-8 min-h-[40px]">
              Ongoing maintenance and support for existing automation flows.
            </p>
            <ul className="space-y-4 mb-8">
              {['System Monitoring', 'Error Resolution', 'Monthly Optimization', 'Email Support'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-code text-gray-300">
                  <Check className="w-4 h-4 text-quantum" /> {item}
                </li>
              ))}
            </ul>
            <a href="#contact" className="block w-full py-3 border border-white/20 font-orbitron text-sm hover:bg-quantum hover:text-black hover:border-quantum transition-all tracking-widest text-center">
              INITIALIZE
            </a>
          </FadeIn>

          {/* Tier 2 */}
          <FadeIn delay={200} className="border border-white/10 p-8 bg-white/5 backdrop-blur-sm relative group hover:border-psych/50 transition-colors">
            <div className="absolute top-0 right-0 bg-psych text-black text-[10px] font-bold px-2 py-1 font-code">MOST DEPLOYED</div>
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-psych to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <h3 className="text-2xl font-orbitron text-white mb-2">SYSTEM BETA</h3>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-4xl font-bold text-psych">CUSTOM</span>
            </div>
            <p className="text-gray-400 font-rajdhani text-sm mb-8 min-h-[40px]">
              Tailored automation builds for specific business units and workflows.
            </p>
            <ul className="space-y-4 mb-8">
              {['Custom Architecture', 'Make.com & n8n Build', 'CRM Integration', 'Priority Support'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-code text-gray-300">
                  <Check className="w-4 h-4 text-psych" /> {item}
                </li>
              ))}
            </ul>
            <a href="#contact" className="block w-full py-3 border border-white/20 font-orbitron text-sm hover:bg-psych hover:text-white hover:border-psych transition-all tracking-widest text-center">
              INQUIRE
            </a>
          </FadeIn>

          {/* Tier 3 */}
          <FadeIn delay={300} className="border border-white/10 p-8 bg-white/5 backdrop-blur-sm relative group hover:border-neon/50 transition-colors">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neon to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <h3 className="text-2xl font-orbitron text-white mb-2">SINGULARITY</h3>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-4xl font-bold text-neon">$35K+</span>
            </div>
            <p className="text-gray-400 font-rajdhani text-sm mb-8 min-h-[40px]">
              Full-scale enterprise digital transformation and AI ecosystem implementation.
            </p>
            <ul className="space-y-4 mb-8">
              {['Enterprise Ecosystem', 'Custom AI Models', 'Full Staff Training', '24/7 Dedicated Ops'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-code text-gray-300">
                  <Check className="w-4 h-4 text-neon" /> {item}
                </li>
              ))}
            </ul>
            <a href="#contact" className="block w-full py-3 border border-white/20 font-orbitron text-sm hover:bg-neon hover:text-black hover:border-neon transition-all tracking-widest text-center">
              CONTACT SALES
            </a>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default Pricing;