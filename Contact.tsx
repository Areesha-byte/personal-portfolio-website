import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Github, Linkedin, Twitter, MessageSquare, Sparkles } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    // Simulate contact form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1200);
  };

  const contactDetails = [
    {
      id: 'contact-email',
      icon: Mail,
      label: 'Email Me',
      value: 'bhattiareesha5@gmail.com',
      href: 'mailto:bhattiareesha5@gmail.com',
      color: 'text-purple-400',
      bgColor: 'bg-purple-950/40',
    },
    {
      id: 'contact-phone',
      icon: Phone,
      label: 'Call Me',
      value: '+92 330 8476215',
      href: 'tel:+923308476215',
      color: 'text-pink-400',
      bgColor: 'bg-pink-950/40',
    },
    {
      id: 'contact-location',
      icon: MapPin,
      label: 'Location',
      value: 'Pakistan (Available Remotely)',
      href: '#',
      color: 'text-blue-400',
      bgColor: 'bg-blue-950/40',
    },
  ];

  const socialLinks = [
    {
      id: 'social-github',
      icon: Github,
      label: 'GitHub',
      href: 'https://github.com/Areesha-byte',
      color: 'hover:text-purple-400 hover:border-purple-500/30',
    },
    {
      id: 'social-linkedin',
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://linkedin.com',
      color: 'hover:text-blue-400 hover:border-blue-500/30',
    },
    {
      id: 'social-twitter',
      icon: Twitter,
      label: 'Twitter / X',
      href: 'https://twitter.com',
      color: 'hover:text-pink-400 hover:border-pink-500/30',
    },
  ];

  return (
    <section id="contact" className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Decorative ambient glowing grids */}
      <div className="absolute top-1/3 left-1/4 w-[450px] h-[450px] rounded-full bg-primary/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] rounded-full bg-secondary/10 blur-[120px] pointer-events-none" />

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
            Get In Touch
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl md:text-5xl font-extrabold text-white tracking-tight"
          >
            Contact <span className="text-gradient">Me</span>
          </motion.h2>
          <p className="font-sans text-zinc-400 text-sm md:text-base mt-4 max-w-xl mx-auto">
            Have a project in mind, looking for a collaborator, or just want to say hi? Send me a message!
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
        </div>

        {/* Two-Column Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch" id="contact-content-grid">
          
          {/* Left Column: Contact Details & Social Connect */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h3 className="font-display text-2xl md:text-3xl font-bold text-white tracking-wide">
                Let's construct something amazing together.
              </h3>
              <p className="font-sans text-zinc-400 leading-relaxed text-sm">
                I am highly responsive to emails and technical inquiries. Whether you need custom web applications built with React, interactive interface designs, or heavy computational Python algorithms, I am ready to deploy my skills to deliver success.
              </p>

              {/* Status Indicator */}
              <div className="inline-flex items-center gap-2 bg-emerald-500/5 border border-emerald-500/20 px-4 py-2 rounded-2xl">
                <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-pulse shrink-0" />
                <span className="font-mono text-xs text-emerald-400 font-semibold tracking-wide">
                  Currently accepting premium contracts & freelance inquiries
                </span>
              </div>
            </motion.div>

            {/* Quick Details Cards */}
            <div className="space-y-4" id="contact-info-list">
              {contactDetails.map((detail, index) => {
                const Icon = detail.icon;
                return (
                  <motion.a
                    key={detail.id}
                    href={detail.href}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-900/30 border border-white/5 hover:border-primary/20 transition-all duration-300 group hover:shadow-lg"
                  >
                    <div className={`w-11 h-11 rounded-xl ${detail.bgColor} ${detail.color} flex items-center justify-center shrink-0 border border-white/5 group-hover:scale-105 transition-transform`}>
                      <Icon size={18} />
                    </div>
                    <div>
                      <span className="font-sans text-[10px] text-zinc-500 uppercase tracking-widest block font-medium">
                        {detail.label}
                      </span>
                      <span className="font-display text-xs md:text-sm text-zinc-200 font-semibold tracking-wide transition-colors group-hover:text-white">
                        {detail.value}
                      </span>
                    </div>
                  </motion.a>
                );
              })}
            </div>

            {/* Social Icons row */}
            <div className="pt-6 border-t border-white/5">
              <h4 className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-4 font-semibold">
                Connect on Social Networks
              </h4>
              <div className="flex gap-4">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-11 h-11 rounded-xl bg-zinc-900/30 border border-white/5 flex items-center justify-center text-zinc-400 transition-all duration-300 ${social.color} hover:bg-zinc-900/80 hover:scale-105`}
                      aria-label={social.label}
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Premium Contact Form UI */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="h-full rounded-3xl p-6 md:p-8 glassmorphism border border-white/10 shadow-2xl relative overflow-hidden"
            >
              {/* Spinning subtle ambient accent inside form background */}
              <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 rounded-full blur-3xl pointer-events-none animate-pulse" />

              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5 h-full flex flex-col justify-between"
                  >
                    <div className="space-y-5">
                      <div className="flex items-center gap-2 mb-2">
                        <MessageSquare size={18} className="text-primary" />
                        <h3 className="font-display font-semibold text-lg text-white tracking-wide">
                          Send a Direct Message
                        </h3>
                      </div>

                      {/* Name & Email Group */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="font-sans text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                            Your Name <span className="text-primary">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="Areesh / Guest"
                            className="w-full px-4 py-3 rounded-xl bg-zinc-950/80 border border-white/10 text-white font-sans text-xs placeholder-zinc-600 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="font-sans text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                            Your Email <span className="text-primary">*</span>
                          </label>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="guest@example.com"
                            className="w-full px-4 py-3 rounded-xl bg-zinc-950/80 border border-white/10 text-white font-sans text-xs placeholder-zinc-600 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
                          />
                        </div>
                      </div>

                      {/* Subject */}
                      <div className="space-y-1.5">
                        <label className="font-sans text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                          Subject / Topic
                        </label>
                        <input
                          type="text"
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          placeholder="e.g. Collaboration, Job Opportunity, Design Consultation"
                          className="w-full px-4 py-3 rounded-xl bg-zinc-950/80 border border-white/10 text-white font-sans text-xs placeholder-zinc-600 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
                        />
                      </div>

                      {/* Message body */}
                      <div className="space-y-1.5">
                        <label className="font-sans text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                          Message Content <span className="text-primary">*</span>
                        </label>
                        <textarea
                          rows={5}
                          required
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Compose your custom project description or message here..."
                          className="w-full px-4 py-3 rounded-xl bg-zinc-950/80 border border-white/10 text-white font-sans text-xs placeholder-zinc-600 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all resize-none"
                        />
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-zinc-950 font-display font-semibold hover:shadow-[0_0_20px_rgba(168,85,247,0.35)] transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer shadow-lg text-sm mt-6"
                    >
                      {isSubmitting ? (
                        <span className="w-5 h-5 border-2 border-zinc-950 border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          Send Message <Send size={15} />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-screen"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="h-full flex flex-col justify-center items-center text-center py-12 space-y-6"
                  >
                    <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                      <CheckCircle2 size={32} />
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-display text-2xl font-bold text-white tracking-wide">
                        Message Sent Successfully!
                      </h4>
                      <p className="font-sans text-xs md:text-sm text-zinc-400 max-w-sm mx-auto leading-relaxed">
                        Thank you for reaching out. Your transmission has been broadcasted successfully. I'll read and respond to your inquiry within 24 hours.
                      </p>
                    </div>
                    <button
                      onClick={() => setIsSuccess(false)}
                      className="px-6 py-2.5 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 text-white font-display font-medium text-xs transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
