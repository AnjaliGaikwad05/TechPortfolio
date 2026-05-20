import React, { Suspense, lazy } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';

// Lazy loading components splits code bundles efficiently, matching performance benchmarks
const Hero = lazy(() => import('./components/Hero'));
const Experience = lazy(() => import('./components/Experience'));
const Skills = lazy(() => import('./components/Skills'));
const Projects = lazy(() => import('./components/Projects'));
const Certifications = lazy(() => import('./components/Certifications'));
const Contact = lazy(() => import('./components/Contact'));

// Clean visual loader placeholder while components are asynchronously streaming
const TerminalLoader = () => (
  <div className="flex h-screen w-screen items-center justify-center bg-slate-950 text-teal-400 font-mono">
    <div className="animate-pulse text-lg tracking-wider">⚡ INITIALIZING_ANJALI_MATRIX...</div>
  </div>
);

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen transition-colors duration-300 selection:bg-teal-500 selection:text-slate-900">
        <Navbar />
        {/* Suspense handles the chunk loading boundary safely with no execution errors */}
        <Suspense fallback={<TerminalLoader />}>
          <index>
            <Hero />
            <Experience />
            <Skills />
            <Projects />
            <Certifications />
            <Contact />
          </index>
        </Suspense>
        <footer className="py-12 text-center text-xs font-mono text-slate-600 border-t border-slate-900/60 bg-slate-950">
          © {new Date().getFullYear()} Anjali Gaikwad. Engineered with React & Tailwind.
        </footer>
      </div>
    </ThemeProvider>
  );
}

export default App;