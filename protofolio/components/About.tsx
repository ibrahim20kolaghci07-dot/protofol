
import React from 'react';
import { CheckCircle2, User, ShieldCheck } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

const About: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-blue-500 font-semibold tracking-widest uppercase text-xs mb-3">About Me</h2>
      <h3 className="text-3xl sm:text-5xl font-bold text-white mb-8 tracking-tight">Mastering the Art of the Cut</h3>
      
      <div className="flex flex-wrap justify-center gap-4 mb-10">
        <div className="flex items-center gap-2 text-slate-300 bg-slate-800/40 px-5 py-2.5 rounded-full border border-slate-700/50 backdrop-blur-sm">
          <User className="w-4 h-4 text-blue-400" />
          <span className="font-semibold text-sm">{PERSONAL_INFO.age} Years Old</span>
        </div>
        <div className="flex items-center gap-2 text-slate-300 bg-slate-800/40 px-5 py-2.5 rounded-full border border-slate-700/50 backdrop-blur-sm">
          <ShieldCheck className="w-4 h-4 text-blue-400" />
          <span className="font-semibold text-sm">{PERSONAL_INFO.experience} Experience</span>
        </div>
      </div>

      <p className="text-lg sm:text-xl text-slate-400 leading-relaxed mb-12 italic max-w-2xl mx-auto">
        "{PERSONAL_INFO.bio}"
      </p>

      <div className="bg-slate-900/30 border border-slate-800/80 p-8 sm:p-10 rounded-[2rem] shadow-2xl text-left max-w-3xl mx-auto backdrop-blur-sm">
        <h4 className="text-white font-bold mb-8 text-sm uppercase tracking-[0.2em] border-l-4 border-blue-600 pl-4">Premium Service Features</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {PERSONAL_INFO.features.map((feature, idx) => (
            <div key={idx} className="flex items-center gap-4 bg-slate-800/20 p-4 rounded-2xl border border-slate-700/30 transition-all hover:bg-slate-800/40 hover:border-blue-500/40">
              <div className="bg-blue-600/10 p-2 rounded-lg">
                <CheckCircle2 className="w-4 h-4 text-blue-500 flex-shrink-0" />
              </div>
              <span className="text-slate-200 font-medium text-sm">{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
