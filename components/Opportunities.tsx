
import React, { useState, useMemo } from 'react';
import { Opportunity } from '../types';
import { Card, Badge, Button, Input, SegmentedControl, cn } from './UI';
import { 
  Search, 
  ExternalLink, 
  Globe, 
  MapPin, 
  GraduationCap, 
  Clock, 
  ShieldCheck, 
  XCircle, 
  ChevronRight,
  Gift,
  Building2,
  AlertTriangle,
  RotateCcw,
  Filter,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface OpportunitiesProps {
  opportunities: Opportunity[];
  t: (k: string) => string;
}

const Opportunities: React.FC<OpportunitiesProps> = ({ opportunities, t }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('all');
  const [selectedDegree, setSelectedDegree] = useState('all');
  const [urgencyFilter, setUrgencyFilter] = useState('all');

  const countries = useMemo(() => ['all', ...new Set(opportunities.map(o => o.country))], [opportunities]);
  const degrees = useMemo(() => ['all', ...new Set(opportunities.map(o => o.degree))], [opportunities]);

  const filtered = useMemo(() => {
    return opportunities.filter(op => {
      const matchesSearch = 
        op.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        op.provider.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCountry = selectedCountry === 'all' || op.country === selectedCountry;
      const matchesDegree = selectedDegree === 'all' || op.degree === selectedDegree;
      
      const isUrgent = op.deadline.toLowerCase().includes('soon') || op.deadline.toLowerCase().includes('2025');
      const matchesUrgency = urgencyFilter === 'all' || (urgencyFilter === 'soon' && isUrgent);

      return matchesSearch && matchesCountry && matchesDegree && matchesUrgency;
    });
  }, [opportunities, searchTerm, selectedCountry, selectedDegree, urgencyFilter]);

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCountry('all');
    setSelectedDegree('all');
    setUrgencyFilter('all');
  };

  const hasActiveFilters = searchTerm !== '' || selectedCountry !== 'all' || selectedDegree !== 'all' || urgencyFilter !== 'all';

  return (
    <div className="space-y-10 pb-24 animate-fade-in-up">
      {/* Page Header */}
      <section className="relative flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="max-w-3xl space-y-4">
          <Badge variant="info" className="px-4 py-1.5 tracking-[0.3em] font-black border-primary-500/30">
            2026 GRANTS
          </Badge>
          <h2 className="text-4xl md:text-6xl font-display font-black text-slate-900 dark:text-white tracking-tighter leading-tight">
            SCHOLARSHIPS & <span className="text-primary-600 italic">GRANTS</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg md:text-xl font-medium max-w-2xl leading-relaxed">
            {t('opportunity_subtitle')}
          </p>
        </div>
      </section>

      {/* Enhanced Filter Control Center */}
      <div className="space-y-6">
        <Card className="p-6 md:p-8 bg-white/40 dark:bg-slate-900/40 border-white/60 dark:border-white/5 backdrop-blur-2xl rounded-[2.5rem] shadow-2xl relative overflow-visible">
          <div className="flex flex-col space-y-8">
            <div className="flex flex-col xl:flex-row gap-6">
              <div className="flex-1">
                <Input 
                  icon={<Search className="w-5 h-5" />}
                  placeholder={t('search_placeholder')}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="rounded-3xl"
                />
              </div>
              
              <div className="flex flex-col sm:flex-row items-center gap-4">
                 <div className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center shrink-0">
                    <Sparkles className="w-3.5 h-3.5 mr-2 text-primary-500" />
                    Priority:
                 </div>
                 <SegmentedControl 
                    value={urgencyFilter}
                    onChange={setUrgencyFilter}
                    options={[
                      { value: 'all', label: 'All Cycles' },
                      { value: 'soon', label: 'Urgent Only', icon: <AlertTriangle className="w-3.5 h-3.5" /> }
                    ]}
                 />
                 <AnimatePresence>
                  {hasActiveFilters && (
                    <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}>
                      <Button 
                        variant="ghost" 
                        onClick={resetFilters}
                        className="rounded-2xl h-12 md:h-14 px-5 bg-slate-200/50 dark:bg-white/5 group"
                      >
                        <RotateCcw className="w-4 h-4 text-slate-500 group-hover:rotate-180 transition-transform duration-500" />
                      </Button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-slate-200/50 dark:border-white/5">
              <div className="flex items-center text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                <Filter className="w-4 h-4 mr-3" />
                Region & Criteria
              </div>
              
              <div className="flex flex-wrap gap-4">
                <div className="relative group/sel">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-primary-500/10 flex items-center justify-center pointer-events-none group-hover/sel:scale-110 transition-transform">
                    <MapPin className="w-3.5 h-3.5 text-primary-600 dark:text-primary-400" />
                  </div>
                  <select 
                    value={selectedCountry}
                    onChange={(e) => setSelectedCountry(e.target.value)}
                    className="h-12 md:h-14 pl-14 pr-10 rounded-2xl border border-slate-200/50 dark:border-white/10 bg-white/60 dark:bg-slate-950/60 text-[10px] font-black uppercase tracking-widest appearance-none cursor-pointer focus:ring-4 focus:ring-primary-500/10 transition-all hover:border-primary-500/30 dark:text-white"
                  >
                    <option value="all">Global (All Locations)</option>
                    {countries.filter(c => c !== 'all').map(c => <option key={c} value={c} className="bg-white dark:bg-slate-900">{c}</option>)}
                  </select>
                </div>

                <div className="relative group/sel">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center pointer-events-none group-hover/sel:scale-110 transition-transform">
                    <GraduationCap className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <select 
                    value={selectedDegree}
                    onChange={(e) => setSelectedDegree(e.target.value)}
                    className="h-12 md:h-14 pl-14 pr-10 rounded-2xl border border-slate-200/50 dark:border-white/10 bg-white/60 dark:bg-slate-950/60 text-[10px] font-black uppercase tracking-widest appearance-none cursor-pointer focus:ring-4 focus:ring-primary-500/10 transition-all hover:border-primary-500/30 dark:text-white"
                  >
                    <option value="all">Academic Level (All)</option>
                    {degrees.filter(d => d !== 'all').map(d => <option key={d} value={d} className="bg-white dark:bg-slate-900">{d}</option>)}
                  </select>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
        <AnimatePresence mode="popLayout">
          {filtered.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="col-span-full py-24 md:py-40 flex flex-col items-center justify-center text-center liquid-glass rounded-[4rem] border-dashed border-2 border-slate-200 dark:border-white/5"
            >
              <XCircle className="w-16 h-16 text-slate-300 dark:text-slate-600 mb-6" />
              <h3 className="text-2xl font-display font-black text-slate-900 dark:text-white mb-4">{t('no_data')}</h3>
              <Button 
                variant="ghost" 
                className="rounded-full px-8 py-3 text-xs font-black tracking-widest"
                onClick={resetFilters}
              >
                Reset All Parameters
              </Button>
            </motion.div>
          ) : (
            filtered.map(op => {
              const isUrgent = op.deadline.toLowerCase().includes('soon') || op.deadline.toLowerCase().includes('2025');
              return (
                <motion.div layout key={op.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
                  <Card className={cn(
                    "group relative overflow-hidden flex flex-col h-full border-white/60 dark:border-white/5 transition-all duration-700 hover:border-primary-500/50 shadow-xl",
                    isUrgent ? "border-l-4 border-l-red-500" : "border-l-4 border-l-primary-600"
                  )}>
                    <div className="p-6 md:p-10 flex flex-col h-full">
                      <div className="flex justify-between items-start mb-8">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-4">
                            <Badge variant={isUrgent ? "warning" : "info"} className="px-3 py-1 text-[8px] font-black uppercase tracking-[0.2em]">
                              {op.degree}
                            </Badge>
                            {isUrgent && (
                              <Badge variant="error" className="px-3 py-1 text-[8px] font-black uppercase tracking-[0.2em] animate-pulse">
                                Urgent
                              </Badge>
                            )}
                          </div>
                          <h3 className="text-2xl md:text-3xl font-display font-black text-slate-900 dark:text-white leading-[1.1] tracking-tight group-hover:text-primary-700 dark:group-hover:text-primary-400 transition-colors">
                            {op.name}
                          </h3>
                        </div>
                        <div className="w-14 h-14 bg-primary-100 dark:bg-white/5 rounded-2xl flex items-center justify-center shrink-0 shadow-lg">
                           <Globe className="w-7 h-7 text-primary-600 dark:text-primary-400" />
                        </div>
                      </div>

                      <div className="bg-slate-50/50 dark:bg-white/5 p-6 rounded-3xl border border-white/40 dark:border-white/5 mb-8">
                         <div className="flex items-start space-x-4">
                            <Gift className="w-5 h-5 text-emerald-500 shrink-0 mt-1" />
                            <p className="text-sm font-medium text-slate-600 dark:text-slate-300 leading-relaxed">
                               {op.benefits}
                            </p>
                         </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mb-10 mt-auto">
                        <div className="bg-white/40 dark:bg-slate-950/40 p-5 rounded-2xl border border-white/40 dark:border-white/5">
                          <p className="text-[9px] font-black text-slate-400 uppercase mb-2 tracking-widest flex items-center">
                            <Building2 className="w-3.5 h-3.5 mr-2" />
                            {t('provider')}
                          </p>
                          <p className="text-xs font-black text-slate-800 dark:text-slate-100 truncate">
                            {op.provider}
                          </p>
                        </div>
                        <div className="bg-white/40 dark:bg-slate-950/40 p-5 rounded-2xl border border-white/40 dark:border-white/5">
                          <p className="text-[9px] font-black text-slate-400 uppercase mb-2 tracking-widest flex items-center">
                            <Clock className="w-3.5 h-3.5 mr-2" />
                            {t('deadline')}
                          </p>
                          <p className={cn("text-xs font-black", isUrgent ? "text-red-500" : "text-slate-800 dark:text-slate-100")}>
                            {op.deadline}
                          </p>
                        </div>
                      </div>

                      <div className="pt-8 border-t border-slate-200/50 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                        <div className="flex items-center space-x-4">
                          <div className="flex flex-col">
                            <span className="text-[8px] font-black text-slate-400 uppercase tracking-[0.3em] mb-1">{t('source')}</span>
                            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center">
                              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 mr-2" />
                              {op.source_name}
                            </span>
                          </div>
                        </div>

                        <Button 
                          variant="primary" 
                          size="lg"
                          className="rounded-2xl h-14 group/btn"
                          onClick={() => window.open(op.official_source_url, '_blank')}
                        >
                          {t('apply_now')}
                          <ExternalLink className="ml-3 w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>

      {filtered.length > 0 && (
        <div className="flex justify-center mt-12">
          <Button variant="glass" size="lg" className="rounded-full px-12 py-5 border-white/40 dark:border-white/10">
            <span className="text-xs font-black tracking-[0.3em]">LOAD MORE GRANTS</span>
            <ChevronRight className="ml-3 w-5 h-5 text-primary-500" />
          </Button>
        </div>
      )}
    </div>
  );
};

export default Opportunities;
