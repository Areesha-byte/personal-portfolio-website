import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Layout, Database, Wrench, ChevronRight, Cpu, Code2, ShieldAlert } from 'lucide-react';
import { Skill } from '../types';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Frontend' | 'Backend' | 'Tools'>('All');

  const skillsData: Skill[] = [
    { name: 'React', category: 'Frontend', percentage: 95, iconName: 'Layout' },
    { name: 'JavaScript', category: 'Frontend', percentage: 90, iconName: 'Code2' },
    { name: 'Tailwind CSS', category: 'Frontend', percentage: 95, iconName: 'Layout' },
    { name: 'HTML5', category: 'Frontend', percentage: 98, iconName: 'Layout' },
    { name: 'CSS3', category: 'Frontend', percentage: 92, iconName: 'Layout' },
    { name: 'Bootstrap', category: 'Frontend', percentage: 85, iconName: 'Layout' },
    { name: 'Python (AI & Backend)', category: 'Backend', percentage: 88, iconName: 'Database' },
    { name: 'Node.js (Backend)', category: 'Backend', percentage: 80, iconName: 'Database' },
    { name: 'Git', category: 'Tools', percentage: 92, iconName: 'Wrench' },
    { name: 'GitHub', category: 'Tools', percentage: 94, iconName: 'Wrench' },
    { name: 'Figma', category: 'Tools', percentage: 85, iconName: 'Wrench' },
  ];

  const filteredSkills = activeCategory === 'All' 
    ? skillsData 
    : skillsData.filter(s => s.category === activeCategory);

  const categories = ['All', 'Frontend', 'Backend', 'Tools'] as const;

  // Simple render helper for icon representing each category
  const renderSkillIcon = (name: string) => {
    switch (name) {
      case 'React':
      case 'HTML5':
      case 'CSS3':
      case 'Tailwind CSS':
      case 'Bootstrap':
        return <Layout className="text-purple-400" size={18} />;
      case 'JavaScript':
      case 'Python (AI & Backend)':
      case 'Node.js (Backend)':
        return <Code2 className="text-pink-400" size={18} />;
      default:
        return <Wrench className="text-blue-400" size={18} />;
    }
  };

  return (
    <section id="skills" className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Background Decorative glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h4
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="font-mono text-xs uppercase tracking-widest text-primary mb-3 font-semibold"
          >
            My Expertise
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl md:text-5xl font-extrabold text-white tracking-tight"
          >
            Skills & <span className="text-gradient">Abilities</span>
          </motion.h2>
          <p className="font-sans text-zinc-400 text-sm md:text-base mt-4 max-w-xl mx-auto">
            A comprehensive overview of my tech stack, engineering competencies, and professional workflows.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-12" id="skills-tabs-container">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full font-display font-medium text-xs md:text-sm tracking-wide border transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-primary to-secondary text-zinc-950 border-transparent shadow-[0_0_15px_rgba(168,85,247,0.35)]'
                  : 'bg-white/5 border-white/5 text-zinc-400 hover:text-white hover:border-white/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Responsive Skill Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          id="skills-grid"
        >
          {filteredSkills.map((skill, index) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              key={skill.name}
              className="glassmorphism-card p-6 rounded-2xl flex flex-col justify-between group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-zinc-900/80 flex items-center justify-center border border-white/5 group-hover:scale-110 transition-transform">
                    {renderSkillIcon(skill.name)}
                  </div>
                  <h3 className="font-display font-bold text-sm md:text-base text-white tracking-wide">
                    {skill.name}
                  </h3>
                </div>
                <span className="font-mono text-xs text-purple-400 font-semibold">{skill.percentage}%</span>
              </div>

              {/* Progress bar and animation */}
              <div className="space-y-2">
                <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden border border-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut', delay: 0.1 }}
                    className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
                    {skill.category}
                  </span>
                  <span className="font-mono text-[9px] text-zinc-600">Level: Expert</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
