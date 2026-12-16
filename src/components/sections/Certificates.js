import React, { useEffect, useRef, useState } from 'react';
import { FaChevronLeft, FaChevronRight, FaExpandAlt, FaTimes } from 'react-icons/fa';
import { motion } from 'framer-motion';
import certificates from '../../data/certificates.json';
import { useTheme } from '../../context/ThemeContext';
import { fadeUp, viewportOnce } from '../../utils/animations';
import SectionMotionObjects from '../layout/SectionMotionObjects';

function Certificates() {
  const { theme } = useTheme();
  const trackRef = useRef(null);
  const [selectedCert, setSelectedCert] = useState(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const certificatePlaceholder = 'https://placehold.co/800x600/111827/9CA3AF?text=Certificate+Preview';
  const getCertificateImage = (cert) => {
    if (!cert) return certificatePlaceholder;
    if (cert.imageUrl) {
      if (!/^https?:\/\//i.test(cert.imageUrl)) {
        const publicPath = cert.imageUrl.replace(/^\/+/, '');
        return `${process.env.PUBLIC_URL}/${publicPath}`;
      }
      return cert.imageUrl;
    }
    if (cert.githubLink) {
      const match = cert.githubLink.match(/github\.com\/([^/]+)\/([^/]+)/);
      if (match) return `https://opengraph.githubassets.com/1/${match[1]}/${match[2]}`;
    }
    return certificatePlaceholder;
  };

  const updateScrollButtons = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener('resize', updateScrollButtons);
    return () => window.removeEventListener('resize', updateScrollButtons);
  }, []);

  useEffect(() => {
    if (!selectedCert) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedCert]);

  const scrollTrack = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.72));
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <section
      id="certificates"
      className="relative overflow-hidden py-16 md:py-24 bg-background/30 border-t border-primary/10"
    >
      <SectionMotionObjects variant="certificates" />
      <div className="relative z-10 container mx-auto max-w-6xl w-full min-w-0 px-4 sm:px-6 lg:px-10">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.28em] text-primary mb-3">
              Certifications • {certificates.length} Credentials
            </p>
            <h2 className={`text-3xl sm:text-4xl font-display font-bold tracking-tight text-text ${theme === 'neon' ? 'text-glow' : ''}`}>
              Licenses &amp; Certificates
            </h2>
            <p className="mt-2 text-sm sm:text-base text-text-muted">
              Verified courses and technical workshops. Click any credential to inspect details.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              disabled={!canScrollLeft}
              aria-label="Scroll certificates left"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-primary/25 bg-surface text-text hover:border-primary hover:text-primary disabled:opacity-40 disabled:pointer-events-none transition-colors"
            >
              <FaChevronLeft className="text-sm" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              disabled={!canScrollRight}
              aria-label="Scroll certificates right"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-primary/25 bg-surface text-text hover:border-primary hover:text-primary disabled:opacity-40 disabled:pointer-events-none transition-colors"
            >
              <FaChevronRight className="text-sm" />
            </button>
          </div>
        </motion.div>

        <div
          ref={trackRef}
          onScroll={updateScrollButtons}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 scroll-smooth"
        >
          {certificates.map((cert) => (
            <article
              key={cert.id}
              onClick={() => setSelectedCert(cert)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedCert(cert);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View certificate: ${cert.title}`}
              className="group w-[280px] sm:w-[320px] flex-none snap-start rounded-xl border border-primary/20 bg-surface/80 p-4 shadow-sm hover:-translate-y-0.5 hover:border-primary/50 transition-all duration-150 cursor-pointer flex flex-col justify-between text-left"
            >
              <div className="mb-3">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary font-semibold">
                    {cert.issuer}
                  </p>
                  <FaExpandAlt className="text-xs text-text-muted group-hover:text-primary transition-colors flex-shrink-0" />
                </div>
                <h4 className={`text-base font-display font-bold text-text leading-snug line-clamp-2 ${theme === 'neon' ? 'text-glow' : ''}`}>
                  {cert.title}
                </h4>
              </div>

              <div className="bg-background rounded-lg p-2 overflow-hidden border border-primary/10">
                <img
                  src={getCertificateImage(cert)}
                  alt={`${cert.title} Certificate`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-44 rounded-md object-contain"
                />
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Certificate Detail Modal */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.title}
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl overflow-hidden rounded-xl border border-primary/25 bg-surface shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-primary/15 p-4 sm:px-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-primary font-semibold">
                  {selectedCert.issuer}
                </p>
                <h3 className="text-lg sm:text-xl font-display font-bold text-text mt-0.5">
                  {selectedCert.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-primary/20 bg-background text-text-muted hover:text-primary transition-colors flex-shrink-0"
              >
                <FaTimes />
              </button>
            </div>
            <div className="p-4 sm:p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              <div className="rounded-lg bg-background border border-primary/15 p-2 flex justify-center">
                <img
                  src={getCertificateImage(selectedCert)}
                  alt={`${selectedCert.title} Certificate`}
                  className="max-h-[54vh] w-auto object-contain rounded"
                />
              </div>
              {selectedCert.description && (
                <p className="text-sm text-text-muted leading-relaxed whitespace-pre-line">
                  {selectedCert.description}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Certificates;
