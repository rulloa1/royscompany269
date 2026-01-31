import React from 'react';
import { Crown } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed z-50 flex w-full pt-6 pr-8 pb-6 pl-8 top-0 items-center justify-between mix-blend-difference text-white">
      <div className="flex items-center gap-2 group cursor-none">
        <Crown className="w-6 h-6 text-quantum transition-transform group-hover:rotate-45" />
        <span className="text-xl font-semibold tracking-tighter font-orbitron">ROYSCOMPANY</span>
      </div>
      
      <div className="hidden md:flex gap-12 font-rajdhani font-semibold text-sm tracking-widest text-gray-400">
        <a href="#about" className="hover:text-quantum transition-colors hover:scale-110 block">ABOUT</a>
        <a href="#services" className="hover:text-quantum transition-colors hover:scale-110 block">SERVICES</a>
        <a href="#process" className="hover:text-quantum transition-colors hover:scale-110 block">PROCESS</a>
        <a href="#pricing" className="hover:text-quantum transition-colors hover:scale-110 block">PRICING</a>
        <a href="#contact" className="hover:text-quantum transition-colors hover:scale-110 block">CONTACT</a>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="font-code text-xs text-cyan hidden lg:block">SYS.READY</div>
        <a href="#contact" className="bg-white/10 hover:bg-quantum hover:text-black transition-all border border-white/20 px-6 py-2 rounded-none font-rajdhani font-semibold text-sm tracking-wider backdrop-blur-md block">
          INQUIRE
        </a>
      </div>
    </nav>
  );
};

export default Navbar;