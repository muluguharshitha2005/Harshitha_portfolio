import React from 'react';
import { motion } from 'motion/react';
import { internships, certifications } from '../data';
import { Award, Calendar, ShieldCheck } from 'lucide-react';

const InternshipExperience = () => {
  return (
    <section id="experience" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Internship <span className="text-electric-blue">Experience</span></h2>
          <p className="text-text-muted">Professional exposure and industrial training.</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative border-l-2 border-electric-blue/20 ml-4 md:ml-0">
            {internships.map((intern, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="mb-12 ml-8 relative"
              >
                {/* Timeline Dot */}
                <div className="absolute -left-[41px] top-0 w-5 h-5 rounded-full bg-dark-bg border-2 border-electric-blue flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-electric-blue animate-pulse" />
                </div>

                <div className="glass-card p-8 hover:border-electric-blue/30 transition-all">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden p-2">
                        <img src={intern.logo} alt={intern.organization} className="w-full h-full object-contain opacity-80" referrerPolicy="no-referrer" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-text-main">{intern.role}</h3>
                        <p className="text-electric-blue font-medium">{intern.organization}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-text-muted text-sm bg-white/5 px-4 py-2 rounded-full border border-white/10">
                      <Calendar className="w-4 h-4" /> {intern.duration}
                    </div>
                  </div>

                  <p className="text-text-muted leading-relaxed mb-6">
                    {intern.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {intern.skills.map((skill, j) => (
                      <span key={j} className="px-3 py-1 rounded-full bg-electric-blue/10 border border-electric-blue/20 text-[10px] font-bold text-electric-blue uppercase tracking-widest">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Certifications = () => {
  return (
    <section id="certifications" className="py-24 bg-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Professional <span className="text-neon-green">Certifications</span></h2>
          <p className="text-text-muted">Validated expertise and continuous learning.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {certifications.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 group hover:border-neon-green/30 transition-all relative overflow-hidden"
            >
              {/* Decorative Icon Background */}
              <div className="absolute -right-4 -bottom-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
                <ShieldCheck className="w-32 h-32 text-neon-green" />
              </div>

              <div className="flex items-start justify-between mb-6">
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden p-3">
                  <img src={cert.logo} alt={cert.platform} className="w-full h-full object-contain opacity-80" referrerPolicy="no-referrer" />
                </div>
                <div className="p-2 rounded-lg bg-neon-green/10 border border-neon-green/20">
                  <Award className="w-5 h-5 text-neon-green" />
                </div>
              </div>

              <h3 className="text-xl font-bold mb-2 text-text-main group-hover:text-neon-green transition-colors">{cert.title}</h3>
              <p className="text-neon-green/80 text-sm font-medium mb-4">{cert.platform}</p>
              <p className="text-text-muted text-sm leading-relaxed">
                {cert.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { InternshipExperience, Certifications };
