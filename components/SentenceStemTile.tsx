import React from 'react';
import { SentenceStem } from '../types';

interface SentenceStemTileProps {
  stem: SentenceStem;
}

const BookOpenIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
    </svg>
);


const SentenceStemTile: React.FC<SentenceStemTileProps> = ({ stem }) => {
  return (
    <article className="group bg-white dark:bg-slate-800 rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ease-in-out border border-transparent dark:border-slate-700 hover:border-sky-500/50">
      <div className="p-4 flex justify-between items-start cursor-pointer">
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 pr-4">{stem.stem}</h3>
        <BookOpenIcon className="w-6 h-6 text-slate-400 dark:text-slate-500 group-hover:text-sky-500 dark:group-hover:text-sky-400 transition-colors flex-shrink-0" />
      </div>
      <div className="overflow-hidden max-h-0 group-hover:max-h-96 transition-[max-height] duration-700 ease-in-out">
        <div className="px-4 pb-4">
          <hr className="border-slate-200 dark:border-slate-700" />
          <div className="mt-3 space-y-3">
            <div>
              <p className="text-sm font-semibold text-sky-600 dark:text-sky-400">Übersetzung</p>
              <p className="text-slate-600 dark:text-slate-300 italic">"{stem.translation}"</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-sky-600 dark:text-sky-400">Beispiel</p>
              <p className="text-slate-700 dark:text-slate-300" dangerouslySetInnerHTML={{ __html: stem.example }} />
              <p className="text-slate-500 dark:text-slate-400 italic text-sm mt-1" dangerouslySetInnerHTML={{ __html: `"${stem.exampleTranslation}"` }} />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default SentenceStemTile;
