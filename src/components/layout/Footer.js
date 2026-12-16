import React, { useState } from 'react';
import { FaLinkedin, FaInstagram, FaEnvelope, FaGithub, FaCopy, FaCheck } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { fadeUp, staggerContainer, viewportOnce } from '../../utils/animations';
import SectionMotionObjects from './SectionMotionObjects';

function Footer() {
  const { theme } = useTheme(); // Get theme
  const [copied, setCopied] = useState(false);
  const email = 'rajeshrajoli722@gmail.com';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    // Use theme-aware colors: bg-surface, text-text-muted
    <section id="contact" className="relative overflow-hidden bg-gradient-to-t from-background/80 via-surface/50 to-background/30 text-text-muted py-16 md:py-24 border-t border-primary/15">
      <SectionMotionObjects variant="contact" />
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="relative z-10 container mx-auto max-w-4xl text-center px-4 sm:px-6 lg:px-10"
      >
        <motion.p variants={fadeUp} className="font-mono text-xs font-semibold uppercase tracking-[0.28em] text-primary mb-3">
          Get In Touch
        </motion.p>
        <motion.h2 variants={fadeUp} className={`text-3xl sm:text-4xl font-display font-bold tracking-tight mb-4 sm:mb-6 text-text ${theme === 'neon' ? 'text-glow' : ''}`}>
          Contact Me
        </motion.h2>
        <motion.p variants={fadeUp} className="text-base sm:text-lg mb-8 max-w-lg mx-auto leading-relaxed">
          I&apos;m always open to discussing full-stack engineering roles, applied AI projects, or creative collaborations.
        </motion.p>

        {/* Quick Email Copy Bar */}
        <motion.div variants={fadeUp} className="flex flex-wrap items-center justify-center gap-3 mb-10">
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-2.5 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary-accent transition-colors shadow-sm"
          >
            <FaEnvelope />
            <span>{email}</span>
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 rounded-md border border-primary/25 bg-background/80 px-4 py-3 text-sm font-medium text-text hover:border-primary hover:text-primary transition-colors"
            aria-label="Copy email address"
          >
            {copied ? <FaCheck className="text-emerald-500" /> : <FaCopy />}
            <span>{copied ? 'Copied!' : 'Copy Email'}</span>
          </button>
        </motion.div>
        <motion.div variants={staggerContainer} className="flex flex-wrap justify-center gap-6 sm:gap-8 mb-8 sm:mb-10 px-2">
          {/* LinkedIn */}
          <motion.a
            href="https://www.linkedin.com/in/rajesh-rajoli"
            target="_blank"
            rel="noopener noreferrer"
            variants={fadeUp}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.94 }}
            // Use theme-aware colors: hover:text-primary
            className="hover:text-primary transition duration-300 transform hover:scale-125"
            aria-label="LinkedIn Profile"
          >
            <FaLinkedin className="text-3xl sm:text-4xl" />
          </motion.a>
          {/* GitHub */}
          <motion.a
            href="https://github.com/rajesh580"
            target="_blank"
            rel="noopener noreferrer"
            variants={fadeUp}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.94 }}
            className="hover:text-primary transition duration-300 transform hover:scale-125"
            aria-label="GitHub Profile"
          >
            <FaGithub className="text-3xl sm:text-4xl" />
          </motion.a>
          {/* Instagram */}
          <motion.a
            href="https://www.instagram.com/rajesh_raj__"
            target="_blank"
            rel="noopener noreferrer"
            variants={fadeUp}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.94 }}
            className="hover:text-primary transition duration-300 transform hover:scale-125"
            aria-label="Instagram Profile"
          >
            <FaInstagram className="text-3xl sm:text-4xl" />
          </motion.a>
          {/* Email */}
          <motion.a
            href="mailto:rajeshrajoli722@gmail.com"
            variants={fadeUp}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.94 }}
            className="hover:text-primary transition duration-300 transform hover:scale-125"
            aria-label="Email Me"
          >
            <FaEnvelope className="text-3xl sm:text-4xl" />
          </motion.a>
        </motion.div>
        <motion.p variants={fadeUp} className="text-xs sm:text-sm text-text-muted px-2">
          &copy; {new Date().getFullYear()} Rajesh Rajoli. All rights reserved.
        </motion.p>
      </motion.div>
    </section>
  );
}

// FIX: Change default export to match the function name
export default Footer;
