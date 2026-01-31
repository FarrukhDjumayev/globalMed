
import React, { useMemo } from 'react';
import { ViewType, Language, Theme } from '../types';
import Sidebar from './Sidebar';
import Header from './Header';
import { 
  Home, 
  Map, 
  GraduationCap, 
  FileBadge, 
  Stethoscope, 
  BriefcaseMedical
} from 'lucide-react';
import { cn } from './UI';
import { motion, AnimatePresence } from 'framer-motion';

interface LayoutProps {
  children: React.ReactNode;
  view: ViewType;
  setView: (v: ViewType) => void;
  lang: Language;
  setLang: (l: Language) => void;
  theme: Theme;
  setTheme: (t: Theme) => void;
  t: (k: string) => string;
}

const BACKGROUND_POOLS: Record<ViewType, string[]> = {
  home: [
    'https://images.unsplash.com/photo-1631815589968-fdb09a223b1e',
    'https://images.unsplash.com/photo-1576091160550-2173dba999ef',
    'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7',
    'https://images.unsplash.com/photo-1551076805-e1869033e561'
  ],
  roadmap: [
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b',
    'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d',
    'https://images.unsplash.com/photo-1516549655169-df83a0774514',
    'https://images.unsplash.com/photo-1504813184591-01592fd03cf7'
  ],
  opportunities: [
    'https://images.unsplash.com/photo-1576089172869-4f5f6f315620',
    'https://images.unsplash.com/photo-1579154204601-01588f351e67',
    'https://images.unsplash.com/photo-1581093588401-fbb62a02f120',
    'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144'
  ],
  certificates: [
    'https://images.unsplash.com/photo-1454165205744-3b78555e5572',
    'https://images.unsplash.com/photo-1505751172876-fa1923c5c528',
    'https://images.unsplash.com/photo-1582719508461-905c673771fd',
    'https://images.unsplash.com/photo-1530497610245-94d3c16cda28'
  ],
  practice: [
    'https://images.unsplash.com/photo-1551601651-2a8555f1a136',
    'https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b',
    'https://images.unsplash.com/photo-1584432810601-6c7f27d2362b',
    'https://images.unsplash.com/photo-1666214280557-f1b5022eb634'
  ],
  jobs: [
    'https://images.unsplash.com/photo-1551190841-949e623f990a',
    'https://images.unsplash.com/photo-1527613426441-4da17471b66d',
    'https://images.unsplash.com/photo-1559839734-2b71f1e3c77c',
    'https://images.unsplash.com/photo-1551884170-09fb70a3a2ed'
  ]
};

const Layout: React.FC<LayoutProps> = ({ 
  children, view, setView, lang, setLang, theme, setTheme, t
}) => {
  const navItems = [
    { id: 'home', icon: Home, labelKey: 'home' },
    { id: 'roadmap', icon: Map, labelKey: 'roadmap' },
    { id: 'opportunities', icon: GraduationCap, labelKey: 'opportunities' },
    { id: 'certificates', icon: FileBadge, labelKey: 'certificates' },
    { id: 'practice', icon: Stethoscope, labelKey: 'practice' },
    { id: 'jobs', icon: BriefcaseMedical, labelKey: 'jobs' },
  ];

  const backgroundImage = useMemo(() => {
    const pool = BACKGROUND_POOLS[view] || BACKGROUND_POOLS.home;
    const randomIdx = Math.floor(Math.random() * pool.length);
    return `${pool[randomIdx]}?auto=format&fit=crop&q=80&w=1920`;
  }, [view]);

  return (
    <div className={cn('relative flex h-screen w-full font-sans antialiased overflow-hidden', theme === 'dark' ? 'dark' : '')}>
      
      {/* Background System */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div 
            key={backgroundImage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000"
            style={{ backgroundImage: `url('${backgroundImage}')` }}
          >
            <div className="absolute inset-0 bg-white/70 dark:bg-slate-950/85 transition-colors duration-700 backdrop-blur-[4px]" />
          </motion.div>
        </AnimatePresence>
        <div className="absolute top-[-15%] left-[-5%] w-[100%] md:w-[60%] h-[60%] bg-primary-500/10 dark:bg-primary-400/5 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-15%] right-[-5%] w-[120%] md:w-[70%] h-[70%] bg-indigo-500/10 dark:bg-indigo-400/5 blur-[150px] rounded-full animate-float" />
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </div>

      <div className="relative z-10 flex w-full h-full overflow-hidden">
        {/* Desktop Sidebar */}
        <div className="hidden lg:flex shrink-0 p-4 xl:p-6 h-full">
           <Sidebar view={view} setView={setView} t={t} />
        </div>

        <div className="flex-1 flex flex-col h-full overflow-hidden">
          <Header lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} t={t} />
          
          <main className="flex-1 overflow-y-auto custom-scrollbar px-4 sm:px-6 md:px-10 pt-6 md:pt-10 pb-36 lg:pb-10">
            <div className="max-w-7xl mx-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={view}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  {children}
                </motion.div>
              </AnimatePresence>
            </div>
          </main>
        </div>
      </div>

      {/* Mobile Nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 px-4 pb-10 pt-2 backdrop-blur-md">
        <div className="max-w-md mx-auto relative">
          <div className="relative liquid-glass-heavy border-white/50 dark:border-white/10 shadow-2xl rounded-[2.5rem] flex items-center justify-between p-1.5 h-16 overflow-hidden">
            {navItems.map((item) => {
              const isActive = view === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setView(item.id as ViewType)}
                  className={cn(
                    "relative z-20 flex flex-col items-center justify-center flex-1 h-full transition-all duration-300 rounded-[2rem]",
                    isActive ? "text-white" : "text-slate-500 dark:text-slate-400"
                  )}
                >
                  <item.icon className={cn("w-5 h-5", isActive && "scale-110")} />
                  {isActive && (
                    <motion.div 
                      layoutId="bottomNavActiveBlob"
                      className="absolute inset-0 bg-primary-700 dark:bg-primary-600 rounded-[2rem] -z-10"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Layout;
