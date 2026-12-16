import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaJsSquare,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaPython,
} from 'react-icons/fa';
import { SiMongodb, SiFlask, SiTailwindcss, SiMysql, SiFastapi, SiScikitlearn, SiExpress } from 'react-icons/si';
import { useTheme } from '../../context/ThemeContext';
import { fadeUp, viewportOnce } from '../../utils/animations';
import SectionMotionObjects from '../layout/SectionMotionObjects';

const SKILL_CATEGORIES = ['All', 'Frontend', 'Backend', 'AI & ML', 'Data & Tools'];

const skills = [
  { name: 'React.js', category: 'Frontend', level: 'UI Architecture', color: 'text-sky-400', icon: FaReact },
  { name: 'JavaScript', category: 'Frontend', level: 'ES6+ / Async', color: 'text-amber-400', icon: FaJsSquare },
  { name: 'Tailwind CSS', category: 'Frontend', level: 'Design Systems', color: 'text-cyan-400', icon: SiTailwindcss },
  { name: 'Node.js', category: 'Backend', level: 'APIs & Runtime', color: 'text-emerald-500', icon: FaNodeJs },
  { name: 'Express.js', category: 'Backend', level: 'REST Services', color: 'text-text', icon: SiExpress },
  { name: 'Python', category: 'Backend', level: 'Core & Scripting', color: 'text-blue-500', icon: FaPython },
  { name: 'FastAPI', category: 'Backend', level: 'High-Perf APIs', color: 'text-teal-500', icon: SiFastapi },
  { name: 'Flask', category: 'Backend', level: 'Web & Realtime', color: 'text-text-muted', icon: SiFlask },
  { name: 'Scikit-learn / ML', category: 'AI & ML', level: 'Predictive Models', color: 'text-orange-500', icon: SiScikitlearn },
  { name: 'MySQL', category: 'Data & Tools', level: 'Relational DB', color: 'text-blue-600', icon: SiMysql },
  { name: 'MongoDB', category: 'Data & Tools', level: 'NoSQL Store', color: 'text-green-600', icon: SiMongodb },
  { name: 'Git & GitHub', category: 'Data & Tools', level: 'CI / Version Ctrl', color: 'text-rose-500', icon: FaGitAlt },
];

function Skills() {
  const { theme } = useTheme();
  const [activeCategory, setActiveCategory] = useState('All');

  const visibleSkills = useMemo(
    () => (activeCategory === 'All' ? skills : skills.filter((s) => s.category === activeCategory)),
    [activeCategory]
  );

  return (
    <section id="skills" className="relative overflow-hidden py-16 md:py-24 bg-background/40 border-t border-primary/10">
      <SectionMotionObjects variant="skills" />
      <div className="relative z-10 container mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="text-center font-mono text-xs font-semibold uppercase tracking-[0.28em] text-primary mb-3"
        >
          Tech Stack • {visibleSkills.length} Tools
        </motion.p>
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className={`text-3xl sm:text-4xl font-display font-bold tracking-tight text-center text-text mb-4 sm:mb-6 ${theme === 'neon' ? 'text-glow' : ''}`}
        >
          My Skills
        </motion.h2>
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="text-center text-sm sm:text-base text-text-muted max-w-2xl mx-auto mb-8"
        >
          Core languages, frameworks, and ML tools used across production web systems and data-driven applications.
        </motion.p>

        {/* Domain Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by domain"
          className="flex flex-wrap items-center justify-center gap-2 mb-10"
        >
          {SKILL_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-semibold transition-colors border ${
                  active
                    ? 'bg-primary text-white border-primary shadow-sm'
                    : 'bg-surface/80 text-text-muted border-primary/15 hover:text-text hover:border-primary/40'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5">
          {visibleSkills.map((skill) => (
            <div
              key={skill.name}
              className="group bg-surface/90 border border-primary/15 hover:border-primary/45 hover:-translate-y-0.5 rounded-xl shadow-sm p-5 text-center transition-all duration-150"
            >
              <skill.icon
                className={`${skill.color} text-4xl sm:text-5xl mx-auto transition-transform duration-150 group-hover:-translate-y-0.5`}
                aria-hidden="true"
              />
              <p className="text-sm text-text mt-3 font-semibold">
                {skill.name}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-text-muted mt-1">
                {skill.level}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
