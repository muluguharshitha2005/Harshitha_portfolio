import React from 'react';
import { motion } from 'motion/react';
import { Download, ArrowRight, Zap, Linkedin, Github, Mail } from 'lucide-react';
import { personalInfo } from '../data';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-electric-blue/20 rounded-full blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-neon-green/10 rounded-full blur-[120px] animate-pulse-slow" />
      
      {/* Animated Circuit Lines (Simplified) */}
      <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
        <motion.path
          d="M0 100h200v200h400v-100h200"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
          className="text-electric-blue"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
        <motion.path
          d="M1000 800h-300v-200h-500v100h-200"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
          className="text-neon-green"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />
      </svg>

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-text-muted mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-green opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-green"></span>
            </span>
            Available for Research & Internships
          </div>
          
          <h1 className="text-5xl md:text-8xl font-bold tracking-tighter mb-6">
            {personalInfo.name.split(' ').map((word, i) => (
              <span key={i} className={i === 2 ? "text-gradient" : ""}>
                {word}{' '}
              </span>
            ))}
          </h1>
          
          <p className="text-lg md:text-2xl text-text-muted max-w-2xl mx-auto mb-8 font-medium">
            {personalInfo.title}
          </p>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-4 mb-12">
            {[
              { icon: Linkedin, label: "LinkedIn", href: `https://${personalInfo.linkedin}`, color: "hover:text-[#0077B5] hover:border-[#0077B5]/30 hover:shadow-[0_0_15px_rgba(0,119,181,0.3)]" },
              { icon: Github, label: "GitHub", href: `https://${personalInfo.github}`, color: "hover:text-text-main hover:border-white/30 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]" },
              { icon: Mail, label: "Email Me", href: `mailto:${personalInfo.email}`, color: "hover:text-electric-blue hover:border-electric-blue/30 hover:shadow-[0_0_15px_rgba(0,212,255,0.3)]" }
            ].map((social, i) => (
              <motion.a
                key={i}
                href={social.href}
                target={social.href.startsWith('mailto') ? undefined : "_blank"}
                rel={social.href.startsWith('mailto') ? undefined : "noopener noreferrer"}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + (i * 0.1) }}
                className={`w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center transition-all duration-300 group ${social.color}`}
                title={social.label}
              >
                <social.icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
              </motion.a>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-8 py-4 bg-text-main text-dark-bg font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-electric-blue hover:text-white transition-colors"
            >
              View Projects <ArrowRight className="w-4 h-4" />
            </motion.a>
            
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-8 py-4 glass-card font-bold flex items-center justify-center gap-2 hover:bg-white/10 transition-colors"
            >
              Contact Me
            </motion.a>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-8 py-4 border border-white/10 rounded-xl flex items-center justify-center gap-2 text-text-muted hover:text-text-main hover:border-white/30 transition-all"
            >
              <Download className="w-4 h-4" /> Resume
            </motion.button>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted/30"
      >
        <span className="text-[10px] uppercase tracking-widest font-bold">Scroll to explore</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/20 to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
