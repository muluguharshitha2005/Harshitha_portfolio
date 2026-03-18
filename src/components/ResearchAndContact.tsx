import React from 'react';
import { motion } from 'motion/react';
import { research, personalInfo } from '../data';
import { Mail, Linkedin, Github, Send, Award, BookOpen, MapPin } from 'lucide-react';

const Research = () => {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 flex items-center gap-4 justify-center">
            <BookOpen className="text-electric-blue" /> Research & Publications
          </h2>
          <div className="space-y-6">
            {research.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-8 border-l-4 border-l-electric-blue"
              >
                <h4 className="text-sm font-bold text-electric-blue uppercase tracking-widest mb-2">{item.type}</h4>
                <h3 className="text-2xl font-bold mb-3 text-text-main">{item.title}</h3>
                <p className="text-text-muted leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-8 tracking-tight">Let's <span className="text-electric-blue">Connect</span></h2>
            <p className="text-text-muted mb-12 max-w-md mx-auto">
              I'm always open to discussing research opportunities, technical projects, or internships in the field of EEE and AI.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: Linkedin, label: "LinkedIn", value: "Harshita Mulugu", href: `https://${personalInfo.linkedin}` },
                { icon: Github, label: "GitHub", value: "muluguharshitha2005", href: `https://${personalInfo.github}` },
                { icon: Mail, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
                { icon: MapPin, label: "Location", value: personalInfo.location, href: "#" }
              ].map((item, i) => (
                <a 
                  key={i} 
                  href={item.href}
                  target={item.href.startsWith('http') ? "_blank" : undefined}
                  rel={item.href.startsWith('http') ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-6 group glass-card p-6"
                >
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-electric-blue/10 group-hover:border-electric-blue/30 transition-all">
                    <item.icon className="w-5 h-5 text-text-muted group-hover:text-electric-blue transition-colors" />
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-bold text-text-muted uppercase tracking-widest mb-1">{item.label}</p>
                    <p className="text-lg font-medium text-text-main group-hover:text-electric-blue transition-colors truncate max-w-[180px]">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export { Research, Contact };
