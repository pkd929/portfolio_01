'use client';

import { useRef, useEffect } from 'react';
import { motion, Variants } from 'framer-motion';
import { ArrowDown, Mail, ArrowRight } from 'lucide-react';
import gsap from 'gsap';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Parallax effect on mouse move
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth - 0.5) * 20;
      const y = (clientY / window.innerHeight - 0.5) * 20;

      gsap.to('.hero-bg-blob', {
        x,
        y,
        duration: 1.5,
        ease: 'power2.out',
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20"
      ref={containerRef}
    >
      {/* Background Blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center">
        <div className="hero-bg-blob absolute top-1/2 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -translate-y-1/2 -ml-20 animate-blob" />
        <div className="hero-bg-blob absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[120px] -translate-y-1/2 animation-delay-2000" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container px-4 md:px-6 relative z-10 flex flex-col items-center text-center"
      >
        <motion.div variants={itemVariants} className="inline-flex items-center rounded-full border border-white/10 glass px-3 py-1 text-sm font-medium mb-8">
          <span className="flex h-2 w-2 rounded-full bg-emerald-500 mr-2"></span>
          Available for new opportunities
        </motion.div>

        <motion.h1 
          variants={itemVariants}
          className="text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tighter mb-6 max-w-4xl"
        >
          Building <span className="text-gradient">digital</span>
          <br className="hidden sm:block" /> experiences that matter.
        </motion.h1>

        <motion.p 
          variants={itemVariants}
          className="text-white/60 text-lg sm:text-xl max-w-2xl mb-10 leading-relaxed font-light"
        >
          Hi, I'm John, a Frontend & Fullstack Developer specializing in React, Next.js, and modern web animations.
        </motion.p>

        <motion.div 
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <a
            href="#projects"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white text-black font-semibold flex items-center justify-center gap-2 hover:bg-white/90 transition-all hover:scale-105"
          >
            View Work
            <ArrowRight size={18} />
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full border border-white/20 glass text-white font-semibold flex items-center justify-center gap-2 hover:bg-white/10 transition-all"
          >
            Contact Me
            <Mail size={18} />
          </a>
        </motion.div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center justify-center gap-2 text-white/40"
      >
        <span className="text-xs uppercase tracking-widest px-2">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
