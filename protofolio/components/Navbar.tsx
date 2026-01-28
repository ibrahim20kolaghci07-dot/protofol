
import React from 'react';
import { Video } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-blue-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Video className="text-blue-500 w-8 h-8" />
            <span className="text-xl font-bold tracking-tight text-white">IK <span className="text-blue-500">EDITS</span></span>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#home" className="hover:text-blue-400 transition-colors px-3 py-2 rounded-md text-sm font-medium">Home</a>
              <a href="#about" className="hover:text-blue-400 transition-colors px-3 py-2 rounded-md text-sm font-medium">About</a>
              <a href="#portfolio" className="hover:text-blue-400 transition-colors px-3 py-2 rounded-md text-sm font-medium">Portfolio</a>
              <a href="#contact" className="hover:text-blue-400 transition-colors px-3 py-2 rounded-md text-sm font-medium">Contact</a>
            </div>
          </div>
          <div className="md:hidden">
            {/* Mobile menu button could go here */}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
