'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase } from 'lucide-react';

const experiences = [
  {
    id: 1,
    role: 'Senior Fullstack Developer',
    company: 'Tech Innovators Inc.',
    period: '2022 - Present',
    description: 'Lead developer for the core SaaS platform. Architected the migration to Next.js App Router, resulting in a 40% performance boost. Guided a team of 4 junior developers.',
    technologies: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'AWS'],
  },
  {
    id: 2,
    role: 'Frontend Engineer',
    company: 'Creative Digital Agency',
    period: '2020 - 2022',
    description: 'Built award-winning marketing sites and e-commerce platforms. Specialized in rich interactive experiences using WebGL, Three.js, and GSAP.',
    technologies: ['Vue', 'React', 'Three.js', 'GSAP', 'Figma'],
  },
  {
    id: 3,
    role: 'Web Developer',
    company: 'StartUp Hub',
    period: '2018 - 2020',
    description: 'Developed and maintained various client websites. Implemented responsive designs and optimized legacy codebases for better SEO and accessibility.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'WordPress'],
  },
];

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const matchMedia = gsap.matchMedia();

    matchMedia.add("(min-width: 768px)", () => {
      // Timeline Line animation
      gsap.fromTo(
        '.timeline-line',
        { height: 0 },
        {
          height: '100%',
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top center',
            end: 'bottom center',
            scrub: true,
          },
        }
      );

      // Timeline Items animation
      const items = gsap.utils.toArray('.timeline-item');
      items.forEach((item: any, i) => {
        gsap.fromTo(
          item,
          { opacity: 0, x: i % 2 === 0 ? -50 : 50 },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            scrollTrigger: {
              trigger: item,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    });

    return () => matchMedia.revert();
  }, []);

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-background">
      <div className="container max-w-4xl mx-auto px-6" ref={containerRef}>
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">My Journey</h2>
          <p className="text-white/50 text-lg">Where I've worked and what I've done.</p>
        </div>

        <div className="relative">
          {/* Main vertical line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2 hidden md:block" />
          <div className="timeline-line absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-primary -translate-x-1/2 hidden md:block origin-top" />

          <div className="space-y-12 md:space-y-24">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;

              return (
                <div key={exp.id} className="timeline-item relative flex flex-col md:flex-row items-start md:items-center justify-between w-full">
                  
                  {/* Left content (for even indices on desktop) */}
                  <div className={`md:w-5/12 ${isEven ? 'md:text-right md:pr-8' : 'md:order-3 md:pl-8'} pl-12 md:pl-0 w-full`}>
                    <div className="glass p-6 md:p-8 rounded-3xl border border-white/10 hover:border-primary/50 transition-colors relative z-10 bg-background/50 backdrop-blur-xl">
                      <span className="text-primary font-mono text-sm mb-2 block">{exp.period}</span>
                      <h3 className="text-xl md:text-2xl font-bold mb-1">{exp.role}</h3>
                      <h4 className="text-white/60 text-sm md:text-base font-medium mb-4">{exp.company}</h4>
                      <p className="text-white/70 text-sm leading-relaxed mb-6">
                        {exp.description}
                      </p>
                      
                      <div className={`flex flex-wrap gap-2 ${isEven ? 'md:justify-end' : ''}`}>
                        {exp.technologies.map(tech => (
                          <span key={tech} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-white/60">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Center Dot */}
                  <div className="absolute left-0 top-6 md:top-1/2 md:left-1/2 md:-translate-y-1/2 md:-translate-x-1/2 w-8 h-8 rounded-full bg-background border-2 border-primary z-20 flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                    <Briefcase size={14} className="text-primary" />
                  </div>

                  {/* Empty space for flex alignment on mobile it's hidden */}
                  <div className="hidden md:block md:w-5/12" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
