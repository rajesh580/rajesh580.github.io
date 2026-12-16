import React, { useState } from 'react';
import {
  FaLinkedin,
  FaInstagram,
  FaEnvelope,
  FaGithub,
  FaCopy,
  FaCheck,
  FaPaperPlane,
} from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { fadeUp, viewportOnce } from '../../utils/animations';
import SectionMotionObjects from './SectionMotionObjects';

function Footer() {
  const { theme } = useTheme();
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [sentNotice, setSentNotice] = useState('');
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

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${formState.name.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name.trim()}\nEmail: ${formState.email.trim()}\n\n${formState.message.trim()}`
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setSentNotice('Opening your email client with your message pre-filled.');
    setTimeout(() => setSentNotice(''), 4000);
  };

  const socials = [
    {
      name: 'LinkedIn',
      handle: '/in/rajesh-rajoli',
      href: 'https://www.linkedin.com/in/rajesh-rajoli',
      icon: FaLinkedin,
    },
    {
      name: 'GitHub',
      handle: '@rajesh580',
      href: 'https://github.com/rajesh580',
      icon: FaGithub,
    },
    {
      name: 'Instagram',
      handle: '@rajesh_raj__',
      href: 'https://www.instagram.com/rajesh_raj__',
      icon: FaInstagram,
    },
  ];

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-surface/50 text-text-muted pt-16 pb-10 md:pt-24 md:pb-12 border-t border-primary/15"
    >
      <SectionMotionObjects variant="contact" />
      <div className="relative z-10 container mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pb-12 border-b border-primary/15"
        >
          {/* Left Column: Direct Contact & Socials */}
          <div className="lg:col-span-5 text-left">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.28em] text-primary mb-3">
              Get In Touch
            </p>
            <h2
              className={`text-3xl sm:text-4xl font-display font-bold tracking-tight mb-4 text-text ${
                theme === 'neon' ? 'text-glow' : ''
              }`}
            >
              Let&apos;s Build Something Together
            </h2>
            <p className="text-sm sm:text-base leading-relaxed mb-4">
              Currently working as a <strong className="text-text font-semibold">Full Stack Developer</strong> at <strong className="text-primary font-semibold">Zetacoding Innovative Solutions</strong> (Jul 2026 – Present).
            </p>
            <p className="text-sm leading-relaxed mb-6">
              Open to impactful software engineering, full-stack, and applied AI collaborations.
            </p>

            {/* Direct Email & Copy */}
            <div className="flex flex-wrap items-center gap-2.5 mb-8">
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-accent transition-colors shadow-sm"
              >
                <FaEnvelope className="text-xs" />
                <span>{email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-md border border-primary/25 bg-background px-3.5 py-2.5 text-sm font-medium text-text hover:border-primary hover:text-primary transition-colors"
                aria-label="Copy email address"
              >
                {copied ? <FaCheck className="text-emerald-500 text-xs" /> : <FaCopy className="text-xs" />}
                <span>{copied ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>

            {/* Social Profile Cards */}
            <div className="space-y-2.5">
              {socials.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-lg border border-primary/15 bg-background/85 px-4 py-3 hover:border-primary/45 hover:text-primary transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="text-lg text-primary" />
                      <span className="text-sm font-semibold text-text group-hover:text-primary transition-colors">
                        {item.name}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-text-muted">
                      {item.handle}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right Column: Quick Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleInquirySubmit}
              className="rounded-xl border border-primary/20 bg-background/90 p-5 sm:p-7 shadow-sm space-y-4 text-left"
            >
              <div className="flex items-center justify-between border-b border-primary/10 pb-3">
                <h3 className="text-lg font-display font-bold text-text">
                  Send a Quick Message
                </h3>
                <span className="font-mono text-[11px] uppercase tracking-wider text-primary">
                  Direct Mail
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block font-mono text-xs uppercase tracking-wider text-text-muted mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                    placeholder="Alex Morgan"
                    className="w-full rounded-md border border-primary/20 bg-surface/80 px-3.5 py-2.5 text-sm text-text placeholder:text-text-muted/60 focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block font-mono text-xs uppercase tracking-wider text-text-muted mb-1.5">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                    placeholder="alex@company.com"
                    className="w-full rounded-md border border-primary/20 bg-surface/80 px-3.5 py-2.5 text-sm text-text placeholder:text-text-muted/60 focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block font-mono text-xs uppercase tracking-wider text-text-muted mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows="4"
                  required
                  value={formState.message}
                  onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                  placeholder="Tell me about the role, project, or idea..."
                  className="w-full rounded-md border border-primary/20 bg-surface/80 px-3.5 py-2.5 text-sm text-text placeholder:text-text-muted/60 focus:border-primary focus:outline-none resize-y"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-accent transition-colors shadow-sm"
                >
                  <FaPaperPlane className="text-xs" />
                  <span>Compose Email</span>
                </button>
                {sentNotice && (
                  <span className="text-xs font-medium text-emerald-400">
                    {sentNotice}
                  </span>
                )}
              </div>
            </form>
          </div>
        </motion.div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-text-muted">
          <p>&copy; {new Date().getFullYear()} Rajesh Rajoli. All rights reserved.</p>
          <p className="font-mono">Built with React &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
