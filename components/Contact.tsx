import React from 'react';
import { Aperture, ArrowRight } from 'lucide-react';
import FadeIn from './FadeIn';

const Contact: React.FC = () => {
  return (
    <section className="min-h-screen flex overflow-hidden pt-24 pb-24 relative items-center justify-center" id="contact">
      {/* Floating shapes background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-psych rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-quantum rounded-full mix-blend-screen filter blur-[80px] opacity-10 animate-pulse delay-1000"></div>
      </div>

      <FadeIn className="w-full max-w-2xl px-8 relative z-10">
        <div className="text-center mb-12">
          <Aperture className="w-12 h-12 text-quantum mx-auto mb-6 animate-[spin_20s_linear_infinite]" />
          <h2 className="text-5xl font-semibold tracking-tight font-orbitron mb-2">Lets Build Something</h2>
          <p className="text-xs text-gray-500 tracking-widest font-code">
            Book a 15-minute discovery call. We'll audit your current workflows and show you exactly where automation can save you time and money.
          </p>
        </div>

        <form className="space-y-12" onSubmit={(e) => e.preventDefault()}>
          <div className="relative group">
            <input 
              type="text" 
              required 
              className="w-full bg-transparent border-b border-gray-800 py-4 text-2xl font-rajdhani text-white focus:outline-none focus:border-quantum transition-colors peer placeholder-transparent"
              placeholder="Identification"
            />
            <label className="absolute left-0 top-4 text-gray-500 font-code text-xs tracking-widest transition-all peer-focus:-top-4 peer-focus:text-quantum peer-valid:-top-4 peer-valid:text-quantum">
              IDENTIFICATION
            </label>
            <div className="absolute right-0 top-4 opacity-0 peer-focus:opacity-100 transition-opacity">
              <span className="font-code text-[10px] text-quantum animate-pulse">SCANNING...</span>
            </div>
          </div>

          <div className="relative group">
            <input 
              type="email" 
              required 
              className="w-full bg-transparent border-b border-gray-800 py-4 text-2xl font-rajdhani text-white focus:outline-none focus:border-psych transition-colors peer placeholder-transparent"
              placeholder="Digital Address"
            />
            <label className="absolute left-0 top-4 text-gray-500 font-code text-xs tracking-widest transition-all peer-focus:-top-4 peer-focus:text-psych peer-valid:-top-4 peer-valid:text-psych">
              DIGITAL ADDRESS
            </label>
          </div>

          <div className="relative group">
            <textarea 
              rows={1} 
              required 
              className="w-full bg-transparent border-b border-gray-800 py-4 text-2xl font-rajdhani text-white focus:outline-none focus:border-neon transition-colors peer placeholder-transparent resize-none"
              placeholder="Transmission Data"
            ></textarea>
            <label className="absolute left-0 top-4 text-gray-500 font-code text-xs tracking-widest transition-all peer-focus:-top-4 peer-focus:text-neon peer-valid:-top-4 peer-valid:text-neon">
              TRANSMISSION DATA
            </label>
          </div>

          <div className="flex justify-end pt-8">
            <button type="submit" className="group relative px-10 py-4 bg-transparent border border-white/20 overflow-hidden">
              <div className="absolute inset-0 w-0 bg-white transition-all duration-[250ms] ease-out group-hover:w-full"></div>
              <span className="relative text-white group-hover:text-black font-orbitron font-bold tracking-widest flex items-center gap-2">
                TRANSMIT <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          </div>
        </form>
      </FadeIn>
    </section>
  );
};

export default Contact;