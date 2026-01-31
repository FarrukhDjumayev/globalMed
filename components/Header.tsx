
import React from 'react';
import { Language, Theme } from '../types';
import ThemeToggle from './ThemeToggle';
import LanguageSwitcher from './LanguageSwitcher';
import { Stethoscope, Sparkles } from 'lucide-react';
import { cn } from './UI';
import { motion } from 'framer-motion';

interface HeaderProps {
  lang: Language;
  setLang: (l: Language) => void;
  theme: Theme;
  setTheme: (t: Theme) => void;
  t: (k: string) => string;
}

const Header: React.FC<HeaderProps> = ({ 
  lang, setLang, theme, setTheme, t 
}) => {
  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="h-20 lg:h-24 shrink-0 flex items-center justify-between px-4 sm:px-6 md:px-10 z-[60] sticky top-0"
    >
      {/* Precision Liquid Glass Vessel */}
      <div className="absolute inset-x-4 inset-y-2 lg:inset-x-8 lg:inset-y-3 liquid-glass-heavy border-white/40 dark:border-white/10 rounded-[2rem] lg:rounded-[2.8rem] shadow-xl pointer-events-none ring-1 ring-inset ring-white/30 dark:ring-white/5" />

      <div className="relative flex items-center justify-between w-full px-4 lg:px-10 h-full">
        {/* Branding Section */}
        <div className="flex items-center space-x-4 lg:space-x-6">
          <div className="lg:hidden flex items-center space-x-3">
             <div className="w-9 h-9 bg-primary-700 rounded-xl flex items-center justify-center">
               <Stethoscope className="text-white w-5 h-5" />
             </div>
             <span className="font-display font-black text-sm tracking-tighter text-slate-900 dark:text-white uppercase">MedPath</span>
          </div>
          <div className="hidden lg:flex flex-col">
            <h1 className="font-display font-black text-2xl text-slate-900 dark:text-white tracking-tighter leading-none flex items-center">
              GLOBALMED
              <span className="ml-2.5">
                <Badge variant="info" className="scale-90 origin-left border-primary-500/40 bg-primary-500/20">2026</Badge>
              </span>
            </h1>
            <p className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.5em] mt-1.5 flex items-center">
              <Sparkles className="w-2.5 h-2.5 mr-2 text-primary-500" />
              Pathway Professional
            </p>
          </div>
        </div>

        {/* Modular Action Controls */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          <div className="flex items-center space-x-2 lg:space-x-3">
            <LanguageSwitcher currentLang={lang} onLangChange={setLang} />
            <ThemeToggle theme={theme} setTheme={setTheme} />
          </div>
        </div>
      </div>
    </motion.header>
  );
};

const Badge = ({ children, variant = 'default', className }: { children: React.ReactNode, variant?: any, className?: string }) => (
  <span className={cn(
    'px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border backdrop-blur-md shadow-sm',
    variant === 'info' ? 'bg-primary-500/10 text-primary-700 dark:text-primary-300 border-primary-500/30' : '',
    className
  )}>
    {children}
  </span>
);

export default Header;
