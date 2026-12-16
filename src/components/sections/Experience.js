import React from 'react';
import { motion } from 'framer-motion';
import {
  FaBriefcase,
  FaBrain,
  FaLaptopCode,
  FaCalendarAlt,
  FaCheckCircle,
  FaRocket,
  FaDownload,
  FaArrowRight,
  FaBolt,
  FaCogs,
  FaChartLine,
} from 'react-icons/fa';
import experienceData from '../../data/experience.json';
import { useTheme } from '../../context/ThemeContext';
import { fadeUp, scaleIn, viewportOnce } from '../../utils/animations';
import { handleResumeDownload, RESUME_URL, RESUME_FILENAME } from '../../utils/downloadResume';
import SectionMotionObjects from '../layout/SectionMotionObjects';

const ICONS = {
  1: FaBriefcase,
  2: FaBrain,
  3: FaLaptopCode,
};

function Experience() {
  const { theme } = useTheme();

  // Main Experience Detail Card
  const renderCard = (item, stepNum) => {
    const StepIcon = ICONS[item.id] || FaBriefcase;

    return (
      <motion.div
        variants={scaleIn}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="w-full h-full flex flex-col justify-between bg-background/95 border border-primary/25 hover:border-primary/55 rounded-2xl p-6 sm:p-8 shadow-md hover:-translate-y-1 transition-all duration-200 relative group"
      >
        <div>
          {/* Card Header: Step & Period */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-2.5">
              <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-accent text-white font-mono font-bold text-sm flex items-center justify-center shadow-sm">
                0{stepNum}
              </span>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-primary/15 text-primary tracking-wide uppercase flex items-center gap-2 border border-primary/25">
                <span className="inline-flex rounded-full h-2 w-2 bg-primary" />
                {item.type}
              </span>
            </div>

            <span className="inline-flex items-center text-xs font-semibold text-text-muted gap-1.5 bg-surface px-3 py-1 rounded-full border border-primary/15">
              <FaCalendarAlt className="text-primary text-xs" /> {item.period}
            </span>
          </div>

          {/* Role & Company Header */}
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-surface border border-primary/30 text-primary flex items-center justify-center flex-shrink-0 mt-1">
              <StepIcon className="text-xl" />
            </div>

            <div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-text group-hover:text-primary transition-colors leading-tight">
                {item.role}
              </h3>
              <h4 className="text-sm sm:text-base font-semibold text-primary mt-1">
                {item.company}
              </h4>
            </div>
          </div>

          {/* Summary Description */}
          <p className="text-xs sm:text-sm text-text-muted mb-4 italic leading-relaxed">
            {item.summary}
          </p>

          {/* Bullet Points */}
          <ul className="space-y-2.5 mb-5">
            {item.highlights.map((bullet, bIdx) => (
              <li
                key={bIdx}
                className="flex items-start text-xs sm:text-sm text-text-muted leading-relaxed gap-2.5"
              >
                <FaCheckCircle className="text-primary text-sm mt-0.5 flex-shrink-0" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 pt-4 border-t border-surface">
          {item.tech.map((t) => (
            <span
              key={t}
              className="text-xs font-medium px-3 py-1 rounded-md bg-surface text-text-muted border border-primary/15 hover:border-primary/40 hover:text-primary transition-colors cursor-default"
            >
              {t}
            </span>
          ))}
        </div>
      </motion.div>
    );
  };

  return (
    <section
      id="experience"
      className="relative overflow-hidden py-20 md:py-28 bg-surface/30"
    >
      <SectionMotionObjects variant="experience" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-16 max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-14 sm:mb-20">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-md bg-primary/10 border border-primary/25 text-primary text-xs font-mono font-bold uppercase tracking-wider mb-4"
          >
            <span className="w-2 h-2 rounded-full bg-primary" />
            Career Progression
          </motion.div>

          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className={`text-3xl sm:text-5xl font-display font-bold text-text mb-4 ${
              theme === 'neon' ? 'text-glow' : ''
            }`}
          >
            Work Experience
          </motion.h2>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="text-center text-sm sm:text-base text-text-muted max-w-2xl mx-auto"
          >
            Track my engineering progression along an uninterrupted cyber serpentine timeline—from foundational systems to production machine learning and full-stack software development.
          </motion.p>
        </div>

        {/* ========================================================================= */}
        {/* DESKTOP SERPENTINE SNAKE TIMELINE (md and up) */}
        {/* ========================================================================= */}
        <div className="hidden md:block relative">
          {/* Global SVG Filter & Gradient Definitions */}
          <svg className="absolute w-0 h-0 pointer-events-none">
            <defs>
              <linearGradient id="snakeGradL2R" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="hsl(var(--color-primary))" stopOpacity="1" />
                <stop offset="50%" stopColor="hsl(var(--color-primary-accent))" stopOpacity="1" />
                <stop offset="100%" stopColor="hsl(var(--color-primary))" stopOpacity="1" />
              </linearGradient>
              <linearGradient id="snakeGradR2L" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="hsl(var(--color-primary))" stopOpacity="1" />
                <stop offset="50%" stopColor="hsl(var(--color-primary-accent))" stopOpacity="1" />
                <stop offset="100%" stopColor="hsl(var(--color-primary))" stopOpacity="1" />
              </linearGradient>
              <linearGradient id="laserBeamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="transparent" />
                <stop offset="50%" stopColor="white" />
                <stop offset="100%" stopColor="hsl(var(--color-primary-accent))" />
              </linearGradient>
            </defs>
          </svg>

          {/* ==================== 1. SERPENT GENESIS / START BEACON ==================== */}
          <div className="grid grid-cols-2 gap-8 mb-2">
            <div className="flex flex-col items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={viewportOnce}
                className="flex items-center gap-2.5 px-5 py-2 rounded-full bg-surface/90 border border-primary/40 shadow-glow text-primary text-xs font-mono font-bold uppercase tracking-wider mb-2"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-primary animate-ping" />
                <span>Serpent Origin • Present Day</span>
              </motion.div>
              {/* Vertical Laser Pipe entering Card 1 */}
              <div className="w-1.5 h-8 bg-gradient-to-b from-primary via-primary-accent to-primary shadow-glow rounded-full" />
            </div>
            <div />
          </div>

          {/* ==================== ROW 1: MILESTONE 01 ==================== */}
          <div className="grid grid-cols-2 gap-8 items-stretch relative">
            {/* Col 1: Experience Detail Card (Zetacoding) */}
            <div className="relative">
              {renderCard(experienceData[0], 1)}
            </div>

            {/* Col 2: High-Tech Holographic Telemetry Pod (NOT duplicate!) */}
            <motion.div
              variants={scaleIn}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="w-full h-full flex flex-col justify-between bg-surface/65 border border-primary/20 hover:border-primary/45 rounded-2xl p-6 sm:p-8 shadow-md transition-colors duration-200 relative group"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-6 pb-4 border-b border-surface">
                  <div className="flex items-center gap-2">
                    <span className="p-2 rounded-xl bg-primary/10 text-primary border border-primary/20">
                      <FaBolt className="text-sm" />
                    </span>
                    <span className="text-xs font-mono font-bold text-primary uppercase tracking-wider">
                      Live Production Radar
                    </span>
                  </div>
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    ACTIVE ROLE
                  </span>
                </div>

                <h4 className="text-lg font-display font-bold text-text mb-2 group-hover:text-primary transition-colors">
                  Enterprise Scalability & ML Integration
                </h4>
                <p className="text-xs sm:text-sm text-text-muted leading-relaxed mb-6">
                  Spearheading robust frontend UI architectures and backend microservices at Zetacoding, fusing machine learning inference engines into reactive web experiences.
                </p>

                {/* Core Architecture Metrics */}
                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="bg-background/80 rounded-2xl p-3 text-center border border-surface shadow-sm">
                    <div className="text-[10px] text-text-muted uppercase tracking-wider mb-1">Architecture</div>
                    <div className="text-xs sm:text-sm font-bold text-text">Full-Stack</div>
                  </div>
                  <div className="bg-background/80 rounded-2xl p-3 text-center border border-surface shadow-sm">
                    <div className="text-[10px] text-text-muted uppercase tracking-wider mb-1">Microservices</div>
                    <div className="text-xs sm:text-sm font-bold text-primary">REST APIs</div>
                  </div>
                  <div className="bg-background/80 rounded-2xl p-3 text-center border border-surface shadow-sm">
                    <div className="text-[10px] text-text-muted uppercase tracking-wider mb-1">Core AI</div>
                    <div className="text-xs sm:text-sm font-bold text-text">ML Inference</div>
                  </div>
                </div>
              </div>

              {/* Status Indicator Chip */}
              <div className="flex items-center justify-between pt-4 border-t border-surface text-xs text-text-muted">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  Zetacoding Innovative Solutions
                </span>
                <span className="font-mono text-primary font-bold">Jul 2026 – Present</span>
              </div>
            </motion.div>
          </div>

          {/* ==================== SERPENTINE SNAKE CONNECTOR 1 (Col 1 -> Loops Right -> Col 2) ==================== */}
          <div className="relative w-full h-28 pointer-events-none -my-1 z-20">
            <svg
              viewBox="0 0 1000 140"
              preserveAspectRatio="none"
              className="w-full h-full overflow-visible"
            >
              <path
                d="M 250,0 C 250,70 600,20 840,40 C 930,50 930,90 840,105 C 780,115 750,105 750,140"
                fill="none"
                stroke="hsl(var(--color-primary))"
                strokeWidth="12"
                strokeOpacity="0.16"
                strokeLinecap="round"
              />
              <path
                d="M 250,0 C 250,70 600,20 840,40 C 930,50 930,90 840,105 C 780,115 750,105 750,140"
                fill="none"
                stroke="url(#snakeGradL2R)"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M 250,0 C 250,70 600,20 840,40 C 930,50 930,90 840,105 C 780,115 750,105 750,140"
                fill="none"
                stroke="rgba(255,255,255,0.45)"
                strokeWidth="1.8"
                strokeDasharray="6 10"
                strokeLinecap="round"
              />
              <circle cx="890" cy="72" r="5" fill="hsl(var(--color-primary-accent))" />
            </svg>

            <div className="absolute right-4 top-1/2 -translate-y-1/2 bg-surface px-3 py-1 rounded-md border border-primary/30 text-[11px] font-mono font-bold text-primary flex items-center gap-1.5">
              <span>Next Milestone</span>
              <FaArrowRight className="text-[10px]" />
            </div>
          </div>

          {/* ==================== ROW 2: MILESTONE 02 ==================== */}
          <div className="grid grid-cols-2 gap-8 items-stretch relative">
            {/* Col 1: High-Tech Holographic Telemetry Pod (Contriver ML Insights) */}
            <motion.div
              variants={scaleIn}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="w-full h-full flex flex-col justify-between bg-surface/65 border border-primary/20 hover:border-primary/45 rounded-2xl p-6 sm:p-8 shadow-md transition-colors duration-200 relative group"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-6 pb-4 border-b border-surface">
                  <div className="flex items-center gap-2">
                    <span className="p-2 rounded-xl bg-primary/10 text-primary border border-primary/20">
                      <FaChartLine className="text-sm" />
                    </span>
                    <span className="text-xs font-mono font-bold text-primary uppercase tracking-wider">
                      Predictive Intelligence & AI
                    </span>
                  </div>
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-primary/15 text-primary border border-primary/30">
                    INTERNSHIP
                  </span>
                </div>

                <h4 className="text-lg font-display font-bold text-text mb-2 group-hover:text-primary transition-colors">
                  Machine Learning & Generative AI Lab
                </h4>
                <p className="text-xs sm:text-sm text-text-muted leading-relaxed mb-6">
                  Engineered and evaluated 3 custom predictive ML models using Python and Scikit-learn, executing rigorous feature selection on complex 10,000+ entry datasets.
                </p>

                {/* Core Architecture Metrics */}
                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="bg-background/80 rounded-2xl p-3 text-center border border-surface shadow-sm">
                    <div className="text-[10px] text-text-muted uppercase tracking-wider mb-1">Records</div>
                    <div className="text-xs sm:text-sm font-bold text-primary">10,000+</div>
                  </div>
                  <div className="bg-background/80 rounded-2xl p-3 text-center border border-surface shadow-sm">
                    <div className="text-[10px] text-text-muted uppercase tracking-wider mb-1">Models</div>
                    <div className="text-xs sm:text-sm font-bold text-text">3 Built</div>
                  </div>
                  <div className="bg-background/80 rounded-2xl p-3 text-center border border-surface shadow-sm">
                    <div className="text-[10px] text-text-muted uppercase tracking-wider mb-1">Pipelines</div>
                    <div className="text-xs sm:text-sm font-bold text-text">REST APIs</div>
                  </div>
                </div>
              </div>

              {/* Status Indicator Chip */}
              <div className="flex items-center justify-between pt-4 border-t border-surface text-xs text-text-muted">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  Contriver Deep Tech
                </span>
                <span className="font-mono text-primary font-bold">Feb 2026 – May 2026</span>
              </div>
            </motion.div>

            {/* Col 2: Experience Detail Card (Contriver) */}
            <div className="relative">
              {renderCard(experienceData[1], 2)}
            </div>
          </div>

          {/* ==================== SERPENTINE SNAKE CONNECTOR 2 (Col 2 -> Loops Left -> Col 1) ==================== */}
          <div className="relative w-full h-28 pointer-events-none -my-1 z-20">
            <svg
              viewBox="0 0 1000 140"
              preserveAspectRatio="none"
              className="w-full h-full overflow-visible"
            >
              <path
                d="M 750,0 C 750,70 400,20 160,40 C 70,50 70,90 160,105 C 220,115 250,105 250,140"
                fill="none"
                stroke="hsl(var(--color-primary))"
                strokeWidth="12"
                strokeOpacity="0.16"
                strokeLinecap="round"
              />
              <path
                d="M 750,0 C 750,70 400,20 160,40 C 70,50 70,90 160,105 C 220,115 250,105 250,140"
                fill="none"
                stroke="url(#snakeGradR2L)"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M 750,0 C 750,70 400,20 160,40 C 70,50 70,90 160,105 C 220,115 250,105 250,140"
                fill="none"
                stroke="rgba(255,255,255,0.45)"
                strokeWidth="1.8"
                strokeDasharray="6 10"
                strokeLinecap="round"
              />
              <circle cx="110" cy="72" r="5" fill="hsl(var(--color-primary-accent))" />
            </svg>

            <div className="absolute left-4 top-1/2 -translate-y-1/2 bg-surface px-3 py-1 rounded-md border border-primary/30 text-[11px] font-mono font-bold text-primary flex items-center gap-1.5">
              <span>Foundation Node</span>
              <FaArrowRight className="text-[10px]" />
            </div>
          </div>

          {/* ==================== ROW 3: MILESTONE 03 ==================== */}
          <div className="grid grid-cols-2 gap-8 items-stretch relative">
            {/* Col 1: Experience Detail Card (TSIAR) */}
            <div className="relative">
              {renderCard(experienceData[2], 3)}
            </div>

            {/* Col 2: High-Tech Holographic Telemetry Pod (TSIAR Systems) */}
            <motion.div
              variants={scaleIn}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="w-full h-full flex flex-col justify-between bg-surface/65 border border-primary/20 hover:border-primary/45 rounded-2xl p-6 sm:p-8 shadow-md transition-colors duration-200 relative group"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-6 pb-4 border-b border-surface">
                  <div className="flex items-center gap-2">
                    <span className="p-2 rounded-xl bg-primary/10 text-primary border border-primary/20">
                      <FaCogs className="text-sm" />
                    </span>
                    <span className="text-xs font-mono font-bold text-primary uppercase tracking-wider">
                      Automation & Systems Engineering
                    </span>
                  </div>
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-primary/15 text-primary border border-primary/30">
                    INTERNSHIP
                  </span>
                </div>

                <h4 className="text-lg font-display font-bold text-text mb-2 group-hover:text-primary transition-colors">
                  Operations Automation & Backend Architecture
                </h4>
                <p className="text-xs sm:text-sm text-text-muted leading-relaxed mb-6">
                  Developed custom workflow automation tools that slashed manual overhead by 30%, while supporting backend database optimization across 2 production web portals.
                </p>

                {/* Core Architecture Metrics */}
                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="bg-background/80 rounded-2xl p-3 text-center border border-surface shadow-sm">
                    <div className="text-[10px] text-text-muted uppercase tracking-wider mb-1">Automation</div>
                    <div className="text-xs sm:text-sm font-bold text-emerald-400">+30% Gain</div>
                  </div>
                  <div className="bg-background/80 rounded-2xl p-3 text-center border border-surface shadow-sm">
                    <div className="text-[10px] text-text-muted uppercase tracking-wider mb-1">Web Apps</div>
                    <div className="text-xs sm:text-sm font-bold text-text">2 Managed</div>
                  </div>
                  <div className="bg-background/80 rounded-2xl p-3 text-center border border-surface shadow-sm">
                    <div className="text-[10px] text-text-muted uppercase tracking-wider mb-1">Backend</div>
                    <div className="text-xs sm:text-sm font-bold text-primary">DB & APIs</div>
                  </div>
                </div>
              </div>

              {/* Status Indicator Chip */}
              <div className="flex items-center justify-between pt-4 border-t border-surface text-xs text-text-muted">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  TSIAR Sports Team and Club
                </span>
                <span className="font-mono text-primary font-bold">Jun 2025 – Dec 2025</span>
              </div>
            </motion.div>
          </div>

          {/* ==================== SERPENTINE CONNECTOR 3 (Col 1 -> Curves into Center Terminal) ==================== */}
          <div className="relative w-full h-24 pointer-events-none -my-1 z-20">
            <svg
              viewBox="0 0 1000 120"
              preserveAspectRatio="none"
              className="w-full h-full overflow-visible"
            >
              <path
                d="M 250,0 C 250,80 500,40 500,120"
                fill="none"
                stroke="hsl(var(--color-primary))"
                strokeWidth="10"
                strokeOpacity="0.16"
                strokeLinecap="round"
              />
              <path
                d="M 250,0 C 250,80 500,40 500,120"
                fill="none"
                stroke="url(#snakeGradL2R)"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M 250,0 C 250,80 500,40 500,120"
                fill="none"
                stroke="rgba(255,255,255,0.45)"
                strokeWidth="1.8"
                strokeDasharray="6 10"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* ==================== TERMINAL: ROCKET LAUNCHPAD ==================== */}
          <div className="flex flex-col items-center justify-center mt-4 text-center relative z-30">
            <div className="relative group">
              <div className="w-16 h-16 rounded-2xl bg-surface border-2 border-primary shadow-sm flex items-center justify-center text-primary group-hover:-translate-y-1 transition-transform duration-200">
                <FaRocket className="text-2xl" />
              </div>
            </div>

            <div className="flex items-center gap-2.5 text-xs font-mono font-bold text-primary uppercase tracking-wider bg-surface px-5 py-2 rounded-md border border-primary/30 mt-5">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span>Ready For Next High-Impact Software &amp; AI Roles</span>
            </div>

            {/* Quick Action Button for Resume */}
            <div className="mt-5 flex items-center gap-4">
              <motion.a
                href={RESUME_URL}
                download={RESUME_FILENAME}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleResumeDownload}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-primary text-white text-xs font-bold shadow-glow-lg hover:bg-primary-accent transition-all cursor-pointer"
              >
                <FaDownload className="text-xs" /> Download Full Resume
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-surface text-text hover:text-primary text-xs font-bold border border-primary/20 hover:border-primary/50 transition-all shadow-sm"
              >
                Let's Connect <FaArrowRight className="text-xs" />
              </motion.a>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* MOBILE SERPENTINE TIMELINE (< md) */}
        {/* ========================================================================= */}
        <div className="md:hidden relative">
          {/* Animated Vertical Snake Spine */}
          <div className="absolute left-4 top-2 bottom-12 w-1.5 bg-gradient-to-b from-primary via-primary-accent to-primary rounded-full shadow-glow" />

          <div className="space-y-10 pl-10">
            {experienceData.map((item, index) => {
              const StepIcon = ICONS[item.id] || FaBriefcase;

              return (
                <div key={item.id} className="relative">
                  {/* Glowing Node on Spine */}
                  <div className="absolute -left-10 top-2 w-8 h-8 rounded-full bg-surface border-2 border-primary shadow-glow flex items-center justify-center text-primary z-10">
                    <StepIcon className="text-xs" />
                  </div>

                  {renderCard(item, index + 1)}
                </div>
              );
            })}

            {/* Mobile Terminal Rocket */}
            <div className="flex items-center gap-3 pt-3">
              <div className="w-10 h-10 rounded-2xl bg-surface border-2 border-primary flex items-center justify-center text-primary shadow-glow flex-shrink-0">
                <FaRocket className="text-sm animate-pulse" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-mono font-bold text-primary uppercase">
                  Ready For Next Roles
                </span>
                <span className="text-[11px] text-text-muted">
                  Full Stack & Machine Learning Engineer
                </span>
              </div>
            </div>

            {/* Mobile Resume Action */}
            <div className="pt-2">
              <a
                href={RESUME_URL}
                download={RESUME_FILENAME}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleResumeDownload}
                className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-2xl bg-primary text-white text-xs font-bold shadow-glow cursor-pointer"
              >
                <FaDownload className="text-xs" /> Download Resume (PDF)
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
