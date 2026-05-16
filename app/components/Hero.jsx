'use client';

import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section 
      id="home"
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden pt-32 pb-24 px-4"
      style={{ backgroundColor: 'transparent' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10 relative max-w-5xl mx-auto w-full"
      >
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12">
          {/* Profile Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.05 }}
            className="flex justify-center md:justify-start"
          >
            <div className="avatar-frame w-32 h-32 sm:w-40 sm:h-40">
              <div className="avatar-inner">
                <img
                  src="/profile.jpg"
                  alt="Dev Dalsania"
                  className="avatar-image"
                />
              </div>
            </div>
          </motion.div>

          <div className="w-full text-center md:text-left">
            {/* Hero Title */}
            <motion.h1
              initial={{ opacity: 0, scale: 0.8, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.1 }}
              className="pixel-big text-4xl sm:text-5xl md:text-6xl font-bold mb-6 tracking-wider leading-tight"
              style={{
                color: '#f3e691',
                textShadow: '4px 4px 0px rgba(0, 0, 0, 0.9), 0 0 30px rgba(243, 230, 145, 0.3)',
                letterSpacing: '0.1em',
                wordSpacing: '0.2em'
              }}
            >
              DEV<br />DALSANIA
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-lg sm:text-xl md:text-2xl font-bold mb-6 tracking-widest"
              style={{
                color: '#66c0f4',
                fontFamily: 'VT323, monospace',
                textShadow: '2px 2px 0px rgba(0, 0, 0, 0.8)',
              }}
            >
              Software Engineer • AI/ML • Montreal, QC
            </motion.p>

            {/* Description Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="steam-card p-6 border-t-4 border-t-[#66c0f4] border-x-0 border-b-0 max-w-2xl md:max-w-none mb-10 backdrop-blur-lg"
              style={{
                backgroundColor: 'rgba(23, 26, 33, 0.35)',
                backdropFilter: 'blur(16px)',
                boxShadow: '4px 4px 0px rgba(0, 0, 0, 0.3)',
              }}
            >
              <p className="text-base sm:text-lg text-[#c7d5e0] leading-relaxed font-mono">
                CS student at Concordia University building full stack applications, AI/ML systems, and production-grade infrastructure. Backend APIs, system design, and deployment end to end.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start flex-wrap"
            >
              <motion.a
                href="#projects"
                className="steam-card p-3 border-t-4 border-t-[#66c0f4] border-x-0 border-b-0 px-6 py-3 font-pixel text-sm tracking-widest backdrop-blur-lg cursor-pointer"
                style={{
                  backgroundColor: 'rgba(23, 26, 33, 0.35)',
                  color: '#f3e691',
                  textShadow: '1px 1px 0px rgba(0, 0, 0, 0.8)',
                  boxShadow: '4px 4px 0px rgba(0, 0, 0, 0.3)',
                }}
                whileHover={{
                  scale: 1.05,
                  boxShadow: '6px 6px 0px rgba(0, 0, 0, 0.4)',
                  backgroundColor: 'rgba(102, 192, 244, 0.2)',
                }}
                whileTap={{ scale: 0.95 }}
              >
                → PROJECTS
              </motion.a>
              <motion.a
                href="#contact"
                className="steam-card p-3 border-t-4 border-t-[#66c0f4] border-x-0 border-b-0 px-6 py-3 font-pixel text-sm tracking-widest backdrop-blur-lg cursor-pointer"
                style={{
                  backgroundColor: 'rgba(23, 26, 33, 0.35)',
                  color: '#f3e691',
                  textShadow: '1px 1px 0px rgba(0, 0, 0, 0.8)',
                  boxShadow: '4px 4px 0px rgba(0, 0, 0, 0.3)',
                }}
                whileHover={{
                  scale: 1.05,
                  boxShadow: '6px 6px 0px rgba(0, 0, 0, 0.4)',
                  backgroundColor: 'rgba(102, 192, 244, 0.2)',
                }}
                whileTap={{ scale: 0.95 }}
              >
                → CONTACT
              </motion.a>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
