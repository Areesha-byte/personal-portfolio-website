import React from 'react';
import { motion } from 'motion/react';
import { Award, Briefcase, GraduationCap, FolderGit2, Download } from 'lucide-react';

export default function About() {
  const statsCards = [
    {
      id: 'stat-exp',
      icon: Briefcase,
      title: 'Experience',
      value: '4+ Years',
      desc: 'Coding & Development',
      color: 'text-purple-400',
    },
    {
      id: 'stat-proj',
      icon: FolderGit2,
      title: 'Projects',
      value: '30+ Completed',
      desc: 'Web & AI Apps',
      color: 'text-pink-400',
    },
    {
      id: 'stat-edu',
      icon: GraduationCap,
      title: 'Education',
      value: 'BS Information Technlogy',
      desc: 'Software Engineering',
      color: 'text-blue-400',
    },
  ];

  return (
    <section id="about" className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute top-[20%] right-[-10%] w-[350px] h-[350px] rounded-full bg-secondary/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />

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
            Get to Know Me
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl md:text-5xl font-extrabold text-white tracking-tight"
          >
            About <span className="text-gradient">Me</span>
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
        </div>

        {/* Two-Column Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Professional Visual Graphic Placeholder */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7 }}
              className="relative w-full max-w-md aspect-square rounded-3xl overflow-hidden glassmorphism border border-white/10 p-6 flex flex-col justify-between shadow-xl"
            >
              {/* Top Bar resembling an IDE window */}
              <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/80" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <span className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <span className="font-mono text-xs text-zinc-500">areesha_profile.py</span>
              </div>

              {/* Mock Code Output styling */}
              <div className="flex-1 font-mono text-xs text-zinc-400 space-y-3 overflow-y-auto">
                <p className="text-zinc-500"># Continuous self-improvement and research</p>
                <p>
                  <span className="text-pink-400">class</span> <span className="text-blue-400">Developer</span>:
                </p>
                <p className="pl-4">
                  <span className="text-pink-400">def</span> <span className="text-yellow-400">__init__</span>(self):
                </p>
                <p className="pl-8 text-zinc-300">
                  self.name = <span className="text-emerald-400">"Areesha"</span>
                </p>
                <p className="pl-8 text-zinc-300">
                  self.skills = [<span className="text-emerald-400">"AI"</span>, <span className="text-emerald-400">"React"</span>, <span className="text-emerald-400">"Python"</span>]
                </p>
                <p className="pl-8 text-zinc-300">
                  self.dsa_solved = <span className="text-purple-400">450</span>
                </p>
                <p className="pl-4">
                  <span className="text-pink-400">def</span> <span className="text-yellow-400">is_passionate</span>(self):
                </p>
                <p className="pl-8 text-pink-400">
                  return <span className="text-purple-400">True</span>
                </p>
              </div>

              {/* Graphic stats card overlay */}
              <div className="mt-6 p-4 rounded-2xl bg-zinc-950/70 border border-white/5 flex items-center gap-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-full blur-xl" />
                <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center text-primary">
                  <Award size={20} />
                </div>
                <div>
                  <div className="font-display font-semibold text-sm text-white">Full-Stack Alchemist</div>
                  <div className="font-sans text-xs text-zinc-500">Solving complex tech puzzles</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Detailed Text & Sub-Cards */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <h3 className="font-display text-2xl md:text-3xl font-bold text-white tracking-wide">
                Solving problems through code and intelligent algorithms.
              </h3>
              <p className="font-sans text-zinc-400 leading-relaxed">
                I am a highly driven Information technology and AI specialist and frontend designer. With deep technical skills spanning from state-of-the-art AI systems to web development architectures, I bridge the gap between creative UI design and heavy backend data structures.
              </p>
              <p className="font-sans text-zinc-400 leading-relaxed">
                My problem-solving capabilities are fortified by extensive Data Structures and Algorithms (DSA) training and a strong command over Python-based artificial intelligence. I focus on modularity, responsive design, and blazing fast runtime performance.
              </p>
            </motion.div>

            {/* Core Cards: Experience, Projects, Education */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" id="about-stats-grid">
              {statsCards.map((card, i) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={card.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="glassmorphism-card p-5 rounded-2xl flex flex-col justify-between"
                  >
                    <div className={`w-10 h-10 rounded-xl bg-zinc-900/50 flex items-center justify-center ${card.color} mb-4 border border-white/5`}>
                      <Icon size={20} />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-lg text-white mb-1">{card.value}</h4>
                      <p className="font-sans font-semibold text-xs text-zinc-400">{card.title}</p>
                      <p className="font-sans text-[11px] text-zinc-500 mt-0.5">{card.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Download Resume Button */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              className="pt-4"
            >
              <a
                href="/resume.pdf"
                download="resume.pdf"
                id="about-resume-download"
                className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-r from-primary to-secondary text-zinc-950 font-display font-semibold transition-all hover:shadow-[0_0_20px_rgba(168,85,247,0.3)]"
              >
                Download Resume
                <Download size={18} />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}


