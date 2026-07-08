import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FolderGit2, Github, ExternalLink, Search, Sparkles, Code2, Database, Laptop } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  tech: string[];
  github: string;
  live: string;
  category: 'Web Dev' | 'AI & Data' | 'Design' | 'All';
  featured?: boolean;
}

export default function Projects() {
  const [activeTab, setActiveTab] = useState<'All' | 'Web Dev' | 'AI & Data'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const projectsData: Project[] = [
    {
      title: 'Professional Portfolio Website',
      description: 'A premium, agency-level personal portfolio website meticulously engineered to showcase software engineering mastery. Features a responsive dark glassmorphism layout, fluid scrolling, custom interactive modals, and elegant micro-animations.',
      tech: ['React.js', 'Vite', 'Tailwind CSS', 'Framer Motion'],
      github: 'https://github.com/Areesha-byte',
      live: '#home',
      category: 'Web Dev',
      featured: true,
    },
    {
      title: 'Universal CRM Dashboard UI',
      description: 'An advanced, high-fidelity customer relationship management dashboard dashboard containing clean telemetry streams, real-time responsive grids, user logs, and rich administrative data panels with intuitive control loops.',
      tech: ['React.js', 'Tailwind CSS', 'Recharts', 'Lucide Icons'],
      github: 'https://github.com/Areesha-byte/universal_CRM_dashboard',
      live: 'https://github.com/Areesha-byte/universal_CRM_dashboard',
      category: 'Web Dev',
      featured: true,
    },
    {
      title: 'Brew Haven Restaurant Website',
      description: 'A premium brand storefront and digital table reservation dashboard for a luxury restaurant. Highlights an elegant digital menu catalogue, customer testimonial sliders, and highly fluid, responsive layouts optimized for speed.',
      tech: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Bootstrap'],
      github: 'https://github.com/Areesha-byte/Brew-Haven',
      live: 'https://github.com/Areesha-byte/Brew-Haven',
      category: 'Web Dev',
    },
    {
      title: 'Weather App',
      description: 'A sleek, reactive climate intelligence weather utility that retrieves live atmospheric metadata from meteorological web service endpoints. Integrates visual ambient state changes depending on regional weather patterns.',
      tech: ['React.js', 'Tailwind CSS', 'OpenWeather API', 'Axios'],
      github: 'https://github.com/Areesha-byte/weather-app',
      live: 'https://github.com/Areesha-byte/weather-app',
      category: 'Web Dev',
    },
    {
      title: 'FreelanceHub Website',
      description: 'A fully decentralized hub and marketplace framework where developers, designers, and project owners can safely connect, publish work contracts, bid on freelance queues, and coordinate task outcomes.',
      tech: ['React.js', 'Node.js', 'Express', 'Tailwind CSS'],
      github: 'https://github.com/Areesha-byte/Freelance_marketplace_website',
      live: 'https://github.com/Areesha-byte/Freelance_marketplace_website',
      category: 'Web Dev',
    },
    {
      title: 'AI Chatbot Project',
      description: 'A collection of state-of-the-art natural language processing utilities, LLM pipelines, and contextual conversational bots built to automate support workflows and deliver semantic response graphs.',
      tech: ['Python', 'PyTorch', 'Transformers', 'Flask', 'React'],
      github: 'https://github.com/Areesha-byte',
      live: 'https://github.com/Areesha-byte',
      category: 'AI & Data',
      featured: true,
    },
  ];

  // Filtering projects based on active tab and search query
  const filteredProjects = projectsData.filter((project) => {
    const matchesTab = activeTab === 'All' || project.category === activeTab;
    const matchesSearch = 
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tech.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesTab && matchesSearch;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Web Dev':
        return <Laptop size={14} className="text-purple-400" />;
      case 'AI & Data':
        return <Database size={14} className="text-pink-400" />;
      default:
        return <Code2 size={14} className="text-blue-400" />;
    }
  };

  return (
    <section id="projects" className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Decorative ambient glowing grids */}
      <div className="absolute top-1/4 right-0 w-[450px] h-[450px] rounded-full bg-primary/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] rounded-full bg-secondary/10 blur-[120px] pointer-events-none" />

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
            My Portfolio Showcase
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl md:text-5xl font-extrabold text-white tracking-tight"
          >
            Featured <span className="text-gradient">Projects</span>
          </motion.h2>
          <p className="font-sans text-zinc-400 text-sm md:text-base mt-4 max-w-xl mx-auto">
            A curated showcase of real-world production portals, data dashboards, and intelligent models I have created.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
        </div>

        {/* Search & Filters Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12" id="projects-controls-container">
          {/* Tabs */}
          <div className="flex items-center gap-2.5 bg-zinc-900/50 p-1.5 rounded-full border border-white/5 order-2 md:order-1">
            {(['All', 'Web Dev', 'AI & Data'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-full font-display font-medium text-xs md:text-sm tracking-wide transition-all duration-300 cursor-pointer ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-primary to-secondary text-zinc-950 font-semibold shadow-md'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Search Input bar */}
          <div className="relative w-full md:w-80 order-1 md:order-2">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name or tech..."
              className="w-full pl-11 pr-4 py-3 rounded-full bg-zinc-900/40 border border-white/5 text-white placeholder-zinc-500 font-sans text-xs focus:outline-none focus:border-primary/50 focus:bg-zinc-900/80 transition-all shadow-inner"
            />
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          id="projects-display-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                layout
                key={project.title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group relative rounded-3xl p-6 glassmorphism-card flex flex-col justify-between hover:shadow-[0_0_25px_rgba(168,85,247,0.12)] border border-white/5 hover:border-primary/20 transition-all duration-300"
              >
                {/* Featured Badge Glow Accent */}
                {project.featured && (
                  <div className="absolute top-0 right-10 -translate-y-1/2 bg-gradient-to-r from-primary to-secondary text-zinc-950 text-[9px] font-bold font-mono uppercase tracking-widest px-3 py-1 rounded-full shadow-[0_0_12px_rgba(168,85,247,0.4)] flex items-center gap-1">
                    <Sparkles size={10} />
                    Featured
                  </div>
                )}

                <div>
                  {/* Category & Folder Icon */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-xl bg-zinc-900/80 border border-white/5 flex items-center justify-center text-primary">
                      <FolderGit2 size={20} />
                    </div>
                    <div className="flex items-center gap-1.5 bg-white/5 border border-white/5 px-2.5 py-1 rounded-full text-[10px] font-mono tracking-wide text-zinc-400">
                      {getCategoryIcon(project.category)}
                      {project.category}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-lg md:text-xl font-bold text-white tracking-wide mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="font-sans text-xs text-zinc-400 leading-relaxed mb-6 line-clamp-4">
                    {project.description}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 mb-8">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[9px] text-zinc-300 bg-white/5 border border-white/5 px-2 py-0.5 rounded"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Action buttons */}
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5 gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white font-display font-medium text-xs text-center transition-all flex items-center justify-center gap-2 border border-white/5 hover:border-white/10"
                  >
                    <Github size={14} />
                    Codebase
                  </a>
                  <a
                    href={project.live}
                    onClick={project.live === '#home' ? undefined : (e) => {
                      if (project.live.startsWith('#')) {
                        e.preventDefault();
                        const target = document.querySelector(project.live);
                        if (target) {
                          target.scrollIntoView({ behavior: 'smooth' });
                        }
                      }
                    }}
                    target={project.live.startsWith('#') ? '_self' : '_blank'}
                    rel="noopener noreferrer"
                    className="flex-1 py-2 rounded-xl bg-gradient-to-r from-primary to-secondary hover:from-primary hover:to-secondary text-zinc-950 font-display font-semibold text-xs text-center transition-all flex items-center justify-center gap-2 hover:shadow-[0_0_12px_rgba(168,85,247,0.35)]"
                  >
                    <ExternalLink size={14} />
                    Live Demo
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state when query results are zero */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="font-sans text-zinc-500 text-sm">No matching projects found. Try searching another term!</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}