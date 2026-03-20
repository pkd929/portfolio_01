'use client';

import { Github, Linkedin, Twitter, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: <Github size={20} />, href: 'https://github.com', label: 'GitHub' },
    { icon: <Linkedin size={20} />, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: <Twitter size={20} />, href: 'https://twitter.com', label: 'Twitter' },
    { icon: <Mail size={20} />, href: 'mailto:contact@example.com', label: 'Email' },
  ];

  return (
    <footer className="relative z-10 py-12 border-t border-white/5 bg-background">
      <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="flex flex-col items-center md:items-start">
          <span className="text-xl font-bold tracking-tighter">
            JD<span className="text-primary">.</span>
          </span>
          <p className="text-white/50 text-sm mt-2">
            Building digital experiences that matter.
          </p>
        </div>

        <div className="flex items-center gap-4">
          {socialLinks.map((social, idx) => (
            <motion.a
              key={idx}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              aria-label={social.label}
              whileHover={{ y: -3, scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="h-10 w-10 rounded-full glass border border-white/10 flex items-center justify-center text-white/70 hover:text-white transition-colors"
            >
              {social.icon}
            </motion.a>
          ))}
        </div>

        <div className="text-white/40 text-sm flex items-center">
          &copy; {currentYear} John Doe. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
