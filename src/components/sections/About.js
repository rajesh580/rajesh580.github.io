import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaGraduationCap, FaLightbulb, FaDownload, FaBriefcase, FaArrowRight } from 'react-icons/fa';
import { useTheme } from '../../context/ThemeContext';
import { fadeUp, scaleIn, staggerContainer, viewportOnce } from '../../utils/animations';
import { handleResumeDownload, RESUME_URL, RESUME_FILENAME } from '../../utils/downloadResume';
import SectionMotionObjects from '../layout/SectionMotionObjects';

function About() {
  const { theme } = useTheme(); // Get current theme

  return (
    // Use theme-aware colors: bg-surface
    <section id="about" className="relative overflow-hidden bg-surface/45 py-16 md:py-28">
      <SectionMotionObjects variant="about" />
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-20">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="max-w-6xl mx-auto"
        >
          <motion.p variants={fadeUp} className="text-center font-mono text-xs font-semibold uppercase tracking-[0.28em] text-primary mb-3">
            Background
          </motion.p>
          <motion.h2 variants={fadeUp} className={`text-3xl sm:text-4xl font-display font-bold tracking-tight text-center text-text mb-8 sm:mb-12 ${theme === 'neon' ? 'text-glow' : ''}`}>
            About Me
          </motion.h2>
          <motion.div variants={fadeUp} className="max-w-3xl mx-auto text-center">
            <p className="text-base sm:text-lg text-text-muted leading-relaxed mb-4 sm:mb-6">
              Hi, I&apos;m <strong className="text-primary font-semibold">Rajesh Rajoli</strong>, a
              software engineer specializing in full-stack web development, REST APIs,
              machine learning, and AI-powered applications. I build scalable, data-driven
              solutions that solve real-world problems.
            </p>
            <p className="text-base sm:text-lg text-text-muted leading-relaxed mb-6 sm:mb-8">
              With experience spanning production web platforms, predictive machine learning models,
              and responsive modern interfaces, I focus on delivering clean code, reliable backend architectures,
              and engaging user experiences.
            </p>

            <motion.div variants={fadeUp} className="mb-8 flex justify-center">
              <motion.a
                href={RESUME_URL}
                download={RESUME_FILENAME}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleResumeDownload}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 bg-primary text-white text-sm font-semibold py-2.5 px-6 rounded-md shadow-sm hover:bg-primary-accent transition duration-200 cursor-pointer"
              >
                <FaDownload className="text-xs" /> Download Resume
              </motion.a>
            </motion.div>

            {/* Current Position Highlight Card */}
            <motion.div
              variants={scaleIn}
              className="rounded-xl bg-background/95 p-5 md:p-6 border border-primary/25 shadow-sm mb-6 text-left"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                  <FaBriefcase className="text-xs" />
                  <span>Current Position</span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-400 border border-emerald-500/30">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Jul 2026 – Present
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-display font-bold text-text">
                Full Stack Developer — <span className="text-primary">Zetacoding Innovative Solutions</span>
              </h3>
              <p className="text-sm text-text-muted mt-1.5 leading-relaxed">
                Developing and deploying production full-stack web applications with React.js, Node.js, Python, and Flask, and integrating machine learning solutions with REST APIs.
              </p>
              <a
                href="#experience"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
              >
                <span>View full experience timeline</span>
                <FaArrowRight className="text-[10px]" />
              </a>
            </motion.div>

            <motion.div
              variants={scaleIn}
              whileHover={{ y: -2 }}
              className="rounded-xl bg-background/95 p-5 md:p-7 border border-primary/20 shadow-sm mb-10 text-left"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg sm:text-xl font-display font-bold text-text">Core Strengths</h3>
                <span className="font-mono text-[11px] uppercase tracking-wider text-primary">Proficiency</span>
              </div>
              <div className="space-y-4">
                {[
                  { name: 'React / Frontend Development', value: 90 },
                  { name: 'Node.js / Python Backend & REST APIs', value: 88 },
                  { name: 'Machine Learning & AI Solutions', value: 84 },
                ].map((item) => (
                  <div key={item.name}>
                    <div className="flex justify-between text-sm text-text-muted mb-1.5">
                      <span className="font-medium text-text">{item.name}</span>
                      <span className="font-mono tabular-nums text-primary font-semibold">{item.value}%</span>
                    </div>
                    <div className="h-2 bg-surface rounded-sm overflow-hidden border border-primary/10">
                      <motion.div
                        className="h-full bg-primary"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.value}%` }}
                        viewport={{ once: true, amount: 0.7 }}
                        transition={{ duration: 0.9, delay: 0.1, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* 3-column feature */}
          <motion.div variants={staggerContainer} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            <motion.div variants={scaleIn} whileHover={{ y: -3 }} className="text-left p-6 bg-background/95 border border-primary/20 rounded-xl shadow-sm hover:border-primary/45 transition-colors">
              <FaCode className="text-3xl text-primary mb-4" />
              <h3 className="text-lg sm:text-xl font-display font-semibold text-text mb-2">
                Developer
              </h3>
              <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                I build responsive, fast, and dynamic web applications using
                modern technologies.
              </p>
            </motion.div>
            <motion.div variants={scaleIn} whileHover={{ y: -3 }} className="text-left p-6 bg-background/95 border border-primary/20 rounded-xl shadow-sm hover:border-primary/45 transition-colors">
              <FaLightbulb className="text-3xl text-primary mb-4" />
              <h3 className="text-lg sm:text-xl font-display font-semibold text-text mb-2">
                Problem Solver
              </h3>
              <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                I enjoy tackling complex challenges and finding clean, efficient
                solutions.
              </p>
            </motion.div>
            <motion.div variants={scaleIn} whileHover={{ y: -3 }} className="text-left p-6 bg-background/95 border border-primary/20 rounded-xl shadow-sm hover:border-primary/45 transition-colors">
              <FaGraduationCap className="text-3xl text-primary mb-4" />
              <h3 className="text-lg sm:text-xl font-display font-semibold text-text mb-2">
                Learner
              </h3>
              <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                I&apos;m a perpetual learner, always exploring new technologies and
                industry trends.
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
