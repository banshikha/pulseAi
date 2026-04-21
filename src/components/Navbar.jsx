import { Moon, Sun, Zap, Shield, Menu } from 'lucide-react';
import { useState } from 'react';

export default function Navbar({ darkMode, toggleDark }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200/60 dark:border-gray-700/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-500 to-pink-500 flex items-center justify-center">
              <Zap size={16} className="text-white" />
            </div>
            <span className="text-lg font-800 font-bold tracking-tight text-gray-900 dark:text-white">
              Pulse<span className="bg-gradient-to-r from-sky-500 to-pink-500 bg-clip-text text-transparent">AI</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {['Features', 'Security', 'Pricing', 'Docs'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleDark}
              className="w-9 h-9 rounded-full flex items-center justify-center text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-sky-500 to-pink-500 text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-sm">
              <Shield size={14} />
              Get Verified
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden w-9 h-9 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 py-3 flex flex-col gap-3">
          {['Features', 'Security', 'Pricing', 'Docs'].map((item) => (
            <a key={item} href="#" className="text-sm font-medium text-gray-700 dark:text-gray-300 py-1">
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
