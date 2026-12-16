import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaDownload, FaArrowRight } from 'react-icons/fa';
import projects from '../../data/projects.json';
import { useTheme } from '../../context/ThemeContext';
import { fadeUp, staggerContainer } from '../../utils/animations';
import { handleResumeDownload, RESUME_URL, RESUME_FILENAME } from '../../utils/downloadResume';

function Home() {
  const { theme } = useTheme();
  const [imgLoading, setImgLoading] = useState(true);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-background via-background/90 to-surface/50 py-14 md:py-24"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative container mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12"
      >
        {/* Left Copy Column (7 cols) */}
        <motion.div variants={fadeUp} className="lg:col-span-7 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 rounded-md border border-primary/25 bg-primary/10 px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-primary mb-5">
            <span className="h-2 w-2 rounded-full bg-primary" />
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
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 bg-primary text-white font-semibold py-3 px-6 rounded-md shadow-sm hover:bg-primary-accent hover:-translate-y-0.5 transition-all duration-150 text-sm tracking-wide"
            >
              <span>View My Work</span>
              <FaArrowRight className="text-xs" />
            </a>

            <a
              href={RESUME_URL}
              download={RESUME_FILENAME}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleResumeDownload}
              className="inline-flex items-center justify-center gap-2 border border-primary/40 bg-surface/60 text-text hover:border-primary hover:text-primary hover:-translate-y-0.5 font-semibold py-3 px-6 rounded-md transition-all duration-150 text-sm tracking-wide cursor-pointer"
            >
              <FaDownload className="text-xs text-primary" />
              <span>Download Resume</span>
            </a>

            <a
              href="https://github.com/rajesh580"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-text/15 bg-surface/40 text-text font-semibold py-3 px-5 rounded-md hover:border-primary/40 hover:text-primary hover:-translate-y-0.5 transition-all duration-150 text-sm"
            >
              <FaGithub />
              <span>GitHub</span>
            </a>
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

        {/* Right Portrait Image Column (5 cols) */}
        <motion.div variants={fadeUp} className="lg:col-span-5 flex justify-center">
          <div className="relative group">
            <div
              aria-hidden="true"
              className="absolute -inset-2 rounded-full border border-primary/25 transition-transform duration-300 group-hover:scale-[1.02]"
            />

            {imgLoading && (
              <div className="rounded-full bg-surface w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 mx-auto border-4 border-background shimmer" />
            )}

            <img
              src={`${process.env.PUBLIC_URL}/images/profile.jpg`}
              alt="Rajesh Rajoli"
              loading="eager"
              decoding="async"
              onLoad={() => setImgLoading(false)}
              onError={() => setImgLoading(false)}
              className={`relative rounded-full shadow-glow-lg w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 object-cover object-top mx-auto border-4 border-background transition-transform duration-300 group-hover:scale-[1.015] ${
                imgLoading ? 'hidden' : 'block'
              }`}
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Home;
