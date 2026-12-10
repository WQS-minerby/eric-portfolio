import { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import useReveal from './components/useReveal.js';
import Hero from './sections/Hero.jsx';
import Highlights from './sections/Highlights.jsx';
import About from './sections/About.jsx';
import Education from './sections/Education.jsx';
import Skills from './sections/Skills.jsx';
import Projects from './sections/Projects.jsx';
import Experience from './sections/Experience.jsx';
import Values from './sections/Values.jsx';
import Vision from './sections/Vision.jsx';
import Contact from './sections/Contact.jsx';

const KEY = 'eric-theme';
const initialTheme = () => {
  try { const t = localStorage.getItem(KEY); if (t === 'dark' || t === 'light') return t; } catch { /* storage blocked */ }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

export default function App() {
  const [theme, setTheme] = useState(initialTheme);
  useReveal();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#101010' : '#202020');
    try { localStorage.setItem(KEY, theme); } catch { /* ignore */ }
  }, [theme]);

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Navbar theme={theme} onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))} />
      <main id="main">
        <Hero />
        <Highlights />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Experience />
        <Values />
        <Vision />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
