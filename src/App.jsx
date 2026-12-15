import { useEffect, useState } from 'react';
import { THEMES } from './data/themes';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';

const THEME_STORAGE_KEY = 'aman-portfolio-theme';

export default function App() {
  const [themeId, setThemeId] = useState(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) || 'default';
    } catch {
      return 'default';
    }
  });

  useEffect(() => {
    const theme = THEMES.find((t) => t.id === themeId) || THEMES[0];
    const root = document.documentElement;
    Object.entries(theme.vars).forEach(([cssVar, value]) => {
      root.style.setProperty(cssVar, value);
    });
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme.id);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [themeId]);

  return (
    <div className="min-h-screen">
      <Navbar currentTheme={themeId} onSelectTheme={setThemeId} />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Experience />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

