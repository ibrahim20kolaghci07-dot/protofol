
import React from 'react';
import { Video, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2">
            <Video className="text-blue-500 w-6 h-6" />
            <span className="text-lg font-bold tracking-tight text-white">IK <span className="text-blue-500">EDITS</span></span>
          </div>
          
          <p className="text-slate-500 text-sm flex items-center gap-1 text-center md:text-left">
            © {new Date().getFullYear()} Ibrahim kolaghci. Made with <Heart className="w-4 h-4 text-red-500 fill-current" /> in blue.
          </p>

          <div className="flex space-x-6">
            <a href="#" className="text-slate-500 hover:text-blue-500 transition-colors">Privacy</a>
            <a href="#" className="text-slate-500 hover:text-blue-500 transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
