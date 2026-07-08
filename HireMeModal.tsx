import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, Sparkles, CheckCircle2, MessageSquare, Briefcase } from 'lucide-react';

interface HireMeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function HireMeModal({ isOpen, onClose }: HireMeModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Frontend Development',
    budget: '$1,000 - $3,000',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  const projectTypes = [
    'Frontend Development',
    'Responsive Web Design',
    'UI/UX Design',
    'AI / Python Solutions',
    'Full-Stack Project',
  ];

  const budgetRanges = [
    'Under $1,000',
    '$1,000 - $3,000',
    '$3,000 - $5,000',
    '$5,000+',
  ];

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      projectType: 'Frontend Development',
      budget: '$1,000 - $3,000',
      message: '',
    });
    setIsSuccess(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-zinc-950/80 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative w-full max-w-lg rounded-3xl bg-zinc-900 border border-white/10 p-6 md:p-8 overflow-hidden shadow-2xl z-10"
          >
            {/* Ambient decorative glowing spots */}
            <div className="absolute -top-12 -left-12 w-36 h-36 bg-purple-500/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-12 -right-12 w-36 h-36 bg-pink-500/20 rounded-full blur-2xl" />

            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6 relative z-10">
              <div className="flex items-center gap-2.5">
                <Briefcase size={20} className="text-primary" />
                <h3 className="font-display text-xl md:text-2xl font-bold text-white tracking-wide">
                  Start a Project
                </h3>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            {/* Content body */}
            <div className="relative z-10">
              {!isSuccess ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label className="font-sans text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                      Your Name <span className="text-primary">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. John Doe"
                      className="w-full px-4 py-3 rounded-xl bg-zinc-950/80 border border-white/10 text-white font-sans text-sm placeholder-zinc-600 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
                    />
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5">
                    <label className="font-sans text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                      Your Email <span className="text-primary">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. john@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-zinc-950/80 border border-white/10 text-white font-sans text-sm placeholder-zinc-600 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
                    />
                  </div>

                  {/* Project Type & Budget Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="font-sans text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                        Project Category
                      </label>
                      <select
                        value={formData.projectType}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-zinc-950/80 border border-white/10 text-white font-sans text-sm focus:outline-none focus:border-primary/50 transition-all"
                      >
                        {projectTypes.map((type) => (
                          <option key={type} value={type} className="bg-zinc-900">
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-sans text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                        Estimated Budget
                      </label>
                      <select
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-zinc-950/80 border border-white/10 text-white font-sans text-sm focus:outline-none focus:border-primary/50 transition-all"
                      >
                        {budgetRanges.map((range) => (
                          <option key={range} value={range} className="bg-zinc-900">
                            {range}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message field */}
                  <div className="space-y-1.5">
                    <label className="font-sans text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                      Tell me about your project
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Provide brief details about what you want to build..."
                      className="w-full px-4 py-3 rounded-xl bg-zinc-950/80 border border-white/10 text-white font-sans text-sm placeholder-zinc-600 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-2 py-3.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-zinc-950 font-display font-semibold hover:opacity-95 disabled:opacity-50 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                  >
                    {isSubmitting ? (
                      <span className="w-5 h-5 border-2 border-zinc-950 border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        Send Proposal <Send size={16} />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <div className="text-center py-8 space-y-6">
                  <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full flex items-center justify-center mx-auto shadow-lg animate-bounce">
                    <CheckCircle2 size={32} />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-display text-2xl font-bold text-white tracking-wide">
                      Proposal Received!
                    </h4>
                    <p className="font-sans text-sm text-zinc-400 max-w-sm mx-auto">
                      Thank you for reaching out, <span className="text-primary font-bold">{formData.name}</span>. I'll review your project requirements and respond within 24 hours!
                    </p>
                  </div>
                  <div className="flex gap-3 justify-center">
                    <button
                      onClick={resetForm}
                      className="px-6 py-2.5 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 text-white font-display font-medium text-xs transition-colors"
                    >
                      Send Another
                    </button>
                    <button
                      onClick={onClose}
                      className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-zinc-950 font-display font-semibold text-xs transition-opacity hover:opacity-90"
                    >
                      Done
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
