import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { projects, achievements } from '../data';
import { ExternalLink, Github, Trophy, Calendar } from 'lucide-react';

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...new Set(projects.map(p => p.category))];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Featured <span className="text-electric-blue">Projects</span></h2>
            <p className="text-text-muted">A showcase of my work in power systems, AI, and embedded electronics.</p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  filter === cat 
                    ? 'bg-electric-blue text-black' 
                    : 'bg-white/5 border border-white/10 text-text-muted hover:border-white/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="glass-card overflow-hidden group p-8"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold group-hover:text-electric-blue transition-colors">{project.title}</h3>
                  <div className="flex gap-4">
                    <a href="#" className="text-text-muted hover:text-text-main transition-colors"><Github className="w-5 h-5" /></a>
                    <a href="#" className="text-text-muted hover:text-text-main transition-colors"><ExternalLink className="w-5 h-5" /></a>
                  </div>
                </div>
                <p className="text-text-muted text-sm leading-relaxed mb-6">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map(t => (
                    <span key={t} className="text-[10px] font-bold text-electric-blue/70 uppercase tracking-widest">
                      #{t.replace(/\s+/g, '')}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

const Achievements = () => {
  return (
    <section id="achievements" className="py-24 bg-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Key <span className="text-neon-green">Achievements</span></h2>
          <p className="text-text-muted">Recognition for innovation and technical excellence.</p>
        </div>

        <div className="grid md:grid-cols-1 max-w-3xl mx-auto gap-8">
          {achievements.map((ach, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center border-neon-green/20"
            >
              <div className="w-24 h-24 shrink-0 rounded-3xl bg-neon-green/10 border border-neon-green/20 flex items-center justify-center">
                <Trophy className="w-12 h-12 text-neon-green" />
              </div>
              <div>
                <div className="flex items-center gap-2 text-neon-green text-sm font-bold uppercase tracking-widest mb-2">
                  <Calendar className="w-4 h-4" /> Smart Powerthon 2026
                </div>
                <h3 className="text-2xl md:text-3xl font-bold mb-4">{ach.title}</h3>
                <p className="text-text-muted leading-relaxed">
                  {ach.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { Projects, Achievements };
