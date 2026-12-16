import React, { useState, useEffect, useRef } from 'react';
// FIX: Added FaPalette and FaDownload
import { FaBars, FaTimes, FaPalette, FaDownload } from 'react-icons/fa';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
// FIX: Import the useTheme hook AND the themes array
import { useTheme, themes } from '../../context/ThemeContext';
import { handleResumeDownload, RESUME_URL, RESUME_FILENAME } from '../../utils/downloadResume';

// --- NEW THEME SWITCHER COMPONENT ---
const ThemeSwitcher = () => {
  const { theme, setTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);

  // Close menu if clicking outside or pressing Escape
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Define swatches for the menu
  const themeSwatches = {
    light: 'bg-white border-gray-300',
    neon: 'bg-[#FF00FF] border-pink-400',
    dark: 'bg-neutral-900 border-neutral-600',
    forest: 'bg-[#101A10] border-emerald-500/50',
    synthwave: 'bg-[#2B213A] border-purple-400/50',
  };

  return (
    <div className="relative" ref={menuRef}>
      {/* Theme Picker Button */}
      <button
        type="button"
        onClick={() => setIsMenuOpen((prev) => !prev)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-primary/20 bg-background/80 text-text hover:border-primary/50 hover:text-primary transition-colors"
        aria-label="Toggle theme menu"
        aria-expanded={isMenuOpen}
      >
        <FaPalette />
      </button>

      {/* Theme Picker Dropdown */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.16 }}
            className="absolute right-0 top-12 w-44 rounded-lg border border-primary/20 bg-surface/95 p-1.5 shadow-xl backdrop-blur-xl"
          >
            {themes.map((themeName) => (
              <button
                key={themeName}
                type="button"
                onClick={() => {
                  setTheme(themeName);
                  setIsMenuOpen(false);
                }}
                className={`w-full flex items-center px-2.5 py-2 rounded-md text-sm font-medium transition-colors ${
                  theme === themeName
                    ? 'bg-primary/15 text-primary'
                    : 'text-text-muted hover:text-text hover:bg-background/70'
                }`}
              >
                <span className={`w-3.5 h-3.5 rounded-sm mr-3 border ${themeSwatches[themeName]}`} />
                {themeName.charAt(0).toUpperCase() + themeName.slice(1)}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
// --- END OF THEME SWITCHER COMPONENT ---




function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { scrollYProgress } = useScroll();

  const links = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Certificates', href: '#certificates', id: 'certificates' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter(Boolean);
    if (!sections.length || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <header className="bg-surface/85 text-text py-3.5 sticky top-0 z-50 backdrop-blur-xl border-b border-primary/15 shadow-sm">
      <motion.div
        className="absolute left-0 top-0 h-[2px] w-full origin-left bg-primary shadow-glow-lg"
        style={{ scaleX: scrollYProgress }}
      />
      <nav className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 flex justify-between items-center">
        <motion.a
          href="#home"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          className="text-xl sm:text-2xl font-display font-extrabold tracking-tight text-text hover:text-primary transition-colors flex items-center gap-2"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-primary/15 border border-primary/30 font-mono text-xs font-bold text-primary">
            RR
          </span>
          <span>Rajesh Rajoli</span>
        </motion.a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-4">
          <ul className="flex space-x-1 items-center">
            {links.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className={`relative px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-primary bg-primary/10'
                        : 'text-text-muted hover:text-text hover:bg-background/50'
                    }`}
                  >
                    {link.name}
                  </a>
                </li>
              );
            })}
          </ul>

          <motion.a
            href={RESUME_URL}
            download={RESUME_FILENAME}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleResumeDownload}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="ml-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-md text-white bg-primary hover:bg-primary-accent transition duration-200 shadow-sm inline-flex items-center gap-2 cursor-pointer"
          >
            <FaDownload className="text-[11px]" />
            <span>Resume</span>
          </motion.a>

          <ThemeSwitcher />
        </div>

        {/* Mobile Nav Button */}
        <div className="lg:hidden flex items-center space-x-3">
          <ThemeSwitcher />

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-primary/20 bg-background/80 text-lg text-text hover:text-primary transition-colors"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {/* Mobile Nav Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -12, height: 0 }}
            className="lg:hidden bg-surface/95 backdrop-blur-xl border-b border-primary/15 absolute w-full left-0 top-full shadow-xl overflow-hidden"
          >
            <ul className="flex flex-col py-3 px-4 space-y-1">
              {links.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className={`block py-2.5 px-3 rounded-md text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-primary/15 text-primary'
                          : 'text-text-muted hover:text-text hover:bg-background/60'
                      }`}
                      onClick={() => setIsOpen(false)}
                    >
                      {link.name}
                    </a>
                  </li>
                );
              })}
              <li className="pt-2">
                <a
                  href={RESUME_URL}
                  download={RESUME_FILENAME}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-2.5 px-4 text-xs font-semibold uppercase tracking-wider rounded-md text-white bg-primary hover:bg-primary-accent transition duration-200 shadow-sm cursor-pointer"
                  onClick={(e) => {
                    handleResumeDownload(e);
                    setIsOpen(false);
                  }}
                >
                  <FaDownload className="text-xs" />
                  <span>Download Resume</span>
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Header;
