// src/App.jsx
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Footer from './components/Footer';
import Scene from './components/Scene';
import './App.css';

const THEME_KEY = 'theme';

/** Stored choice wins; otherwise fall back to the OS preference. */
const getInitialTheme = () => {
  const stored = localStorage.getItem(THEME_KEY);
  if (stored === 'dark' || stored === 'light') return stored === 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
};

function App() {
  const [darkMode, setDarkMode] = useState(getInitialTheme);

  // Single source of truth: state drives the body class, never the reverse.
  useEffect(() => {
    document.body.classList.toggle('dark-mode', darkMode);
    localStorage.setItem(THEME_KEY, darkMode ? 'dark' : 'light');
  }, [darkMode]);

  return (
    <div className="app">
      <Navbar darkMode={darkMode} toggleDarkMode={() => setDarkMode((v) => !v)} />

      <main>
        <Hero />
        <Scene day="majo002" film="Kiki's Delivery Service" caption="Every long road starts at a small garden gate." />
        <Experience />
        <Scene day="totoro025" film="My Neighbor Totoro" caption="Some things you only find if you stay curious." />
        <Skills />
        <Scene day="howl049" film="Howl's Moving Castle" caption="Built piece by piece, and still walking." />
        <Projects />
        <Scene day="totoro002" film="My Neighbor Totoro" caption="Where it all began, a house full of wonder." />
        <Education />
        <Scene day="kaguyahime006" film="The Tale of the Princess Kaguya" caption="Small seasons, quietly kept." />
        <Certifications />
        <Scene day="majo001" night="totoro029" film="Kiki's Delivery Service / My Neighbor Totoro" caption="Thank you for walking this far." />
      </main>

      <Footer />
    </div>
  );
}

export default App;
