
import React from 'react';
import { Theme } from '../types';
import { Sun, Moon, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from './UI';

interface ThemeToggleProps {
  theme: Theme;
  setTheme: (t: Theme) => void;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, setTheme }) => {
  return (
    <button
      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      className={cn(
        "relative w-11 h-11 lg:w-12 lg:h-12 flex items-center justify-center rounded-xl lg:rounded-2xl transition-all duration-500",
        "bg-white/40 dark:bg-slate-900/40 border border-white/50 dark:border-white/10 backdrop-blur-md",
        "hover:bg-white/60 dark:hover:bg-slate-800/60 hover:scale-105 active:scale-95 group overflow-hidden"
      )}
      aria-label="Toggle Theme"
    >
      <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Dynamic Glow */}
      <div className={cn(
        "absolute inset-0 opacity-20 blur-xl transition-colors duration-700",
        theme === 'light' ? "bg-primary-500" : "bg-amber-400"
      )} />

      <AnimatePresence mode="wait">
        <motion.div
          key={theme}
          initial={{ y: 20, opacity: 0, rotate: -90, scale: 0.5 }}
          animate={{ y: 0, opacity: 1, rotate: 0, scale: 1 }}
          exit={{ y: -20, opacity: 0, rotate: 90, scale: 0.5 }}
          transition={{ 
            type: "spring", 
            stiffness: 400, 
            damping: 30,
            mass: 0.8
          }}
          className="relative z-10"
        >
          {theme === 'light' ? (
            <Moon className="w-5 h-5 lg:w-6 lg:h-6 text-primary-700 dark:text-primary-400" />
          ) : (
            <div className="relative">
              <Sun className="w-5 h-5 lg:w-6 lg:h-6 text-amber-500" />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute -top-1 -right-1"
              >
                <Sparkles className="w-2.5 h-2.5 text-amber-300 opacity-60" />
              </motion.div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </button>
  );
};

export default ThemeToggle;
