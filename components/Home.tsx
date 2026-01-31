
import React, { useMemo } from 'react';
import { ViewType } from '../types';
import { Card, Button, Badge, cn } from './UI';
import { 
  ArrowUpRight, 
  Sparkles, 
  Target, 
  Zap, 
  Clock, 
  ShieldCheck,
  Globe,
  Activity,
  ChevronRight,
  TrendingUp,
  GraduationCap,
  FileBadge,
  Stethoscope,
  BriefcaseMedical,
  AlertTriangle,
  ArrowRight
} from 'lucide-react';
import { motion } from 'framer-motion';

interface HomeProps {
  setView: (v: ViewType) => void;
  t: (k: string) => string;
  data: any;
}

const Home: React.FC<HomeProps> = ({ setView, t, data }) => {
  const stats = [
    { label: t('stats_scholarships'), value: data.opportunities.length, icon: Sparkles, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { label: t('stats_jobs'), value: data.jobs.length, icon: Target, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { label: t('stats_certs'), value: data.certificates.length, icon: Zap, color: 'text-purple-500', bg: 'bg-purple-500/10' },
  ];

  const shortcuts = [
    { id: 'opportunities', label: t('opportunities'), icon: GraduationCap, color: 'from-blue-600 to-blue-400' },
    { id: 'practice', label: t('practice'), icon: Stethoscope, color: 'from-emerald-600 to-emerald-400' },
    { id: 'jobs', label: t('jobs'), icon: BriefcaseMedical, color: 'from-indigo-600 to-indigo-400' },
    { id: 'certificates', label: t('certificates'), icon: FileBadge, color: 'from-purple-600 to-purple-400' },
  ];

  const urgentItems = useMemo(() => {
    const all = [...data.opportunities, ...data.jobs, ...data.internships];
    return all.filter(item => 
      item.deadline?.toLowerCase().includes('soon') || 
      item.deadline?.toLowerCase().includes('2025')
    ).slice(0, 3);
  }, [data]);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-12 md:space-y-20 pb-24"
    >
      {/* 1. Hero Header */}
      <section className="relative min-h-[500px] lg:min-h-[600px] flex items-center rounded-[2.5rem] lg:rounded-[4rem] overflow-hidden group shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-primary-950 to-slate-900 z-0" />
        
        <div className="relative z-20 w-full px-6 sm:px-12 md:px-16 py-16">
          <motion.div variants={item} className="inline-flex items-center bg-white/10 border border-white/20 backdrop-blur-2xl px-5 py-2 rounded-full mb-8 shadow-xl">
            <Activity className="w-3.5 h-3.5 text-emerald-400 mr-2.5 animate-pulse" />
            <span className="text-[8px] font-black uppercase tracking-[0.4em] text-white/90">{t('hero_badge')}</span>
          </motion.div>
          
          <motion.h2 variants={item} className="text-4xl sm:text-6xl lg:text-[90px] font-display font-black text-white mb-8 leading-[1] tracking-tighter">
            {t('hero_title_1')} <span className="text-primary-400 italic">{t('hero_title_2')}</span><br/>
            {t('hero_title_3')}
          </motion.h2>
          
          <motion.p variants={item} className="text-base md:text-lg text-blue-100/70 mb-10 max-w-xl font-medium leading-relaxed">
            {t('hero_desc')}
          </motion.p>
          
          <motion.div variants={item} className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" onClick={() => setView('roadmap')} className="group/btn relative overflow-hidden rounded-2xl">
              <span className="relative z-10 flex items-center">
                {t('btn_build_roadmap')}
                <ArrowUpRight className="ml-2.5 w-5 h-5 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
              </span>
            </Button>
            <Button size="lg" variant="glass" onClick={() => setView('opportunities')} className="border-white/10 hover:border-white/20 rounded-2xl">
              {t('btn_browse_grants')}
              <Globe className="ml-2.5 w-5 h-5 text-primary-400" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* 2. Stats Dashboard */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {stats.map((s, idx) => (
          <Card key={idx} className="group p-8 md:p-10 text-center flex flex-col items-center border-white/20 hover:border-primary-500/30 transition-all duration-500">
            <div className={cn('w-16 h-16 md:w-20 md:h-20 rounded-[1.8rem] flex items-center justify-center mb-6 shadow-xl', s.bg)}>
              <s.icon className={cn('w-8 h-8 md:w-10 md:h-10', s.color)} />
            </div>
            <p className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.3em] mb-3">{s.label}</p>
            <p className="text-5xl md:text-6xl font-display font-black text-slate-900 dark:text-white tracking-tighter">{s.value}</p>
            <div className="flex items-center text-[8px] font-bold text-emerald-500 uppercase tracking-widest mt-4">
               <ShieldCheck className="w-3 h-3 mr-2" />
               {t('verified_data_only')}
            </div>
          </Card>
        ))}
      </section>

      {/* 3. Shortcuts */}
      <section className="space-y-8">
        <div className="px-2">
          <h3 className="text-2xl font-display font-black text-slate-900 dark:text-white tracking-tight">{t('home_shortcuts_title')}</h3>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{t('home_shortcuts_subtitle')}</p>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {shortcuts.map((shortcut) => (
            <button 
              key={shortcut.id}
              onClick={() => setView(shortcut.id as ViewType)}
              className="group relative h-40 md:h-48 rounded-[2rem] overflow-hidden shadow-lg transition-all duration-500 hover:scale-[1.03] active:scale-95"
            >
              <div className={cn("absolute inset-0 bg-gradient-to-br opacity-90 group-hover:opacity-100", shortcut.color)} />
              <div className="relative z-10 h-full p-6 md:p-8 flex flex-col justify-between items-center text-center">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-6 transition-transform">
                  <shortcut.icon className="w-6 h-6 md:w-8 md:h-8 text-white" />
                </div>
                <span className="text-[10px] md:text-xs font-black text-white uppercase tracking-[0.2em] leading-tight px-1">{shortcut.label}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 4. Footer Banner */}
      <section className="bg-slate-950 p-10 md:p-16 rounded-[3rem] relative overflow-hidden flex flex-col items-center justify-center text-center">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-800/10 via-transparent to-primary-950/20 z-0" />
        <div className="relative z-10 space-y-8 max-w-2xl">
          <div className="inline-flex items-center space-x-2 bg-white/5 px-4 py-1.5 rounded-full border border-white/10">
             <ShieldCheck className="w-4 h-4 text-emerald-400" />
             <span className="text-[8px] font-black text-white uppercase tracking-[0.4em]">{t('verification_engine_title')}</span>
          </div>
          <h3 className="text-3xl md:text-5xl font-display font-black tracking-tighter text-white leading-tight">
            THE TRUST LAYER OF <span className="text-primary-400">MODERN MEDICINE</span>
          </h3>
          <p className="text-base md:text-lg text-blue-100/60 leading-relaxed font-medium">
            {t('verification_engine_desc')}
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <div className="flex items-center space-x-3 bg-white/5 backdrop-blur-xl px-6 py-4 rounded-2xl border border-white/10">
              <Globe className="w-5 h-5 text-primary-400" />
              <div className="text-left">
                <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest">{t('portals_synced')}</p>
                <p className="text-xs font-black text-white tracking-tight">WHO / NHS / GMC / DAAD</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Home;
