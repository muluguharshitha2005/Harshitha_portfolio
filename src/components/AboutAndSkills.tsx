import React from 'react';
import { motion } from 'motion/react';
import { personalInfo, skills } from '../data';
import { Target, Lightbulb, GraduationCap } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-8 tracking-tight">
              Engineering the <span className="text-electric-blue italic">Future</span> of Energy
            </h2>
            <p className="text-lg text-text-muted leading-relaxed mb-12">
              {personalInfo.about}
            </p>
            
            <div className="grid sm:grid-cols-3 gap-8 text-left">
              {[
                { icon: Target, title: "Career Goal", text: "Advanced energy systems research & development at organizations like DRDO." },
                { icon: Lightbulb, title: "Focus", text: "Intelligent infrastructure and smart grid resilience using AI." },
                { icon: GraduationCap, title: "Education", text: "Electrical and Electronics Engineering Undergraduate." }
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center text-center gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-electric-blue" />
                  </div>
                  <div>
                    <h4 className="font-bold text-text-main mb-1">{item.title}</h4>
                    <p className="text-sm text-text-muted">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Technical <span className="text-neon-green">Expertise</span></h2>
          <p className="text-text-muted">Specialized skills in electrical engineering and modern computational tools.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((skillGroup, i) => (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 group hover:border-electric-blue/30 transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-electric-blue/10 transition-colors">
                <skillGroup.icon className="w-8 h-8 text-electric-blue" />
              </div>
              <h3 className="text-xl font-bold mb-6">{skillGroup.category}</h3>
              <div className="flex flex-wrap gap-2">
                {skillGroup.items.map((skill) => (
                  <span 
                    key={skill}
                    className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-text-muted hover:border-neon-green/50 hover:text-neon-green transition-all"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { About, Skills };
