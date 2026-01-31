import React from 'react';
import { Box, Instagram, Twitter, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050507] border-white/10 border-t pt-12 pb-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <Box className="text-quantum w-5 h-5" />
          <span className="text-lg font-semibold tracking-tight font-orbitron">ROYSCOMPANY</span>
        </div>
        
        <div className="text-[10px] text-gray-600 tracking-widest font-code text-center md:text-left">
          © {new Date().getFullYear()} QUANTUM ARCHITECTURE DIVISION. ALL RIGHTS RESERVED.
        </div>
        
        <div className="flex gap-6">
          <a href="#" className="text-gray-500 hover:text-quantum transition-colors">
            <Instagram className="w-5 h-5" />
          </a>
          <a href="#" className="text-gray-500 hover:text-cyan transition-colors">
            <Twitter className="w-5 h-5" />
          </a>
          <a href="#" className="text-gray-500 hover:text-psych transition-colors">
            <Linkedin className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;