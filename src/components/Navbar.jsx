import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  // Modular nav layout configuration array
  const navigationItems = ['Home', 'Experience', 'Skills', 'Projects', 'Certifications', 'Contact'];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-slate-950/75 border-b border-slate-900/40">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Dynamic Stylized Logo Monogram */}
        <a href="#home" className="text-xl font-black tracking-tighter bg-gradient-to-r from-teal-400 to-violet-500 bg-clip-text text-transparent">
          ANJALI.GAIKWAD()
        </a>

        {/* Desktop Links Matrix */}
        <div className="hidden md:flex items-center gap-8">
          {navigationItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-xs font-mono uppercase tracking-wider text-slate-400 hover:text-teal-400 transition-colors">
              {item}
            </a>
          ))}
          {/* Theme Switcher Button Control */}
          {/* <button 
            onClick={toggleTheme}
            className="p-2 rounded-xl border border-slate-800 bg-slate-900/50 hover:border-teal-500/50 transition-all text-xs"
            aria-label="Switch Theme UI"
          >
            {theme === 'cyber-dark' ? '🌙 CYBER_DARK' : '☀️ STARK_LIGHT'}
          </button> */}
        </div>

        {/* Mobile View Drawer Toggle Button */}
        <button className="md:hidden text-slate-400 font-mono text-xs" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? '[ CLOSE_X ]' : '[ MENU_⚙ ]'}
        </button>
      </div>

      {/* Mobile Nav Drawer Dropdown menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-950 border-b border-slate-900 px-6 py-6 flex flex-col gap-4 font-mono text-sm">
          {navigationItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-teal-400">
              ⚡ {item.toUpperCase()}
            </a>
          ))}
          {/* <button onClick={() => { toggleTheme(); setIsOpen(false); }} className="text-left text-violet-400 pt-2 border-t border-slate-900">
            ⚙ TOGGLE THEME CORE
          </button> */}
        </div>
      )}
    </nav>
  );
};

export default Navbar;