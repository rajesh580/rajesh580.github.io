import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { FaGithub, FaDownload, FaArrowRight } from 'react-icons/fa';
import projects from '../../data/projects.json';
import { useTheme } from '../../context/ThemeContext';
import { fadeUp, staggerContainer } from '../../utils/animations';
import { handleResumeDownload, RESUME_URL, RESUME_FILENAME } from '../../utils/downloadResume';
import FaceModel3D from '../ui/FaceModel3D';

function Home() {
  const { theme } = useTheme();
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const codeTrailX = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [-30, 80]);
  const codeTrailY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, 110]);
  const codeTrailRotate = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [-6, -6] : [-6, 12]);
  const circuitX = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [60, -90]);
  const circuitY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [-15, 95]);
  const circuitPath = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [1, 1] : [0.35, 1]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-background via-background/85 to-surface/50 py-14 md:py-24"
    >
      <motion.div
        aria-hidden="true"
        style={{ x: codeTrailX, y: codeTrailY, rotate: codeTrailRotate }}
        className="pointer-events-none absolute left-4 top-16 hidden rounded-md border border-primary/20 bg-surface/40 px-4 py-2.5 font-mono text-xs text-primary backdrop-blur-md xl:block"
      >
        <span>const build = &quot;ideas&quot;;</span>
      </motion.div>

      <motion.div
        aria-hidden="true"
        style={{ x: circuitX, y: circuitY }}
        className="pointer-events-none absolute -right-20 top-24 h-40 w-56 opacity-30 sm:right-0 sm:h-56 sm:w-72 sm:opacity-55"
      >
        <svg viewBox="0 0 320 250" className="h-full w-full">
          <motion.path
            d="M24 42 H118 L152 84 H270 M78 158 H148 L186 118 H298 M40 214 H116 L152 186 H245"
            fill="none"
            stroke="hsl(var(--color-primary) / 0.5)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={circuitPath}
          />
          <motion.path
            d="M118 42 V20 M186 118 V92 M245 186 V218"
            fill="none"
            stroke="hsl(var(--color-primary-accent) / 0.45)"
            strokeWidth="2.5"
            strokeLinecap="round"
            pathLength={circuitPath}
          />
        </svg>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative container mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12"
      >
        {/* Left Copy Column (7 cols) */}
        <motion.div variants={fadeUp} className="lg:col-span-7 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 rounded-md border border-primary/25 bg-primary/10 px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-primary mb-5">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            Full Stack Developer &amp; ML Engineer
          </div>

          <h1
            className={`text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight leading-[1.06] text-text mb-4 ${
              theme === 'neon' ? 'text-glow' : ''
            }`}
          >
            Rajesh Rajoli
          </h1>

          <p className="text-lg sm:text-xl font-display font-semibold text-primary mb-4">
            Engineering scalable web systems &amp; applied AI products.
          </p>

          <p className="text-base sm:text-lg text-text-muted leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
            I design and ship full-stack applications with React, Node.js, and Python—combining clean backend architectures with production machine learning pipelines. Welcome to my personal portfolio.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3 flex-wrap">
            <motion.a
              href="#projects"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 bg-primary text-white font-semibold py-3 px-6 rounded-md shadow-sm hover:bg-primary-accent transition duration-200 text-sm tracking-wide"
            >
              <span>View My Work</span>
              <FaArrowRight className="text-xs" />
            </motion.a>

            <motion.a
              href={RESUME_URL}
              download={RESUME_FILENAME}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleResumeDownload}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 border border-primary/40 bg-surface/60 text-text hover:border-primary hover:text-primary font-semibold py-3 px-6 rounded-md transition duration-200 text-sm tracking-wide cursor-pointer"
            >
              <FaDownload className="text-xs text-primary" />
              <span>Download Resume</span>
            </motion.a>

            <motion.a
              href="https://github.com/rajesh580"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 border border-text/15 bg-surface/40 text-text font-semibold py-3 px-5 rounded-md hover:border-primary/40 hover:text-primary transition duration-200 text-sm"
            >
              <FaGithub />
              <span>GitHub</span>
            </motion.a>
          </div>

          {/* Metrics Row */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 mt-8 max-w-xl mx-auto lg:mx-0">
            <div className="bg-surface/75 border border-primary/20 p-3.5 sm:p-4 rounded-lg text-left">
              <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-primary font-semibold mb-1">
                Experience
              </div>
              <div className="text-xl sm:text-2xl font-display font-bold tabular-nums text-text">
                2+ yrs
              </div>
            </div>
            <div className="bg-surface/75 border border-primary/20 p-3.5 sm:p-4 rounded-lg text-left">
              <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-primary font-semibold mb-1">
                Projects
              </div>
              <div className="text-xl sm:text-2xl font-display font-bold tabular-nums text-text">
                {projects.length}
              </div>
            </div>
            <div className="bg-surface/75 border border-primary/20 p-3.5 sm:p-4 rounded-lg text-left">
              <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-primary font-semibold mb-1">
                Focus
              </div>
              <div className="text-sm sm:text-base font-display font-bold text-text leading-tight pt-1">
                Web &amp; AI
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right 3D Face Model Column (5 cols) */}
        <motion.div variants={fadeUp} className="lg:col-span-5 flex justify-center">
          <FaceModel3D shouldReduceMotion={shouldReduceMotion} className="w-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Home;
