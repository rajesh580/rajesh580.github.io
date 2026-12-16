import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';

import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/layout/ScrollToTop';
import LoadingScreen from './components/layout/LoadingScreen';
import Home from './components/sections/Home';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Experience from './components/sections/Experience';
import Projects from './components/sections/Projects';
import Certificates from './components/sections/Certificates';
import ScrollBackground from './components/layout/ScrollBackground';

const preloadImage = (src) =>
  new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      if (img.decode) {
        img.decode().catch(() => {}).finally(resolve);
        return;
      }
      resolve();
    };
    img.onerror = resolve;
    img.src = src;
  });

function App() {
  const [assetsReady, setAssetsReady] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);

  const preloadAssets = useMemo(() => {
    const base = process.env.PUBLIC_URL || '';
    return [
      `${base}/images/profile-cutout.png`,
      `${base}/images/profile-depth.png`,
      `${base}/images/profile.jpg`,
    ];
  }, []);

  useEffect(() => {
    let isMounted = true;
    let loadedCount = 0;
    const minimumLoadTime = new Promise((resolve) => setTimeout(resolve, 450));

    const imageLoads = preloadAssets.map((src) =>
      preloadImage(src).then(() => {
        loadedCount += 1;
        if (isMounted) {
          setLoadingProgress((loadedCount / preloadAssets.length) * 100);
        }
      })
    );

    Promise.all([Promise.all(imageLoads), minimumLoadTime]).then(() => {
      if (isMounted) {
        setLoadingProgress(100);
        setAssetsReady(true);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [preloadAssets]);

  return (
    <div className="relative isolate">
      <AnimatePresence>
        {!assetsReady && <LoadingScreen progress={loadingProgress} />}
      </AnimatePresence>
      <ScrollBackground />
      <Header />
      <main>
        <Home />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certificates />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;
