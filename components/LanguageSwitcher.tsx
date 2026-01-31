
import React, { useState, useRef, useEffect } from 'react';
import { Language } from '../types';
import { ChevronDown, Check, Globe, Sparkles } from 'lucide-react';
import { cn } from './UI';
import { motion, AnimatePresence } from 'framer-motion';

interface LanguageSwitcherProps {
  currentLang: Language;
  onLangChange: (l: Language) => void;
}

const LANGUAGES: { code: Language; name: string; native: string; flag: string }[] = [
  { code: 'en', name: 'English', native: 'English', flag: '🇺🇸' },
  { code: 'uz', name: 'Uzbek', native: 'Oʻzbekcha', flag: '🇺🇿' },
  { code: 'es', name: 'Spanish', native: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'French', native: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'German', native: 'Deutsch', flag: '🇩🇪' },
  { code: 'ar', name: 'Arabic', native: 'العربية', flag: '🇸🇦' },
  { code: 'ru', name: 'Russian', native: 'Русский', flag: '🇷🇺' },
  { code: 'zh', name: 'Chinese', native: '中文', flag: '🇨🇳' },
];

const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ currentLang, onLangChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const selectedLang = LANGUAGES.find(l => l.code === currentLang) || LANGUAGES[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={containerRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center space-x-2 lg:space-x-3 px-2 lg:px-3 py-1.5 lg:py-2 rounded-xl lg:rounded-2xl border transition-all duration-500",
          "bg-white/50 dark:bg-slate-900/40 border-white/60 dark:border-white/10 backdrop-blur-xl",
          "hover:bg-white/80 dark:hover:bg-slate-800/60 group shadow-lg shadow-black/5",
          isOpen && "ring-2 ring-primary-500/30 bg-white/90 dark:bg-slate-800/80 shadow-primary-500/10"
        )}
      >
        <div className="w-7 h-7 lg:w-9 lg:h-9 rounded-lg lg:rounded-xl bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center text-sm lg:text-base shadow-xl group-hover:scale-110 group-hover:rotate-3 transition-all overflow-hidden relative">
          <span className="relative z-10">{selectedLang.flag}</span>
          <div className="absolute inset-0 bg-white/20" />
        </div>
        
        <div className="hidden lg:flex flex-col items-start leading-none space-y-1">
          <span className="text-[8px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">{selectedLang.name}</span>
          <span className="text-xs font-bold text-slate-800 dark:text-slate-100">{selectedLang.native}</span>
        </div>
        
        <ChevronDown className={cn("w-3.5 h-3.5 text-slate-400 transition-transform duration-700 ease-in-out", isOpen && "rotate-180")} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            initial={{ opacity: 0, y: 15, scale: 0.95, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 10, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: 15, scale: 0.95, filter: 'blur(10px)' }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="absolute right-0 mt-3 w-72 liquid-glass-heavy border-white/60 dark:border-white/10 rounded-[2.5rem] shadow-[0_40px_80px_-15px_rgba(0,0,0,0.3)] dark:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.7)] z-[100] p-3 overflow-hidden ring-1 ring-white/50 dark:ring-white/5"
          >
            {/* Dropdown Header */}
            <div className="px-5 pt-4 pb-3 mb-3 border-b border-slate-200/50 dark:border-white/5">
                <span className="text-[10px] font-black text-primary-600 dark:text-primary-400 uppercase tracking-[0.4em] flex items-center">
                    <Globe className="w-3.5 h-3.5 mr-2 animate-spin-slow" />
                    Global Gateway
                </span>
                <p className="text-[9px] text-slate-400 dark:text-slate-500 font-bold mt-1 tracking-tight">Select your preferred medical portal language</p>
            </div>

            {/* Language Grid */}
            <div className="grid grid-cols-1 gap-1.5 max-h-[420px] overflow-y-auto custom-scrollbar px-1 pb-2">
              {LANGUAGES.map((lang) => {
                const isSelected = currentLang === lang.code;
                return (
                  <li key={lang.code}>
                    <button
                      onClick={() => {
                        onLangChange(lang.code);
                        setIsOpen(false);
                      }}
                      className={cn(
                        "w-full flex items-center justify-between px-5 py-4 rounded-2xl transition-all duration-500 group/item relative overflow-hidden",
                        isSelected 
                          ? "bg-primary-600 text-white shadow-xl shadow-primary-900/30" 
                          : "text-slate-600 dark:text-slate-400 hover:bg-primary-500/10 dark:hover:bg-primary-500/20"
                      )}
                    >
                      {isSelected && (
                        <motion.div 
                           layoutId="activeLangGlow"
                           className="absolute inset-0 bg-gradient-to-r from-primary-400/20 to-transparent pointer-events-none"
                        />
                      )}
                      
                      <div className="flex items-center space-x-4 relative z-10">
                        <span className="text-xl group-hover/item:scale-125 group-hover/item:-rotate-12 transition-all duration-500">
                          {lang.flag}
                        </span>
                        <div className="flex flex-col items-start leading-none">
                          <span className="text-[14px] font-extrabold tracking-tight">{lang.native}</span>
                          <span className={cn(
                              "text-[9px] font-black uppercase tracking-widest mt-1.5 opacity-60",
                              isSelected ? "text-white" : "text-slate-400"
                          )}>
                            {lang.name}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex items-center relative z-10">
                        {isSelected ? (
                          <Check className="w-4 h-4 text-white" />
                        ) : (
                          <Sparkles className="w-3.5 h-3.5 text-primary-500/0 group-hover/item:text-primary-500/100 transition-all duration-500" />
                        )}
                      </div>
                    </button>
                  </li>
                );
              })}
            </div>

            {/* Footer Insight */}
            <div className="mt-2 py-3 px-5 bg-primary-500/5 dark:bg-white/5 rounded-2xl">
                <p className="text-[8px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest text-center">
                   Verified i18n Protocol v4.0
                </p>
            </div>
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LanguageSwitcher;
