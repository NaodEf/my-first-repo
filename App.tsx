import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import AIChat from './components/AIChat';
import { SectionId } from './types';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: SectionId) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-primary text-slate-200 font-sans selection:bg-accent selection:text-primary">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-primary/90 backdrop-blur-md shadow-lg py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="text-2xl font-bold tracking-tighter text-white">
            Naod<span className="text-accent">.</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            {Object.values(SectionId).map((id) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className="text-sm uppercase tracking-widest text-slate-400 hover:text-accent transition-colors"
              >
                {id}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-secondary border-b border-slate-700 py-4 flex flex-col">
             {Object.values(SectionId).map((id) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className="py-3 px-6 text-left text-sm uppercase tracking-widest text-slate-300 hover:bg-slate-700 hover:text-accent"
              >
                {id}
              </button>
            ))}
          </div>
        )}
      </nav>

      <main>
        <Hero scrollToSection={scrollToSection} />
        <About />
        <Skills />
        
        {/* Projects Placeholder */}
        <section id={SectionId.PROJECTS} className="py-20 bg-primary">
           <div className="container mx-auto px-6 text-center">
             <h2 className="text-3xl font-bold text-white mb-12">Featured Projects</h2>
             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Project Card Placeholder 1 */}
                <div className="group relative overflow-hidden rounded-xl bg-secondary border border-slate-800 hover:border-accent transition-all">
                  <div className="h-48 bg-slate-700 flex items-center justify-center text-slate-500">
                    <img src="https://picsum.photos/400/300?random=1" alt="Project 1" className="w-full h-full object-cover opacity-50 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="p-6 text-left">
                    <h3 className="text-xl font-bold text-white mb-2">Data Analysis Dashboard</h3>
                    <p className="text-slate-400 text-sm mb-4">A Python-based dashboard for visualizing complex datasets.</p>
                    <div className="flex gap-2">
                       <span className="text-xs bg-slate-800 text-accent px-2 py-1 rounded">Python</span>
                       <span className="text-xs bg-slate-800 text-accent px-2 py-1 rounded">Pandas</span>
                    </div>
                  </div>
                </div>

                {/* Project Card Placeholder 2 */}
                <div className="group relative overflow-hidden rounded-xl bg-secondary border border-slate-800 hover:border-accent transition-all">
                  <div className="h-48 bg-slate-700 flex items-center justify-center text-slate-500">
                    <img src="https://picsum.photos/400/300?random=2" alt="Project 2" className="w-full h-full object-cover opacity-50 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="p-6 text-left">
                    <h3 className="text-xl font-bold text-white mb-2">AI Chatbot Prototype</h3>
                    <p className="text-slate-400 text-sm mb-4">An experimental chatbot using natural language processing.</p>
                     <div className="flex gap-2">
                       <span className="text-xs bg-slate-800 text-accent px-2 py-1 rounded">AI</span>
                       <span className="text-xs bg-slate-800 text-accent px-2 py-1 rounded">Gemini</span>
                    </div>
                  </div>
                </div>

                {/* Project Card Placeholder 3 */}
                <div className="group relative overflow-hidden rounded-xl bg-secondary border border-slate-800 hover:border-accent transition-all">
                  <div className="h-48 bg-slate-700 flex items-center justify-center text-slate-500">
                    <img src="https://picsum.photos/400/300?random=3" alt="Project 3" className="w-full h-full object-cover opacity-50 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="p-6 text-left">
                    <h3 className="text-xl font-bold text-white mb-2">University Algorithm Solver</h3>
                    <p className="text-slate-400 text-sm mb-4">C++ application for solving common algorithmic problems.</p>
                     <div className="flex gap-2">
                       <span className="text-xs bg-slate-800 text-accent px-2 py-1 rounded">C++</span>
                       <span className="text-xs bg-slate-800 text-accent px-2 py-1 rounded">Algorithms</span>
                    </div>
                  </div>
                </div>
             </div>
           </div>
        </section>

        <AIChat />
      </main>

      <footer className="bg-secondary py-8 border-t border-slate-800">
        <div className="container mx-auto px-6 text-center text-slate-500 text-sm">
          <p className="mb-2">&copy; {new Date().getFullYear()} Naod Efrem Tekeste. All rights reserved.</p>
          <div className="flex justify-center gap-4 mt-4">
             <a href="#" className="hover:text-accent transition-colors">GitHub</a>
             <a href="#" className="hover:text-accent transition-colors">LinkedIn</a>
             <a href="mailto:contact@naodefrem.com" className="hover:text-accent transition-colors">Email</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;