
import React, { useState } from 'react';
import { Category } from '../types';
import { PROJECTS } from '../constants';

const Portfolio: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Category | 'All'>('All');

  const filteredProjects = activeTab === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeTab);

  const tabs: (Category | 'All')[] = ['All', Category.REAL_ESTATE, Category.MOTION_GRAPHICS, Category.ADVERTISING];

  const getEmbedUrl = (url: string) => {
    if (url.includes('drive.google.com')) {
      return url.replace('/view?usp=sharing', '/preview').replace('/view', '/preview');
    }
    return url;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-blue-500 font-semibold tracking-wide uppercase text-sm mb-2">Portfolio</h2>
        <h3 className="text-3xl sm:text-4xl font-bold text-white">Selected Works</h3>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
              activeTab === tab 
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' 
              : 'bg-slate-800 text-slate-400 hover:bg-slate-700 border border-slate-700'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((project) => (
          <div 
            key={project.id} 
            className="group relative bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 hover:border-blue-500/50 transition-all duration-300 shadow-2xl"
          >
            <div className="aspect-video relative">
              {project.videoUrl && project.videoUrl !== '#' ? (
                <iframe
                  src={getEmbedUrl(project.videoUrl)}
                  className="w-full h-full border-0"
                  allow="autoplay; fullscreen"
                  title={project.title}
                ></iframe>
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-slate-800 text-slate-500 italic text-sm">
                  Video content coming soon...
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;
