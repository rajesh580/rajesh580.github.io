import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { useTheme } from '../../context/ThemeContext';

function ProjectModal({ project, onClose }) {
  const { theme } = useTheme(); // Get theme

  useEffect(() => {
    if (!project) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleEsc);
    };
  }, [project, onClose]);

  const defaultProjectImage = 'https://placehold.co/800x450/111827/9CA3AF?text=Project+Preview';
  const getProjectImage = (project) => {
    if (project?.imageUrl) {
      if (!/^https?:\/\//i.test(project.imageUrl)) {
        const publicPath = project.imageUrl.replace(/^\/+/, '');
        return `${process.env.PUBLIC_URL}/${publicPath}`;
      }
      return project.imageUrl;
    }
    if (project?.githubLink) {
      const match = project.githubLink.match(/github\.com\/([^/]+)\/([^/]+)/);
      if (match) {
        return `https://opengraph.githubassets.com/1/${match[1]}/${match[2]}`;
      }
    }
    return defaultProjectImage;
  };

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.98 },
    visible: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 260, damping: 30 } },
    exit: { opacity: 0, scale: 0.98, transition: { duration: 0.2 } },
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/85 p-3 sm:p-6 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            variants={modalVariants}
            className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-primary/25 bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-none items-center justify-between gap-4 border-b border-primary/15 p-4 sm:px-6 sm:py-5">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-primary">
                  Project Details • {project.year}
                </span>
                <h3 className={`text-xl sm:text-2xl font-bold font-display text-text ${theme === 'neon' ? 'text-glow' : ''}`}>
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-primary/20 bg-background/70 text-text-muted hover:text-primary hover:border-primary/40 transition-colors"
              >
                <FaTimes size={18} />
              </button>
            </div>

            <div className="grid flex-1 overflow-y-auto p-4 sm:p-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-6">
              <div className="flex min-h-[260px] items-center justify-center overflow-hidden rounded-lg border border-primary/15 bg-background p-2 sm:min-h-[360px]">
                <img
                  src={getProjectImage(project)}
                  alt={project.title}
                  className="max-h-[55vh] w-full object-contain rounded-md"
                  onError={(e) => { e.target.onerror = null; e.target.src = defaultProjectImage; }}
                />
              </div>

              <div className="pt-5 lg:pt-0 flex flex-col justify-between">
                <div>
                  <p className="text-sm sm:text-base text-text-muted leading-relaxed mb-6">{project.description}</p>
                  
                  <div className="mb-6">
                    <h4 className="font-mono text-xs font-semibold text-text uppercase tracking-wider mb-3">Tech Stack</h4>
                    <div className="flex gap-2 flex-wrap">
                      {project.tags?.map((tag) => (
                        <span key={tag} className="bg-primary/15 text-primary text-xs font-semibold px-3 py-1 rounded-md">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-4 border-t border-primary/15">
                  {project.githubLink && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center bg-background text-text font-medium py-2.5 px-5 rounded-md border border-primary/20 hover:border-primary/45 transition duration-200 text-sm"
                    >
                      <FaGithub className="mr-2" />
                      View Source
                    </a>
                  )}
                  {project.liveDemo && project.liveDemo !== "#" && (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center bg-primary text-white font-medium py-2.5 px-5 rounded-md shadow-sm hover:bg-primary-accent transition duration-200 text-sm"
                    >
                      <FaExternalLinkAlt className="mr-2" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ProjectModal;
