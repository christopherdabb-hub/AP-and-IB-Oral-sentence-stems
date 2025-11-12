import React from 'react';
import { SENTENCE_STEMS_DATA } from './constants';
import CategorySection from './components/CategorySection';
import { Category } from './types';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200">
      <main className="container mx-auto px-4 py-8">
        <header className="text-center mb-10 md:mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Digitaler Helfer für Präsentationen
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-400">
            Bewege den Mauszeiger über eine Karte, um Übersetzungen und Beispielsätze anzuzeigen. Dein digitaler Helfer für eine Top-Präsentation!
          </p>
        </header>

        <div className="space-y-12">
          {SENTENCE_STEMS_DATA.map((category: Category) => (
            <CategorySection key={category.title} category={category} />
          ))}
        </div>
        
        <footer className="text-center mt-16 text-slate-500 dark:text-slate-400">
          <p>Viel Erfolg bei deiner Präsentation!</p>
        </footer>
      </main>
    </div>
  );
};

export default App;