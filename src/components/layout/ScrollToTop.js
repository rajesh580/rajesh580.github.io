import React, { useState, useEffect } from 'react';
import { FaArrowUp } from 'react-icons/fa';

function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed right-5 bottom-5 z-50 bg-primary text-white w-11 h-11 rounded-md flex items-center justify-center shadow-lg border border-primary-accent hover:bg-primary-accent hover:-translate-y-0.5 transition-all duration-150"
      aria-label="Scroll to top"
    >
      <FaArrowUp className="text-sm" />
    </button>
  );
}

export default ScrollToTop;
