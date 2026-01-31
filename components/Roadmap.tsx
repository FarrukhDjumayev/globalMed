
import React from 'react';
import { RoadmapStep } from '../types';
import { Card, Badge, Button, cn } from './UI';
import { 
  CheckCircle2, 
  CircleDot, 
  Clock, 
  ExternalLink,
  Milestone,
  Languages,
  ShieldCheck,
  ChevronRight,
  MapPin,
  Calendar,
  Building2,
  Lock
} from 'lucide-react';
import { motion } from 'framer-motion';

interface RoadmapProps {
  roadmap: RoadmapStep[];
  t: (k: string) => string;
}

const Roadmap: React.FC<RoadmapProps> = ({ roadmap, t }) => {
  return (
    <div className="space-y-12 pb-24 animate-fade-in-up">
      {/* Page Header */}
      <section className="relative flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="max-w-3xl space-y-4">
          <Badge variant="info" className="px-4 py-1.5 tracking-[0.3em] font-black border-primary-500/30">
            2026 NAVIGATOR
          </Badge>
          <h2 className="text-4xl md:text-6xl font-display font-black text-slate-900 dark:text-white tracking-tighter leading-tight">
            MEDICAL CAREER <span className="text-primary-600 italic">ROADMAP</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg md:text-xl font-medium max-w-2xl leading-relaxed">
            {t('roadmap_subtitle')}
          </p>
        </div>
        
        <div className="flex items-center space-x-3 bg-white/40 dark:bg-white/5 border border-white/60 dark:border-white/10 px-6 py-3 rounded-2xl backdrop-blur-xl shadow-lg">
           <Milestone className="w-5 h-5 text-primary-500" />
           <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-700 dark:text-slate-200">{t('verified_data_only')}</span>
        </div>
      </section>

      <div className="relative pt-10">
        {/* Dynamic Timeline Connector */}
        <div className="absolute left-[28px] md:left-[44px] top-10 bottom-10 w-1 bg-slate-200/50 dark:bg-slate-800/50 rounded-full" />
        
        <div className="space-y-16 md:space-y-24">
          {roadmap.length === 0 ? (
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               className="text-center py-40 flex flex-col items-center liquid-glass rounded-[4rem] border-dashed border-2 border-slate-200 dark:border-white/5"
             >
                <Lock className="w-16 h-16 text-slate-300 dark:text-slate-700 mb-6" />
                <h3 className="text-2xl font-display font-black text-slate-400 uppercase tracking-widest">{t('no_data')}</h3>
             </motion.div>
          ) : (
            roadmap.map((step, index) => {
              const isCompleted = step.status === 'Completed';
              const isInProgress = step.status === 'In Progress';
              const isPlanned = step.status === 'Planned';

              return (
                <motion.div 
                  key={step.id} 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={cn(
                    "relative pl-16 md:pl-24 group transition-all duration-700",
                    isCompleted && "opacity-60 grayscale-[0.5]"
                  )}
                >
                  {/* Visual Node */}
                  <div className={cn(
                    "absolute left-0 top-0 w-14 h-14 md:w-20 md:h-20 rounded-[1.5rem] md:rounded-[2.2rem] border-4 md:border-[6px] border-slate-50 dark:border-slate-950 shadow-2xl flex items-center justify-center z-10 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3",
                    isCompleted ? 'bg-slate-500 shadow-slate-500/20' : 
                    isInProgress ? 'bg-primary-600 shadow-primary-600/30' : 
                    'bg-slate-200 dark:bg-slate-800 border-slate-200 dark:border-slate-800'
                  )}>
                    {isCompleted ? <CheckCircle2 className="w-6 h-6 md:w-8 md:h-8 text-white" /> : 
                     isInProgress ? <CircleDot className="w-6 h-6 md:w-8 md:h-8 text-white animate-pulse" /> :
                     <Clock className="w-6 h-6 md:w-8 md:h-8 text-slate-400 dark:text-slate-500" />}
                  </div>

                  <Card className={cn(
                    "p-6 md:p-10 transition-all duration-700 hover:shadow-3xl",
                    isInProgress ? "border-primary-500 shadow-[0_30px_60px_-15px_rgba(12,133,233,0.15)] ring-2 ring-primary-500/20" : "hover:border-slate-300 dark:hover:border-white/20"
                  )}>
                    <div className="flex flex-col xl:flex-row justify-between mb-8 gap-8 items-start">
                      <div className="flex-1 space-y-4">
                        <div className="flex flex-wrap items-center gap-4">
                          <div className="flex items-center space-x-3 bg-white/50 dark:bg-slate-900/50 px-3 py-1.5 rounded-xl border border-white/60 dark:border-white/10 shadow-sm">
                            <img src={step.countryFlag} className="w-6 h-4 object-cover rounded shadow-sm" alt={step.country} />
                            <span className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest">{step.country}</span>
                          </div>
                          <Badge variant={isCompleted ? 'default' : isInProgress ? 'info' : 'warning'}>
                            {step.type}
                          </Badge>
                          {isInProgress && (
                            <Badge variant="success" className="animate-pulse bg-emerald-500/20 border-emerald-500/40">
                              {t('current_step')}
                            </Badge>
                          )}
                        </div>
                        
                        <h3 className="text-3xl md:text-4xl font-display font-black text-slate-900 dark:text-white leading-tight tracking-tight">
                          {step.institution}
                        </h3>
                        
                        <div className="flex items-center text-primary-600 dark:text-primary-400 font-bold text-sm bg-primary-500/5 dark:bg-primary-500/10 w-fit px-4 py-2 rounded-2xl">
                          <Languages className="w-4 h-4 mr-3" />
                          <span className="uppercase tracking-widest text-[10px] mr-2 opacity-60">{t('language_level')}:</span>
                          {step.languageLevel}
                        </div>
                      </div>
                      
                      <div className="xl:text-right shrink-0">
                         <div className="flex flex-col items-start xl:items-end">
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.3em] mb-3">{t('stage_status')}</span>
                            <div className={cn(
                               "px-8 py-3 rounded-2xl text-xs font-black uppercase tracking-widest border",
                               isCompleted ? "bg-slate-100 dark:bg-white/5 text-slate-400 border-slate-200 dark:border-white/10" :
                               isInProgress ? "bg-primary-600 text-white border-primary-700 shadow-xl shadow-primary-900/20" :
                               "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-white/10"
                            )}>
                              {t(step.status.toLowerCase().replace(' ', '_'))}
                            </div>
                         </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 p-6 md:p-8 bg-slate-50/50 dark:bg-slate-950/40 rounded-[2.5rem] border border-white/40 dark:border-white/5">
                      <div className="space-y-2">
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest flex items-center">
                          <Clock className="w-3.5 h-3.5 mr-2" />
                          {t('duration')}
                        </p>
                        <p className="text-sm font-black text-slate-800 dark:text-slate-100">{step.duration}</p>
                      </div>
                      <div className="space-y-2">
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest flex items-center">
                          <Calendar className="w-3.5 h-3.5 mr-2 text-red-500" />
                          {t('deadline')}
                        </p>
                        <p className="text-sm font-black text-red-500">{step.deadline}</p>
                      </div>
                      <div className="space-y-2">
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest flex items-center">
                          <Building2 className="w-3.5 h-3.5 mr-2" />
                          {t('source')}
                        </p>
                        <p className="text-sm font-black text-slate-800 dark:text-slate-100 truncate">{step.source_name}</p>
                      </div>
                      <div className="space-y-2">
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest flex items-center">
                          <ShieldCheck className="w-3.5 h-3.5 mr-2 text-emerald-500" />
                          {t('verified_on')}
                        </p>
                        <p className="text-sm font-black text-emerald-600">{step.last_verified_date}</p>
                      </div>
                    </div>

                    <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-6">
                      <div className="flex items-center text-[9px] font-black text-slate-400 uppercase tracking-[0.4em] italic">
                         Verified Protocol 2026 Cycle
                      </div>
                      <Button 
                        variant={isInProgress ? "primary" : "glass"}
                        onClick={() => window.open(step.official_source_url, '_blank')}
                        className="w-full sm:w-auto h-14 px-8 group/btn rounded-2xl"
                      >
                        <span className="tracking-[0.2em]">{t('learn_more')}</span>
                        <ExternalLink className="ml-3 w-4 h-4 transition-transform group-hover/btn:scale-110 group-hover/btn:-translate-y-1 group-hover/btn:translate-x-1" />
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              );
            })
          )}
        </div>
      </div>

      {/* Footer CTA */}
      <section className="mt-20 py-20 px-10 rounded-[4rem] bg-slate-900 relative overflow-hidden text-center">
         <div className="absolute inset-0 bg-gradient-to-br from-primary-600/20 to-transparent pointer-events-none" />
         <div className="relative z-10 space-y-8">
            <h4 className="text-3xl md:text-5xl font-display font-black text-white tracking-tighter">
              READY TO ACCELERATE?
            </h4>
            <p className="text-lg text-blue-100/60 max-w-xl mx-auto font-medium">
              Join 12,000+ medical professionals navigating the 2026 international pathways with verified precision.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
               <Button size="lg" className="rounded-3xl shadow-2xl">
                 Update My Progress
                 <ChevronRight className="ml-2 w-5 h-5" />
               </Button>
            </div>
         </div>
      </section>
    </div>
  );
};

export default Roadmap;
