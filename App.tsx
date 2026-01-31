
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Language, 
  ViewType, 
  Theme 
} from './types';
import { TRANSLATIONS } from './translations';
import { SEED_ROADMAP } from './roadmap_constants';
import { SEED_OPPORTUNITIES } from './opportunities_constants';
import { SEED_INTERNSHIPS } from './practice_constants';
import { SEED_JOBS } from './jobs_constants';
import { SEED_CERTIFICATES } from './certificates_constants';

import Layout from './components/Layout';
import Home from './components/Home';
import Roadmap from './components/Roadmap';
import Opportunities from './components/Opportunities';
import Certificates from './components/Certificates';
import Practice from './components/Practice';
import Jobs from './components/Jobs';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');
  const [view, setView] = useState<ViewType>('home');
  const [theme, setTheme] = useState<Theme>('light');
  
  // Persistence for theme
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as Theme;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
      document.documentElement.classList.add('dark');
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const data = useMemo(() => ({
    roadmap: SEED_ROADMAP,
    opportunities: SEED_OPPORTUNITIES,
    internships: SEED_INTERNSHIPS,
    jobs: SEED_JOBS,
    certificates: SEED_CERTIFICATES,
  }), []);

  const t = (key: string) => TRANSLATIONS[lang]?.[key] || key;

  const renderView = () => {
    switch (view) {
      case 'home': return <Home setView={setView} t={t} data={data} />;
      case 'roadmap': return <Roadmap roadmap={data.roadmap} t={t} />;
      case 'opportunities': return <Opportunities opportunities={data.opportunities} t={t} />;
      case 'certificates': return <Certificates certificates={data.certificates} t={t} />;
      case 'practice': return <Practice internships={data.internships} t={t} />;
      case 'jobs': return <Jobs jobs={data.jobs} t={t} />;
      default: return <Home setView={setView} t={t} data={data} />;
    }
  };

  return (
    <Layout 
      view={view} 
      setView={setView} 
      lang={lang} 
      setLang={setLang} 
      theme={theme} 
      setTheme={setTheme}
      t={t}
    >
      <div className="animate-fade-in-up">
        {renderView()}
      </div>
    </Layout>
  );
};

export default App;
