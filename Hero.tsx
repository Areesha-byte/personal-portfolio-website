import React from 'react';
import { motion } from 'motion/react';
import { Download, ArrowRight, Brain, Terminal, Code, Cpu, Database, Award } from 'lucide-react';

interface HeroProps {
  onHireMeClick: () => void;
}

export default function Hero({ onHireMeClick }: HeroProps) {
  const floatingIcons = [
    { Icon: Brain, color: 'text-purple-400', bg: 'bg-purple-950/40', x: '10%', y: '15%', delay: 0 },
    { Icon: Terminal, color: 'text-pink-400', bg: 'bg-pink-950/40', x: '80%', y: '20%', delay: 1 },
    { Icon: Code, color: 'text-blue-400', bg: 'bg-blue-950/40', x: '15%', y: '70%', delay: 2 },
    { Icon: Database, color: 'text-cyan-400', bg: 'bg-cyan-950/40', x: '75%', y: '65%', delay: 1.5 },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-zinc-950"
    >
      {/* Background Decorative Ambient Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-secondary/15 blur-[150px] pointer-events-none" />
      
      {/* Grid Pattern overlay */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" 
        style={{ maskImage: 'radial-gradient(ellipse 60% 50% at 50% 50%, #000 70%, transparent 100%)', WebkitMaskImage: 'radial-gradient(ellipse 60% 50% at 50% 50%, #000 70%, transparent 100%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        {/* Left: Text Details */}
        <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 self-center lg:self-start px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold tracking-wider uppercase text-purple-300 mb-6 shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
            Available for Freelance & Full-time Roles
          </motion.div>

          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-lg md:text-xl font-medium text-zinc-300 tracking-wide mb-3"
          >
            Hello, I am
          </motion.h3>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-display text-5xl md:text-7xl font-extrabold tracking-tight mb-4"
          >
            <span className="text-white">Areesha</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="font-display text-2xl md:text-3xl font-semibold tracking-wide text-zinc-300 mb-6 flex flex-wrap justify-center lg:justify-start items-center gap-2"
          >
            <span>Full-Stack AI Developer</span>
            <span className="hidden sm:inline text-zinc-600">|</span>
            <span className="text-primary">DSA Expert</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="font-sans text-base md:text-lg text-zinc-400 leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-8"
          >
            Passionate software engineer specializing in deep learning, LLMs, and Python engineering paired with master-level Data Structures and Algorithms (DSA). Crafting responsive, beautiful React websites with clean modular architectures.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <button
              id="hero-btn-hire"
              onClick={onHireMeClick}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-primary to-secondary text-zinc-950 font-display font-semibold hover:shadow-[0_0_25px_rgba(168,85,247,0.4)] transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
            >
              Hire Me
              <ArrowRight size={18} className="group-hover:translate-x-1.5 transition-transform" />
            </button>
            <a
              href="/resume.pdf"
              download="resume.pdf"
              id="hero-btn-cv"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-display font-medium transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              Download CV
              <Download size={18} className="text-purple-300" />
            </a>
          </motion.div>

          {/* Social Proof Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 1 }}
            className="grid grid-cols-3 gap-6 pt-12 mt-12 border-t border-white/5 max-w-lg mx-auto lg:mx-0"
          >
            <div>
              <h4 className="font-display text-2xl md:text-3xl font-extrabold text-white">4+</h4>
              <p className="font-sans text-xs text-zinc-500 uppercase tracking-wider mt-1">Years Coding</p>
            </div>
            <div>
              <h4 className="font-display text-2xl md:text-3xl font-extrabold text-white">30+</h4>
              <p className="font-sans text-xs text-zinc-500 uppercase tracking-wider mt-1">Projects Built</p>
            </div>
            <div>
              <h4 className="font-display text-2xl md:text-3xl font-extrabold text-white">450+</h4>
              <p className="font-sans text-xs text-zinc-500 uppercase tracking-wider mt-1">LeetCode Solved</p>
            </div>
          </motion.div>
        </div>

        {/* Right: Immersive Designer Profile Illustration */}
        <div className="lg:col-span-5 flex justify-center items-center relative py-12 lg:py-0">
          <div className="relative w-72 h-72 sm:w-96 sm:h-96" id="hero-illustration-container">
            {/* Ambient Background Glow of container */}
            <div className="absolute inset-4 rounded-3xl bg-gradient-to-tr from-primary to-secondary opacity-20 blur-3xl animate-pulse" />

            {/* Main Interactive Glass Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 rounded-3xl glassmorphism border border-white/10 flex flex-col items-center justify-center p-8 text-center shadow-2xl relative overflow-hidden group"
            >
              {/* Dynamic abstract grid/dots inside the frame */}
              <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] bg-[size:16px_16px] opacity-60" />
              
              {/* Spinning gradient border overlay */}
              <div className="absolute -inset-[150%] bg-gradient-to-r from-primary/30 via-transparent to-secondary/30 rounded-full animate-[spin_12s_linear_infinite] pointer-events-none" />

              {/* Central avatar/illustration badge */}
              <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full p-1 bg-gradient-to-r from-primary to-secondary mb-6 shadow-xl relative z-10">
                <div className="w-full h-full rounded-full bg-zinc-950 flex flex-col items-center justify-center overflow-hidden relative">
                  {/* Styled Professional Illustration Placeholder */}
                  <div className="absolute inset-0 bg-gradient-to-b from-purple-950/50 to-zinc-950" />
                  <Cpu className="w-16 h-16 sm:w-20 sm:h-20 text-purple-400 animate-pulse relative z-10" />
                  <div className="absolute bottom-3 left-0 right-0 text-center z-10">
                    <span className="text-[10px] uppercase font-mono tracking-widest text-pink-400 bg-pink-950/50 px-2 py-0.5 rounded-full border border-pink-500/20">
                      Core Agent
                    </span>
                  </div>
                </div>
              </div>

              {/* Developer stats bubble inside */}
              <div className="relative z-10">
                <h4 className="font-display text-lg font-bold text-white tracking-wide">Areesha</h4>
                <p className="font-sans text-xs text-purple-300 font-medium tracking-wider uppercase mt-1">
                  AI & Web Engineering
                </p>
                <div className="flex justify-center gap-1.5 mt-3">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="font-mono text-[10px] text-zinc-400">Status: Innovating</span>
                </div>
              </div>
            </motion.div>

            {/* Floating Tech Icons */}
            {floatingIcons.map((item, index) => {
              const { Icon, color, bg, x, y, delay } = item;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{
                    opacity: 1,
                    y: [0, -12, 0],
                  }}
                  transition={{
                    opacity: { duration: 0.6, delay: 0.4 + delay },
                    y: {
                      duration: 4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: delay,
                    },
                  }}
                  className={`absolute p-3.5 rounded-2xl ${bg} ${color} border border-white/5 backdrop-blur-md shadow-lg z-20 flex items-center justify-center`}
                  style={{ left: x, top: y }}
                >
                  <Icon size={20} />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Decorative Elegant Scroll Down Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer z-10">
        <span className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase">Scroll to explore</span>
        <motion.div
          animate={{
            y: [0, 8, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="w-5 h-8 rounded-full border-2 border-zinc-700 p-1 flex justify-center"
        >
          <div className="w-1 h-2 bg-primary rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}
