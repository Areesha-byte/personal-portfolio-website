import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Code2, Smartphone, Sparkles, ArrowRight, X, CheckCircle2 } from 'lucide-react';
import { Service } from '../types';

interface ServicesProps {
  onHireMeClick: () => void;
}

export default function Services({ onHireMeClick }: ServicesProps) {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const servicesData: Service[] = [
    {
      title: 'Frontend Development',
      description: 'Building modern, interactive, and high-performance user interfaces. Implementing modular reusable components using React.js, Next.js, TypeScript, and clean responsive workflows.',
      iconName: 'Code2',
      tags: ['React.js & Vite', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'State Management'],
    },
    {
      title: 'Responsive Web Design',
      description: 'Engineering stunning fluid layouts that scale seamlessly from the smallest mobile device to extra-large desktop monitors. High speed performance, fast loading, and fluid animations.',
      iconName: 'Smartphone',
      tags: ['Mobile-First Strategy', 'Fluid Typography', 'CSS Grid & Flexbox', 'Optimal Accessibility'],
    },
    {
      title: 'UI/UX Design',
      description: 'Creating high-fidelity wireframes, premium component design languages, cohesive typography pairings, and micro-interactions that engage users and deliver an unforgettable aesthetic.',
      iconName: 'Sparkles',
      tags: ['Figma Prototypes', 'Typography & Rhythm', 'Component Libraries', 'Awwwards Styling'],
    },
  ];

  const renderIcon = (name: string) => {
    switch (name) {
      case 'Code2':
        return <Code2 className="text-purple-400 group-hover:text-white transition-colors duration-300" size={32} />;
      case 'Smartphone':
        return <Smartphone className="text-pink-400 group-hover:text-white transition-colors duration-300" size={32} />;
      case 'Sparkles':
        return <Sparkles className="text-blue-400 group-hover:text-white transition-colors duration-300" size={32} />;
      default:
        return <Code2 size={32} />;
    }
  };

  return (
    <section id="services" className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Background radial overlays */}
      <div className="absolute top-[10%] left-[5%] w-[400px] h-[400px] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[5%] w-[450px] h-[450px] rounded-full bg-secondary/10 blur-[130px] pointer-events-none" />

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
            What I Provide
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl md:text-5xl font-extrabold text-white tracking-tight"
          >
            My <span className="text-gradient">Services</span>
          </motion.h2>
          <p className="font-sans text-zinc-400 text-sm md:text-base mt-4 max-w-xl mx-auto">
            Providing full-spectrum web development & creative solutions tailored to elevate digital product experiences.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="services-grid">
          {servicesData.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative rounded-3xl p-8 glassmorphism-card flex flex-col justify-between hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] hover:border-primary/30 transition-all duration-300"
            >
              {/* Top Accent Gradient Border Glow */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-t-3xl" />

              <div>
                {/* Service Icon Container */}
                <div className="w-16 h-16 rounded-2xl bg-zinc-900/80 border border-white/5 flex items-center justify-center mb-6 group-hover:bg-gradient-to-tr group-hover:from-primary group-hover:to-secondary transition-all duration-300 shadow-lg">
                  {renderIcon(service.iconName)}
                </div>

                {/* Service Details */}
                <h3 className="font-display text-xl md:text-2xl font-bold text-white tracking-wide mb-4 group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="font-sans text-sm text-zinc-400 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {service.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] text-zinc-400 bg-white/5 px-2.5 py-1 rounded-md border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Learn More Button */}
              <button
                onClick={() => setSelectedService(service)}
                className="font-display font-semibold text-sm text-white hover:text-primary flex items-center gap-2 group/btn transition-colors mt-auto self-start cursor-pointer"
              >
                Learn More
                <ArrowRight size={16} className="group-hover/btn:translate-x-1.5 transition-transform text-primary" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Service Learn More Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-zinc-950/80 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="relative w-full max-w-xl rounded-3xl bg-zinc-900 border border-white/10 p-6 md:p-8 overflow-hidden shadow-2xl z-10"
            >
              {/* Top ambient glow */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-2xl" />

              {/* Close Button */}
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>

              {/* Icon & Title */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-zinc-800/80 border border-white/5 flex items-center justify-center">
                  {renderIcon(selectedService.iconName)}
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-white tracking-wide">
                    {selectedService.title}
                  </h3>
                  <p className="font-sans text-xs text-primary font-medium tracking-wide">Professional Service</p>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-4 mb-8">
                <p className="font-sans text-sm text-zinc-300 leading-relaxed">
                  {selectedService.description}
                </p>
                <p className="font-sans text-sm text-zinc-400 leading-relaxed">
                  Every product is designed with extreme precision to make sure that it conforms to standard usability parameters, high-speed load constraints, and visual modern aesthetics comparable to top-tier agency work on Awwwards.
                </p>
              </div>

              {/* Features/Tags Checklist */}
              <div className="space-y-3 mb-8">
                <h4 className="font-display font-bold text-sm text-white tracking-wide">Key Deliverables</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedService.tags.map((tag) => (
                    <div key={tag} className="flex items-center gap-2 text-zinc-300">
                      <CheckCircle2 size={16} className="text-primary shrink-0" />
                      <span className="font-sans text-xs">{tag}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={() => {
                    setSelectedService(null);
                    onHireMeClick();
                  }}
                  className="w-full sm:flex-1 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-zinc-950 font-display font-semibold text-center hover:opacity-90 transition-opacity"
                >
                  Request Service
                </button>
                <button
                  onClick={() => setSelectedService(null)}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 text-white font-display font-medium text-center transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
