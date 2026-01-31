
import React, { useState, useMemo } from 'react';
import { Internship } from '../types';
import { Card, Badge, Button, Input, SegmentedControl, cn } from './UI';
import { 
  MapPin, 
  ExternalLink, 
  Clock, 
  Search, 
  ShieldCheck,
  XCircle,
  Stethoscope,
  Filter,
  RotateCcw,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface PracticeProps {
  internships: Internship[];
  t: (k: string) => string;
}

const Practice: React.FC<PracticeProps> = ({ internships, t }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('all');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [durationFilter, setDurationFilter] = useState('all');

  const countries = useMemo(() => ['all', ...new Set(internships.map(i => i.country))], [internships]);
  const specialties = useMemo(() => ['all', ...new Set(internships.map(i => i.specialty))], [internships]);

  const filteredInternships = useMemo(() => {
    return internships.filter(intern => {
      const matchesSearch = 
        intern.institution.toLowerCase().includes(searchTerm.toLowerCase()) ||
        intern.specialty.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCountry = selectedCountry === 'all' || intern.country === selectedCountry;
      const matchesSpecialty = selectedSpecialty === 'all' || intern.specialty === selectedSpecialty;
      
      let matchesDuration = true;
      if (durationFilter === 'short') {
        matchesDuration = intern.duration.toLowerCase().includes('week') || 
                          (intern.duration.toLowerCase().includes('month') && parseInt(intern.duration) < 3);
      } else if (durationFilter === 'long') {
        matchesDuration = intern.duration.toLowerCase().includes('month') && parseInt(intern.duration) >= 6;
      }

      return matchesSearch && matchesCountry && matchesSpecialty && matchesDuration;
    });
  }, [internships, searchTerm, selectedCountry, selectedSpecialty, durationFilter]);

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCountry('all');
    setSelectedSpecialty('all');
    setDurationFilter('all');
  };

  const hasActiveFilters = searchTerm !== '' || selectedCountry !== 'all' || selectedSpecialty !== 'all' || durationFilter !== 'all';

  return (
    <div className="space-y-10 pb-24 animate-fade-in-up">
      {/* Page Header */}
      <section className="relative flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="max-w-3xl space-y-4">
          <Badge variant="success" className="px-4 py-1.5 tracking-[0.3em] font-black border-emerald-500/30">
            2026 Clinical Placements
          </Badge>
          <h2 className="text-4xl md:text-6xl font-display font-black text-slate-900 dark:text-white tracking-tighter leading-tight">
            PRACTICE & <span className="text-primary-600 italic">INTERNSHIPS</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg md:text-xl font-medium max-w-2xl leading-relaxed">
            {t('practice_subtitle')}
          </p>
        </div>
      </section>

      {/* Enhanced Practice Filter Control Panel */}
      <Card className="p-6 md:p-8 bg-white/40 dark:bg-slate-900/40 border-white/60 dark:border-white/5 backdrop-blur-2xl rounded-[2.5rem] shadow-2xl">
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
                  Duration:
               </div>
               <SegmentedControl 
                  value={durationFilter}
                  onChange={setDurationFilter}
                  options={[
                    { value: 'all', label: 'All Terms' },
                    { value: 'short', label: 'Short-term', icon: <Clock className="w-3.5 h-3.5" /> },
                    { value: 'long', label: '6 mo+', icon: <ShieldCheck className="w-3.5 h-3.5" /> }
                  ]}
               />
               <AnimatePresence>
                {hasActiveFilters && (
                  <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}>
                    <Button onClick={resetFilters} variant="ghost" className="rounded-2xl h-12 md:h-14 px-5 bg-slate-200/50 dark:bg-white/5 group">
                      <RotateCcw className="w-4 h-4 text-slate-500 group-hover:rotate-180 transition-transform duration-500" />
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-slate-200/50 dark:border-white/5">
            <div className="flex items-center text-[10px] font-black text-slate-400 uppercase tracking-widest mr-2">
              <Filter className="w-4 h-4 mr-3" />
              Clinical Focus:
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
                  <option value="all">Any Global Location</option>
                  {countries.filter(c => c !== 'all').map(c => <option key={c} value={c} className="bg-white dark:bg-slate-900">{c}</option>)}
                </select>
              </div>

              <div className="relative group/sel">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center pointer-events-none group-hover/sel:scale-110 transition-transform">
                  <Stethoscope className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <select 
                  value={selectedSpecialty}
                  onChange={(e) => setSelectedSpecialty(e.target.value)}
                  className="h-12 md:h-14 pl-14 pr-10 rounded-2xl border border-slate-200/50 dark:border-white/10 bg-white/60 dark:bg-slate-950/60 text-[10px] font-black uppercase tracking-widest appearance-none cursor-pointer focus:ring-4 focus:ring-primary-500/10 transition-all hover:border-primary-500/30 dark:text-white"
                >
                  <option value="all">Any Clinical Specialty</option>
                  {specialties.filter(s => s !== 'all').map(s => <option key={s} value={s} className="bg-white dark:bg-slate-900">{s}</option>)}
                </select>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-start">
        <AnimatePresence mode="popLayout">
          {filteredInternships.length === 0 ? (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="col-span-full py-24 md:py-40 flex flex-col items-center justify-center text-center liquid-glass rounded-[4rem] border-dashed border-2 border-slate-200 dark:border-white/5">
              <XCircle className="w-16 h-16 text-slate-300 dark:text-slate-600 mb-6" />
              <h3 className="text-2xl font-display font-black text-slate-900 dark:text-white mb-4">{t('no_data')}</h3>
              <Button variant="ghost" className="rounded-full px-8 py-3 text-xs font-black tracking-widest" onClick={resetFilters}>
                Reset Filter Parameters
              </Button>
            </motion.div>
          ) : (
            filteredInternships.map((intern) => {
              const isUrgent = intern.deadline?.toLowerCase().includes('soon') || intern.deadline?.toLowerCase().includes('2025');
              return (
                <motion.div layout key={intern.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }}>
                  <Card className={cn(
                    "group relative overflow-hidden flex flex-col h-full border-white/60 dark:border-white/5 transition-all duration-700",
                    isUrgent ? "border-l-4 border-l-amber-500" : "border-l-4 border-l-emerald-500"
                  )}>
                    <div className="p-6 md:p-8 flex flex-col h-full">
                      <div className="flex justify-between items-start mb-6 gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-3">
                            <Badge variant={isUrgent ? "warning" : "success"} className="px-2 py-0.5 text-[8px] font-black uppercase tracking-widest">
                              {isUrgent ? 'Filling Fast' : 'Verified Open'}
                            </Badge>
                            <span className="text-[10px] font-bold text-slate-400 ml-2">Verified 2026</span>
                          </div>
                          <h3 className="text-xl md:text-2xl font-display font-black text-slate-900 dark:text-white leading-tight group-hover:text-primary-600 transition-colors">
                            {intern.institution}
                          </h3>
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-white/50 dark:bg-slate-950/50 border border-slate-200 dark:border-white/10 flex items-center justify-center shadow-md overflow-hidden shrink-0">
                          <img src={intern.countryFlag} alt={intern.country} className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all" />
                        </div>
                      </div>

                      <div className="space-y-3 mb-8">
                        <div className="flex items-center text-slate-700 dark:text-slate-300 font-bold text-sm">
                          <Stethoscope className="w-4 h-4 mr-3 text-primary-500" />
                          {intern.specialty}
                        </div>
                        <div className="flex items-center text-slate-500 dark:text-slate-400 font-bold text-[10px] uppercase tracking-widest">
                          <MapPin className="w-3.5 h-3.5 mr-2.5" />
                          {intern.country} • {intern.duration}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3 mb-8 mt-auto">
                        <div className="bg-white/30 dark:bg-slate-950/30 p-4 rounded-2xl border border-white/40 dark:border-white/5">
                          <p className="text-[8px] font-black text-slate-400 uppercase mb-1 tracking-widest flex items-center">
                            <Clock className="w-3 h-3 mr-1.5" />
                            {t('duration')}
                          </p>
                          <p className="text-xs font-black text-slate-800 dark:text-slate-100">{intern.duration}</p>
                        </div>
                        <div className="bg-white/30 dark:bg-slate-950/30 p-4 rounded-2xl border border-white/40 dark:border-white/5">
                          <p className="text-[8px] font-black text-slate-400 uppercase mb-1 tracking-widest">Provider</p>
                          <p className="text-xs font-black text-slate-800 dark:text-slate-100 truncate">{intern.source_name}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-6 border-t border-slate-200/50 dark:border-white/10">
                        <div className="flex items-center space-x-3">
                           <ShieldCheck className="w-4 h-4 text-emerald-500" />
                           <div className="flex flex-col">
                              <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Verified on</span>
                              <span className="text-[10px] font-bold text-slate-500">{intern.last_verified_date}</span>
                           </div>
                        </div>
                        <Button variant="primary" size="sm" className="rounded-xl px-6 h-11" onClick={() => window.open(intern.official_source_url, '_blank')}>
                          {t('apply_now')}
                          <ExternalLink className="ml-2 w-3.5 h-3.5" />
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
    </div>
  );
};

export default Practice;
