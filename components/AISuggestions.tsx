
import React, { useState, useEffect } from 'react';
import { getMedicalRecommendations } from '../services/geminiService';
import { Language } from '../types';
import { Sparkles, X, BrainCircuit, Bot, ArrowRight, RefreshCw, Zap } from 'lucide-react';
import { Card, Button, Badge, cn } from './UI';

interface AISuggestionsProps {
  data: any;
  lang: Language;
  t: (k: string) => string;
}

const AISuggestions: React.FC<AISuggestionsProps> = ({ data, lang, t }) => {
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const fetchRecommendations = async () => {
    setLoading(true);
    const pool = [...data.opportunities, ...data.roadmap, ...data.internships];
    const recs = await getMedicalRecommendations(`Medical student profile for ${lang} language, looking for 2026 programs`, pool);
    
    const enriched = recs.map((r: any) => {
      const item = pool.find(i => i.id === r.id);
      return item ? { ...item, aiReason: r.reason } : null;
    }).filter(Boolean);

    setRecommendations(enriched);
    setLoading(false);
  };

  useEffect(() => {
    if (isOpen && recommendations.length === 0) {
      fetchRecommendations();
    }
  }, [isOpen]);

  return (
    <div className={cn(
      'fixed bottom-8 right-8 z-[70] transition-all duration-500 ease-in-out',
      isOpen ? 'w-[calc(100vw-4rem)] md:w-[420px]' : 'w-20 h-20'
    )}>
      {isOpen ? (
        <Card className="flex flex-col h-[600px] shadow-3xl border-slate-200/50 dark:border-slate-700/50 glass animate-in zoom-in-95 duration-300">
          <div className="bg-slate-950 p-6 text-white flex justify-between items-center shrink-0">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-900/40">
                <BrainCircuit className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-display font-black text-xs uppercase tracking-widest">{t('ai_suggestions')}</h4>
                <div className="flex items-center text-[9px] text-primary-400 font-bold tracking-widest uppercase">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2 animate-pulse" />
                  Gemini Flash 3.0 Active
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 rounded-full p-2 transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/30 dark:bg-slate-900/30">
            {loading ? (
              <div className="flex flex-col items-center justify-center h-full space-y-8">
                <div className="relative">
                  <div className="w-16 h-16 border-[5px] border-slate-200 dark:border-slate-800 rounded-full" />
                  <div className="absolute top-0 left-0 w-16 h-16 border-[5px] border-primary-500 border-t-transparent rounded-full animate-spin" />
                  <Bot className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-7 text-primary-500 animate-pulse" />
                </div>
                <div className="text-center">
                  <p className="text-xs font-black text-slate-500 animate-pulse tracking-widest uppercase mb-2">{t('ai_scanning')}</p>
                  <p className="text-[10px] text-slate-400 font-medium italic">{t('ai_cross_ref')}</p>
                </div>
              </div>
            ) : recommendations.length === 0 ? (
              <div className="text-center py-20 bg-white/50 dark:bg-slate-800/50 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700">
                <Sparkles className="w-12 h-12 text-slate-300 mx-auto mb-6" />
                <p className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-tight">{t('ai_no_insights')}</p>
                <Button variant="ghost" size="sm" onClick={fetchRecommendations} className="mt-4 uppercase tracking-widest">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  {t('ai_refresh')}
                </Button>
              </div>
            ) : (
              recommendations.map((item, idx) => (
                <div key={idx} className="bg-white dark:bg-slate-950 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 group hover:ring-2 hover:ring-primary-500/20 transition-all">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
                      <Zap className="w-4 h-4 text-blue-500" />
                    </div>
                    <Badge variant="info" className="text-[8px] font-black">{t('ai_strategic_rec')}</Badge>
                  </div>
                  
                  <h4 className="font-display font-black text-slate-900 dark:text-slate-100 text-base mb-3 leading-snug group-hover:text-primary-700 dark:group-hover:text-primary-400 transition-colors">
                    {item.name || item.institution || item.position}
                  </h4>
                  
                  <div className="bg-slate-50 dark:bg-slate-900/80 p-4 rounded-2xl mb-5 border-l-4 border-primary-500">
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed font-medium italic">
                      "{item.aiReason}"
                    </p>
                  </div>

                  <Button 
                    className="w-full justify-between group/btn py-3 text-[10px] tracking-[0.2em]"
                    onClick={() => window.open(item.official_source_url, '_blank')}
                  >
                    {t('ai_explore_portal')}
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              ))
            )}
          </div>
          
          <div className="p-5 bg-slate-950 border-t border-white/5 text-[9px] text-center text-slate-500 font-black uppercase tracking-[0.3em]">
             {t('ai_engine_version')}
          </div>
        </Card>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-20 h-20 bg-primary-700 dark:bg-primary-600 text-white rounded-[2rem] shadow-3xl flex items-center justify-center text-4xl hover:scale-110 active:scale-95 transition-all group relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          <BrainCircuit className="relative z-10 w-10 h-10" />
          <div className="absolute top-4 right-4 w-3.5 h-3.5 bg-primary-400 rounded-full border-2 border-primary-900 animate-ping opacity-75" />
          <div className="absolute top-4 right-4 w-3.5 h-3.5 bg-primary-400 rounded-full border-2 border-primary-900" />
        </button>
      )}
    </div>
  );
};

export default AISuggestions;
