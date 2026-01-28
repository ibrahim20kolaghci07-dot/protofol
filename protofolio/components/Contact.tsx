
import React from 'react';
import { Instagram, Send, Mail, ArrowRight } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="lg:grid lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-blue-500 font-semibold tracking-wide uppercase text-sm mb-2">Get in Touch</h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-white mb-6">Ready to Collaborate?</h3>
          <p className="text-lg text-slate-400 mb-10">
            Whether you have a specific project in mind or just want to chat about video editing, I'm always open to new opportunities.
          </p>

          <div className="space-y-6">
            <a href={`mailto:${PERSONAL_INFO.contacts.email}`} className="flex items-center gap-4 group">
              <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                <Mail className="w-6 h-6 text-blue-400 group-hover:text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 uppercase font-semibold">Email</p>
                <p className="text-white font-medium">{PERSONAL_INFO.contacts.email}</p>
              </div>
            </a>

            <a href={PERSONAL_INFO.contacts.telegram} target="_blank" rel="noreferrer" className="flex items-center gap-4 group">
              <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                <Send className="w-6 h-6 text-blue-400 group-hover:text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 uppercase font-semibold">Telegram</p>
                <p className="text-white font-medium">@Ibrahim362</p>
              </div>
            </a>

            <a href={PERSONAL_INFO.contacts.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-4 group">
              <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                <Instagram className="w-6 h-6 text-blue-400 group-hover:text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 uppercase font-semibold">Instagram</p>
                <p className="text-white font-medium">@ibrahim.kolaghaci</p>
              </div>
            </a>
          </div>
        </div>

        <div className="mt-12 lg:mt-0">
          <form className="bg-slate-900 border border-slate-800 p-8 rounded-2xl shadow-xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Name</label>
                <input type="text" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" placeholder="Your Name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Email</label>
                <input type="email" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" placeholder="your@email.com" />
              </div>
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-400 mb-2">Message</label>
              <textarea rows={4} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" placeholder="Tell me about your project..."></textarea>
            </div>
            <button type="button" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-lg flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-900/20">
              Send Message
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
