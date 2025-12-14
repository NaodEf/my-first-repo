import React from 'react';
import { SectionId } from '../types';

interface HeroProps {
  scrollToSection: (id: SectionId) => void;
}

const Hero: React.FC<HeroProps> = ({ scrollToSection }) => {
  return (
    <section id={SectionId.HOME} className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-20 pointer-events-none">
         <div className="absolute top-10 left-10 w-72 h-72 bg-accent rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
         <div className="absolute top-10 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
         <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-6 z-10 flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-accent font-semibold tracking-wide uppercase mb-2">Portfolio</h2>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Hi, I'm <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-500">
              Naod Efrem
            </span>
          </h1>
          <p className="text-xl text-slate-400 mb-8 max-w-lg mx-auto md:mx-0">
            Computer Science Student at Addis Ababa University. Aspiring AI & Data Science Professional.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button 
              onClick={() => scrollToSection(SectionId.PROJECTS)}
              className="px-8 py-3 bg-accent text-primary font-bold rounded-lg hover:bg-accent-hover transition-all shadow-lg shadow-accent/20"
            >
              View Projects
            </button>
            <button 
              onClick={() => scrollToSection(SectionId.CHAT)}
              className="px-8 py-3 border border-slate-600 text-slate-300 font-bold rounded-lg hover:border-accent hover:text-accent transition-all"
            >
              Ask AI About Me
            </button>
          </div>
        </div>
        
        <div className="md:w-1/2 mt-12 md:mt-0 flex justify-center">
          <div className="relative w-64 h-64 md:w-80 md:h-80">
            <div className="absolute inset-0 bg-gradient-to-tr from-accent to-purple-500 rounded-full blur opacity-30 animate-pulse"></div>
            <img 
              src="https://picsum.photos/400/400?grayscale" 
              alt="Naod Efrem Tekeste" 
              className="relative w-full h-full object-cover rounded-full border-4 border-secondary shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;