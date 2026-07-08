import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Services from './components/Services';
import Projects from './components/Projects';
import Contact from './components/Contact';
import HireMeModal from './components/HireMeModal';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

export default function App() {
  const [isHireModalOpen, setIsHireModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Listen to hash changes for standard browser navigation & direct links
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      const validSections = ['home', 'about', 'skills', 'services', 'projects', 'contact'];
      if (validSections.includes(hash)) {
        setActiveSection(hash);
        window.scrollTo(0, 0);
      } else {
        setActiveSection('home');
      }
    };

    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Intercept anchor hash link clicks globally to switch views gracefully
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');
      if (anchor && anchor.hash) {
        const hashVal = anchor.hash.replace('#', '');
        const validSections = ['home', 'about', 'skills', 'services', 'projects', 'contact'];
        if (validSections.includes(hashVal)) {
          e.preventDefault();
          window.location.hash = hashVal;
          setActiveSection(hashVal);
          window.scrollTo(0, 0);
        }
      }
    };

    document.addEventListener('click', handleGlobalClick);
    return () => document.removeEventListener('click', handleGlobalClick);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col justify-between bg-zinc-950 text-zinc-100 overflow-x-hidden select-none">
      <div>
        {/* Universal Sticky Responsive Navigation */}
        <Navbar 
          onHireMeClick={() => setIsHireModalOpen(true)} 
          activeSection={activeSection}
          onSectionChange={setActiveSection}
        />

        {/* Main Sections */}
        <main className="pt-24 pb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
            >
              {activeSection === 'home' && <Hero onHireMeClick={() => setIsHireModalOpen(true)} />}
              {activeSection === 'about' && <About />}
              {activeSection === 'skills' && <Skills />}
              {activeSection === 'services' && <Services onHireMeClick={() => setIsHireModalOpen(true)} />}
              {activeSection === 'projects' && <Projects />}
              {activeSection === 'contact' && <Contact />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Minimalistic Elegant Footer */}
      <footer className="py-12 border-t border-white/5 bg-zinc-950 relative z-10 text-center">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-2 font-display font-bold text-lg tracking-wider text-white">
            <span className="w-6 h-6 rounded bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-zinc-950 font-black text-xs">
              A
            </span>
            <span>Areesha</span>
            <span className="text-primary">.</span>
          </div>

          <div className="flex flex-col items-center space-y-3">
            <div className="flex items-center space-x-4">
              <a href="https://github.com/Areesha-byte" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-white transition-colors" aria-label="Github Profile">
                <Github size={18} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-white transition-colors" aria-label="LinkedIn Profile">
                <Linkedin size={18} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-white transition-colors" aria-label="Twitter Profile">
                <Twitter size={18} />
              </a>
              <a href="mailto:bhattiareesha5@gmail.com" className="text-zinc-500 hover:text-white transition-colors" aria-label="Email Address">
                <Mail size={18} />
              </a>
            </div>
            <p className="font-sans text-xs text-zinc-500">
              &copy; {new Date().getFullYear()} Areesha. All rights reserved. Designed with precision.
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
              Available for Freelance
            </span>
          </div>
        </div>
      </footer>

      {/* Contact Proposal & Hiring Modal */}
      <HireMeModal
        isOpen={isHireModalOpen}
        onClose={() => setIsHireModalOpen(false)}
      />
    </div>
  );
}

