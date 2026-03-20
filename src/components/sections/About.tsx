'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Code2, Monitor, Database, Zap } from 'lucide-react';

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  const stats = [
    { label: 'Years Experience', value: '4+' },
    { label: 'Projects Completed', value: '30+' },
    { label: 'Happy Clients', value: '20+' },
  ];

  const features = [
    {
      icon: <Monitor className="text-primary" size={24} />,
      title: 'Frontend Development',
      desc: 'Building responsive, accessible, and performant user interfaces with React and Next.js.',
    },
    {
      icon: <Database className="text-accent" size={24} />,
      title: 'Backend Engineering',
      desc: 'Designing scalable APIs and database structures with Node.js, Express, and PostgreSQL.',
    },
    {
      icon: <Code2 className="text-emerald-400" size={24} />,
      title: 'Web Animations',
      desc: 'Creating interactive and engaging experiences using Framer Motion and GSAP.',
    },
    {
      icon: <Zap className="text-yellow-400" size={24} />,
      title: 'Performance Optimization',
      desc: 'Ensuring fast load times and smooth 60fps scrolling using modern web capabilities.',
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden" ref={containerRef}>
      <div className="container max-w-5xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Design <span className="text-white/40 italic font-light">&</span> Code.
          </h2>
          <p className="text-xl md:text-2xl text-white/60 font-light max-w-3xl leading-relaxed">
            I bridge the gap between design and engineering. My goal is to build highly attractive, scalable, and fully responsive applications that provide an unparalleled user experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <motion.div style={{ y }} className="space-y-12">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="flex flex-col gap-2">
                  <span className="text-4xl md:text-5xl font-bold text-white tracking-tighter">
                    {stat.value}
                  </span>
                  <span className="text-sm text-white/40 uppercase tracking-wider font-semibold">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
            
            <div className="relative rounded-3xl overflow-hidden glass border border-white/10 aspect-video group">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 opacity-50 transition-opacity group-hover:opacity-100" />
              <div className="absolute inset-0 flex items-center justify-center text-white/30 group-hover:text-white/80 transition-colors">
                <span className="font-mono text-sm">[ Profile Image / Video snippet here ]</span>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card p-6 rounded-3xl flex flex-col gap-4 hover:border-white/20 transition-colors group"
              >
                <div className="h-12 w-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
