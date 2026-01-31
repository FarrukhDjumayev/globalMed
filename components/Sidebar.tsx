
import React from 'react';
import { ViewType } from '../types';
import { 
  Home, 
  Map, 
  GraduationCap, 
  FileBadge, 
  Stethoscope, 
  BriefcaseMedical,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { cn } from './UI';
import { motion } from 'framer-motion';

interface SidebarProps {
  view: ViewType;
  setView: (v: ViewType) => void;
  t: (k: string) => string;
}

const Sidebar: React.FC<SidebarProps> = ({ view, setView, t }) => {
  const navItems = [
    { id: 'home', icon: Home, labelKey: 'home' },
    { id: 'roadmap', icon: Map, labelKey: 'roadmap' },
    { id: 'opportunities', icon: GraduationCap, labelKey: 'opportunities' },
    { id: 'certificates', icon: FileBadge, labelKey: 'certificates' },
    { id: 'practice', icon: Stethoscope, labelKey: 'practice' },
    { id: 'jobs', icon: BriefcaseMedical, labelKey: 'jobs' },
  ];

  return (
    <aside className="w-72 liquid-glass-heavy border-white/40 dark:border-white/10 rounded-[3rem] flex flex-col h-full shadow-2xl overflow-hidden relative group/sidebar">
      {/* Decorative Gradient Background Elements */}
      <div className="absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-primary-500/10 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-primary-500/5 to-transparent pointer-events-none" />

      {/* Brand Section */}
      <div className="p-10 pb-4 relative z-10">
        <div 
          className="flex items-center space-x-4 mb-10 cursor-pointer group/brand" 
          onClick={() => setView('home')}
        >
          <div className="w-12 h-12 bg-gradient-to-br from-primary-700 to-primary-950 dark:from-primary-500 dark:to-primary-800 rounded-2xl flex items-center justify-center shadow-lg transition-transform duration-500 group-hover/brand:scale-110 group-hover/brand:rotate-3">
            <Stethoscope className="w-7 h-7 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-black text-xl tracking-tighter uppercase text-slate-900 dark:text-white leading-none">GlobalMed</span>
            <span className="text-[7px] font-black text-primary-500 uppercase tracking-[0.4em] mt-1.5 opacity-80">Professional</span>
          </div>
        </div>
      </div>

      {/* Navigation Section */}
      <nav className="flex-1 px-4 space-y-1.5 overflow-y-auto custom-scrollbar relative z-10 pb-6">
        {navItems.map((item) => {
          const isActive = view === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id as ViewType)}
              className={cn(
                'w-full flex items-center px-6 py-4 rounded-2xl transition-all duration-300 group relative',
                isActive 
                  ? 'bg-primary-700/10 dark:bg-primary-500/20 text-primary-700 dark:text-primary-400' 
                  : 'text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-300 hover:bg-white/40 dark:hover:bg-white/5'
              )}
            >
              <item.icon className={cn(
                'w-5 h-5 mr-5 transition-all duration-300', 
                isActive ? 'scale-110' : 'opacity-70 group-hover:opacity-100 group-hover:scale-110'
              )} />
              
              <span className="font-bold text-[12px] tracking-widest uppercase truncate flex-1 text-left">
                {t(item.labelKey)}
              </span>

              {isActive ? (
                <motion.div 
                  layoutId="sidebarActiveIndicator"
                  className="w-1.5 h-1.5 rounded-full bg-primary-600 dark:bg-primary-400 shadow-glow shadow-primary-500/50" 
                />
              ) : (
                <ChevronRight className="w-3.5 h-3.5 opacity-0 -translate-x-2 group-hover:opacity-40 group-hover:translate-x-0 transition-all" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Simplified Bottom Section (Removed sync progress) */}
      <div className="p-6 relative z-10 mt-auto">
        <div className="bg-white/30 dark:bg-black/10 p-5 rounded-3xl border border-white/20 dark:border-white/5 backdrop-blur-md">
          <div className="flex items-center space-x-3 mb-1">
             <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
             <span className="text-[10px] font-black text-slate-600 dark:text-slate-400 uppercase tracking-widest">Protocol 2026</span>
          </div>
          <p className="text-[9px] font-medium text-slate-400 leading-tight">Verified professional pathing system active.</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
