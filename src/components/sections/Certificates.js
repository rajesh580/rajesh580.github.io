import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import certificates from '../../data/certificates.json';
import { useTheme } from '../../context/ThemeContext';
import { fadeUp, viewportOnce } from '../../utils/animations';
import SectionMotionObjects from '../layout/SectionMotionObjects';

function Certificates() {
  const { theme } = useTheme();
  const shouldReduceMotion = useReducedMotion();
  const carouselRef = useRef(null);
  const viewportRef = useRef(null);
  const sectionRef = useRef(null);
  const [maxScroll, setMaxScroll] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const xRange = shouldReduceMotion ? [0, 0] : [0, -maxScroll];
  const x = useTransform(scrollYProgress, [0, 1], xRange);

  useEffect(() => {
    const carousel = carouselRef.current;
    const viewport = viewportRef.current;
    if (!carousel || !viewport) return;

    const updateMaxScroll = () => {
      setMaxScroll(Math.max(0, carousel.scrollWidth - viewport.clientWidth));
    };

    updateMaxScroll();

    const resizeObserver = new ResizeObserver(updateMaxScroll);
    resizeObserver.observe(carousel);
    resizeObserver.observe(viewport);
    window.addEventListener('resize', updateMaxScroll);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', updateMaxScroll);
    };
  }, []);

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

  return (
    // Use theme-aware colors: bg-background
    <section
      id="certificates"
      ref={sectionRef}
      className="relative h-[260vh] bg-background/30"
    >
      <SectionMotionObjects variant="certificates" />
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div
          style={{ scaleX: scrollYProgress }}
          className="absolute left-0 top-0 h-[2px] w-full origin-left bg-primary"
        />
        <div className="container mx-auto w-full min-w-0 px-4 sm:px-6 lg:px-20">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mb-10 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.28em] text-primary mb-3">
              Certifications • {certificates.length} Credentials
            </p>
            <h2 className={`text-3xl sm:text-4xl font-display font-bold tracking-tight text-text ${theme === 'neon' ? 'text-glow' : ''}`}>
              Licenses &amp; Certificates
            </h2>
          </div>

          <p className="max-w-xl text-sm sm:text-base text-text-muted">
            A curated set of learning milestones and professional credentials, presented in a smooth horizontal showcase.
          </p>
        </motion.div>

        <div
          ref={viewportRef}
          className="overflow-hidden px-0 py-1"
        >
          <motion.div
            ref={carouselRef}
            style={{ x }}
            className="flex w-max gap-4 pb-1 will-change-transform"
          >
            {certificates.map((cert) => (
              <article
                key={cert.id}
                className="group w-[280px] flex-none rounded-xl border border-primary/20 bg-background/95 p-4 shadow-sm hover:-translate-y-1 hover:border-primary/45 transition-all duration-200 sm:w-[320px]"
              >
                <div className="mb-3">
                  <p className="text-[11px] uppercase tracking-[0.24em] text-primary font-semibold mb-2">
                    {cert.issuer}
                  </p>
                  <h4 className={`text-lg font-display font-bold text-text leading-snug ${theme === 'neon' ? 'text-glow' : ''}`}>
                    {cert.title}
                  </h4>
                </div>

                <div className="bg-surface rounded-lg p-2 overflow-hidden">
                  <img
                    src={getCertificateImage(cert)}
                    alt={`${cert.title} Certificate`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto rounded-md object-contain max-h-[220px]"
                  />
                </div>
              </article>
            ))}
          </motion.div>
        </div>
        </div>
      </div>
    </section>
  );
}

export default Certificates;
