import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import AmbientBackground from './components/ui/AmbientBackground';
import Toast from './components/ui/Toast';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Education from './components/sections/Education';
import Contact from './components/sections/Contact';

export default function App() {
  const [toast, setToast] = useState({ visible: false, message: '' });

  const showToast = useCallback((message) => {
    setToast({ visible: true, message });
    setTimeout(() => {
      setToast((prev) => (prev.message === message ? { visible: false, message: '' } : prev));
    }, 3400);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-slate-100">
        <AmbientBackground />
        <Navbar />
        <main>
          <Hero onResumeDownload={() => showToast('Resume download started (Ankush_Palhade_Resume.pdf)')} />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Contact onNotify={showToast} />
        </main>
        <Footer />
        <Toast
          visible={toast.visible}
          message={toast.message}
          onClose={() => setToast({ visible: false, message: '' })}
        />
      </div>
    </MotionConfig>
  );
}
