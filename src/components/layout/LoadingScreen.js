import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

function LoadingScreen({ progress }) {
  const { theme } = useTheme();
  const progressValue = Math.round(progress);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-background px-6 text-text"
    >
      <div className="w-full max-w-sm text-center">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.3em] text-primary"
        >
          Initializing 3D Portfolio
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, delay: 0.05, ease: 'easeOut' }}
          className={`mb-6 font-display text-3xl font-bold tracking-tight ${theme === 'neon' ? 'text-glow' : ''}`}
        >
          Rajesh Rajoli
        </motion.h1>

        <div className="h-1.5 overflow-hidden rounded-sm bg-surface border border-primary/15">
          <motion.div
            animate={{ width: `${progressValue}%` }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="h-full bg-primary"
          />
        </div>

        <p className="mt-3 font-mono text-xs tabular-nums text-text-muted">{progressValue}%</p>
      </div>
    </motion.div>
  );
}

export default LoadingScreen;
