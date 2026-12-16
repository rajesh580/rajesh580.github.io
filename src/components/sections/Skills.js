import React from 'react';
import { motion } from 'framer-motion';
// FIX: Import icons from react-icons
import {
  FaJsSquare,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaPython,
} from 'react-icons/fa';
import { SiMongodb, SiFlask, SiTailwindcss, SiMysql, SiFastapi, SiScikitlearn, SiExpress } from 'react-icons/si';
import { useTheme } from '../../context/ThemeContext';
import { fadeUp, scaleIn, staggerContainer, viewportOnce } from '../../utils/animations';
import SectionMotionObjects from '../layout/SectionMotionObjects';

// FIX: Define skills with react-icons components matching resume
const skills = [
  { name: 'React.js', color: 'text-sky-400', icon: FaReact },
  { name: 'JavaScript', color: 'text-amber-400', icon: FaJsSquare },
  { name: 'Node.js', color: 'text-emerald-500', icon: FaNodeJs },
  { name: 'Express.js', color: 'text-text', icon: SiExpress },
  { name: 'Python', color: 'text-blue-500', icon: FaPython },
  { name: 'FastAPI', color: 'text-teal-500', icon: SiFastapi },
  { name: 'Flask', color: 'text-text-muted', icon: SiFlask },
  { name: 'Scikit-learn / ML', color: 'text-orange-500', icon: SiScikitlearn },
  { name: 'MySQL', color: 'text-blue-600', icon: SiMysql },
  { name: 'MongoDB', color: 'text-green-600', icon: SiMongodb },
  { name: 'Tailwind CSS', color: 'text-cyan-400', icon: SiTailwindcss },
  { name: 'Git & GitHub', color: 'text-rose-500', icon: FaGitAlt },
];

function Skills() {
  const { theme } = useTheme(); // Get theme

  return (
    <section id="skills" className="relative overflow-hidden py-16 md:py-28 bg-background/40">
      <SectionMotionObjects variant="skills" />
      <div className="relative z-10 container mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="text-center font-mono text-xs font-semibold uppercase tracking-[0.28em] text-primary mb-3"
        >
          Tech Stack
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
          className="text-center text-sm sm:text-base text-text-muted max-w-2xl mx-auto mb-10"
        >
          Core languages, frameworks, and ML tools used across production web systems and data-driven applications.
        </motion.p>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={scaleIn}
              whileHover={{
                y: -3,
                transition: { duration: 0.16 },
              }}
              whileTap={{ scale: 0.98 }}
              className="group bg-surface/90 border border-primary/15 hover:border-primary/45 rounded-xl shadow-sm p-5 text-center transition-all"
            >
              <skill.icon
                className={`${skill.color} text-4xl sm:text-5xl mx-auto transition-transform duration-200 group-hover:-translate-y-1`}
                aria-hidden="true"
              />
              <p className="text-sm text-text mt-3 font-semibold">
                {skill.name}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;
