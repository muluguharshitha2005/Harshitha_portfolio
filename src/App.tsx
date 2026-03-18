/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import { About, Skills } from './components/AboutAndSkills';
import { Projects, Achievements } from './components/ProjectsAndAchievements';
import { InternshipExperience, Certifications } from './components/ExperienceAndCertifications';
import { Research, Contact } from './components/ResearchAndContact';
import { Zap, Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-electric-blue/10 flex items-center justify-center border border-electric-blue/20">
            <Zap className="w-5 h-5 text-electric-blue" />
          </div>
          <span className="text-lg font-bold tracking-tighter">
            HARSHITA<span className="text-electric-blue">.</span>
          </span>
        </div>
        
        <p className="text-sm text-text-muted">
          © {new Date().getFullYear()} Mulugu Racharla Harshita. All rights reserved.
        </p>

        <div className="flex gap-6">
          <a href="https://github.com/muluguharshitha2005" target="_blank" rel="noreferrer" className="text-text-muted hover:text-electric-blue transition-colors"><Github className="w-5 h-5" /></a>
          <a href="https://linkedin.com/in/harshitha-m" target="_blank" rel="noreferrer" className="text-text-muted hover:text-electric-blue transition-colors"><Linkedin className="w-5 h-5" /></a>
          <a href="mailto:muluguharshitha2005@gmail.com" className="text-text-muted hover:text-electric-blue transition-colors"><Mail className="w-5 h-5" /></a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (savedTheme) {
      setTheme(savedTheme);
    } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
      setTheme('light');
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className="bg-dark-bg text-text-main selection:bg-electric-blue/30 selection:text-electric-blue transition-colors duration-300">
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Skills />
        <InternshipExperience />
        <Certifications />
        <Projects />
        <Achievements />
        <Research />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
