'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Reset after showing success state
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden flex items-center justify-center min-h-[80vh]">
      {/* Background gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container max-w-2xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-primary font-mono text-sm tracking-wider uppercase mb-2 block">What's Next?</span>
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">Get In Touch</h2>
          <p className="text-white/60 text-lg md:text-xl leading-relaxed max-w-xl mx-auto mb-12 font-light">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card p-8 md:p-12 rounded-[2rem] text-left border border-white/10 relative overflow-hidden"
        >
          <AnimateSuccess isVisible={isSubmitted} />

          <form onSubmit={handleSubmit} className={`flex flex-col gap-6 transition-opacity duration-300 ${isSubmitted ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-medium text-white/70 ml-1">Name</label>
                <input
                  type="text"
                  id="name"
                  required
                  placeholder="John Doe"
                  className="bg-black/20 border border-white/10 rounded-xl px-4 py-3 placeholder:text-white/20 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-medium text-white/70 ml-1">Email</label>
                <input
                  type="email"
                  id="email"
                  required
                  placeholder="john@example.com"
                  className="bg-black/20 border border-white/10 rounded-xl px-4 py-3 placeholder:text-white/20 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-sm font-medium text-white/70 ml-1">Message</label>
              <textarea
                id="message"
                required
                rows={5}
                placeholder="Hello there..."
                className="bg-black/20 border border-white/10 rounded-xl px-4 py-3 placeholder:text-white/20 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-4 bg-white text-black font-semibold rounded-xl px-6 py-4 flex items-center justify-center gap-2 hover:bg-white/90 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:hover:scale-100"
            >
              {isSubmitting ? (
                <div className="h-5 w-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
              ) : (
                <>
                  Say Hello <Send size={18} />
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

function AnimateSuccess({ isVisible }: { isVisible: boolean }) {
  if (!isVisible) return null;
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="absolute inset-0 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm z-20"
    >
      <motion.div 
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
      >
        <CheckCircle className="text-emerald-500 w-20 h-20 mb-4" />
      </motion.div>
      <h3 className="text-2xl font-bold mb-2 text-white">Message Sent!</h3>
      <p className="text-white/60 text-center max-w-xs">I'll get back to you as soon as possible.</p>
    </motion.div>
  );
}
