'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

type Category = 'All' | 'Frontend' | 'Fullstack';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  category: Category;
  liveUrl: string;
  githubUrl: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A modern, full-stack e-commerce application built with Next.js, Stripe, and modern state management.',
    image: 'bg-gradient-to-br from-purple-500/20 to-blue-500/20', // Placeholder style
    tags: ['Next.js', 'TypeScript', 'Tailwind', 'Stripe', 'PostgreSQL'],
    category: 'Fullstack',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 2,
    title: 'AI Dashboard UI',
    description: 'A dark-themed analytics dashboard for an AI SaaS product, focusing on high performance data visualization.',
    image: 'bg-gradient-to-br from-emerald-500/20 to-teal-500/20',
    tags: ['React', 'Framer Motion', 'Tailwind', 'Recharts'],
    category: 'Frontend',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 3,
    title: 'Task Management System',
    description: 'A collaborative real-time task manager with drag-and-drop capabilities and live updates.',
    image: 'bg-gradient-to-br from-orange-500/20 to-red-500/20',
    tags: ['Next.js', 'Socket.io', ' Prisma', 'PostgreSQL'],
    category: 'Fullstack',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 4,
    title: 'Immersive Portfolio',
    description: 'A WebGL-powered portfolio experience with custom shaders and 3D interactions.',
    image: 'bg-gradient-to-br from-blue-500/20 to-cyan-500/20',
    tags: ['React', 'Three.js', 'GSAP', 'Tailwind'],
    category: 'Frontend',
    liveUrl: '#',
    githubUrl: '#',
  },
];

const categories: Category[] = ['All', 'Frontend', 'Fullstack'];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');

  const filteredProjects = projects.filter(
    (project) => activeCategory === 'All' || project.category === activeCategory
  );

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="container max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-16">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Selected Work</h2>
            <p className="text-white/60 text-lg leading-relaxed">
              A curated selection of my recent projects. Exploring new interactions and scalable architectures.
            </p>
          </div>

          <div className="flex items-center gap-2 p-1 glass rounded-full border border-white/10">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-white text-black shadow-lg'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, type: 'spring', bounce: 0.3 }}
                className="group relative rounded-3xl overflow-hidden glass border border-white/10"
              >
                {/* Image Area placeholder */}
                <div className={`aspect-[4/3] ${project.image} w-full relative overflow-hidden`}>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-black/40 backdrop-blur-sm z-10 gap-4">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="h-12 w-12 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-transform"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="h-12 w-12 rounded-full bg-white/10 text-white flex items-center justify-center border border-white/20 hover:scale-110 transition-transform backdrop-blur-md"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                  {/* Mock browser frame / inner image */}
                  <motion.div 
                    className="absolute inset-[10%] rounded-xl bg-background border border-white/10 shadow-2xl overflow-hidden flex flex-col"
                    whileHover={{ scale: 1.05, y: -10 }}
                    transition={{ duration: 0.4 }}
                  >
                     <div className="h-6 w-full border-b border-white/10 flex items-center px-4 gap-1.5 bg-white/5">
                        <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                        <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                        <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                     </div>
                     <div className="flex-1 w-full bg-white/5 flex items-center justify-center text-white/20 font-mono text-sm">
                        [ Project Screenshot ]
                     </div>
                  </motion.div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-white/60 mb-6 text-sm leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs font-medium border border-white/10 bg-white/5 text-white/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
