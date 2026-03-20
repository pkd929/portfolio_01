'use client';

import { useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Stack', href: '#stack' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
];

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    
    if (latest > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  });

  return (
    <motion.header
      variants={{
        visible: { y: 0 },
        hidden: { y: '-100%' },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={`fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-6 pb-4 transition-all duration-300`}
    >
      <nav 
        className={`flex items-center justify-between px-6 py-3 rounded-full transition-all duration-500 w-full max-w-5xl ${
          isScrolled 
            ? 'glass border border-white/10 shadow-lg shadow-black/20' 
            : 'bg-transparent'
        }`}
      >
        <div className="flex items-center gap-2 font-bold text-xl tracking-tighter">
          <span className="text-white">JD</span>
          <span className="text-primary text-xl leading-none">.</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-white/70 hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a
            href="#contact"
            className="flex items-center gap-2 text-sm font-medium bg-white text-black px-5 py-2.5 rounded-full hover:scale-105 transition-transform duration-300"
          >
            Let's Talk
            <ExternalLink size={16} />
          </a>
        </div>
      </nav>
    </motion.header>
  );
}
