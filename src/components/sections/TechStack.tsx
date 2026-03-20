'use client';

import { motion } from 'framer-motion';

const skillsRow1 = [
  'React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'GSAP', 'Zustand', 'React Query'
];

const skillsRow2 = [
  'Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Prisma', 'Docker', 'AWS', 'Vercel'
];

export default function TechStack() {
  return (
    <section id="stack" className="py-24 relative overflow-hidden bg-white/5 border-y border-white/5">
      <div className="container mx-auto px-6 mb-16 text-center">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-4">The tech that powers my work</h2>
        <p className="text-white/50 text-lg">A brief look at my favorite tools and technologies.</p>
      </div>

      {/* Marquee Row 1 */}
      <div className="relative flex overflow-hidden w-full mb-8 [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)]">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="flex whitespace-nowrap min-w-max items-center gap-6 pr-6"
        >
          {/* Double array for seamless loop */}
          {[...skillsRow1, ...skillsRow1, ...skillsRow1].map((skill, index) => (
            <div
              key={`row1-${index}`}
              className="px-8 py-4 rounded-2xl glass border border-white/10 hover:border-primary/50 hover:bg-white/10 transition-colors cursor-default"
            >
              <span className="text-xl font-medium tracking-tight text-white/80">{skill}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Marquee Row 2 (Reverse) */}
      <div className="relative flex overflow-hidden w-full [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)]">
        <motion.div
          animate={{ x: [-1000, 0] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="flex whitespace-nowrap min-w-max items-center gap-6 pr-6"
        >
          {[...skillsRow2, ...skillsRow2, ...skillsRow2].map((skill, index) => (
            <div
              key={`row2-${index}`}
              className="px-8 py-4 rounded-2xl glass border border-white/10 hover:border-accent/50 hover:bg-white/10 transition-colors cursor-default"
            >
              <span className="text-xl font-medium tracking-tight text-white/80">{skill}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
