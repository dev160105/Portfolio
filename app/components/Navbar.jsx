'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme } = useTheme();

  const navItems = [
    { label: '→ Home', href: '#home' },
    { label: '→ Projects', href: '#projects' },
    { label: '→ Tech Stack', href: '#techstack' },
    { label: '→ About', href: '#about' },
    { label: '→ Contact', href: '#contact' },
    { label: '📄 RESUME', href: '/Resume/Dev_Resume_2026_1.pdf', isExternal: true },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b-4 backdrop-blur-lg py-3" style={{
      backgroundColor: theme.navBg,
      borderBottomColor: theme.secondary,
      boxShadow: '0 4px 0px rgba(0, 0, 0, 0.2)',
    }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-2.5">
          {navItems.map((item, index) => (
            <motion.a
              key={index}
              href={item.href}
              target={item.isExternal ? '_blank' : undefined}
              rel={item.isExternal ? 'noopener noreferrer' : undefined}
              className="px-3 py-1.5 text-sm font-pixel border-t-2 border-x-0 border-b-0 transition-colors backdrop-blur-lg"
              style={{
                backgroundColor: theme.cardBg,
                borderTopColor: theme.secondary,
                color: item.isExternal ? theme.accent : '#c7d5e0',
                boxShadow: '2px 2px 0px rgba(0, 0, 0, 0.35)',
              }}
              whileHover={{
                backgroundColor: 'rgba(102, 192, 244, 0.2)',
                color: item.isExternal ? theme.accent : theme.secondary,
              }}
              whileTap={{ scale: 0.95 }}
            >
              {item.label}
            </motion.a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-1.5 border-t-2 border-x-0 border-b-0 backdrop-blur-lg"
          style={{
            backgroundColor: theme.cardBg,
            borderTopColor: theme.secondary,
            color: theme.primary,
          }}
          onClick={() => setIsOpen(!isOpen)}
        >
          <motion.div
            animate={{ rotate: isOpen ? 90 : 0 }}
            transition={{ duration: 0.3 }}
            className="text-base"
          >
            ☰
          </motion.div>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          className="md:hidden border-t-2 mt-2 pt-2 backdrop-blur-lg"
          style={{
            backgroundColor: theme.navBg,
            borderTopColor: theme.secondary,
          }}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          <div className="px-2 pb-2 space-y-1.5 flex flex-col items-center">
            {navItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                target={item.isExternal ? '_blank' : undefined}
                rel={item.isExternal ? 'noopener noreferrer' : undefined}
                className="text-center px-3 py-1.5 text-sm font-pixel border-t-2 border-x-0 border-b-0 transition-colors w-fit backdrop-blur-lg"
                style={{
                  backgroundColor: theme.cardBg,
                  borderTopColor: theme.secondary,
                  color: item.isExternal ? theme.accent : '#c7d5e0',
                  boxShadow: '2px 2px 0px rgba(0, 0, 0, 0.35)',
                }}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </nav>
  );
}
