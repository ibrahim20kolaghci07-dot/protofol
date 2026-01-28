
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIChatButton from './components/AIChatButton';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <Navbar />
      <main>
        <section id="home">
          <Hero />
        </section>
        <section id="about" className="py-20 bg-slate-900/50">
          <About />
        </section>
        <section id="portfolio" className="py-20">
          <Portfolio />
        </section>
        <section id="contact" className="py-20 bg-slate-900/50">
          <Contact />
        </section>
      </main>
      <Footer />
      <AIChatButton />
    </div>
  );
};

export default App;
