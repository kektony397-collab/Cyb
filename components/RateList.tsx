import React from 'react';
import { motion } from 'framer-motion';
import { TranslationSet } from '../types';

interface RateListProps {
  T: TranslationSet;
}

const RateList: React.FC<RateListProps> = ({ T }) => {
  return (
    <motion.section 
      id="rates" 
      className="py-12"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
    >
      <div 
        className="bg-[var(--card-background)] rounded-xl shadow-lg p-6 md:p-8"
        style={{boxShadow: '0 10px 15px -3px var(--card-shadow), 0 4px 6px -2px var(--card-shadow)'}}
      >
        <h2 className="text-3xl font-bold text-center mb-8 text-[var(--text-primary)]">{T.rateListTitle}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {T.rateCategories.map((category) => (
            <div key={category.name}>
              <h3 
                className="text-xl font-semibold border-b-2 pb-2 mb-4"
                style={{color: 'var(--icon-color)', borderColor: 'var(--icon-bg)'}}
              >
                {category.name}
              </h3>
              <ul className="space-y-3 text-[var(--text-secondary)]">
                {category.items.map((item) => (
                  <li key={item.service} className="flex justify-between items-center">
                    <span>{item.service}</span>
                    <span 
                      className="font-semibold px-3 py-1 rounded-md text-sm"
                      style={{backgroundColor: 'var(--rate-tag-bg)', color: 'var(--rate-tag-text)'}}
                    >
                      {item.rate}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default RateList;