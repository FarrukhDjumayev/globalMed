
import React, { useState, useMemo } from 'react';
import { Certificate } from '../types';
import { Card, Badge, Button, Input, SegmentedControl, cn } from './UI';
import { 
  Award, 
  ExternalLink, 
  ShieldCheck, 
  Search, 
  MapPin, 
  Layers, 
  XCircle, 
  ChevronRight,
  FileText,
  Filter,
  RotateCcw,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface CertificatesProps {
  certificates: Certificate[];
  t: (k: string) => string;
}

const Certificates: React.FC<CertificatesProps> = ({ certificates, t }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('all');
  const [selectedType, setSelectedType] = useState('all');

  const countries = useMemo(() => ['all', ...new Set(certificates.map(c => c.country))], [certificates]);
  const types = useMemo(() => ['all', ...new Set(certificates.map(c => c.type))], [certificates]);

  const filteredCertificates = useMemo(() => {
    return certificates.filter(cert => {
      const matchesSearch = 
        cert.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cert.provider.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCountry = selectedCountry === 'all' || cert.country === selectedCountry;
      const matchesType = selectedType === 'all' || cert.type === selectedType;

      return matchesSearch && matchesCountry && matchesType;
    });
  }, [certificates, searchTerm, selectedCountry, selectedType]);

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCountry('all');
    setSelectedType('all');
  };

  const hasActiveFilters = searchTerm !== '' || selectedCountry !== 'all' || selectedType !== 'all';

  return (
    <div className="space-y-10 pb-24 animate-fade-in-up">
      {/* Page Header */}
      <section className="relative flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="max-w-3xl space-y-4">
          <Badge variant="info" className="px-4 py-1.5 tracking-[0.3em] font-black border-primary-500/30">
            2026 CREDENTIALS
          </Badge>
          <h2 className="text-4xl md:text-6xl font-display font-black text-slate-900 dark:text-white tracking-tighter leading-tight">
            MEDICAL <span className="text-primary-600 italic">CERTIFICATES</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg md:text-xl font-medium max-w-2xl leading-relaxed">
            {t('cert_subtitle')}
          </p>
        </div>
      </section>

      {/* Enhanced Certificates Filter Panel */}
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
                  Mode:
               </div>
               <SegmentedControl 
                  value={selectedType}
                  onChange={setSelectedType}
                  options={[
                    { value: 'all', label: 'All Exams' },
                    { value: 'Exam-based', label: 'Exams', icon: <Award className="w-3.5 h-3.5" /> },
                    { value: 'Clinical', label: 'Clinical', icon: <ShieldCheck className="w-3.5 h-3.5" /> }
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
              Categorization:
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
                  <option value="all">Any Global Region</option>
                  {countries.filter(c => c !== 'all').map(c => <option key={c} value={c} className="bg-white dark:bg-slate-900">{c}</option>)}
                </select>
              </div>

              <div className="relative group/sel">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center pointer-events-none group-hover/sel:scale-110 transition-transform">
                  <Layers className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                </div>
                <select 
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="h-12 md:h-14 pl-14 pr-10 rounded-2xl border border-slate-200/50 dark:border-white/10 bg-white/60 dark:bg-slate-950/60 text-[10px] font-black uppercase tracking-widest appearance-none cursor-pointer focus:ring-4 focus:ring-primary-500/10 transition-all hover:border-primary-500/30 dark:text-white"
                >
                  <option value="all">Validation Type (All)</option>
                  {types.filter(s => s !== 'all').map(s => <option key={s} value={s} className="bg-white dark:bg-slate-900">{s}</option>)}
                </select>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Main Grid Area */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
        <AnimatePresence mode="popLayout">
          {filteredCertificates.length === 0 ? (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="col-span-full py-24 md:py-40 flex flex-col items-center justify-center text-center liquid-glass rounded-[4rem] border-dashed border-2 border-slate-200 dark:border-white/5">
              <XCircle className="w-16 h-16 text-slate-300 dark:text-slate-600 mb-6" />
              <h3 className="text-2xl font-display font-black text-slate-900 dark:text-white mb-4">{t('no_data')}</h3>
              <Button variant="ghost" className="rounded-full px-8 py-3 text-xs font-black tracking-widest" onClick={resetFilters}>
                Clear All Filter States
              </Button>
            </motion.div>
          ) : (
            filteredCertificates.map(cert => (
              <motion.div layout key={cert.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
                <Card className="group h-full flex flex-col hover:border-primary-500/50 transition-all duration-700 shadow-xl p-0 overflow-hidden">
                  <div className="p-8 flex flex-col h-full">
                    <div className="flex justify-between items-start mb-8">
                      <div className="w-14 h-14 bg-primary-100 dark:bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-primary-600 transition-all duration-500 group-hover:rotate-6">
                        <Award className="w-7 h-7 text-primary-700 dark:text-primary-400 group-hover:text-white" />
                      </div>
                      <Badge variant="info" className="px-2.5 py-1 text-[8px] font-black uppercase tracking-widest">
                        {cert.type}
                      </Badge>
                    </div>

                    <div className="flex-1">
                      <h3 className="text-xl md:text-2xl font-display font-black text-slate-900 dark:text-white mb-4 leading-tight group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                        {cert.name}
                      </h3>
                      <div className="space-y-3 mb-10">
                        <div className="flex items-center text-slate-500 dark:text-slate-400 font-bold text-xs">
                          <FileText className="w-4 h-4 mr-3 text-primary-500/70" />
                          <span className="uppercase tracking-widest text-[10px]">{t('issued_by')}</span>
                          <span className="ml-2 text-slate-700 dark:text-slate-200">{cert.provider}</span>
                        </div>
                        <div className="flex items-center text-slate-400 font-bold text-[10px] uppercase tracking-widest">
                          <MapPin className="w-3.5 h-3.5 mr-2.5" />
                          {cert.country}
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-slate-100 dark:border-white/5 space-y-6">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-2">
                          <ShieldCheck className="w-4 h-4 text-emerald-500" />
                          <div className="flex flex-col">
                            <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Verified Cycle</span>
                            <span className="text-[9px] font-bold text-slate-500">{cert.last_verified_date}</span>
                          </div>
                        </div>
                        <Badge variant="success" className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20">Official</Badge>
                      </div>
                      <Button variant="glass" className="w-full rounded-2xl h-12 border-white/40 dark:border-white/10 group/btn" onClick={() => window.open(cert.official_source_url, '_blank')}>
                        <span className="text-[10px] font-black tracking-widest">{t('view_download')}</span>
                        <ExternalLink className="ml-2 w-4 h-4 text-primary-500 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Certificates;
