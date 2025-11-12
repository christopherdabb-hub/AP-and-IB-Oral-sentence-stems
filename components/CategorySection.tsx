import React from 'react';
import { Category } from '../types';
import SentenceStemTile from './SentenceStemTile';

interface CategorySectionProps {
  category: Category;
}

const CategorySection: React.FC<CategorySectionProps> = ({ category }) => {
  return (
    <section>
      <h2 className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-slate-100 border-b-2 border-sky-500 pb-2 mb-6">
        {category.title}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {category.stems.map((stem) => (
          <SentenceStemTile key={stem.id} stem={stem} />
        ))}
      </div>
    </section>
  );
};

export default CategorySection;
