
import React from 'react';
import { ChevronRight, Play } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden min-h-[80vh] flex items-center">
      {/* Background Image: Editing Timeline */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1536240478700-b86734924a31?auto=format&fit=crop&q=80&w=2000" 
          alt="Video Editing Timeline" 
          className="w-full h-full object-cover opacity-60"
        />
        {/* Cinematic Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950/70 to-slate-950"></div>
        <div className="absolute inset-0 bg-blue-900/10 mix-blend-overlay"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 drop-shadow-2xl">
            <span className="block text-white">Bringing Your Vision to</span>
            <span className="block gradient-text">Life Through Motion.</span>
          </h1>
          <p className="mt-3 max-w-md mx-auto text-lg text-slate-300 sm:text-xl md:mt-5 md:max-w-3xl drop-shadow-lg font-medium">
            Hi, I'm <span className="text-blue-400 font-bold">{PERSONAL_INFO.name}</span>. 
            A professional video editor dedicated to cinematic excellence and dynamic visual storytelling.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <a href="#portfolio" className="flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-blue-600 hover:bg-blue-700 md:py-4 md:text-lg md:px-10 transition-all transform hover:scale-105 shadow-xl shadow-blue-900/40">
              View My Work
              <ChevronRight className="ml-2 w-5 h-5" />
            </a>
            <a href="#contact" className="flex items-center justify-center px-8 py-3 border border-blue-600/50 text-base font-medium rounded-full text-blue-400 bg-slate-950/60 backdrop-blur-md hover:bg-blue-900/30 md:py-4 md:text-lg md:px-10 transition-all">
              Start a Project
              <Play className="ml-2 w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
