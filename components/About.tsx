import React from 'react';
import { SectionId } from '../types';

const About: React.FC = () => {
  return (
    <section id={SectionId.ABOUT} className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="w-full md:w-1/2">
             <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="w-12 h-1 bg-accent rounded-full"></span>
              About Me
            </h2>
            <div className="space-y-4 text-slate-300 leading-relaxed text-lg">
              <p>
                I am <strong className="text-white">Naod Efrem Tekeste</strong>, a first-year Computer Science student at Addis Ababa University with a strong passion for Computer Science, Artificial Intelligence, and Data Science.
              </p>
              <p>
                I enjoy solving challenging problems, coding in <span className="text-accent">Python, HTML, and C++</span>, and building projects that combine creativity with technology. 
              </p>
              <p>
                I am highly motivated to continuously learn, improve my technical and problem-solving skills, and grow into a professional who creates impactful and innovative solutions. I am currently focused on building a strong foundation through academic study, personal projects, and hands-on practice as I develop my journey in the field of technology.
              </p>
            </div>
          </div>
          <div className="w-full md:w-1/2 grid grid-cols-2 gap-4">
             <div className="bg-primary p-6 rounded-xl border border-slate-800 hover:border-accent transition-colors">
                <h3 className="text-4xl font-bold text-white mb-2">1st</h3>
                <p className="text-sm text-slate-400 uppercase tracking-wider">Year Student</p>
             </div>
             <div className="bg-primary p-6 rounded-xl border border-slate-800 hover:border-accent transition-colors">
                <h3 className="text-4xl font-bold text-white mb-2">3+</h3>
                <p className="text-sm text-slate-400 uppercase tracking-wider">Languages</p>
             </div>
             <div className="bg-primary p-6 rounded-xl border border-slate-800 hover:border-accent transition-colors">
                <h3 className="text-4xl font-bold text-white mb-2">∞</h3>
                <p className="text-sm text-slate-400 uppercase tracking-wider">Passion for AI</p>
             </div>
             <div className="bg-primary p-6 rounded-xl border border-slate-800 hover:border-accent transition-colors">
                <h3 className="text-4xl font-bold text-white mb-2">100%</h3>
                <p className="text-sm text-slate-400 uppercase tracking-wider">Dedication</p>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;